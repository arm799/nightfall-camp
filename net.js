// net.js: the small networking layer for Nightfall Camp online co-op.
// It only moves messages around (rooms, connections, send/receive). The game logic lives in index.html.
// Uses PeerJS (loaded from jsDelivr in index.html) and the free PeerJS cloud server to find each other;
// after that, browsers talk directly to each other (WebRTC).

// ============================ CONFIG (safe to edit) ============================
window.NFC_CONFIG = {
  // Prefix for room ids on the PeerJS server. Change it if you fork the game, so your rooms never mix with others.
  PEER_PREFIX: /\/beta\//.test(location.pathname) ? 'nightfallcamp-beta-' : 'nightfallcamp-v1-',// the beta has its own rooms

  // STUN/TURN servers. STUN (free, from Google) is enough for most home networks.
  // If a friend can't connect (strict school/work/mobile networks), add a TURN server below.
  // Free option: sign up at https://www.metered.ca/tools/openrelay/ (or metered.ca's free TURN plan),
  // then paste the urls/username/credential they give you, like the commented example.
  ICE_SERVERS: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    // { urls: 'turn:YOUR-TURN-HOST:80',                username: 'YOUR-USERNAME', credential: 'YOUR-PASSWORD' },
    // { urls: 'turn:YOUR-TURN-HOST:443?transport=tcp', username: 'YOUR-USERNAME', credential: 'YOUR-PASSWORD' },
  ],

  // null = the free public PeerJS cloud server. To use your own PeerJS server instead:
  // PEER_SERVER: { host: 'your-server.example.com', port: 443, secure: true, path: '/' },
  PEER_SERVER: null,

  MAX_PLAYERS: 4,
};
// ===============================================================================

(function () {
  'use strict';
  const C = window.NFC_CONFIG;
  // 5 letters, skipping I and O so codes are easy to read aloud
  const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const makeCode = () => Array.from({ length: 5 }, () => LETTERS[(Math.random() * LETTERS.length) | 0]).join('');
  const peerOpts = () => Object.assign({ config: { iceServers: C.ICE_SERVERS }, debug: 1 }, C.PEER_SERVER || {});

  const Net = { peer: null, conns: {}, hostConn: null, isHost: false, code: '', myId: '' };
  Net.available = () => typeof window.Peer === 'function';

  // PeerJS refuses any message over about 16 KB, and a big world is far larger than that. So a long message goes out in
  // pieces ({t:'~', n: how many, d: text}), which arrive in order and are put back together on the other side.
  const PIECE = 5000, MAX_PIECES = 2000, enc = new TextEncoder();
  function sendOn(conn, msg) {
    const s = JSON.stringify(msg);
    if (s.length <= PIECE || enc.encode(s).length < 15000) { conn.send(msg); return; }
    const n = Math.ceil(s.length / PIECE);
    for (let k = 0; k < n; k++) conn.send({ t: '~', n, k, d: s.slice(k * PIECE, (k + 1) * PIECE) });
  }
  // returns the whole message, or null while pieces are still missing
  function unpack(conn, d) {
    if (!d || d.t !== '~') return d;
    if (d.k === 0) conn._pieces = [];
    const P = conn._pieces;
    if (!P || P.length !== d.k || !(d.n <= MAX_PIECES)) { conn._pieces = null; return null; }
    P.push(String(d.d));
    if (P.length < d.n) return null;
    conn._pieces = null;
    try { return JSON.parse(P.join('')); } catch (_) { return null; }
  }

  // Host a room. h = { onOpen(code, myId), onJoin(id, metadata), onLeave(id), onMsg(id, msg), onError(err) }
  Net.host = function (h, tries = 0) {
    const code = makeCode();
    const peer = new Peer(C.PEER_PREFIX + code, peerOpts());
    Net.peer = peer; Net.isHost = true; Net.conns = {};
    peer.on('open', id => { Net.code = code; Net.myId = id; h.onOpen && h.onOpen(code, id); });
    peer.on('connection', conn => {
      conn.on('open', () => {
        if (Object.keys(Net.conns).length >= C.MAX_PLAYERS - 1) { conn.send({ t: 'full' }); setTimeout(() => conn.close(), 500); return; }
        Net.conns[conn.peer] = conn;
        h.onJoin && h.onJoin(conn.peer, conn.metadata || {});
      });
      conn.on('data', d => { if (!Net.conns[conn.peer]) return; d = unpack(conn, d); if (d) h.onMsg && h.onMsg(conn.peer, d); });
      const gone = () => { if (Net.conns[conn.peer]) { delete Net.conns[conn.peer]; h.onLeave && h.onLeave(conn.peer); } };
      conn.on('close', gone);
      conn.on('error', e => { console.warn('[net] connection error', e); gone(); });
    });
    peer.on('error', e => {
      // that room code is taken: try another
      if (e.type === 'unavailable-id' && tries < 5) { peer.destroy(); Net.host(h, tries + 1); return; }
      // the free matchmaking server dropped us mid-game: players stay connected, so just quietly reconnect
      if (/network|socket|server-error|disconnected/.test(e.type || '') && Net.code) { setTimeout(() => { try { if (!peer.destroyed && peer.disconnected) peer.reconnect(); } catch (_) {} }, 2000); return; }
      h.onError && h.onError(e);
    });
    // lost the signalling server (not the players): reconnect so new players can still join
    peer.on('disconnected', () => { try { if (!peer.destroyed) peer.reconnect(); } catch (_) {} });
  };

  // Join a room. h = { onOpen(myId), onMsg(msg), onClose(), onError(err) }
  Net.join = function (code, metadata, h) {
    const peer = new Peer(peerOpts());
    Net.peer = peer; Net.isHost = false;
    let opened = false;
    peer.on('open', id => {
      Net.myId = id;
      const conn = peer.connect(C.PEER_PREFIX + code.toUpperCase(), { reliable: true, serialization: 'json', metadata });
      Net.hostConn = conn;
      const timer = setTimeout(() => { if (!opened) { h.onError && h.onError({ type: 'timeout' }); } }, 15000);
      conn.on('open', () => { opened = true; clearTimeout(timer); h.onOpen && h.onOpen(id); });
      conn.on('data', d => { d = unpack(conn, d); if (d) h.onMsg && h.onMsg(d); });
      conn.on('close', () => { if (opened) h.onClose && h.onClose(); });
      conn.on('error', e => { console.warn('[net] connection error', e); if (opened) h.onClose && h.onClose(); });
    });
    peer.on('error', e => { if (!opened) h.onError && h.onError(e); else console.warn('[net] peer error', e); });
  };

  Net.send = (id, msg) => { const c = Net.conns[id]; if (c && c.open) sendOn(c, msg); };
  Net.broadcast = (msg, except) => { for (const id in Net.conns) if (id !== except) Net.send(id, msg); };
  Net.toHost = msg => { const c = Net.hostConn; if (c && c.open) sendOn(c, msg); };
  Net.close = () => {
    try { if (Net.peer && !Net.peer.destroyed) Net.peer.destroy(); } catch (_) {}
    Net.peer = null; Net.conns = {}; Net.hostConn = null; Net.isHost = false;
  };
  // tell everyone we're leaving when the tab closes
  addEventListener('beforeunload', () => Net.close());

  window.Net = Net;
})();
