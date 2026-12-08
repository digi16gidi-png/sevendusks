// Seven Dusks (Tujuh Senja) — game data (Phase 1 prototype)
// All numbers and text live here so they are easy to change and can move to Godot (JSON/Resource) later.
window.DATA = {
  version: "0.1",
  start: { gold: 150, ransomOrigin: 20, ransomTahanan: 8, ratriLencana: 3 },
  penebus: {
    rempah:      { name: "Spice Merchant", gold: 150, sell: 0.10, biz: { racik: 0 }, prof: "alkemis", stock: { herba: 2 }, desc: "150 coins. Sell prices +10%. Starts with an Apothecary (copper pot); your first member knows Alchemy." },
    pewaris:     { name: "Indebted Heir", gold: 300, debt: 90, biz: { lebur: 1 }, prof: "pandai", stock: { bijih: 2 }, desc: "150 own coins + a 150 loan from the Alley Network. Repay 90 at the end of each week (180 total). Owns a furnace; your first member knows Smithing." },
    donatur:     { name: "Order Patron", gold: 140, potion: 0.25, injury: 0.5, tithe: 0.10, biz: { lilin: 0 }, prof: "alkemis", stock: { lemak: 3 }, ordoOrder: true, desc: "140 coins. Potions 25% cheaper, Deep Wound care half price, but 10% of every sale goes to the Order as tithe. Runs Candle Works with a standing Order contract; your first member knows Alchemy." },
    penyelundup: { name: "Former Smuggler", gold: 130, safeSteal: true, contractRise: 0.10, biz: { gelap: 0 }, prof: "pencuri", stolen: ["minyak", "alatcuri"], desc: "130 coins. Never fined for shoplifting, but contract renewals cost +10%. Keeps a Back Alley Route and 2 stolen goods; your first member knows Thieving." }
  },
  contract: { week1: 30, week2: 70, weekRise: 0.2, totalRise: 0, compound: 0.1, floorStep: 0.01, perLevel: 10, fineOutsideTown: 0.25,
    // base week-1 price by background (week 2 scales by week2/week1); generic prisoners are cheap and vary by person
    base: { dara: 30, bayu: 25, laras: 30, arsa: 35, seren: 40, ratri: 45 }, generic: [15, 25],
    why: { dara: "Ordo prisoner on loan to a tavern: guarded, but cheap enough.", bayu: "Small-time dock thief: little to lose, cheap to keep.", laras: "Healer with a clean record; the Guild wants a fair fee.", arsa: "Ex-gate guard: trained and trusted, costs more.", seren: "Ordo archivist: the Order wants its own back.", ratri: "The nun the Well refused: heavily guarded, priciest.", tahanan: "Ordinary prisoner: the cheapest to keep." } },
  time: { dayStart: 8, sunrise: 6, sunset: 18, awakeLimit: 18, collapseAt: 30, shortHrs: 3, sleepHrs: 6, demoWeeks: 99 }, // hours
  rest: { shortMax: 2, shortHP: 0.3, shortSTA: 0.5, shortMP: 0.25, ambush: 0.2, innPerMember: 5, healInjury: 25 },
  bagBase: { w: 5, h: 4 },
  bagSection: { w: 4, h: 4 },
  focusMana: 0.3, manaRegen: 1, backMelee: 0.5, hunger: { hungryAt: 6, starvingAt: 12, thirstyAt: 4, parchedAt: 8, hungryStat: 1, starveStat: 3, starveHP: 2, mealHeal: 0.1 }, // hours since the last meal / drink; stat penalty points are spread one stat at a time
  // melee attacks from the back row deal half damage
  // Magic Arts/Enchanter: Defend becomes Focus (+30% max mana); +1 mana each new round // each member adds one 4x4 backpack section to the shared party bag
  sizeBonus: {
    1: { xp: 1.5, hp: 1.3, bagW: 2, text: "Solo: XP +50%, HP +30%, bag +2 columns" },
    2: { xp: 1.25, hp: 1, bagW: 0, text: "Duo: XP +25%" },
    3: { xp: 1, hp: 1, bagW: 0, backArmor: 1, text: "Trio: back row +1 armor" },
    4: { xp: 1, hp: 1, bagW: 0, text: "Full party: every role, most actions" }
  },
  stats: ["kek", "tan", "kec", "tah", "pes"],
  statShort: { kek: "STR", tan: "AGI", kec: "INT", tah: "END", pes: "CHA" },
  statNames: { kek: "Strength", tan: "Agility", kec: "Intellect", tah: "Endurance", pes: "Charm" },

  origins: {
    arsa:  { name: "Treza",  latar: "Former gate guard of the Well. Condemned because a creature slipped past on his watch.",
             bonus: "Discipline: +2 armor in the first round of battle", cls: "ksatria",
             stats: { kek: 3, tan: 2, kec: 1, tah: 4, pes: 1 }, look: { skin: "#b98a68", hair: "#2a2320", cloak: "#56603f", hairStyle: "short", beard: true, instrument: "kendang" } },
    laras: { name: "Jina", latar: "A healer accused of spreading the fog sickness after treating its victims.",
             bonus: "Green Hands: potions she uses are 25% stronger", cls: "penyembuh",
             stats: { kek: 1, tan: 2, kec: 4, tah: 2, pes: 2 }, look: { skin: "#c99a74", hair: "#3b2618", cloak: "#6b5236", hairStyle: "long", instrument: "kecapi" } },
    bayu:  { name: "Akira",  latar: "A harbor pickpocket whose debt was bought by the guild.",
             bonus: "Slick Fingers: opens chests easily and can try to steal in shops", cls: "pemburu",
             stats: { kek: 2, tan: 4, kec: 1, tah: 2, pes: 2 }, look: { skin: "#a87552", hair: "#171412", cloak: "#3f4450", hairStyle: "hood", instrument: "suling" } },
    dara:  { name: "Dara", latar: "A copyist the Ordo kept as a prisoner after she copied the wrong page. They lent her to the Rusty Anchor to scrub tables and keep her quiet.",
             bonus: "Quiet Hands: starts with the Thief trade, opens chests easily and can try to steal in shops", cls: "pemburu",
             stats: { kek: 1, tan: 4, kec: 2, tah: 1, pes: 3 }, look: { skin: "#c49a7c", hair: "#2a1d18", cloak: "#6a6a6e", hairStyle: "bun", instrument: "suling" } },
    seren: { name: "Irene", latar: "An Order archivist caught copying forbidden records about the seal.",
             bonus: "Sharp Memory: sees what lies two steps ahead on the map", cls: "penyihir",
             stats: { kek: 1, tan: 2, kec: 4, tah: 1, pes: 3 }, look: { skin: "#d4ab88", hair: "#5a3a2a", cloak: "#4e3f5e", hairStyle: "bun", instrument: "rebab" } },
    ratri: { name: "Sister Gloria", latar: "A nun cast out of the Order for using dark prayers. She knows something about the seal candles.",
             bonus: "Dark Vow: sacrifice 10% of her own HP to restore an ally's Mana", cls: "penyembuh", locked: true,
             stats: { kek: 1, tan: 2, kec: 4, tah: 3, pes: 1 }, look: { skin: "#d8c0aa", hair: "#0d0d10", cloak: "#1c1c22", hairStyle: "veil", instrument: "harpa" } },
    tahanan: { name: "Prisoner", latar: "A nobody with no famous name. Cheap to redeem, no background bonus.",
             bonus: "No background bonus", cls: "ksatria", generic: true,
             stats: { kek: 2, tan: 2, kec: 1, tah: 2, pes: 1 }, look: { skin: "#a98466", hair: "#3a3028", cloak: "#5a5048", hairStyle: "short", instrument: "lonceng" } }
  },
  tahananNames: ["Darto", "Sumi", "Klewang", "Inah", "Gendon", "Ratmi", "Paijo", "Lestari"],
  tahananSex: { Darto: "m", Sumi: "f", Klewang: "m", Inah: "f", Gendon: "m", Ratmi: "f", Paijo: "m", Lestari: "f" },

  classes: {
    ksatria:   { name: "Front Liner", role: "Tank and protector (branches at Lv 3: Knight, Paladin, Warrior)", main: { kek: 2 }, res: "sta", weapon: { name: "Two-handed sword", atk: 5, type: "melee" }, armor: 2, color: "#8a8f7a",
                 skills: ["hantam", "tantang", "lindungi", "tebaslebar", "tekadbaja", "benteng"] },
    pemburu:   { name: "Rogue", role: "Physical damage with bolts and dagger (branches at Lv 3: Ranger, Assassin, Huntsman)", main: { tan: 2 }, res: "sta", weapon: { name: "Mini crossbow + dagger", atk: 3, type: "ranged" }, armor: 1, color: "#7a8a5a",
                 skills: ["bidik", "panahracun", "jerat", "hujanpanah", "tikamganda", "mundur"] },
    penyihir:  { name: "Magic Arts", role: "Area magic damage (branches at Lv 3: Wizard, Sorcerer)", main: { kec: 2 }, res: "mp", weapon: { name: "Staff and tome", atk: 2, type: "magic" }, armor: 0, color: "#6a5a8a",
                 skills: ["bolabara", "tombakes", "ledakanbara", "kabutbeku", "belenggu", "serapmana"] },
    penyembuh: { name: "Enchanter", role: "Heals and buffs through music (branches at Lv 3: Priest/Healer, Dancer/Buffer)", main: { kec: 1, tah: 1 }, res: "mp", weapon: { name: "Instrument", atk: 2, type: "magic" }, armor: 1, color: "#b0a070",
                 skills: ["pulihkan", "cahayalilin", "doalindung", "hapusracun", "bangkitkan", "berkat"] }
  },

  // Factions. Reputation points: Hostile <= -10 < Suspicious <= -4 < Neutral < 4 <= Friendly < 10 <= Allied.
  factions: {
    ordo:   { name: "Candle Order", stall: "Candle Order Chapel", icon: "🕯", color: "#e0c080", blurb: "Monks, healers and seal-candle makers. They call the offerings a holy sacrifice.",
              sells: ["ramuan", "mana", "stamina", "air", "kemah"], rare: ["eliksir"], likes: { tulang: 1.6, jamur: 1.6, herba: 1.5, air: 1.4, taring: 1.3, lsegel: 1.8, lpasar: 1.3, airmurni: 1.5 }, catchesStolen: true,
              perk: "Friendly: 10% off. Allied: 20% off and Deep Wound care at half price." },
    lorong: { name: "Alley Network", stall: "Alley Network Den", icon: "🗝", color: "#a0b0d0", blurb: "Smugglers, back-room smiths and offerings' families. Quietly against the offerings.",
              sells: ["pedang", "busur", "tongkat", "alatcuri", "minyak", "bom"], rare: ["kapak", "zirah"], likes: { permata: 1.4, tanduk: 1.3, batangan: 1.3, baja: 1.5 }, kindLikes: { weapon: 2, armor: 2 }, buysStolen: true,
              perk: "Friendly: 10% off and rare weapons. Allied: 20% off, and once per run they smuggle out a member you could not renew." },
  },
  repTiers: [{ min: -999, name: "Hostile", buy: 0 }, { min: -9, name: "Suspicious", buy: 1.2 }, { min: -3, name: "Neutral", buy: 1 }, { min: 4, name: "Friendly", buy: 0.9 }, { min: 10, name: "Allied", buy: 0.8 }],
  stolenCatch: 0.35,

  // Traits: only from events (GDD). Given to a random conscious member unless the choice had a tag.
  traits: {
    grudge:     { name: "Grudge", desc: "+15% damage against elites and bosses." },
    fogtouched: { name: "Fog-Touched", desc: "+5 max Mana, -3 max HP." },
    steady:     { name: "Steady Hands", desc: "Healing they give is 20% stronger." },
    haggler:    { name: "Haggler", desc: "Party sells everything for 5% more." },
    nighteyes:  { name: "Night Eyes", desc: "+15% dodge at night." },
    nocturnal:  { name: "Nocturnal", desc: "Sleeps well by day (no daytime-sleep penalty) and gets +15% dodge at night." },
    scarred:    { name: "Scarred", desc: "+4 max HP." },
  },

  // Camp banter (DRAFT placeholder lines: the creative director will rewrite character voice). Pairs are origin keys, order-free.
  banter: [
    { a: "arsa", b: "laras", lines: ["Treza: You patched that rat bite like you had done it a thousand times.", "Jina: I have. The Order just never let me sign my name to it."] },
    { a: "arsa", b: "bayu", lines: ["Akira: Gate guard, right? You let me through once.", "Treza: I let a lot of things through. That is why I am here."] },
    { a: "arsa", b: "seren", lines: ["Irene: The records say a creature passed your gate. They never say what it was.", "Treza: Because nobody asked me."] },
    { a: "laras", b: "bayu", lines: ["Akira: If the fog sickness spreads by touch, why do you keep touching people?", "Jina: Because it doesn't. That was the lie they hanged me with."] },
    { a: "laras", b: "seren", lines: ["Jina: You read the forbidden records. What did they say about the sickness?", "Irene: That the Order knew before you did."] },
    { a: "bayu", b: "seren", lines: ["Irene: Your father's ship. Which harbor did it come from?", "Akira: One that isn't on your maps."] },
    { a: "ratri", b: "*", lines: ["Gloria: The Well refused me. I keep wondering what it saw.", "{b}: Maybe it was saving you for us."] },
    { a: "ratri", b: "seren", lines: ["Irene: Sister. You knew the candle-makers.", "Gloria: I knew what they burn. Eat your soup, archivist."] },
    { a: "tahanan", b: "*", lines: ["{a}: How many weeks did the guild give you?", "{b}: Same as you. Seven dusks at a time."] },
    { a: "*", b: "*", lines: ["{a}: Do you hear it? Under the fire.", "{b}: The Well breathing. Don't listen too long."] },
  ],

  // Guild Ledger: permanent unlocks bought with Guild Badges between runs.
  unlocks: [
    { id: "lilin", cost: 4, kind: "charm", name: "Seal Candle Stub", desc: "Trinket joins the loot pool." },
    { id: "taringb", cost: 2, kind: "charm", name: "Blessed Fang", desc: "Trinket joins the loot pool." },
    { id: "tasbih", cost: 3, kind: "charm", name: "Prayer Beads", desc: "Trinket joins the loot pool." },
    { id: "dadu", cost: 3, kind: "charm", name: "Knucklebone Dice", desc: "Trinket joins the loot pool." },
    { id: "sisikemas", cost: 3, kind: "charm", name: "Golden Scale", desc: "Trinket joins the loot pool." },
    { id: "sumbu", cost: 4, kind: "charm", name: "Wick of Mercy", desc: "Trinket joins the loot pool." },
    { id: "mata", cost: 2, kind: "charm", name: "Glass Eye", desc: "Trinket joins the loot pool." },
    { id: "u_bag", cost: 4, kind: "town", name: "Wider Packs", desc: "Every member's bag gets +1 column." },
    { id: "u_inn", cost: 3, kind: "town", name: "Inn Friendship", desc: "The Dim Candle Inn costs 30% less." },
    { id: "u_gold", cost: 4, kind: "town", name: "Guild Credit", desc: "Start every run with 30 extra coins." },
    { id: "u_scar", cost: 5, kind: "trait", name: "Hardened Recruits", desc: "Every redeemed member starts with the Scarred trait (+4 max HP)." },
  ],

  // Trinkets that can drop from the start; the rest are unlocked with Guild Badges (see unlocks).
  jimatBase: ["cincin", "lentera", "gigihiu", "kerang", "jangkar", "bulu", "kompas", "koin"],
  jimatChance: 0.05, jimatChancePerFloor: 0.03,

  // Professions: every member has a main profession (free). Origins with an affinity start that profession at level 2.
  // A second profession can be learned from level 4 for 1 skill point.
  // Penebus businesses (Lapak). Gear is bought in town; stock advances one stage each night of full rest.
  business: {
    air:   { name: "Well Water", icon: "💧", prof: null, desc: "Draw rustwater from the town well and filter it, grade by grade, into drinking water.",
             tiers: [{ name: "Well pipe", cost: 20, cap: 3, maxStage: 1, produce: 2 }, { name: "Filter beds", cost: 60, cap: 6, maxStage: 2, produce: 3 }],
             chains: { airkarat: ["airkarat", "airbersih", "airmurni"] } },
    racik: { name: "Apothecary", icon: "⚗", prof: ["alkemis"], desc: "Steep herbs and caps overnight into potions.",
             tiers: [{ name: "Copper pot", cost: 25, cap: 2, maxStage: 1 }, { name: "Glass still", cost: 80, cap: 4, maxStage: 2 }],
             chains: { herba: ["herba", "ramuan", "eliksir"], jamur: ["jamur", "mana", "eliksir"] } },
    lebur: { name: "Smelter", icon: "⚒", prof: ["pandai"], desc: "Melt raw ore into ingots, then fold ingots into steel.",
             tiers: [{ name: "Rented furnace", cost: 30, rent: true, cap: 2, maxStage: 1 }, { name: "Own furnace", cost: 90, cap: 3, maxStage: 2 }],
             chains: { bijih: ["bijih", "batangan", "baja"] } },
    lilin: { name: "Candle Works", icon: "🕯", prof: ["alkemis", "pedagang"], desc: "Render tallow into candles: Soot, then Market, then Seal grade. The Candle Order pays most for Seal Candles.",
             tiers: [{ name: "Candle molds", cost: 30, cap: 3, maxStage: 2 }, { name: "Blessing vessel", cost: 120, cap: 5, maxStage: 3 }],
             chains: { lemak: ["lemak", "ljelaga", "lpasar", "lsegel"] }, fraud: { from: "ljelaga", to: "lsegel" } },
    gelap: { name: "Back Alley Route", icon: "🗝", prof: ["pencuri"], desc: "A fence's keys. Each night one stolen item loses its trail and can be sold anywhere.",
             tiers: [{ name: "Fence's keys", cost: 40, cap: 1, launder: true }] }
  },
  fraud: { base: 0.15, perSold: 0.08, ordo: 0.15, pes: 0.02, trader: 0.08, fine: 20, rep: -3, duesPerFake: 0.03, duesMax: 0.3 },
  profLearn: { fee: 15, seg: 1, maxLevel: 3 },
  professions: {
    alkemis:  { name: "Alchemist", icon: "⚗", desc: "Brews potions, bombs and blade poison. Alchemy Table in town, or at camp (Safe Spot)." },
    pandai:   { name: "Blacksmith", icon: "⚒", desc: "Forges weapons and armor and reinforces equipped gear at the Forge in town." },
    pencuri:  { name: "Thief", icon: "🗝", desc: "Steals from the market, Pilfers items from enemies in battle and opens locks silently." },
    pedagang: { name: "Trader", icon: "⚖", desc: "Party buys supplies 15% cheaper and sells everything for 10% more." },
  },
  originProf: { dara: "pencuri", arsa: "pandai", laras: "alkemis", bayu: "pencuri", seren: "pedagang", ratri: "alkemis" },
  secondProfLevel: 4,
  // lvl = profession level needed. camp: can also be made at a Safe Spot / Floor Mouth. upgrade: reinforce equipped gear (+1, max +3).
  recipes: [
    { id: "r1", prof: "alkemis", needs: { herba: 2 }, gives: "ramuan", camp: true },
    { id: "r2", prof: "alkemis", needs: { herba: 1, jamur: 1 }, gives: "mana", camp: true },
    { id: "r3", prof: "alkemis", needs: { herba: 1, tulang: 1 }, gives: "stamina", camp: true },
    { id: "r4", prof: "alkemis", needs: { tulang: 1, jamur: 1 }, gives: "bom" },
    { id: "r5", prof: "alkemis", needs: { sisik: 1, herba: 1 }, gives: "minyak", camp: true },
    { id: "r6", prof: "alkemis", lvl: 2, needs: { taring: 1, herba: 2 }, gives: "eliksir" },
    { id: "f1", prof: "pandai", needs: { bijih: 2 }, gives: "pedang" },
    { id: "f2", prof: "pandai", needs: { tulang: 3 }, gives: "rompitulang" },
    { id: "f3", prof: "pandai", needs: { bijih: 1 }, gives: "alatcuri" },
    { id: "f4", prof: "pandai", lvl: 2, needs: { bijih: 2, sisik: 2 }, gives: "zirah" },
    { id: "f5", prof: "pandai", lvl: 2, needs: { tanduk: 1, bijih: 1 }, gives: "kapak" },
    { id: "f6", prof: "pandai", needs: { bijih: 1, tulang: 1 }, upgrade: "main" },
    { id: "f7", prof: "pandai", needs: { bijih: 1, sisik: 1 }, upgrade: "body" },
  ],

  // Branches: chosen at Lv 3. Each gives 1 passive and adds 2 skills to the pool. Changing branch in town costs branchSwapCost.
  branchLevel: 3, branchSwapCost: 40,
  branches: {
    knight:   { parent: "ksatria",   name: "Knight",   skills: ["tahanbaris", "selamatkan"], passive: "Living Wall", pdesc: "While the Knight stands in the front row, back-row allies take 15% less damage." },
    paladin:  { parent: "ksatria",   name: "Paladin",  skills: ["tebassuci", "tumpang"],     passive: "Gentle Light", pdesc: "At the start of each of the Paladin's turns, the most wounded ally recovers 3 HP." },
    warrior:  { parent: "ksatria",   name: "Warrior",  skills: ["ayunannekat", "puting"],    passive: "Bloodrage", pdesc: "+30% damage while below half HP." },
    ranger:   { parent: "pemburu",   name: "Ranger",   skills: ["tembakpaku", "hujanbaut"],  passive: "Long Sight", pdesc: "+25% damage against back-row enemies." },
    assassin: { parent: "pemburu",   name: "Assassin", skills: ["urat", "habisi"],           passive: "Predator", pdesc: "+20% damage against badly wounded enemies (below 50% HP)." },
    huntsman: { parent: "pemburu",   name: "Huntsman", skills: ["tanda", "jebakberuang"],    passive: "Trophy Hunter", pdesc: "Each defeated monster has an extra chance to drop its material." },
    wizard:   { parent: "penyihir",  name: "Wizard",   skills: ["dindingapi", "bekuabadi"],  passive: "Lingering Embers", pdesc: "Burns you cause last 1 round longer." },
    sorcerer: { parent: "penyihir",  name: "Sorcerer", skills: ["kutukan", "robekjiwa"],     passive: "Blood Price", pdesc: "When short on Mana, spells can be paid with double the cost in HP." },
    priest:   { parent: "penyembuh", name: "Priest",   skills: ["suaka", "upacara"],         passive: "Calm Hands", pdesc: "The first healing or revive skill each battle costs no Mana." },
    dancer:   { parent: "penyembuh", name: "Dancer",   skills: ["tariperang", "langkahejek"], passive: "Tempo", pdesc: "At the start of every battle, the whole party is quickened for 1 round." },
  },

  // Skills: 6 per class, each character carries 3 active (prisoners 2). Each level-up = 1 point to unlock/upgrade a skill (max Lv 3).
  // target: enemy | allEnemies | frontEnemies | backEnemies | ally | koAlly | allAllies | self
  // Per level: mult/heal/shield/poison/trap x(1 + 0.3 per level above 1), stun +10% per level.
  levelCap: 6, skillSlots: 3, skillSlotsTahanan: 2, skillMaxLevel: 3,
  skills: {
    hantam:      { name: "Pommel Strike", cost: 3, res: "sta", target: "enemy", melee: true, mult: 0.9, stun: 40, desc: "Strike a front-row enemy, chance to make it lose its turn." },
    tantang:     { name: "Challenge", cost: 2, res: "sta", target: "self", taunt: 2, desc: "Force enemies to attack you for 2 rounds. +2 armor meanwhile." },
    lindungi:    { name: "Protect", cost: 2, res: "sta", target: "ally", guard: true, desc: "Chosen ally takes 50% less damage until your next turn." },
    tebaslebar:  { name: "Wide Slash", cost: 4, res: "sta", target: "frontEnemies", melee: true, mult: 0.8, desc: "Slash every enemy in the front row." },
    tekadbaja:   { name: "Iron Will", cost: 3, res: "sta", target: "self", dr: 2, desc: "Take 40% less damage for 2 rounds." },
    benteng:     { name: "Bulwark", cost: 4, res: "sta", target: "allAllies", armorUp: 1, desc: "Whole party gets +2 armor until next round." },
    bidik:       { name: "Weak Spot", cost: 3, res: "sta", target: "enemy", mult: 1.3, crit: 35, desc: "Precise shot, +35% critical chance." },
    panahracun:  { name: "Poison Bolt", cost: 3, res: "sta", target: "enemy", mult: 0.6, poison: 3, desc: "Poisoned bolt: 4 damage on each enemy turn for 3 turns." },
    jerat:       { name: "Wire Snare", cost: 3, res: "sta", target: "enemy", mult: 0, trap: 9, desc: "Set a snare: the enemy takes 9 damage when it acts." },
    hujanpanah:  { name: "Bolt Volley", cost: 4, res: "sta", target: "backEnemies", mult: 0.8, desc: "Volley at the back row (or everyone if the back row is empty)." },
    tikamganda:  { name: "Double Stab", cost: 4, res: "sta", target: "enemy", melee: true, mult: 0.7, hits: 2, desc: "Bolt then dagger: two attacks on a front-row enemy." },
    mundur:      { name: "Nimble Retreat", cost: 2, res: "sta", target: "self", dodge: 2, toBack: true, desc: "Move to the back row, +30% dodge for 2 rounds." },
    bolabara:    { name: "Ember Ball", cost: 4, res: "mp", target: "enemy", mult: 1.2, burn: 2, desc: "Fireball at one enemy, burns for 2 rounds." },
    tombakes:    { name: "Ice Lance", cost: 4, res: "mp", target: "enemy", mult: 1.5, slow: 2, desc: "Heavy damage, enemy is slowed (acts later) for 2 rounds." },
    ledakanbara: { name: "Ember Burst", cost: 6, res: "mp", target: "allEnemies", mult: 0.7, desc: "Fire explosion on all enemies." },
    kabutbeku:   { name: "Frost Fog", cost: 5, res: "mp", target: "allEnemies", mult: 0.4, slow: 2, desc: "Small damage to all enemies and slows them." },
    belenggu:    { name: "Shadow Shackle", cost: 4, res: "mp", target: "enemy", mult: 0, stun: 75, desc: "75% chance the enemy loses its next turn." },
    serapmana:   { name: "Mana Drain", cost: 1, res: "mp", target: "enemy", mult: 0.6, manaGain: 6, desc: "Small damage, restore 6 of your own Mana." },
    pulihkan:    { name: "Mending Song", cost: 3, res: "mp", target: "ally", heal: 8, healK: 3, desc: "Restore one ally's HP." },
    cahayalilin: { name: "Candle Tune", cost: 6, res: "mp", target: "allAllies", heal: 4, healK: 1.2, desc: "Small heal on every conscious ally." },
    doalindung:  { name: "Warding Hymn", cost: 4, res: "mp", target: "ally", shield: 8, shieldK: 2, desc: "A hymn that becomes a damage-absorbing shield." },
    hapusracun:  { name: "Cleansing Note", cost: 2, res: "mp", target: "ally", heal: 3, healK: 0.5, cleanse: true, desc: "Remove poison, burn and stun. Small heal." },
    bangkitkan:  { name: "Soul Call", cost: 5, res: "mp", target: "koAlly", revive: 0.4, desc: "Revive a knocked-out ally at 40% HP. Once per battle." },
    berkat:      { name: "Quickstep Rhythm", cost: 2, res: "mp", target: "ally", haste: 2, desc: "Ally acts earlier and gets +15% dodge for 2 rounds." },
    // Branch skills (added to the pool when the branch is chosen at Lv 3)
    tahanbaris:  { name: "Hold the Line", cost: 5, res: "sta", target: "self", taunt: 2, dr: 2, desc: "Draw every attack for 2 rounds and take 40% less damage meanwhile." },
    selamatkan:  { name: "Rescue", cost: 3, res: "sta", target: "ally", guard: true, shield: 6, shieldK: 0, desc: "Shield an ally (absorbs 6) and halve the damage they take until your next turn." },
    tebassuci:   { name: "Holy Cut", cost: 4, res: "sta", target: "enemy", melee: true, mult: 1.1, selfHeal: 5, desc: "A blessed strike that also restores 5 of your own HP." },
    tumpang:     { name: "Lay on Hands", cost: 4, res: "sta", target: "ally", heal: 10, healK: 0.5, cleanse: true, desc: "Heal an ally and remove poison, burn and stun." },
    ayunannekat: { name: "Reckless Swing", cost: 3, res: "sta", target: "enemy", melee: true, mult: 1.9, hpCost: 0.08, desc: "Huge hit that costs 8% of your max HP." },
    puting:      { name: "Whirlwind", cost: 5, res: "sta", target: "allEnemies", melee: true, mult: 0.7, desc: "Spin through every enemy, front and back." },
    tembakpaku:  { name: "Pinning Shot", cost: 3, res: "sta", target: "enemy", mult: 1.0, slow: 2, desc: "Pin an enemy in place: it acts later for 2 rounds." },
    hujanbaut:   { name: "Bolt Storm", cost: 5, res: "sta", target: "allEnemies", mult: 0.6, desc: "Bolts rain on every enemy." },
    urat:        { name: "Open Vein", cost: 3, res: "sta", target: "enemy", melee: true, mult: 0.8, poison: 5, desc: "A deep cut: the enemy bleeds 5 damage per turn for 3 turns." },
    habisi:      { name: "Execute", cost: 4, res: "sta", target: "enemy", melee: true, mult: 1.0, execute: true, desc: "Double damage against an enemy below 35% HP." },
    tanda:       { name: "Hunter's Mark", cost: 2, res: "sta", target: "enemy", mult: 0.3, mark: 3, desc: "Mark prey: it takes 30% more damage from everyone for 3 rounds." },
    jebakberuang:{ name: "Bear Trap", cost: 4, res: "sta", target: "enemy", mult: 0, trap: 14, stun: 30, desc: "A heavy trap: 14 damage when the enemy acts, and it may lose its turn now." },
    dindingapi:  { name: "Flame Wall", cost: 6, res: "mp", target: "allEnemies", mult: 0.5, burn: 2, desc: "Fire on every enemy, setting them all alight." },
    bekuabadi:   { name: "Deep Freeze", cost: 5, res: "mp", target: "enemy", mult: 0.8, slow: 2, stun: 50, desc: "Freeze an enemy solid: slowed, 50% chance to lose its turn." },
    kutukan:     { name: "Hex Bolt", cost: 3, res: "mp", target: "enemy", mult: 2.0, hpCost: 0.1, desc: "Dark bolt with huge damage, paid with 10% of your max HP." },
    robekjiwa:   { name: "Soul Rend", cost: 5, res: "mp", target: "allEnemies", mult: 1.0, hpCost: 0.15, desc: "Tear at every enemy's soul, paid with 15% of your max HP." },
    suaka:       { name: "Sanctuary", cost: 8, res: "mp", target: "allAllies", heal: 6, healK: 1.5, cleanse: true, desc: "Heal and cleanse every conscious ally." },
    upacara:     { name: "Last Rite", cost: 7, res: "mp", target: "koAlly", revive: 0.6, desc: "Revive a knocked-out ally at 60% HP. Shares Soul Call's once-per-battle limit." },
    tariperang:  { name: "War Dance", cost: 5, res: "mp", target: "allAllies", dmgUp: 2, desc: "The whole party deals 30% more damage for 2 rounds." },
    langkahejek: { name: "Mocking Step", cost: 4, res: "mp", target: "allEnemies", mult: 0, weak: 2, desc: "Every enemy deals 25% less damage for 2 rounds." },
    sumpahgelap: { name: "Dark Vow", cost: 0, res: "mp", target: "ally", originOnly: "ratri", desc: "Gloria's bonus: sacrifice 10% of her HP, an ally regains 8 Mana." }
  },

  // shape = occupied cells [x,y]; kind: food|water|wood|potion|bomb|camp|weapon|armor|mat|jimat
  items: {
    roti:     { name: "Bread", shape: [[0,0],[0,1]], kind: "food", uses: 2, cut: true, price: 8, color: "#b08850", icon: "🍞", desc: "2 food rations: feeds two members. After one bite it shrinks to a 1x1 piece." },
    ikan:     { name: "Salted Fish", shape: [[0,0]], kind: "food", price: 4, color: "#9a9a80", icon: "🐟", desc: "1 food ration, compact." },
    air:      { name: "Waterskin", shape: [[0,0],[0,1]], kind: "water", uses: 4, price: 8, color: "#5a7a90", icon: "💧", desc: "4 water rations. Drink straight from the bag or the top bar." },
    kayu:     { name: "Firewood", shape: [[0,0],[1,0]], kind: "wood", price: 3, color: "#7a5a3a", icon: "🪵", desc: "For the campfire during a full rest." },
    ramuan:   { name: "Healing Potion", shape: [[0,0]], kind: "potion", heal: 22, price: 12, color: "#a04040", icon: "⚗", desc: "Restores 22 HP." },
    mana:     { name: "Mana Potion", shape: [[0,0]], kind: "potion", mana: 12, price: 12, color: "#4050a0", icon: "⚗", desc: "Restores 12 Mana." },
    stamina:  { name: "Bitter Tonic", shape: [[0,0]], kind: "potion", sta: 10, price: 8, color: "#6a7a30", icon: "⚗", desc: "Restores 10 Stamina." },
    bom:      { name: "Fire Bomb", shape: [[0,0]], kind: "bomb", dmg: 12, price: 18, color: "#c06020", icon: "✹", desc: "12 damage to all enemies." },
    kemah:    { name: "Camping Kit", shape: [[0,0],[1,0],[0,1],[1,1]], kind: "camp", price: 25, color: "#6a6050", icon: "⛺", desc: "Allows a full rest anywhere." },
    belati:   { name: "Rusty Dagger", shape: [[0,0],[0,1]], kind: "weapon", hands: 1, atk: 2, price: 14, color: "#8a8a8a", icon: "🗡", desc: "One-handed, +2. In the off hand it adds half." },
    pedang:   { name: "Short Sword", shape: [[0,0],[0,1],[0,2]], kind: "weapon", hands: 1, atk: 4, price: 30, color: "#a0a0a8", icon: "⚔", desc: "Weapon +4." },
    busur:    { name: "Horn Crossbow", shape: [[0,0],[0,1]], kind: "weapon", hands: 1, atk: 4, price: 30, color: "#8a6a4a", icon: "🏹", desc: "Weapon +4." },
    tongkat:  { name: "Black Candle Staff", shape: [[0,0],[0,1],[0,2]], kind: "weapon", hands: 2, atk: 5, price: 34, color: "#3a3040", icon: "✦", desc: "Two-handed, +5." },
    perisai:  { name: "Wooden Buckler", shape: [[0,0],[1,0],[0,1],[1,1]], kind: "armor", slot: "off", armor: 2, price: 22, color: "#6a5030", icon: "🛡", desc: "Off hand, armor +2." },
    topi:     { name: "Leather Cap", shape: [[0,0]], kind: "armor", slot: "head", armor: 1, price: 12, color: "#7a5a40", icon: "⛑", desc: "Head, armor +1." },
    helm:     { name: "Iron Pot Helm", shape: [[0,0],[1,0]], kind: "armor", slot: "head", armor: 2, price: 32, color: "#7a7a80", icon: "⛑", desc: "Head, armor +2." },
    rompi:    { name: "Leather Vest", shape: [[0,0],[1,0],[0,1],[1,1]], kind: "armor", slot: "body", armor: 2, price: 22, color: "#7a5a40", icon: "🦺", desc: "Body, armor +2." },
    zirah:    { name: "Scale Mail", shape: [[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]], kind: "armor", slot: "body", armor: 4, price: 60, color: "#5a6a6a", icon: "🛡", desc: "Body, armor +4. Heavy and bulky." },
    lemak:    { name: "Monster Tallow", shape: [[0,0]], kind: "mat", price: 4, color: "#c8b080", icon: "◒", desc: "Rendered fat from Well beasts. Candle-makers buy it." },
    airkarat: { name: "Rustwater", shape: [[0,0]], kind: "mat", trade: true, price: 2, color: "#7a5a3a", icon: "🫙", desc: "Grade 3 well water: brown, metallic. Not fit to drink until it is filtered." },
    airbersih:{ name: "Clean Water Jar", shape: [[0,0]], kind: "water", trade: true, uses: 2, price: 7, color: "#6a90a8", icon: "🫙", desc: "Grade 2 drinking water: 2 water rations, or sell it at the market." },
    airmurni: { name: "Spring-Pure Water", shape: [[0,0]], kind: "water", trade: true, uses: 3, price: 15, color: "#a0d0f0", icon: "🫙", desc: "Grade 1 water. The Candle Order pays well for it." },
    batangan: { name: "Iron Ingot", shape: [[0,0],[1,0]], kind: "mat", price: 18, color: "#8a8a96", icon: "▬", desc: "Smelted iron. Sells well, or forge with it." },
    baja:     { name: "Steel Bar", shape: [[0,0],[1,0]], kind: "mat", price: 34, color: "#b0b8c8", icon: "▬", desc: "Folded steel. The Alley Network's smiths pay top coin." },
    ljelaga:  { name: "Soot Candle", shape: [[0,0]], kind: "mat", trade: true, price: 4, color: "#3a3430", icon: "🕯", desc: "Smoky tallow candle. Grade 3. Cheap, but it can be stamped as a Seal Candle (fraud)." },
    lpasar:   { name: "Market Candle", shape: [[0,0]], kind: "mat", trade: true, price: 11, color: "#c8b890", icon: "🕯", desc: "A clean-burning candle. Grade 2." },
    lsegel:   { name: "Seal Candle", shape: [[0,0]], kind: "mat", trade: true, price: 26, color: "#e8dcc0", icon: "🕯", desc: "Blessed wax for the seal. Grade 1. The Candle Order pays the most." },
    bijih:    { name: "Iron Ore", shape: [[0,0],[1,0]], kind: "mat", price: 8, color: "#6a6a70", icon: "⛏", desc: "Smithing material. Sell it." },
    herba:    { name: "Fog Herb", shape: [[0,0]], kind: "mat", price: 5, color: "#5a8050", icon: "🌿", desc: "Alchemy material. Sell it." },
    jamur:    { name: "Glowcap", shape: [[0,0]], kind: "mat", price: 14, color: "#70c0b0", icon: "🍄", desc: "Only grows at night. Valuable." },
    tulang:   { name: "Monster Bone", shape: [[0,0],[0,1]], kind: "mat", price: 7, color: "#d8d0b8", icon: "🦴", desc: "Material. Sell it." },
    sisik:    { name: "Eel Scale", shape: [[0,0]], kind: "mat", price: 9, color: "#4a6a60", icon: "◆", desc: "Slick and shiny." },
    taring:   { name: "Kuyang Fang", shape: [[0,0]], kind: "mat", price: 12, color: "#e0d8c8", icon: "▼", desc: "Small rare material." },
    tanduk:   { name: "Buto Horn", shape: [[0,0],[0,1],[1,1]], kind: "mat", price: 40, color: "#c8b890", icon: "◣", rare: true, desc: "Rare material. L-shaped." },
    permata:  { name: "Fog Gem", shape: [[0,0]], kind: "mat", price: 35, color: "#a0b0e0", icon: "◆", rare: true, desc: "Rare material." },
    minyak:   { name: "Blade Poison", shape: [[0,0]], kind: "oil", price: 16, color: "#4a7a3a", icon: "☠", desc: "Coat an ally's weapon: their next 3 hits poison the target. Battle only." },
    eliksir:  { name: "Fog Elixir", shape: [[0,0]], kind: "potion", heal: 45, mana: 10, price: 34, color: "#c06080", icon: "⚗", desc: "Restores 45 HP and 10 Mana." },
    kerambit: { name: "Hook Knife", shape: [[0,0],[0,1]], kind: "weapon", hands: 1, atk: 3, price: 22, color: "#9a9a8a", icon: "🗡", desc: "One-handed, +3. A curved harbor blade. In the off hand it adds half." },
    keris:    { name: "Candlewax Keris", shape: [[0,0],[0,1]], kind: "weapon", hands: 1, atk: 5, price: 44, color: "#b0a070", icon: "🗡", desc: "One-handed, +5. Wavy blade dipped in candle wax. In the off hand it adds half." },
    parang:   { name: "Harbor Machete", shape: [[0,0],[0,1],[0,2]], kind: "weapon", hands: 1, atk: 5, price: 40, color: "#8a9a8a", icon: "⚔", desc: "Weapon +5." },
    golok:    { name: "Salt Cutlass", shape: [[0,0],[0,1],[0,2]], kind: "weapon", hands: 1, atk: 6, price: 54, color: "#b0b8c0", icon: "⚔", desc: "Weapon +6. Crusted with brine." },
    busurbuluh: { name: "Reed Crossbow", shape: [[0,0],[0,1]], kind: "weapon", hands: 1, atk: 3, price: 20, color: "#a09060", icon: "🏹", desc: "Weapon +3. Light and cheap." },
    busurbesi:  { name: "Ironwood Crossbow", shape: [[0,0],[0,1]], kind: "weapon", hands: 1, atk: 6, price: 56, color: "#5a4a3a", icon: "🏹", desc: "Weapon +6." },
    tongkatapung: { name: "Driftwood Staff", shape: [[0,0],[0,1],[0,2]], kind: "weapon", hands: 2, atk: 4, price: 24, color: "#9a8a70", icon: "✦", desc: "Two-handed, +4." },
    tongkattulang: { name: "Bone Chime Staff", shape: [[0,0],[0,1],[0,2]], kind: "weapon", hands: 2, atk: 6, price: 52, color: "#d0c8b0", icon: "✦", desc: "Two-handed, +6. It rattles softly." },
    palujangkar: { name: "Anchor Maul", shape: [[0,0],[0,1],[0,2]], kind: "weapon", hands: 2, atk: 8, price: 85, color: "#6a6a70", icon: "🔨", desc: "Two-handed, +8. Heavy." },
    kerudung: { name: "Sailcloth Hood", shape: [[0,0]], kind: "armor", slot: "head", armor: 1, price: 10, color: "#a09880", icon: "⛑", desc: "Head, armor +1." },
    helmkerang: { name: "Reef Shell Helm", shape: [[0,0]], kind: "armor", slot: "head", armor: 2, price: 34, color: "#c0a898", icon: "⛑", desc: "Head, armor +2. Compact." },
    mantellilin: { name: "Oilskin Coat", shape: [[0,0],[1,0],[0,1],[1,1]], kind: "armor", slot: "body", armor: 3, price: 40, color: "#5a6a50", icon: "🥼", desc: "Body, armor +3." },
    kapak:    { name: "Buto Cleaver", shape: [[0,0],[0,1],[0,2]], kind: "weapon", hands: 2, atk: 7, price: 70, color: "#9a7a5a", icon: "🪓", desc: "Two-handed, +7. Forged from a Buto horn." },
    rompitulang: { name: "Bone Lamellar", shape: [[0,0],[1,0],[0,1],[1,1]], kind: "armor", slot: "body", armor: 3, price: 36, color: "#c8c0a8", icon: "🦴", desc: "Body, armor +3. Bone plates on leather." },
    alatcuri: { name: "Thief's Tools", shape: [[0,0]], kind: "tool", price: 18, color: "#5a5a6a", icon: "🗝", desc: "Thieves steal and pick locks more reliably while carrying these." },
    cumi:     { name: "Dried Squid", shape: [[0,0]], kind: "food", price: 5, color: "#c0a080", icon: "🦑", desc: "1 food ration. Chewy." },
    asap:     { name: "Smoke Pot", shape: [[0,0]], kind: "smoke", price: 15, color: "#707078", icon: "☁", desc: "Throw it in battle to escape for sure (not from bosses)." },
    garam:    { name: "Purifying Salt", shape: [[0,0]], kind: "potion", heal: 6, cleanse: true, price: 9, color: "#e0e0d0", icon: "🧂", desc: "Removes poison, burn and stun, and restores 6 HP." },
    cincin:   { name: "Merchant's Ring", shape: [[0,0]], kind: "jimat", price: 40, color: "#d0b040", icon: "◯", desc: "Trinket (wear it): sell prices +15%." },
    lentera:  { name: "Cracked Lantern", shape: [[0,0]], kind: "jimat", price: 40, color: "#e0a040", icon: "☀", desc: "Trinket (wear it): night no longer makes enemies stronger." },
    taringb:  { name: "Blessed Fang", shape: [[0,0]], kind: "jimat", price: 45, color: "#e8d8a0", icon: "♆", desc: "Trinket (wear it): monsters drop materials more often (much more with a Huntsman)." },
    lilin:    { name: "Seal Candle Stub", shape: [[0,0]], kind: "jimat", price: 55, color: "#f0e0c0", icon: "🕯", desc: "Trinket (wear it): once per battle, the first ally who would be knocked out stays up at 1 HP." },
    kerang:   { name: "Whispering Shell", shape: [[0,0]], kind: "jimat", price: 40, color: "#d0b0c0", icon: "🐚", desc: "Trinket (wear it): +1 short rest per day." },
    jangkar:  { name: "Rusted Anchor", shape: [[0,0]], kind: "jimat", price: 40, color: "#7a6a5a", icon: "⚓", desc: "Trinket (wear it): front-row allies get +1 armor." },
    bulu:     { name: "Gull Feather", shape: [[0,0]], kind: "jimat", price: 35, color: "#e0e0e8", icon: "🪶", desc: "Trinket (wear it): the party tends to act before enemies." },
    kompas:   { name: "Drowned Compass", shape: [[0,0]], kind: "jimat", price: 35, color: "#a08040", icon: "🧭", desc: "Trinket (wear it): event checks are easier." },
    tasbih:   { name: "Prayer Beads", shape: [[0,0]], kind: "jimat", price: 45, color: "#8a5a3a", icon: "📿", desc: "Trinket (wear it): all healing is 15% stronger." },
    koin:     { name: "Two-headed Coin", shape: [[0,0]], kind: "jimat", price: 45, color: "#e0c040", icon: "🪙", desc: "Trinket (wear it): +25% coins from battles." },
    dadu:     { name: "Knucklebone Dice", shape: [[0,0]], kind: "jimat", price: 50, color: "#e8e0d0", icon: "🎲", desc: "Trinket (wear it): critical hits deal even more damage." },
    sisikemas:{ name: "Golden Scale", shape: [[0,0]], kind: "jimat", price: 50, color: "#e0b040", icon: "🐉", desc: "Trinket (wear it): +10% XP." },
    sumbu:    { name: "Wick of Mercy", shape: [[0,0]], kind: "jimat", price: 50, color: "#f0c080", icon: "✧", desc: "Trinket (wear it): after each victory, everyone recovers 10% of max HP." },
    mata:     { name: "Glass Eye", shape: [[0,0]], kind: "jimat", price: 45, color: "#a0c0e0", icon: "👁", desc: "Trinket (wear it): see what lies two steps ahead on the map." },
    gigihiu:  { name: "Fog Shark Tooth", shape: [[0,0]], kind: "jimat", price: 40, color: "#c0c0d0", icon: "▲", desc: "Trinket (wear it): party critical chance +10%." }
  },

  enemies: {
    tikus:    { name: "Fog Rat", hp: 13, atk: 4, armor: 0, tan: 5, xp: 4, row: "front", gold: [1, 4], drops: [["tulang", 0.3], ["herba", 0.2], ["lemak", 0.35]] },
    kepiting: { name: "Rotten Reef Crab", hp: 22, atk: 5, armor: 3, tan: 1, xp: 7, row: "front", gold: [2, 6], drops: [["bijih", 0.35], ["tulang", 0.3], ["lemak", 0.3]] },
    belut:    { name: "Mud Eel", hp: 15, atk: 4, armor: 0, tan: 8, xp: 6, row: "back", ranged: true, gold: [2, 5], drops: [["sisik", 0.6], ["lemak", 0.4]] },
    kepala:   { name: "Kuyang", hp: 18, atk: 5, armor: 0, tan: 6, xp: 8, row: "back", ranged: true, ambush: true, drain: true, gold: [3, 7], drops: [["taring", 0.5]] },
    apirawa:  { name: "Marsh Fire", hp: 14, atk: 4, armor: 0, tan: 6, xp: 7, row: "front", burn: true, explode: 5, gold: [2, 6], drops: [["jamur", 0.25]] },
    tumbal:   { name: "Hollow Offering", hp: 28, atk: 6, armor: 1, tan: 2, xp: 9, row: "front", gold: [4, 9], drops: [["tulang", 0.4], ["belati", 0.15], ["rompi", 0.08]] },
    penyamun: { name: "Desperate Bandit (M)", hp: 20, atk: 5, armor: 1, tan: 4, xp: 6, row: "front", gold: [8, 15], drops: [["ramuan", 0.5], ["belati", 0.3]] },
    penyamunf: { name: "Desperate Bandit (F)", hp: 20, atk: 5, armor: 1, tan: 4, xp: 6, row: "front", gold: [8, 15], drops: [["ramuan", 0.5], ["belati", 0.3]] },
    buto:     { name: "Well Buto", hp: 70, atk: 9, armor: 2, tan: 3, xp: 30, row: "front", elite: true, aoe: 3, gold: [15, 25], drops: [["tanduk", 1], ["bijih", 0.6]] },
    ibukabut: { name: "Mother Fog", hp: 50, atk: 7, armor: 0, tan: 7, xp: 30, row: "back", ranged: true, elite: true, whisper: true, gold: [15, 25], drops: [["permata", 1], ["jamur", 0.5]] },
    kelelawar: { name: "Well Bat", hp: 11, atk: 3, armor: 0, tan: 9, xp: 5, row: "back", ranged: true, swarm: true, gold: [2, 5], drops: [["tulang", 0.25], ["lemak", 0.3]] },
    ularsumur: { name: "Gutter Adder", hp: 16, atk: 4, armor: 0, tan: 7, xp: 7, row: "front", poisonHit: true, gold: [2, 6], drops: [["sisik", 0.5], ["taring", 0.2]] },
    lintah:   { name: "Harbor Leech", hp: 21, atk: 4, armor: 0, tan: 3, xp: 7, row: "front", drain: true, gold: [2, 6], drops: [["lemak", 0.5], ["herba", 0.2]] },
    buayakabut: { name: "Fog Gator", hp: 40, atk: 7, armor: 3, tan: 2, xp: 14, row: "front", stunHit: 0.25, gold: [5, 12], drops: [["sisik", 0.6], ["bijih", 0.3], ["taring", 0.3]] },
    tenggelam: { name: "Drowned Shroud", hp: 34, atk: 6, armor: 1, tan: 2, xp: 12, row: "front", regen: 3, gold: [4, 10], drops: [["tulang", 0.5], ["rompitulang", 0.06], ["mantellilin", 0.08]] },
    syahbandar: { name: "Drowned Harbormaster", hp: 85, atk: 10, armor: 3, tan: 4, xp: 38, row: "front", elite: true, aoe: 4, stunHit: 0.3, gold: [18, 30], drops: [["permata", 0.8], ["golok", 0.4], ["tanduk", 0.5]] },
    penelan:  { name: "The Swallower", hp: 180, atk: 10, armor: 2, tan: 4, xp: 100, row: "front", boss: true, aoe: 2, gold: [80, 80], drops: [["permata", 1], ["tanduk", 1]] }
  },
  // lab-only female bandit variant (in-game bandits pick male/female at spawn)
  groups: {
    1: [["tikus", "tikus"], ["tikus", "tikus", "tikus"], ["kepiting", "tikus"], ["belut", "tikus"], ["kepiting", "belut"], ["kelelawar", "kelelawar", "tikus"], ["ularsumur", "tikus"], ["lintah", "belut"]],
    2: [["kepala", "tikus", "tikus"], ["apirawa", "apirawa"], ["tumbal", "belut"], ["kepiting", "kepala"], ["tumbal", "apirawa", "tikus"], ["buayakabut", "tikus"], ["ularsumur", "kepala"], ["tenggelam", "belut"], ["kelelawar", "kelelawar", "lintah"]],
    3: [["tumbal", "tumbal", "kepala"], ["apirawa", "kepiting", "belut"], ["kepala", "kepala", "tumbal"], ["tumbal", "apirawa", "apirawa", "belut"], ["buayakabut", "tenggelam"], ["tenggelam", "kepala", "ularsumur"], ["buayakabut", "ularsumur", "kelelawar"]]
  },
  elites: [["buto"], ["ibukabut", "tikus"], ["buto", "belut"], ["syahbandar", "kelelawar", "kelelawar"]],
  floorScale: 0.4, nightScale: 0.2, weekScale: 0.3, goldMult: 1.8,
  xpPerLevel: 10, ransomWeekRise: 0.75, originOffersPerWeek: 2,

  nodeTypes: {
    start:    { name: "Floor Mouth", icon: "◉", color: "#8a8070" },
    battle:   { name: "Battle", icon: "⚔", color: "#a05040", w: 35 },
    elite:    { name: "Elite Battle", icon: "☠", color: "#c03030", w: 8 },
    loot:     { name: "Scattered Loot", icon: "✧", color: "#c0a050", w: 12 },
    chest:    { name: "Treasure Chest", icon: "▣", color: "#c08030", w: 10 },
    event:    { name: "Event", icon: "❖", color: "#7080b0", w: 12 },
    merchant: { name: "Wandering Merchant", icon: "⚖", color: "#60a080", w: 6 },
    safe:     { name: "Safe Spot", icon: "⌂", color: "#80b080", w: 7 },
    resource: { name: "Resource Spot", icon: "❦", color: "#70a060", w: 10 },
    exit:     { name: "Way Home", icon: "⇧", color: "#d0c080" },
    stairs:   { name: "Stairs Down", icon: "⇩", color: "#b0b0d0" },
    boss:     { name: "The Swallower's Lair", icon: "✺", color: "#e04040" }
  },
  map: { layers: 6, minPer: 2, maxPer: 3, floors: 10 },

  rarity: {
    names: ["Common", "Uncommon", "Rare"], colors: ["#e8e8e8", "#5ad070", "#5a9aff"],
    wBonus: [0, 1, 3], aBonus: [0, 1, 2], priceMul: [1, 1.6, 3],
    uncommon: [0.22, 0.30, 0.38, 0.42], rare: [0.02, 0.06, 0.12, 0.18], // chance by tier 1..4 (elite = tier+1)
  },
  loot: {
    1: [["herba", 3], ["bijih", 2], ["tulang", 2], ["roti", 2], ["air", 1], ["ramuan", 2], ["kayu", 2], ["belati", 1], ["cumi", 1], ["garam", 1], ["kerambit", 1], ["busurbuluh", 1], ["tongkatapung", 1], ["kerudung", 1]],
    2: [["herba", 2], ["bijih", 3], ["sisik", 2], ["ramuan", 2], ["mana", 2], ["bom", 1], ["pedang", 1], ["busur", 1], ["rompi", 1], ["ikan", 2], ["asap", 1], ["garam", 1], ["minyak", 1], ["parang", 1], ["keris", 1], ["mantellilin", 1], ["kerudung", 1], ["kerambit", 1]],
    3: [["bijih", 2], ["taring", 2], ["permata", 1], ["ramuan", 2], ["bom", 2], ["tongkat", 1], ["zirah", 1], ["perisai", 1], ["cincin", 1], ["lentera", 1], ["gigihiu", 1], ["golok", 1], ["busurbesi", 1], ["tongkattulang", 1], ["palujangkar", 1], ["helmkerang", 1], ["mantellilin", 1]]
  },
  shop: ["roti", "ikan", "cumi", "air", "kayu", "ramuan", "mana", "stamina", "garam", "asap", "bom", "kemah", "pedang", "busur", "tongkat", "perisai", "rompi", "topi"],
  sellRate: 0.5, matSellRate: 1.0, merchantMarkup: 1.5,

  events: [
    { id: "pedagang", title: "Wounded merchant", text: "A merchant lies beside an overturned cart, his leg bleeding. \"Get me somewhere safe, Redeemer. I will pay.\"",
      choices: [
        { t: "Treat his wound (use 1 Healing Potion)", need: { item: "ramuan" }, out: { loseItem: "ramuan", gold: 30, rep: { ordo: 1 }, text: "He thanks you, presses 30 coins into your hand, and limps away." } },
        { t: "Your Enchanter tends him without a potion", need: { cls: "penyembuh" }, tag: "Enchanter", out: { gold: 30, item: "herba", text: "Your Enchanter hums while binding the wound. He gives you 30 coins and a bundle of herbs." } },
        { t: "Ignore him", out: { text: "You step past him. His moaning follows you to the next bend." } },
        { t: "Rob the cart", out: { battle: ["penyamun", "penyamun"], rep: { ordo: -2 }, text: "Two hired guards step out from behind the cart." } }
      ] },
    { id: "altar", title: "Altar of crossed candles", text: "Black candles burn on a small altar though no one lit them. Order script is carved into the stone.",
      choices: [
        { t: "Read the inscription (Irene)", need: { origin: "seren" }, tag: "Irene", out: { reveal: true, text: "Irene reads the map hidden inside the prayer. The whole floor is revealed." } },
        { t: "Offer blood (healthiest member -8 HP, +25 coins)", out: { hurtStrong: 8, gold: 25, text: "The candles flicker. Old coins roll out of a crack in the altar." } },
        { t: "Leave it", out: { text: "You touch nothing. The candles go out on their own as you leave." } }
      ] },
    { id: "bisikan", title: "Whispers in the fog", text: "A soft voice calls each of your names from inside the fog. It offers a shortcut.",
      choices: [
        { t: "Refuse firmly (Charm check)", check: { stat: "pes", dc: 4 }, out: { xp: 10, text: "The fog recedes. Refusing it leaves you stronger." }, fail: { hurtAll: 5, text: "The fog laughs and scratches your skin before it leaves." } },
        { t: "Follow the voice", out: { skipSeg: -1, battle: ["kepala"], text: "The shortcut ends in a creature's nest." } },
        { t: "Cover your ears and move on", out: { text: "You walk on with your heads down. Nothing happens." } }
      ] },
    { id: "mayat", title: "A failed delver", text: "A guild delver's skeleton leans against the wall, pack still intact. The contract badge has rusted.",
      choices: [
        { t: "Search the pack", out: { loot: 3, text: "Some of it is still usable." } },
        { t: "Give a proper burial (1 hour)", out: { seg: 1, xp: 8, trait: "nighteyes", text: "You cover the bones with stones. Somehow your steps feel lighter." } }
      ] },
    { id: "akolit", title: "Lost acolyte", text: "A young acolyte of the Candle Order sits in the fog, clutching a bundle of seal candles. \"I lost the others. Please, the chapel must get these.\"",
      choices: [
        { t: "Escort her to the stairs (1 hour)", out: { seg: 1, rep: { ordo: 3 }, item: "ramuan", text: "She reaches the stairs alive and presses a potion into your hands. The Order will hear of this." } },
        { t: "Help her carry the candles and learn how they're made (1 hour)", out: { seg: 1, rep: { ordo: 1 }, teach: "alkemis", text: "On the way she explains wax, tallow and the Order's blessing. One of yours listens closely: a new trade, free." } },
        { t: "Ignore her", out: { text: "You leave her to the fog." } },
        { t: "Take the candles from her", out: { gold: 25, rep: { ordo: -4 }, stolen: true, text: "She does not fight. The candles fetch 25 coins, but word of it will reach the chapel." } }
      ] },
    { id: "simpanan", title: "Smuggler's cache", text: "Three crates hide behind a false wall, marked with the sign of the Alley Network.",
      choices: [
        { t: "Leave 10 coins as a toll", need: { gold: 10 }, out: { gold: -10, rep: { lorong: 2 }, text: "Someone will find your coins and remember the courtesy." } },
        { t: "Take the crates", out: { stolenLoot: 3, rep: { lorong: -4 }, text: "The goods are good. The Network keeps a list of names like yours." } },
        { t: "Report it to the Order (1 hour)", out: { seg: 1, rep: { ordo: 3, lorong: -3 }, text: "The Order thanks you. The Network learns who talked." } }
      ] },
    { id: "keluarga", title: "An offering's mother", text: "A woman calls a name down into the dark. Her son was renewed for no one. She asks if you saw him below.",
      choices: [
        { t: "Share your food with her", need: { item: "roti" }, out: { loseItem: "roti", rep: { lorong: 2 }, trait: "grudge", text: "She eats in silence, then tells you who in the Network would help someone like you. Something hardens in one of your party." } },
        { t: "Tell her the truth gently (Charm check)", check: { stat: "pes", dc: 4 }, out: { xp: 10, rep: { lorong: 1 }, text: "She cries, then thanks you for not lying." }, fail: { text: "Your words come out wrong. She turns away." } },
        { t: "Report her to the Order for trespassing", out: { gold: 15, rep: { ordo: 2, lorong: -3 }, text: "The Order pays 15 coins for the information. She is led away." } }
      ] },
    { id: "tungku", title: "Candle-maker's kiln", text: "A kiln of the Candle Order renders something pale in a great pot. The smell is not wax.",
      choices: [
        { t: "Sell them a Monster Bone", need: { item: "tulang" }, out: { loseItem: "tulang", gold: 20, rep: { ordo: 1 }, text: "The candle-maker pays 20 coins and does not meet your eyes." } },
        { t: "Your Thief sabotages the kiln", need: { prof: "pencuri" }, tag: "Thief", out: { rep: { lorong: 3, ordo: -3 }, text: "The fire dies. Somewhere in the Alley Network, someone smiles." } },
        { t: "Look into the pot (Intellect check)", check: { stat: "kec", dc: 4 }, out: { trait: "fogtouched", xp: 8, text: "You understand what the seal candles are made of. The knowledge leaves a mark." }, fail: { hurtAll: 3, text: "The fumes burn your eyes and throats." } }
      ] },
    { id: "penyamun2", title: "A begging bandit", text: "A bandit lies against the wall with a broken leg. \"Mercy. I only robbed because the contracts took my brothers.\"",
      choices: [
        { t: "Treat him (use 1 Healing Potion)", need: { item: "ramuan" }, out: { loseItem: "ramuan", rep: { lorong: 2 }, item: "alatcuri", text: "He gives you his lockpicks. \"Tell the Den that Sarip sent you.\"" } },
        { t: "Splint his leg and ask him to teach you (1 hour)", out: { seg: 1, rep: { lorong: 1 }, teach: "pencuri", text: "Sarip talks while you work: locks, pockets, which guards look away. Someone in the party learns the Thief's trade." } },
        { t: "Take his purse", out: { gold: 12, rep: { lorong: -1 }, text: "12 coins. He curses you weakly." } },
        { t: "Finish him", out: { battle: ["penyamun", "penyamun"], text: "His friends were waiting in the dark." } }
      ] },
    { id: "kuil", title: "Drowned shrine", text: "A half-flooded shrine. The water is warm and clear, and offerings glint at the bottom.",
      choices: [
        { t: "Your Priest blesses the water", need: { branch: "priest" }, tag: "Priest", out: { healAll: 1, trait: "steady", text: "Everyone drinks. Wounds close, and your Priest's hands stop trembling." } },
        { t: "Pray at the shrine (Charm check)", check: { stat: "pes", dc: 4 }, out: { xp: 12, healAll: 0.3, text: "The water stills. You feel rested." }, fail: { hurtAll: 4, text: "Something in the water bites." } },
        { t: "Dive for the offerings", out: { gold: 30, rep: { ordo: -2 }, text: "30 coins in old money. The Order would not approve." } }
      ] },
    { id: "batuk", title: "Fog-sick delvers", text: "Two guild delvers cough grey fog. One of them grips your sleeve. \"Anything. Please.\"",
      choices: [
        { t: "Your Alchemist brews a remedy (1 Fog Herb)", need: { prof: "alkemis", item: "herba" }, tag: "Alchemist", out: { loseItem: "herba", gold: 25, rep: { ordo: 2 }, trait: "haggler", text: "The remedy works. They pay 25 coins and teach you how guild buyers think." } },
        { t: "Give them a Healing Potion", need: { item: "ramuan" }, out: { loseItem: "ramuan", gold: 15, rep: { ordo: 1 }, text: "It buys them time. They give you 15 coins." } },
        { t: "Keep your distance", out: { text: "You leave them coughing." } }
      ] },
    { id: "gila", title: "The laughing prisoner", text: "A prisoner chained to the wall laughs at nothing. \"They renewed me seven times! The Well likes me!\" A rusted key hangs from his belt.",
      choices: [
        { t: "Calm him and ask about the Well (Charm check)", check: { stat: "pes", dc: 4 }, out: { reveal: true, xp: 8, text: "He quiets, then draws the whole floor in the dust with a fingernail. He is still laughing when you leave." }, fail: { hurtStrong: 6, text: "He lunges and bites before the chain pulls him back." } },
        { t: "Take the key and his coin pouch", out: { gold: 14, rep: { ordo: -1 }, text: "He doesn't stop you. He doesn't stop laughing either." } },
        { t: "Leave him", out: { text: "His laughter follows you a long way down the tunnel." } }
      ] },
    { id: "kurungan", title: "The hanging cage", text: "A rusted cage hangs over the pit. Something small with too many eyes watches you from inside. A key dangles on a hook just out of reach.",
      choices: [
        { t: "Pick the lock", need: { cls: "pemburu" }, tag: "Rogue", out: { item: "mata", text: "The creature slips out and is gone. On the cage floor it leaves a glass eye, still warm." } },
        { t: "Feed it (give 1 Salted Fish)", need: { item: "ikan" }, out: { loseItem: "ikan", trait: "fogtouched", text: "It eats from a bare hand, then stares into the feeder's eyes. Something of the fog stays behind." } },
        { t: "Cut the rope and let it fall", out: { battle: ["kepala"], text: "The cage hits the floor and breaks. What crawls out is much bigger than what went in." } },
        { t: "Leave it", out: { text: "The eyes follow you until the fog closes." } }
      ] },
    { id: "tabib", title: "The herb-woman's camp", text: "An old herb-woman has set up her jars on a dry ledge. \"Coins for cures, dear. The Well sends me plenty of customers.\"",
      choices: [
        { t: "Pay for treatment (20 coins, heal everyone 50%)", need: { gold: 20 }, out: { gold: -20, healAll: 0.5, text: "Her poultices sting and smell of river mud. They work." } },
        { t: "Trade 1 Herb Bundle for a Healing Potion", need: { item: "herba" }, out: { loseItem: "herba", item: "ramuan", text: "She sniffs the herbs, nods, and hands over a stoppered bottle." } },
        { t: "Ask her to teach you (15 coins, learn Alchemist)", need: { gold: 15 }, out: { gold: -15, teach: "alkemis", text: "She shows one of you how to grind, steep and strain. \"Don't drink your mistakes.\"" } },
        { t: "Move on", out: { text: "\"Come back hurt,\" she calls after you." } }
      ] },
    { id: "gadis", title: "The girl in the fog", text: "A girl of about fifteen crouches in a crack in the wall, an offering's candle still clutched in both hands. \"They said the Well would only take what it needed. It didn't take me. Please don't leave me here.\"",
      choices: [
        { t: "Lead her back to the Floor Mouth (1 hour)", out: { seg: 1, rep: { lorong: 2, ordo: -1 }, xp: 10, text: "You walk her up through the fog. At the mouth an Alley Network runner takes her hand and nods at you. The Candle Order will hear of it." } },
        { t: "Give her food and point the way (1 food)", need: { item: "roti" }, out: { loseItem: "roti", rep: { lorong: 1 }, text: "She eats half and saves the rest. You watch her candle until the fog swallows it." } },
        { t: "Hand her back to the Order's watchmen", out: { gold: 20, rep: { ordo: 2, lorong: -2 }, text: "The watchmen pay you twenty coins. She does not scream. That is the worst part." } },
        { t: "Leave her", out: { text: "Her candle is still lit when you look back. Then it isn't." } }
      ] },
    { id: "ratri", floor: 2, unique: true, title: "The rejected offering", text: "A nun is tied to a wooden post at the edge of a pit. Her white veil is filthy, her eyes calm. \"The Well refused me,\" she says. \"Untie me, and I will work for you.\"",
      choices: [
        { t: "Free her", out: { ratri: true, text: "Sister Gloria rubs her wrists. \"The seal candles are not made of wax,\" she whispers." } },
        { t: "Leave her", out: { text: "You walk away. She does not call out. She only watches." } }
      ] }
  ],

  // DRAFT texts (Claude drafts for the writer to rewrite)
  strangerNames: { m: ["Darto", "Joko", "Bayu", "Rangga", "Hasan", "Yusuf", "Karim", "Idris", "Omar", "Zaid", "Wei", "Jian", "Hao", "Liang", "Chen", "Ravi", "Arjun", "Dev", "Rohan", "Anil", "Tomas", "Diogo", "Joao", "Pedro", "Mateus", "Hendrik", "Pieter", "Willem", "Jan", "Kenji", "Taro", "Haru", "Ryo", "Sora", "Aziz", "Faisal", "Rashid", "Bilal", "Tariq", "Samuel", "Daniel", "Elias", "Mikael", "Luca", "Marco", "Stefan", "Viktor", "Andrei", "Nikolai", "Kofi", "Kwame", "Tunde", "Jamal", "Ismail", "Surya", "Wira", "Galih"], f: ["Sumi", "Inah", "Ratmi", "Lestari", "Ayu", "Wulan", "Dewi", "Sari", "Melati", "Kenanga", "Aisha", "Layla", "Fatima", "Zahra", "Mariam", "Noor", "Salma", "Yasmin", "Mei", "Lian", "Xiu", "Ling", "Yan", "Hua", "Priya", "Devi", "Anjali", "Lakshmi", "Meera", "Sita", "Maria", "Beatriz", "Ines", "Luisa", "Catarina", "Anneke", "Marijke", "Greet", "Saskia", "Hana", "Yuki", "Akemi", "Sakura", "Mio", "Elena", "Sofia", "Irina", "Katya", "Olga", "Anya", "Amara", "Nia", "Zuri", "Ayesha", "Dara", "Citra", "Laksmi", "Puspa"] },
  lastWordsRandom: [["I did not steal the bread. I only ate it.", "Funny, that is the part they hanged me for."], ["My mother thinks I went to sea.", "Let her keep thinking so."], ["Tell the fog I am not afraid.", "Tell it quickly. My knees disagree."], ["I counted every step on the stairs down.", "Four hundred and nine. Remember that."], ["I forgave the man who sold me.", "I did not forgive the one who bought me. No offense."], ["Is it deep? They say it has no bottom.", "Good. I never liked ends."], ["My daughter has my laugh.", "If you ever hear it, tell her where it came from."], ["It is only a long step.", "I have taken longer ones for worse reasons."], ["Plant something on my side of the wall.", "Anything. Even a weed."], ["I was a good cook once.", "Nobody ever asks about that part."], ["Somebody keep my boots.", "They are better than they look."], ["I am cold. That is all.", "Strange, I thought there would be more to say."], ["Do not pray over me.", "The candles never listened to anyone I knew."], ["I owed three people money.", "Now I owe the Well. At least it collects in full."], ["Say my name right: stress the second part.", "Nobody ever does."], ["I always wanted to see the other side of the sea.", "I suppose this counts as sideways."], ["I was not brave. I was only slow to run.", "Write that down instead."], ["Take my place in line, Redeemer.", "Then you will know what the line is for."], ["The sky is a nice color tonight.", "Funny what you notice."], ["Tell the next one it does not hurt.", "It does not. I am almost sure."]],
  pleas: { origin: {"dara": ["I scrubbed your table last night. Buy my debt and I will scrub the Ordo off my name.", "I copied one page too many. Let me read what is written at the bottom of the Well."], "arsa": ["Nine years at the gate. Let me stand at yours.", "I know what lives behind the Well's door. Take me, and I will keep it shut."], "laras": ["I have buried enough patients. Take me, and perhaps fewer people on your list.", "Bring me your wounded. I do not need to be paid, only used."], "bayu": ["I know every dock rat by name. I can slip where you cannot.", "Cheap, quick, forgettable. Everything you want in a thief."], "seren": ["I read the Order's seal-books. I know how they cheat. Take me.", "Ink and a clear head. Both are weapons down there."], "ratri": ["The Well refused me once. I would like to see why.", "I will not run, and I will not beg. But I will come."]}, random: ["Please, take me. I can carry anything and I do not eat much.", "I have been in these cells nine months. Anything is better than waiting for a lottery.", "I know the harbor tides. I can read the fog before it moves.", "Buy my contract and I will not waste a single coin of it.", "I was a sailor before they accused me. I know when a rope is about to break.", "I have a sister who thinks I am dead. Let me be useful first.", "They say the Well kills the slow. I am not slow.", "I will fight, carry, cook, bleed. Just not rot here.", "My hands shake, but not when it matters. Give me a chance.", "The guard owes me a favor, and he would rather see me go below than talk.", "I can read, and I can count, and I can run. Pick me.", "If I stay here, the Order draws my name. Down there, at least it is my choice.", "I know two songs that make people laugh even in the dark.", "I will pay you back in whatever the Well gives me.", "Do not look at the scars. Look at the fact that I am still standing.", "I was nobody out there. Down there, maybe I can be somebody's reason."] },
  // DRAFT last words for the offering scene: placeholders for the writer to rewrite in each character's voice.
  lastWords: {
    arsa:    ["I stood at the city gate for nine years, keeping people out.", "Never once asked what this Well keeps in."],
    laras:   ["Don't look away. I've held enough hands at the end to know it helps.", "Keep the herbs dry. Someone will need them."],
    dara:    ["I copied the wrong page. I would copy it again.", "Burn what I wrote, Redeemer. Or read it, if you dare."],
    bayu:    ["Tell the docks I finally went to sea.", "Just... the wrong way down."],
    seren:   ["Write it down, Redeemer. Someone has to keep a record of what this city feeds its Well.", "Use my handwriting. They'll know it's true."],
    ratri:   ["It refused me once.", "Let us see whether it has learned better manners."],
    tahanan: ["You never even asked where I was from.", "Remember my name. Nobody else will."]
  },
  offeringArt: { arsa: "treza", laras: "jina", bayu: "akira", seren: "irene", ratri: "gloria" }, // art keys tumbal-{name}-lead / tumbal-{name}-fall; generic prisoners use tumbal
  offeringItem: { dara: "her ink-stained shawl", arsa: "his worn headscarf", laras: "her herb pouch", bayu: "his lucky coin", seren: "her cracked glasses", ratri: "her crossed-candle pendant on its red cord" },
  tips: {
    town: { title: "Rawasenja, the harbor town", text: "This is your base between dives. Buy supplies at the <b>Market</b>, then go through the <b>Well Gate</b>. The board on the right shows what each member's contract will cost on the night of day 7." },
    explore: { title: "Into the Well", text: "Choose the next path in the <b>Path</b> panel on the right side of the screen. Each step costs 1 to 3 hours. Look for <b>Safe Spots</b> to rest, and head back to town before your contracts are billed." },
    battle: { title: "Your first fight", text: "Pick an action in the panel at the bottom right, then tap a highlighted enemy. Melee only reaches the front row; bows and spells reach the back. Knocked-out members get a <b>Deep Wound</b>. In battle, <b>Item</b> only uses the 2 Quick slots each member has readied." },
    loot: { title: "Spoils", text: "Drag items from the ground into a member's bag. Bags are grids, so shapes matter. <b>Take everything that fits</b> does it for you. Whatever stays on the ground is lost." },
    event: { title: "A stranger in the fog", text: "Events give you choices. Some need a class, a profession or an item, shown in brackets. Choices can change your standing with the Candle Order or the Alley Network." },
    camp: { title: "Camp", text: "A full rest heals the party and lets you swap skills and brew potions. Let two members <b>talk by the fire</b> for a little XP and to learn who they are." },
    hungry: { title: "Your party is hungry", text: "After 6 hours without a meal the party is <b>Hungry</b>, and after 4 hours without water <b>Thirsty</b>: stat penalties build up one stat at a time. Tap <b>Eat</b> or <b>Drink</b> in the panel: 1 item per member, no time spent. A full rest with food or the inn's supper also feeds everyone." },
    formation: { title: "Front row, back row", text: "Melee enemies strike your <b>front row</b>; archers and spells hit anyone; ambushers go for the back. Melee attacks from the back row are weak. Set rows with <b>Formation</b> here or at camp." },
    night: { title: "Night is falling", text: "From 18:00 to 06:00 it is night: enemies hit harder. After 18 hours awake the party grows Exhausted, one stat point per hour. Rest at a Safe Spot, or return to town and sleep." },
    contract: { title: "The bill is coming", text: "Contracts are billed at dusk. If you can't pay for a member, they are thrown into the Well. Sell salvage in town, or choose who to let go." },
    branch: { title: "Choose a path", text: "A member reached level 3. Open their character sheet (double-tap the portrait) and pick a <b>branch</b>: a passive and two new skills." }
  },
  text: {
    title: "Seven Dusks",
    subtitle: "Tujuh Senja · a roguelike party crawler of debts and offerings",
    premise: "Rawasenja stands at the edge of the Dusk Well. The Candle Order's seal holds for only seven dusks, and the Well must be fed an offering. You are the Redeemer: you buy indebted souls out of the Delvers' Guild, send them down for valuable salvage, and pay to renew their contracts every seven dusks. Whoever you don't pay for is thrown into the Well."
  }
};

window.DATA.mktWhy = {
  flood: [
    "A grain barge ran aground at the pier and spilled {c} across the docks. Everyone is dumping stock before it spoils.",
    "The Ordo Lilin cleared out a warehouse of {c} to pay for last week's candles. Prices are sagging.",
    "A smuggler's boat was seized, and the harbor guards are selling off its {c} cheap.",
    "Too many Well-runners came back with {c} this week. Merchants are tired of looking at it.",
    "A ship from the south unloaded {c} at half price, hoping to leave before the fog came in.",
    "Rumor says the {c} on offer is cursed. Nobody admits it, but buyers are staying away.",
    "An old trader died owing coin, and his heirs are dumping his {c} to settle the debt.",
    "The fog lifted for a day and a whole fleet unloaded {c} at once. Stalls are overflowing."
  ],
  demand: [
    "The Ordo Lilin is buying {c} for the coming ritual, and the price shows it.",
    "A sailor's wedding drained every stall of {c}. Sellers are charging whatever they like.",
    "Word spread that the Well is hungry for {c}. Everyone wants some before the next descent.",
    "A fever is going round the docks, and {c} is suddenly worth its weight in silver.",
    "A rich foreigner is asking about {c} at every stall, and prices rise with every question.",
    "The Guild raised its quota for {c}. The merchants must pay up, and so must you.",
    "The last shipment of {c} sank with its boat. What is left in Rawasenja is rare.",
    "A rumor says {c} keeps the fog away. People are stocking up, whether it is true or not."
  ],
  icon: { raw: "⛏", herb: "🌿", gem: "💎", treasure: "🏺", weapon: "⚔", armor: "🛡", helmet: "⛑", trinket: "📿", potion: "⚗", food: "🍞", water: "💧", util: "🔧" }
};
window.DATA.weaponCls = {
  belati: ["ksatria", "pemburu", "penyihir", "penyembuh"], kerambit: ["pemburu", "penyembuh"], keris: ["pemburu", "penyihir", "penyembuh"],
  pedang: ["ksatria", "penyembuh"], parang: ["ksatria", "pemburu"], golok: ["ksatria", "pemburu"],
  busur: ["pemburu"], busurbuluh: ["pemburu"], busurbesi: ["pemburu"],
  tongkat: ["penyihir", "penyembuh"], tongkatapung: ["penyihir", "penyembuh"], tongkattulang: ["penyihir", "penyembuh"],
  palujangkar: ["ksatria"], kapak: ["ksatria"]
};
window.DATA.rarPerk = {
  group: { belati: "blade", kerambit: "blade", keris: "blade", pedang: "blade", parang: "blade", golok: "blade", busur: "bow", busurbuluh: "bow", busurbesi: "bow", tongkat: "staff", tongkatapung: "staff", tongkattulang: "staff", palujangkar: "heavy", kapak: "heavy" },
  weapon: {
    1: { name: "Keen", crit: 5, text: "+5% crit chance" },
    2: { blade: { name: "Venomed", crit: 8, venom: 0.35, text: "+8% crit, 35% chance to poison the target" }, bow: { name: "Piercing", crit: 8, pierce: 3, text: "+8% crit, ignores 3 armor" }, staff: { name: "Siphon", crit: 8, mana: 1, text: "+8% crit, restores 1 Mana per hit" }, heavy: { name: "Crushing", crit: 8, stun: 0.25, text: "+8% crit, 25% chance to stun" } }
  },
  armor: { 1: { name: "Barbed", thorns: 1, text: "attackers take 1 damage when they hit the wearer" }, 2: { name: "Spiked", thorns: 3, text: "attackers take 3 damage when they hit the wearer" } }
};
window.DATA.links = { discord: "https://discord.gg/dr3sFH8bBA", bug: "https://discord.gg/c2kFC3UXbQ", hallOfFame: "https://gist.githubusercontent.com/digi16gidi-png/7679621bd3e1ff2806cbf89396c7d928/raw/hallOfFame.json" }; // paste the Discord invite URL in discord (bug falls back to it); buttons stay disabled while empty

window.DATA.hofBundled = {"updated":"2026-12-07","runs":[{"name":"ChatGPT BOT","background":"rempah","version":"v0.72","win":false,"floor":2,"days":10,"hours":226,"tumbal":3,"gold":165,"paid":61,"kills":14,"seed":892686672,"code":"DB528-AF1F9","title":"Fell at the Threshold","discord":"chatgpt-bot","date":"2026-12-07","party":[{"origin":"seren","cls":"penyihir","level":3}],"bot":true}]}; // offline fallback: artifact pages cannot fetch other hosts, so verified runs get bundled here by the build thread

// ---- Tavern (skeleton, v0.79): rumors, treats, lore events. All text is placeholder draft. ----
window.DATA.tavern = {
  name: "The Rusty Anchor",
  wait: [{ h: 1, c: 2 }, { h: 2, c: 4 }],
  rumorCost: 6, treatCost: 25,
  rumors: [
    "A dockhand swears the third floor of the Well hums at night, like a choir with its mouths sewn shut.",
    "Ordo candle-makers are buying every scrap of tallow. Nobody asks why the price of mutton fat doubled.",
    "The Lorong crews say a debt can be paid in rumors, if the rumor is bleak enough.",
    "Someone saw a prisoner walk out of the Well alone, last month. The guards deny it. The guards also deny drinking here.",
    "Fog rats nest in cold fire pits. If you must camp, bring a spark of your own.",
    "The old ferryman won't cross after dusk on the seventh day. He says the water 'comes to collect'.",
  ],
  events: [
    { id: "dara1", once: true, title: "A woman by the window",
      text: "A thin woman in a prison-grey shawl nurses a cup she clearly did not pay for. A guard dozes two tables away. She watches your party's candle-marked contracts without blinking. 'Redeemers,' she says softly. 'I was a copyist for the Ordo until I copied the wrong page.'",
      opts: [
        { label: "Buy her a drink (8c)", cost: 8, set: "dara", log: "Dara thanks you quietly. 'Ask the Redemption Board for me. Say the copyist sent you.' (Dara can now be redeemed, and appears in Pick Party on future runs.)", rep: ["lorong", 1] },
        { label: "Press her for what the page said", set: "dara", log: "She tells you a little, then stops herself. 'Redeem me and I will tell you the rest.'" },
        { label: "Leave her to the guard", log: "You walk out. The guard stirs and drags her back toward the Ordo cells." },
      ] },
  ],
};
