# Nightfall Camp

**Play it (solo or online with friends): https://arm799.github.io/nightfall-camp/**

A pixel-art survival game in your browser. You are a little dude on an island:
explore by day, gather, build and craft, and survive the monsters that come at night.
Play **solo**, or **online co-op with 2–4 friends**.

The version number and release notes are on the title screen ("what is new"). They live in `RELEASES` near the top of the script in `index.html`: add an entry for every change.

## Beta

Big changes are tried first in the beta: https://arm799.github.io/nightfall-camp/beta/. It is a full copy of the game in the `beta/` folder, with its own online rooms.

- **Work on the beta:** change only files in `beta/`, and add a `2.5 beta 2`-style entry to its `RELEASES`. Check with `git status` that nothing outside `beta/` changed.
- **Make it live:** copy `beta/index.html` and `beta/net.js` over the main ones, and replace the beta entries in `RELEASES` with one normal version. The BETA label and beta rooms only switch on inside the `beta/` folder.
- **Throw it away:** copy the main files back into `beta/`.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole game |
| `net.js` | Online co-op networking (PeerJS). Has a **CONFIG** block at the top |
| `start-server.ps1` | A tiny local web server for testing on Windows |
| `beta/` | The test version of the game |
| `netlify.toml` | Tells Netlify this is a plain static site (nothing to build) |

## Controls

| Key | Action |
|---|---|
| WASD | Move |
| Click / Space | Attack, gather and hunt |
| Q | Dash: a quick burst where you are moving (or aiming). Nothing can hurt you mid-dash |
| Mouse wheel / 1-9, 0 | Switch weapon, or eat the food in that hotbar slot |
| T | Plant a sapling in front of you |
| H | War Horn (craft it at a Crafting Table): command your fighters from anywhere. 1 Follow me, 2 Attack, 3 Defend the campfire, 4 Regroup on you |
| Drag hotbar slots | Reorder them. Drag food from the inventory (I) onto the hotbar, or off it to remove it. Weapons appear once crafted. |
| Shift / Right-click | Block with your shield |
| B | Build mode |
| C | Craft. Click (or tap) a Crafting Table or Builder's Bench next to you to use it, like the Smelter, Forge and Cooking Pot |
| E / I / Tab | Inventory (eat a chosen food or meal, switch weapons, see your gear) |
| V | Ability move of a shard weapon (made at a Forge) |
| Z | Armor move of shard armor (made at a Forge) |
| X | Next to a horse: feed it apples to tame it, then ride it (X again to get off). Next to the campfire: add wood |
| F | Eat |
| R | Get on or off your raft |
| G | Fish from your raft |
| M (or click / tap the minimap) | Full-screen map. The game keeps going, and you can walk while it is open |
| K / N | Sound / music on or off |
| Esc (or the Menu button under the minimap) | Pause menu: Resume, or Quit to main menu |

## Biomes

The world has 8 biomes. You find them by exploring: each one looks different, and when you walk into one a banner shows its name and danger level (also shown under the minimap). Monsters are tougher the higher the danger, and dangerous places drop more loot and hide more chests.

| Biome | Where | Danger | What's special |
|---|---|---|---|
| Meadow | Around your camp | ★☆☆☆☆ | Calm grass, fruit trees |
| Whispering Forest | Main island | ★★☆☆☆ | Dense trees, berries, mushrooms |
| Scorched Desert | Main island | ★★☆☆☆ | Sand, cactus (wood), red rock. You get hungry faster |
| Murky Swamp | Main island | ★★★☆☆ | Water pools and mud: you walk slower on foot. Extra monsters at night |
| Frozen Tundra | Main island | ★★★☆☆ | Snowy pines. The cold makes you very hungry. Extra monsters at night |
| Mushroom Isle | Outer island | ★★★★☆ | Giant mushrooms, glowing caps, lots of food |
| Volcanic Wastes | Outer island | ★★★★★ | Ash hides the sun: monsters roam and don't burn by day. Lava pools |
| Haunted Isle | Outer island | ★★★★★ | Fog hides the sun: monsters roam by day. Dead trees and bones |

### Peaceful animals

Each biome also has its own harmless animal you can hunt for meat (some run away when you get close): **rabbits** in the Meadow, **deer** in the Forest, **camels** in the Desert, **frogs** in the Swamp, **penguins** in the Tundra, glowing **snails** on Mushroom Isle, **fire lizards** in the Volcanic Wastes and **crows** on the Haunted Isle. A breeder can catch and breed them too.

### Biome monsters

Every biome has its own monsters (they show up often there, alongside the usual night monsters):

| Biome | Monsters |
|---|---|
| Meadow | Thorn Boar: paws the ground, then charges |
| Whispering Forest | Forest Spider: pounces, its bite slows you. Thornling: shoots thorns |
| Scorched Desert | Sand Scorpion: burrows (can't be hit) and bursts out next to you, its sting slows. Mummy: slow and tough, its wraps slow you |
| Murky Swamp | Bog Slime: splits in two when killed. Toxic Toad: spits poison that slows |
| Frozen Tundra | Ice Wolf: hunts in packs and charges. Yeti: huge, throws chilling snowballs |
| Mushroom Isle | Sporeling: runs up, swells and bursts. Myconid: shoots spore clouds |
| Volcanic Wastes | Magma Slime: leaves burning ground, splits. Fire Imp: flies over walls, throws fireballs |
| Haunted Isle | Ghost: flies through walls and blinks around you. Wraith Knight: armored charger |

They sometimes drop a shard of their biome's element.

### Guardians: free the island to win

Every biome has a **guardian** sleeping at a stone altar, marked by a tall beam of light in the biome's color. When you're in a biome, a small arrow around you points to its altar, and altars you've seen show on the minimap (purple diamonds). Walk up to an altar and a shrine screen shows the guardian, its signature attack and the **ores you must offer to summon it** (iron and coal for Bramblejaw, up to opal and ruby for the Lich King). Press Summon when you are ready; it wakes day or night. If everyone runs far away, it goes back to sleep and heals.

**Guardians are hard.** They arrive with a pack of minions, hit hard, barely flinch from knockback and shake off stuns quickly, and they heal if you stop hitting them for a while. At half health they become **enraged**: faster, stronger, quicker special attacks and a second wave of minions. Bring good gear, food and shard abilities, and keep moving. In co-op every extra player gives them 60% more health. Night bosses are tougher now too, and rage the same way.

| Biome | Guardian | Health |
|---|---|---|
| Meadow | Bramblejaw (a great ape) | 1600 |
| Whispering Forest | The Hollow Druid | 2400 |
| Scorched Desert | The Sand Pharaoh | 2400 |
| Murky Swamp | The Mire Witch | 3500 |
| Frozen Tundra | The Frost Queen | 3500 |
| Mushroom Isle | The Sporeback Titan | 5000 |
| Volcanic Wastes | The Ember Tyrant | 7000 |
| Haunted Isle | The Lich King | 7000 |

Beat a guardian and its biome is **freed**: its monsters are no tougher than the Meadow's, the extra monsters, hunger, mud and gloom go away, and the altar becomes a golden beacon that lights the area and keeps monsters from spawning near it. Guardians drop shards, gold and gems, and give +10 max health. The HUD shows how many biomes you've freed. **Free all 8 to beat the game!** You can keep playing afterwards.

**Ruby** is found in every cave, including the main island's. **Opal** is the rarest ore and only exists on the small outer islands: a few rare opal rocks on their surface. It needs the Crystal Pickaxe. Use it for **Opal Armor** (takes 70% off every hit) and the **Opal Blade** (85 damage).

**Mushrooms** grow on the ground in forests, swamps and on Mushroom Isle, and glowing ones on cave floors. Hit them to pick them; they grow back. Eat them, or put 2+ in a Cooking Pot for **Mushroom Soup** (Regen and Tough).

## Caves, fruit and horses

- **Caves:** dark holes in rocky mounds. The first one is right beside your camp, next to a patch of rock and coal and a stand of small trees. The other three open in a ring around it (about 14 to 28 tiles away), one in each direction. In player vs player, the Red team gets a cave, rock and trees beside its campfire too. The two farthest ones are the richest. Walk into the hole to climb down, and walk into the shaft of daylight to climb back up.
  - **Size:** every world rolls a size for each cave, from a tiny hollow with a single chest to a huge maze of tunnels with lots of chests and rich ore deep inside. Bigger maps (Versus and Collective) can have even bigger caves. The game tells you how big a cave is when you climb in.
  - **Ore:** the surface only has stone and coal. Iron, gold and crystal are found only in caves, along the tunnel walls, and the farther you go from the way out, the richer the ore. Ruby is in every cave. Cave ore slowly grows back.
  - **Monsters:** bats, zombies and skeletons live in caves day and night. The sun never reaches them.
  - **The surface while you're below:** night monsters and bosses only come for players on the surface. While you're down a cave, surface monsters head for your camp instead.
- **Fruit trees:** apple, pear, orange and cherry trees. Hit one to shake its fruit down; it grows more later. Fruit is food.
- **Horses:** wild horses graze on open grass. Feed one 1-3 apples (X next to it) to tame it, then press X to ride. Horses run much faster than you walk. Press X to get off, and your horse waits where you left it. In co-op, a tamed horse belongs to whoever tamed it. If one of your soldiers or archers has borrowed your horse, press X next to it to take it back.

### More buildings (unlock them at a Builder's Bench)

| Building | What it does |
|---|---|
| Ballista | Fires huge bolts that pierce several monsters, from 12 tiles away |
| Flame Turret | Blasts monsters near it with a ring of fire and sets them burning |
| Frost Tower | Chills monsters within 5 tiles so they move at half speed |
| Sawmill | Makes 8 wood every 25 seconds. Open it and press Claim |
| Quarry | Makes 10 stone (sometimes 3 coal) every 30 seconds. Open it and press Claim |
| Mine | Digs up 8 coal and 3 iron ore every 28 seconds. Open it and press Claim |
| Mage Tower | Home for 2 mages (see Villagers) |
| Storm Tower | Zaps a monster with lightning that jumps to 3 more nearby |
| Mortar | Lobs burning shells at groups up to 13 tiles away. Can't hit anything closer than 3 tiles |

Guardians each have their own look (Bramblejaw's thorn crown, the Druid's antlers, the Pharaoh's headdress, the Witch's hat, the Frost Queen's ice crown, the Titan's mushrooms, the Tyrant's fire crown, the Lich King's crown and floating crystal) and a signature attack: thorn rings, root traps, a sandstorm, poison pools, ice spikes, spore bombs, meteor rain, or a bone prison with life drain. Their minions come from their own biome.

## Villagers

Villagers find their way around walls, lakes and forests instead of getting stuck. Workers run home and hide when a monster comes close (or to the campfire if they have no home), and stay away from that spot for a while. Anyone badly hurt goes home to rest and heal, and resting by the campfire heals too. Fighters go first for monsters chasing your workers or attacking the camp, finish off wounded ones, and spread out instead of all hitting the same monster. Archers step back from monsters that get too close.

**Moving a villager in costs half** of what it used to.

| Building | Who lives there | What they do |
|---|---|---|
| House (fits 2) | Logger, Farmer, Miner | Chop trees and feed the campfire, pick berries, mine stone and ore. What they collect waits in the house until you claim it |
| Barracks (fits 4) | Soldier | Sleeps by day, fights next to you at night. Grabs a free tame horse nearby and rides it: faster, and hits 50% harder |
| Watch Tower (fits 2) | Archer | Sleeps by day, shoots monsters from the top of the tower at night. If a tame horse is free nearby, rides out with you instead (faster, 50% more damage) |
| Barracks (fits 4) | Spearman | Long reach: the spear also hits a second monster behind the first |
| Infirmary (fits 2) | Medic | Stays near you and heals hurt players, fighters and villagers. Unlocked from the start |
| Mage Tower (fits 2) | Mage | Throws fireballs that burst and hurt every monster close together |
| Stable (fits 1) | Breeder | Catches wild animals (horses too), keeps them in front of the stable and breeds them. When the pen gets crowded, extra animals become beef, pork and meat for your stores. Foals born in the pen are tame and yours to ride |
| Naturalist Hut (fits 2) | Naturalist | Plants a new tree near the hut about every 30 seconds, which brings the greenhouse gas down. Needs no saplings |
| Training Yard (fits 3) | Knight | The strongest fighter: lots of health, heavy armor and a big sword that knocks monsters back. Follows War Banner orders |

## Armor

Craft armor at a Crafting Table (C). You always wear your best armor once it's made, and it takes a share off every hit from any side, on top of your shield and the Tough buff. Each kind needs the one before it.

| Armor | Cost | Takes off every hit |
|---|---|---|
| Bone Armor | 10 bones, 6 wood | 15% |
| Iron Armor | 10 iron, 4 coal | 30% |
| Gold Armor | 8 gold, 4 iron | 42% |
| Crystal Armor | 8 crystal, 4 gold | 52% |
| Ruby Armor | 6 ruby, 3 crystal, 3 gold | 62% |
| Opal Armor | 6 opal, 3 ruby, 3 crystal | 70% |

In co-op, armor belongs to whoever made it, and a belt in your own color shows over it.

## Smelting

Iron, gold and ruby come out of the rock **raw** (iron ore, gold ore, raw ruby) and can't be used until you smelt them. Build a **Smelter** (14 stone, 6 wood, unlocked from the start), click it, and smelt: each ore burns **1 coal** as fuel and comes out as a usable bar or gem. Mine coal from the dark rocks on the surface. One whole rock gives about 20 coal, 30 iron ore, 18 gold ore, 5 crystal, or 6 ruby or opal. Miner villagers bring back raw ore too. (Loot from chests, monsters and bosses is already usable.)

## Shards, the Forge and ability moves

Every ore rock you finish mining has a small chance (about 1 in 12) to drop a **shard** (miner villagers find them too). Build a **Forge** (20 stone, 6 iron, 6 coal), click it, pick a weapon and a shard, and put in **one shard**: the weapon takes that element (for example a *Water Iron Sword*). Hold it and press **V** (or the **Skill** button) for its ability move. Forging again with a different shard swaps the element.

| Ore | Shard | Weapon | Ability move (V) | Ready again after |
|---|---|---|---|---|
| Coal | Fire | Flame ... | **Fire Ring**: fire bursts out around you and sets every monster nearby burning | 8 s |
| Iron | Earth | Earth ... | **Quake Slam**: hurts monsters around you and stuns them for 3 seconds | 9 s |
| Gold | Storm | Storm ... | **Chain Lightning**: jumps between up to 6 monsters | 8 s |
| Crystal | Water | Water ... | **Tidal Wave**: a wave rolls forward through monsters and washes them away | 7 s |
| Ruby | Life | Life ... | **Healing Bloom**: heals you, your friends and villagers nearby. Its hits also heal you a little | 16 s |
| Opal | Void | Void ... | **Shadow Dash**: dash forward through monsters, hurting all of them. Nothing can hit you mid-dash | 6 s |

**Forged weapons also change every normal hit**: they swing with a trail in their element's color, and each hit adds an effect. Fire sets monsters burning, Earth knocks them far back (sometimes stunning them), Storm sparks to a nearby monster, Water chills them (half speed), Life heals you a little, and Void can land critical hits. Bows and staffs carry the element on their shots too.

Abilities hit harder with stronger weapons. Shard weapons glow in their element's color, and the ability's countdown shows under your food bar. Every move has its own animation (rings of fire, cracking ground with lava, jagged lightning, meteors falling from the sky, a spinning whirlpool, blooming petals, void afterimages...), and they glow in the dark.

**Bows and the Crystal Staff** get different moves from the same shards:

| Shard | Ranged move (V) | Ready again after |
|---|---|---|
| Fire | **Meteor Rain**: five fireballs crash down where you aim and burn what they hit | 10 s |
| Earth | **Boulder Toss**: a huge boulder rolls through monsters and stuns them | 8 s |
| Storm | **Thunder Volley**: a fan of seven lightning bolts | 7 s |
| Water | **Whirlpool**: opens where you aim and drags monsters in for 3 seconds | 10 s |
| Life | **Leech Shot**: three arrows that heal you for part of their damage | 8 s |
| Void | **Blink**: teleport up to 6 tiles and blast the monsters where you land | 7 s |

**Armor** can be forged too: pick your armor in the Forge instead of a weapon. Shard armor gives an always-on bonus and an armor move on **Z** (or the **Guard** button). The shard stays on your armor when you craft a better one.

| Shard | Always on | Armor move (Z) | Ready again after |
|---|---|---|---|
| Fire | Monsters that hit you catch fire | **Inferno Aura**: flames burn every monster near you for 6 s | 20 s |
| Earth | Another 10% off every hit | **Stone Skin**: 80% less damage and no knockback for 6 s | 22 s |
| Storm | 10% faster | **Static Burst**: zap and stun monsters around you, then run 40% faster for 5 s | 18 s |
| Water | 25% slower hunger | **Healing Rain**: heal 8 health a second for 5 s | 24 s |
| Life | Heal 1 health a second | **Second Wind**: heal half your health at once | 40 s |
| Void | 15% chance to dodge a hit | **Phase Shift**: nothing can hurt you for 3 s | 25 s |

## Game modes

Pick one on the title screen.

| Mode | What it is |
|---|---|
| Survival | The normal game: survive the nights, beat the guardians and free the island. Big waves march on your camp every night. Choose Easy, Medium or Hard |
| Peaceful | No monsters at all: no night waves, no cave or biome monsters, no lair guards or night bosses. Guardians still wait at their altars, and only fight if you summon them, so you can still win |
| Versus | Fight a bot on the same island (Easy, Medium, Hard or Death), or other players online (Players: Blue team vs Red team) |
| Collective | 50 bot clans on a huge island, everyone against everyone. Make alliances, break them, and be the last campfire standing |

### Versus

Versus is played on a much bigger island (500 by 500 tiles instead of 300). The bot's camp is far across it. **A red arrow next to you points to the nearest enemy camp** and says how many tiles away it is. Enemy camps and soldiers show in red on the minimap (in Collective, soldiers only within 60 tiles). In every mode, small red arrows at the edge of the screen point to enemies close by. In player vs player you see the other team's camp, but its players only when they are near you. **It starts with nothing but its campfire and a couple of workers, and has to gather and build just like you:**

- **The bot plays like a person:** it has its own leader, drawn just like a player with a name tag, who gathers, fights anyone who comes near its camp, and leads its raids. Beat it and it comes back at its campfire 30 seconds later. Its campfire looks like yours, and it builds the same buildings you do: wood and stone walls, Arrow Towers, Barracks, Houses and torches.
- **Smart bots:** bot armies are bigger (up to 40 soldiers each, trained several at a time on harder levels) and fight smarter:
  - They **gather at a rally point** outside camp and march together instead of one by one.
  - They **pick the weakest camp** to raid, not just the nearest one.
  - They **focus on hurt enemies** first, badly hurt soldiers **fall back to camp to heal**, and raiders near home **run back to defend** when their camp is attacked.
  - They **build the army to beat yours**: battering rams against lots of towers, knights against lots of fighters.
  - **New units:** **Riders** on horseback (fast, from Iron gear) and **War Healers** in white robes who heal hurt soldiers (from Stone gear), **Raid Bombers** with a powder keg who blow holes in your walls (Stone gear), **Raid Mages** who throw fireballs (Iron gear), and the giant armored **Juggernaut** (Gold gear).
  - **Raiders find their way** around lakes and cliffs, and build rafts to cross water, so an island camp is not safe.
  - They **repair** their damaged buildings and campfire when nobody is attacking.
  - Letting your own campfire go out no longer stops raids.
  - **Workers run home** when enemies come close.
- **Workers** (red shirts) walk out, chop trees and mine rock and ore, and carry the loot home. Kill them to slow the bot down. If there is no ore nearby, its miners dig stone into iron and gold, slowly.
- **It spends its loot** on more workers, a barracks, spiked palisade walls, towers and more barracks. It rebuilds anything you smash.
- **It upgrades its gear** from Wooden to Stone, Iron, Gold and Ruby. Better gear makes its soldiers and towers stronger, and you can see the gear color on their helmets and swords. Archers come with Stone gear, knights with Iron, battering rams with Gold.
- **It trains soldiers** at its barracks and **raids** your campfire once its army at home is big enough. Some soldiers always stay home to guard.
- The HUD shows its gear, workers and army size, and the game warns you when it upgrades or is about to raid.
- **Your campfire has health** (shown under the meters). Raiders and rams attack it. Adding wood repairs it. If it is destroyed, the bot wins.
- **Win** by burning the enemy campfire. Hit it yourself, or build an army: Barracks (soldiers), a Training Yard (knights) and Watch Towers (archers), then click a **War Banner** and choose **Attack the enemy camp**. Your army marches over, fights the bot's soldiers, smashes its towers and walls, then the campfire. Attacking early, before it has walls and towers, is a good plan.
- In Versus the night monsters are much weaker and fewer, and your fighters never sleep.

| Bot | Workers | Gathers | First raid no sooner than | Campfire | Towers / barracks |
|---|---|---|---|---|---|
| Easy | 1, up to 4 | slowly | ~4 min | 1000 | 2 / 1 |
| Medium | 2, up to 6 | fast | 3 min | 1800 | 4 / 3 |
| Hard | 3, up to 8 | faster | ~2.4 min | 2900 | 5 / 4 |
| Death | 4, up to 11 | very fast | ~1.8 min | 4500 | 7 / 4 |


Versus works in online co-op too: all players are on the same team against the bot.

### Team battles: 2v2, 3v3 and 4v4

Pick the team size in the **Teams** row under the bot level. **To play 2v2 with a friend:** choose Versus, a bot level and 2v2, press Host game, and send your friend the link. They join your team instead of an ally bot, and you both fight 2 enemy bots. The lobby shows the teams before you start. You are on the Blue team with **ally bots**, against the same number of **enemy bots** on the Red team. Online, friends who join fill Blue team slots first, and bots fill the rest (a 3v3 with 2 players has 1 ally bot).

- Every bot has its own camp, workers, gear and army, and grows on its own.
- Ally bots wear blue, with blue tents, flags and flames, and their camps show as blue dots on the minimap. Enemy bots wear red, and their camps show as red marks.
- Ally bots raid the nearest enemy bot. Enemy bots raid you or your ally bots, whichever is nearest. When a raid reaches your campfire, ally bots send soldiers to help defend it.
- You and your towers and soldiers can't hurt ally bots.
- When a bot's campfire is burned, its camp crumbles and its army scatters. You win when every enemy campfire is out, and lose if your own campfire is destroyed.
- The HUD lists every bot with its gear, workers, army and campfire health.

### Collective: 50 clans, last one standing

Pick **Collective** in the game mode row, then a bot level (Easy, Medium, Hard or Death). You share a huge island (640 by 640 tiles) with **50 bot clans**, and it is a free-for-all: every clan fights every other clan, not just you. Each clan plays like a Versus bot (it gathers, builds, gears up, trains and raids), but with a smaller army (up to 12 soldiers) so the island stays fast. Clans raid their closest neighbours, so they wear each other down while you build up.

- **Alliances:** press **L** (or the **Alliances** button under your campfire bar) to see the clans near you. **Ask to ally**, **Accept** a clan's offer, or **Break alliance**. Allies don't attack you and you can't hurt their camp. You can have up to 3 allies at once. A clan that says no won't talk again for 45 seconds.
- Clans also make alliances with each other, and break them, more often as the island empties. When few clans are left, your allies may **betray** you.
- **Last one standing:** when only friends are left, every alliance breaks and it is a free-for-all again. You win when every other campfire is out. You lose if your campfire burns.
- **With friends:** host a Collective game and share the link. Everyone who joins plays in your camp, as one team against the 50 clans.

### Ships

Build a **Dock** (30 wood, 10 stone) right on a shore. Unlike other buildings, it can go outside your camp light. Click it to:

- **Build a ship** (40 wood, 4 iron). A Dock holds up to 3 ships.
- **Send fighters**: pick a place, and up to 6 of your nearest fighters walk to the Dock, board, and sail there by sea.
  - **Attack an enemy camp** (Versus): they land on the nearest beach and charge the camp.
  - **Sail to an island**: they land and hold the beach.
- The empty ship sails home on its own. Blow the War Horn or use a War Banner to call your fighters back.

A Dock on a lake can't reach the sea. Build it on the coast.

### War Horn

Craft a **War Horn** at a Crafting Table (6 wood, 6 bones, 2 iron). Press **H** (or the **Horn** button on phones) anywhere to command all your fighters:

| Order | What they do |
|---|---|
| 1 Follow me | Stay by your side and fight what comes near |
| 2 Attack | March on the nearest enemy camp (Versus) |
| 3 Defend | Run back and guard your campfire, archers too |
| 4 Regroup | Gather where you blew the horn and hold there, archers too |

The War Banner has these orders too, plus Guard this banner.
### Player vs player

In the Versus bot row, pick **Players**. Play on your own with bots, or press **Host game** and share the room code (up to 4 people, plus bots). There are two teams: the **Blue** team keeps the main campfire, and the **Red** team gets its own campfire far across the island.

**Choosing teams:** a Teams box shows under the PvP games.

- Move yourself, friends and bots between Blue and Red, up to 4 a side. Friends can switch their own side in the lobby, and new friends join the smaller team.
- **+ Add bot** puts a bot player on a team. Tap its level to change it: Easy, Medium or Hard.
- **Play with these teams** starts a game with just you and the bots, no internet needed. PvP games are not saved.
- Bots follow the same rules as players. Their gear gets better with time, and they do half damage to campfires. They don't build or train villagers.

- Each campfire has 2000 health and a team flag. Adding wood next to your own campfire repairs it.
- You can only build in your own team's light: your camp, or around your team's Mini Campfires. Your buildings, villagers and towers belong to your team.
- Sword and arrow hits, soldiers, knights, archers and towers (arrow, ruby and ballista) all fight the other team's players and villagers. Player hits on other players do half damage.
- Each team has its own War Banner orders. **Attack the enemy camp** sends your army to smash the other team's buildings and burn its campfire.
- When a campfire burns out, its team loses: they see the defeat screen and the other team sees **Victory!**
- **PvP games:** the host picks one before starting. Campfires can't be hurt in the last three; they are won on points, last up to 15 minutes, and a tie means the next point wins.
  - **Burn the Campfire:** the classic. Destroy the enemy campfire.
  - **Capture the Flag:** steal the enemy flag and carry it to your own, first to 3. You can only score while your own flag is home. The carrier is slower and shows on every map. A dropped flag goes home when its team touches it, or after 25 seconds.
  - **King of the Hill:** a point for every second your team stands on the Hill with no enemies on it, first to 100.
  - **Deathmatch:** first to 10 player kills, or 15 with 3 or 4 players. Enemy players show on the map.
- Both camps are always on the same island.
- **The Hill** (Burn the Campfire; King of the Hill scores points instead)**:** a flag stands halfway between the camps. Stand in its ring with no enemies there to capture it (fighters help). While your team holds it, each of you earns 2 iron and 1 gold every 10 seconds and the enemy campfire loses 25 health.
- **Supply drops:** a crate parachutes down near the Hill after a minute, then again 90 seconds after each one is opened. A gold arrow points to it. It holds iron, gold, coal, crystal and ruby, and makes whoever opens it Tough for 30 seconds.
- **Kills:** beating a player gives +30 health and a burst of speed, and they drop a quarter of their materials (up to 10 of each). A kill feed shows who beat whom.
- **Wanted:** 3 kills in a row without falling puts you on everyone's map with a bounty. Whoever beats you wins iron, gold and crystal.
- **Quick respawns:** you are back at your campfire in 8 seconds (slowly rising to 20 as the match goes on), with full health and a 4-second shield that ends if you attack.
- **Sudden death** (Burn the Campfire)**:** after 20 minutes both campfires burn down and can't be repaired. The stronger one wins.
- Night monsters still come for everyone, but much weaker, like in Versus against a bot.


## Player stats at the end of a game

The win and lose screens show a scoreboard with a row for each player. Tap a player to see more (bosses, animals, fish, time alive, favorite weapon and so on).

- **Player kills** are other real players you beat. They only show in Player vs player.
- **NPC kills** are everything else: monsters, bosses, bot soldiers and enemy villagers.
- The last hit gets the kill. Everyone gets credit for the damage they did.
- Kills by your villagers, towers and spikes go in a "Camp helpers" row. Kills by ally clans and sunlight belong to nobody.
- Players who leave stay on the list, marked "left".
- The host counts everything and sends every player the same scoreboard.

## Paths (beta, 3.1 beta 1)

Pick **Path** in the Camp tab of the build menu and drag to draw one. Each piece costs 1 stone, and it can go anywhere outside (not in caves), even far from your light.

- It clears trees, rocks, ore, bushes and puddles in its way, and you get nothing from them. Chests, caves, altars and buildings stay.
- Nothing grows on a path, and you can put buildings on top.
- Right-click a piece in build mode to take it away. On a touch screen, tap it while Path is picked.

## Mini Campfire

Build a **Mini Campfire** (10 wood, 6 stone, unlocked from the start) anywhere you can stand, even across the island or inside a cave. It lights a circle of 5 tiles around it, and you can put any building in that light. It also cooks meat and keeps monsters from appearing close by. Enemies can smash it; buildings around it stay, but you can't add more until you place a new one. It can't go within 16 tiles of a bot's camp or the other team's campfire, and nobody can build on the Hill in PvP.

## New buildings

| Building | What it does |
|---|---|
| War Banner | Click it to give your fighters orders: **Follow me**, **Guard this banner** (day and night), or **Attack the enemy camp** (Versus) |
| Training Yard | Houses 3 knights (unlock at a Builder's Bench) |
| Well | Heals anyone standing next to it, and puts out burning trees within 8 tiles |
| Windmill | Makes 5 bread every 35 seconds; open it and press Claim (unlock at a Builder's Bench). Bread fills 30 food |

## Weather and events

These happen on their own, whatever the greenhouse gas meter says.

| Event | What happens |
|---|---|
| Rain | Saplings grow 5 times faster, new saplings sprout next to trees, and fires go out faster. Puddles form on open ground and slow you down when you step in them. They dry up after the rain stops. Every lightning storm brings rain too |
| Meteor shower | Glowing circles show where meteors will land. They hurt, but each one can leave an iron, gold, crystal or ruby ore rock behind |
| Fog | You can only see close around you for about a minute |

## Greenhouse gas and natural disasters

The **Greenhouse gas** meter under your food bar goes from 0% to 100%.

| Goes up | Goes down |
|---|---|
| Chopping down a tree (+1.5%), by you or a logger | Planting a sapling with T (-4%) |
| Smelting (+0.75% per ore) | A naturalist planting a tree (-3%) |
| Forging a shard into a weapon or armor (+4%) | |
| A tree burning down in a wildfire (+0.25%) | |

Trees no longer grow back on their own. Every tree you chop drops 1 or 2 **saplings**: plant them on open ground and they grow into a small tree, then a bigger one. Build a **Naturalist Hut** and move a naturalist in, and they plant trees for you.

From day 2, every 25 seconds there is a chance of a **natural disaster**. Below 15% there are none; the chance grows quickly as the meter fills (about 1 in 7 at 50%, 3 in 5 at 100%).

| Disaster | What happens |
|---|---|
| Wildfire | Trees near you catch fire. Fire spreads to trees next to them, burns anyone standing in it, and the trees are gone afterwards |
| Lightning storm | The sky darkens and lightning strikes the glowing circles around you. Strikes can set trees on fire |
| Earthquake | The ground shakes, rocks fall around you, and buildings in your camp get damaged |
| Heatwave | 90 seconds of hunger twice as fast, and berry bushes near you dry up |

## Cooking Pot

Build a **Cooking Pot** and click it. Put in 4 ingredients (meat, fish, fruit or berries), and you get a special meal in your inventory. Eat it (from the inventory) for food, health and buffs:

| Meal | Recipe | Buffs |
|---|---|---|
| Camp Feast | meat, fish and fruit all in the pot | Strong, Swift, Tough, Regen |
| Hearty Stew | 2+ meats | Strong (hit 40% harder) |
| Fish Soup | 2+ fish | Tough (take 35% less damage) |
| Fruit Salad | 2+ fruit or berries | Swift (move 30% faster) |

The pot does not cook the food you carry (campfires and cook fires still do), so keep fish and meat raw if you want them for soup or stew.

Hunting: cows give **beef**, pigs give **pork**, other animals give raw meat. Cook any of them by a fire.

## Playing together online

1. One player presses **Host game** on the title screen. They pick the difficulty there too.
2. The host sends friends the **5-letter room code** or the **invite link** (Copy link).
3. Friends press **Join game** with the code, or just open the link.
4. When everyone is listed, the host presses **Start game**. Friends can also join a game that has already started.

In co-op:
- **Shared:** the campfire, buildings and blueprints.
- **Your own:** everything you carry (wood, stone, ore, food...), plus weapons, tools, shield, raft and fishing rod. You pick up what you gather, and you build and craft with your own items. Villagers belong to whoever hired them: they eat from and bring loot to that player.
- **Quit:** the death and victory screens have a **Quit to main menu** button.
- **Death:** if you fall during the day, you wake up at the campfire at dusk. If you fall at night, you wake up at dawn. (During eternal night you wake up after 45 seconds.) The game ends only if everyone is down at the same time.
- **Menus:** crafting and house menus don't pause the game.
- **Bolt:** the tutorial bot is off in co-op.

## Test it on your own computer (two browser windows)

Online play needs the game to be served by a web server (opening `index.html` by double-clicking only works for solo).

**Windows (nothing to install):**
1. Open the `nightfall-camp` folder in File Explorer.
2. Click the address bar, type `powershell` and press Enter. A PowerShell window opens in that folder.
3. Run:
   ```
   powershell -ExecutionPolicy Bypass -File start-server.ps1
   ```
   It says `Nightfall Camp is running at http://localhost:8000`. Leave that window open.
4. Open **http://localhost:8000** in your browser. Press **Host game**.
5. Open a **second browser window** (Ctrl+N), go to the invite link it shows (or http://localhost:8000 and type the code), and join.
6. Keep both windows **side by side and visible**. Browsers slow down hidden tabs, so the host's game crawls if its window is hidden behind another one.
7. To stop the server, close the PowerShell window.

**If you have Python installed**, this also works from the game folder: `python -m http.server 8000`

## Put it online with Netlify (free)

1. Go to **https://app.netlify.com** and sign up with your GitHub account.
2. Click **Add new site → Import an existing project → GitHub**.
3. Allow Netlify to see your repositories, then pick **`nightfall-camp`**.
4. Leave **Build command** empty and **Publish directory** as `.` (the `netlify.toml` file already says this). Click **Deploy**.
5. After a minute you get a link like `https://something.netlify.app`. Share it! You can rename it under **Site configuration → Change site name**.
6. Every time new code is pushed to GitHub, Netlify updates the site automatically.

Netlify only sends the game files. When you play together, players connect straight to each other, so this stays free.

## If a friend can't connect: add a free TURN server

Most home networks work out of the box. Some strict networks (school, work, some mobile data) block direct connections. A **TURN server** relays the game traffic for them.

1. Get free TURN details, for example from Metered's free plan: https://www.metered.ca/tools/openrelay/. Sign up, create an app and copy the TURN **urls**, **username** and **credential** they show.
2. Open `net.js`, find the **CONFIG** block at the top, and add lines to `ICE_SERVERS` like the commented example:
   ```js
   { urls: 'turn:YOUR-TURN-HOST:80', username: 'YOUR-USERNAME', credential: 'YOUR-PASSWORD' },
   { urls: 'turn:YOUR-TURN-HOST:443?transport=tcp', username: 'YOUR-USERNAME', credential: 'YOUR-PASSWORD' },
   ```
3. Commit and push. Netlify redeploys, and everyone gets the new settings on their next page load.

Note: anything in `net.js` is visible to players, so use TURN credentials meant for browsers (Metered's are).

## Known limitations

- **No host migration:** if the host closes the game, it ends for everyone ("Host left the game").
- **Saving:** solo games save by themselves (Continue on the title screen). Online games do not: refreshing the host's page ends the game.
- **Keep the host's window visible.** Browsers throttle hidden tabs, which slows the whole game down.
- **Small delay for clients:** clients feel the host's ping on hits, building and crafting. Other players are drawn about 0.1 s in the past so movement looks smooth.
- **Public PeerJS server:** the free PeerJS cloud server used to find each other can sometimes be busy or slow.
- **No cheat protection:** the host checks requests (cost, distance, near a table), but it's meant for playing with friends.
- **Explored map:** each player's explored map is their own.
- **Claude version:** the copy published as a Claude artifact is solo-only (it can't make network connections). Use the Netlify site for co-op.

## How the multiplayer works (for the curious)

- **Host-authoritative:** the host's browser runs the real game. Clients only send their input and draw what the host sends. Look for `// MP:` comments in `index.html`.
- **Same world, less data:** everyone generates the same island from a shared seed, so only *changes* are sent.
- **Messages** (JSON, numbers rounded):
  - client → host, about 20 times a second: `{t:'in', mx, my, aim, atk, blk, menu}`
  - client → host, one-off actions: `{t:'act', a:['eat',food?|'fuel'|'use'|'raft'|'rod'|'wpn',n|'place',tile,piece|'remove',tile|'craft',key|'house',tile,key]}`
  - host → client on join: `{t:'hello', you, seed, mode, roster, res, bp, tiles:[[i,o,hp,g,tm],...]}`
  - host → client about 15 times a second: `{t:'s', w:[time,day,fuel,fireLv,fireXp,eternal,over,kills,starters], P:[players, flag 512 = riding, [15] = horse coat], M:[monsters], A:[animals], J:[projectiles], D:[drops], V:[villagers], r:{resources if changed}, bp:{if changed}, me:{your inventory if changed}, fx:[sounds, particles, text, toasts, banners]}`
  - host → client about 10 times a second when tiles change: `{t:'tl', d:[[i,o,hp,g,tm],...]}`
  - host → everyone when players join or leave: `{t:'roster', roster:[{id,name,col}]}` (lobby: `{t:'lobby', players}`)
- **Smoothing:** clients predict their own movement and are gently corrected toward the host's position.
