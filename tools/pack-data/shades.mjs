/**
 * In the Midst of Shades: a Genre Setup for Sanction (Paul Baldowski / Just Crunch Games, 2024).
 * Page references are to the Zine/PDF edition, version 1. Rules text is summarised.
 */
import { stableId, STATS, rollTable, page, esc, SUITS } from "../lib.mjs";

export const MODULE_ID = "sanction-shades";
const ASSETS = `modules/${MODULE_ID}/assets`;
const PHY = "physical", INT = "intellectual", SUP = "supernatural";
const COLOR = "#3b3f46";

/* -------------------------------------------- */
/*  Lifepath (p 6)                              */
/* -------------------------------------------- */

const entry = (table, min, name, abilities, description = "") => ({
  id: stableId(`shades/${table}/${name}`), name, min, max: min, description, abilities, resources: {}, hits: 0, gear: ""
});

const profession = [
  entry("profession", 1, "Antiquarian", ["Occult", "History", "Debate"]),
  entry("profession", 2, "Clergy", ["Begging", "Theology", "Gossip"]),
  entry("profession", 3, "Doctor", ["Medicine", "Science (type)", "Reassurance"]),
  entry("profession", 4, "Engineer", ["Mechanics", "Demolition", "Scavenging"]),
  entry("profession", 5, "Explorer", ["Science (Astronomy)", "Wilderness Survival", "Animal Handling"]),
  entry("profession", 6, "Gentry", ["Etiquette", "Sports (type)", "Eloquence"]),
  entry("profession", 7, "Journalist", ["Art (Writing)", "Research", "Duplicity"]),
  entry("profession", 8, "Military Officer", ["Militaria", "Tactics", "Intimidation"]),
  entry("profession", 9, "Bobby", ["Street Savvy", "Traversing", "Navigation (Urban)"], "A police officer."),
  entry("profession", 10, "File", ["Appraise", "Conceal", "Bluff"], "One adept in the art of fraud and roguish pursuits.")
];

const diversion = [
  entry("diversion", 1, "Invention", ["Devices", "Craft (Smithing)", "Art (Sketching)"]),
  entry("diversion", 2, "Bureaucracy", ["Accounting", "Ridicule", "Bargaining"]),
  entry("diversion", 3, "Mudlarking", ["Antiques", "Activity", "Scour"]),
  entry("diversion", 4, "Hospitality", ["Brewing", "Perform (Dance)", "Carousing"]),
  entry("diversion", 5, "Puzzling", ["Ciphers", "Recreation", "Signs"]),
  entry("diversion", 6, "Fencing", ["Forgery", "Infiltration", "Gammon"]),
  entry("diversion", 7, "Parties", ["Connoisseur", "Perform (Acting)", "Gambling"]),
  entry("diversion", 8, "Tradition", ["Natural History", "Craft (Handicraft)", "Folklore"]),
  entry("diversion", 9, "Cunning Ways", ["Remedies", "Foraging", "Animal Care"]),
  entry("diversion", 10, "Travel", ["Tracking", "Boating or Riding", "Navigation (Rural)"])
];

const awakening = [
  entry("awakening", 1, "Target of violent street crime", ["Danger Sense", "Surveillance"]),
  entry("awakening", 2, "Wrong place, wrong time, wrong whatchamacallit", ["Fortune Telling", "Prepared"]),
  entry("awakening", 3, "Inauspicious discovery of a murder weapon", ["History's Touch", "Phrenology"]),
  entry("awakening", 4, "Double-crossed searching for a valuable item", ["Essence Binding", "Sleight of Hand"]),
  entry("awakening", 5, "Calamitous lack of focus and awareness", ["Visions", "Signaling"]),
  entry("awakening", 6, "Arrogant indifference to an eerie warning", ["Visitation", "Provoke"]),
  entry("awakening", 7, "Ruinous case of mistaken identity", ["Warding", "Disguise"]),
  entry("awakening", 8, "Indelicate surgical intervention", ["Well-being", "Anatomy"]),
  entry("awakening", 9, "Unforeseen scare inducing disaster", ["Spirit", "Sneaking"]),
  entry("awakening", 10, "Betrayal by trusted family or friend", ["Temperament", "Ministration"])
];

/** The first Ability of each Awakening is supernatural: a character may hold only one (p 5). */
export const SUPERNATURAL = awakening.map(e => e.abilities[0]);

/** Abilities in Context (p 7). Abilities the book doesn't define are left blank. */
export const ABILITY_TEXT = {
  Activity: "Energetic pursuits, e.g. running, climbing, or swimming.",
  "Animal Care": "How to feed, groom and maintain animals.",
  "Animal Handling": "Engaging with and simple training of animals.",
  Antiques: "Assessing the age and origins of an item.",
  Appraise: "Estimating an item's value and authenticity.",
  Bargaining: "Reaching agreement on an outcome of common value to all parties involved.",
  Begging: "Exploiting the emotions of others to acquire something.",
  Carousing: "Altering the regard and disposition of others lubricated by the consumption of alcohol.",
  Ciphers: "Familiarity with the common practices of encoding and decoding hidden messages in text.",
  Conceal: "Knack for identifying a hideaway, without warning, into which an item or person might be stowed.",
  Connoisseur: "Knowledge of the age, vintage and source of a food or drink, like cheese or wine.",
  "Craft (Handicraft)": "Creating and mending with simple tools, like splitting a twig to make a peg or mending a hole in a sail.",
  "Craft (Smithing)": "Working with appropriate tools, time, heat and metal to create or repair items.",
  "Danger Sense": "Physical forewarning of hazard or attack.",
  Demolition: "Grasp of construction to support quick and safe destruction of something, with time and tools.",
  Devices: "Familiarity with the assembly of gadgets and fittings supporting repair or deactivation.",
  Duplicity: "Deceit achieved by convincing two different parties of two different things for long enough to take advantage.",
  Eloquence: "To convince or deceive someone through apt and powerful use of a common language.",
  "Essence Binding": "Uncanny pull toward a specific object with which you have previously had contact.",
  Etiquette: "Appreciation of the common behaviours associated with a given culture or social class.",
  "Fortune Telling": "Foreboding of a future event through a reading, e.g. Tarot cards, runes, palmistry, tea leaves.",
  Gammon: "Flair for deceiving and fooling others through masking of emotion or body movement. To manipulate and deceive.",
  Gossip: "Extracting varied and often opinionated information from casual conversation.",
  "History's Touch": "Perception of a singular key event from the past of an inanimate object after direct and lingering skin contact.",
  Medicine: "Use of drugs, tools and basic procedures to alleviate pain, invigorate, and cure simple ills.",
  Militaria: "Study of the conflicts, commanders, units, and weapons of modern and classical warfare.",
  Ministration: "Preaching to the better nature or judgement of folk.",
  "Natural History": "Knowledge and awareness of plant and animal life as a scientific discipline.",
  Occult: "Familiarity with the practises and paraphernalia used by secret societies, sects and folk magicians.",
  Phrenology: "Skill in the identification and measurement of cranial bumps as a prediction of physical and mental health.",
  Prepared: "Anticipation of key needs in the stowage of gear.",
  Recreation: "Familiarity with the rules and order of play for a variety of indoor and outdoor pastimes.",
  Remedies: "Gathering, preparation and application of natural curatives to treat ailments and afflictions.",
  Research: "Practice in using varied sources in the acquisition, catalogue and summary of information.",
  Ridicule: "Distraction or coercion through derisory language and mockery of a person or thing.",
  Scavenging: "Extraction of useful scraps or components from amid a mass of junk or rubbish.",
  "Science (Astronomy)": "Study of the heavenly bodies, both as theory and as a navigational aid.",
  "Science (type)": "Knowledge and application of one of the sciences (choose) common to the period.",
  Scour: "Approaching a search through the focused scanning of a small area for fine details.",
  Signs: "Familiarity with the practices of certain groups and guilds to communicate through abstract symbols and markings.",
  Signaling: "Sending and decoding coherent messages over great ranges.",
  Spirit: "Perception of the ethereal evidence, via auras, of possession, domination, geas or hexes.",
  "Street Savvy": "Shrewd awareness of the people and practices while working and living on the street.",
  Temperament: "Aura perception, alerting emotional imbalance or irregular behaviour.",
  Traversing: "Discipline in the fast and efficient movement between two points, without assistance or special equipment.",
  Visions: "Sensory attunement to perceive fragments of awareness about people or locations beyond natural range.",
  Visitation: "Communion with local spirits in casual conversation; otherworldly gossip.",
  Warding: "Establishing temporary concealment or diversion from the eavesdropping or awareness of a single otherworldly entity.",
  "Well-being": "Aura perception, alerting physical compromise or imbalance.",
  "Wilderness Survival": "Experience with camping, hiking and hunting."
};

/**
 * The Resource each Ability usually goes with. The book doesn't assign them: this is a suggestion for the roll dialog.
 * Social Abilities are left open, so the player picks the Resource that fits the moment.
 */
export const abilityResources = {
  ...Object.fromEntries(SUPERNATURAL.map(a => [a, SUP])),
  Activity: PHY, Traversing: PHY, "Sports (type)": PHY, Demolition: PHY, "Craft (Smithing)": PHY, "Craft (Handicraft)": PHY,
  Foraging: PHY, "Wilderness Survival": PHY, "Boating or Riding": PHY, "Sleight of Hand": PHY, Sneaking: PHY, Scavenging: PHY,
  "Perform (Dance)": PHY, Infiltration: PHY,
  Occult: INT, History: INT, Theology: INT, Medicine: INT, "Science (type)": INT, Mechanics: INT, "Science (Astronomy)": INT,
  Research: INT, Militaria: INT, Tactics: INT, "Navigation (Urban)": INT, "Navigation (Rural)": INT, Appraise: INT, Devices: INT,
  Accounting: INT, Antiques: INT, Ciphers: INT, Signs: INT, Forgery: INT, Connoisseur: INT, "Natural History": INT, Folklore: INT,
  Remedies: INT, Tracking: INT, Phrenology: INT, Anatomy: INT, Scour: INT, Recreation: INT, "Art (Writing)": INT,
  "Art (Sketching)": INT, Signaling: INT, Brewing: INT, Prepared: INT, Surveillance: INT
};

/* -------------------------------------------- */
/*  Decorum (pp 9-11)                           */
/* -------------------------------------------- */

/** The core Reaction table (Core p 31), as the public sees a Blessed who slips. */
const REACTIONS = [
  { min: 1, max: 1, name: "Hostile", description: "No assault, but they treat the Character as a danger waiting to happen: they protect themselves and their loved ones, make distance, and may call the Police or rouse a mob." },
  { min: 2, max: 3, name: "Inhospitable", description: "Alarmed and unwelcoming. Word spreads; expect a Dismissive Behaviour." },
  { min: 4, max: 7, name: "Neutral", description: "Uneasy, but they keep it to themselves for now." },
  { min: 8, max: 9, name: "Amiable", description: "Puzzled, yet inclined to give the Character the benefit of the doubt." },
  { min: 10, max: 10, name: "Friendly", description: "Fascinated rather than frightened." }
];

const DECORUM_TEXT = "The outward appearance of activities that alarm others; not sanity. Everyone starts at D10. Roll it when the public sees a Character acting inexplicably, i.e. dealing with the dead. Success: they pass it off. Falter: the die Steps Down and the GM rolls a fresh Reaction for the witnesses with the die Decorum was before it Stepped Down. Below D4 is a lapse in Decorum: the Character is carted away for the safety of the public and misses the next adventure.";
const LAPSE_TEXT = "Record each lapse in Decorum. From the second lapse, roll 1d6: under your number of lapses to date and the stay becomes permanent. Recovery means time away from society, in a sanitarium or the depths of the countryside; it reboots public perception.";

/* -------------------------------------------- */
/*  Consequences                                */
/* -------------------------------------------- */

const c = (name, lethal, lingering, noHits, description = "") => ({ name, lethal, lingering, noHits, description });
const consequences = [
  c("Bleeding", true, false, false, ""),
  c("Bruised", true, false, false, ""),
  c("Bloody", true, false, false, ""),
  c("Crushed", true, true, false, "Lingers until treated properly."),
  c("Burnt", true, false, false, ""),
  c("Choking", true, false, false, "Strangled, smothered or swallowed."),
  c("Internal Bleeding", true, true, false, "Lingers until treated properly."),
  c("Seizure", true, false, false, ""),
  c("Swine Flu", true, true, false, "Fever, lethargy and ulcers from a Sewer Pig's bite. Step Down Physical Challenges until cured."),
  c("Melancholy", false, true, false, "Heartsick and weak after a brush with The Beloved."),
  c("Unsteady", false, false, false, "Non-lethal."),
  c("Dazed", false, false, false, "Non-lethal."),
  c("Restrained", false, false, false, "Non-lethal."),
  c("Knocked Prone", false, false, true, "A Moment to get back up ends it.")
];

/* -------------------------------------------- */
/*  Genre                                       */
/* -------------------------------------------- */

const PITCH = "<p>London, 1840. An age of reason, and nobody believes in ghosts. Yet something has thrown a switch in the ether: the dead no longer move on. They linger in gathering hordes, crowding the gas-lit streets, unseen by all but the Blessed, those whom a brush with death left possessed of the Vision.</p><p>Restless spirits and terrified mortals call on you to set things right. To everyone else you look like you are talking to yourself, chasing the invisible and brawling with thin air. Keep your Decorum, mind your Ha'penny, and learn each Horror's Method before it learns yours.</p>";

export const shadesGenre = {
  _id: stableId("genre/shades"),
  name: "In the Midst of Shades",
  type: "genre",
  img: `${ASSETS}/shades-cover-thumb.webp`,
  system: {
    identity: {
      pitch: PITCH,
      cover: `${ASSETS}/shades-cover.webp`,
      landing: `${ASSETS}/shades-landing.webp`,
      colors: { primary: COLOR, accent: "#bcd0d4", ink: "#1f1d1c", paper: "#f4f2ee" },
      terms: {
        character: "Character", characters: "The Blessed", gm: "GM", ability: "Ability", abilities: "Abilities",
        gear: "Equipment", hits: "Hits", consequences: "Consequences", party: "Party", lifepath: "Lifepath"
      }
    },
    resources: [
      { key: PHY, label: "Physical", abbr: "PHY", description: "Concerns of the body: force, endurance, coordination, speed, shrugging off toxins and sickness." },
      { key: INT, label: "Intellectual", abbr: "INT", description: "Structured knowledge, clarity of thought, memory, cause and effect, lore and puzzles." },
      { key: SUP, label: "Supernatural", abbr: "SUP", description: "Attunement with the otherness that has surrounded and permeated the world since the change, reaching beyond the Willpower of the core game." }
    ],
    creation: { method: "points", baseStep: 0, points: 3, maxStep: 3, resourceTable: "", abilityPicks: 3, allowRandom: true },
    harm: {
      hits: 3, hitsCap: 2, resistance: true, falterConsequence: "",
      consequences,
      hitResolution: { formula: "1d8", rows: [
        { min: 1, max: 2, suit: "hearts", action: "Back Off", effect: "Make Distance" },
        { min: 3, max: 4, suit: "clubs", action: "Jab", effect: "Bruised" },
        { min: 5, max: 6, suit: "diamonds", action: "Graze", effect: "Bloody" },
        { min: 7, max: 8, suit: "spades", action: "Strike", effect: "1 Hit" }
      ] }
    },
    lifepath: {
      tables: [
        { key: "profession", label: "Profession", suit: "clubs", formula: "1d10", description: "What the Character did to earn a living before they experienced their first ghost.", entries: profession },
        { key: "diversion", label: "Diversion", suit: "hearts", formula: "1d10", description: "An off-the-clock pursuit, often for more money, respect, or a wider social network.", entries: diversion },
        { key: "awakening", label: "Awakening", suit: "spades", formula: "1d10", description: "The near death experience that rattled the Character's soul and gave them the Vision. Its first Ability is supernatural.", entries: awakening }
      ],
      abilityResources,
      restricted: { label: "Supernatural", max: 1, abilities: SUPERNATURAL }
    },
    elements: [
      {
        key: "decorum", label: "Decorum", type: "trackDie", scope: "character",
        description: DECORUM_TEXT,
        start: 0, min: 0, max: 0, refresh: "none", step: 3, target: 3, targetCounter: "", recastFalter: false, abilityGate: "", usesPerSession: 0,
        formula: "1@die", thresholds: [], outcomes: REACTIONS, pairs: [], pairTarget: 4, pairReset: 3,
        exhaustCounter: "lapses", exhaustCheck: "1d6",
        exhaustNote: "The stay becomes permanent: no effort will recover the Character's reputation, and they slip out of view for good."
      },
      {
        key: "lapses", label: "Lapses in Decorum", type: "counter", scope: "character",
        description: LAPSE_TEXT,
        start: 0, min: 0, max: 0, refresh: "none", step: 0, target: 3, targetCounter: "", recastFalter: false, abilityGate: "", usesPerSession: 0,
        formula: "", thresholds: [], outcomes: [], pairs: [], pairTarget: 4, pairReset: 3, exhaustCounter: "", exhaustCheck: "", exhaustNote: ""
      }
    ],
    gear: { tableKey: "", tables: [], common: "" },
    advancement: { name: "Experience", abbr: "EP", award: 1, abilityCost: 3, resourceCost: 5, hitsMultiplier: 1, fortuneCost: 1, fortuneAmount: 2 },
    fortune: { enabled: true, name: "Ha'penny", mode: "tally", tally: 2, max: 0, refresh: "adventure" },
    hazards: "<p>Poisons, toxins and disease follow the core rules (Core pp 38-39). Cholera is endemic in 1840s London.</p>"
  },
  flags: { sanction: { genreId: "shades" } },
  _stats: STATS
};

/* -------------------------------------------- */
/*  Items: Abilities                            */
/* -------------------------------------------- */

const FOLDER = {
  abilities: stableId("shades/folder/abilities"),
  supernatural: stableId("shades/folder/supernatural")
};

const allEntries = [...profession, ...diversion, ...awakening];
export const shadesAbilities = allEntries.flatMap(e => e.abilities.map(a => {
  const sup = SUPERNATURAL.includes(a);
  const text = ABILITY_TEXT[a] ? `<p>${esc(ABILITY_TEXT[a])}</p>` : "";
  return {
    _id: stableId(`shades/ability/${a}`),
    name: a,
    type: "ability",
    img: sup ? "icons/svg/eye.svg" : "icons/svg/aura.svg",
    system: {
      resource: abilityResources[a] ?? "",
      negative: false,
      source: e.name,
      description: `${text}${sup ? "<p><em>Supernatural.</em> A Character can hold only one supernatural Ability.</p>" : ""}`
    },
    folder: sup ? FOLDER.supernatural : FOLDER.abilities,
    _stats: STATS
  };
}));

export const shadesItemFolders = [
  { _id: FOLDER.abilities, name: "Abilities", type: "Item", sorting: "a", color: COLOR, _stats: STATS },
  { _id: FOLDER.supernatural, name: "Supernatural Abilities", type: "Item", sorting: "a", color: "#5d6f75", _stats: STATS }
];

/* -------------------------------------------- */
/*  Menagerie (pp 20-24)                        */
/* -------------------------------------------- */

const hr = rows => ({ formula: "1d8", rows: rows.map(([min, max, suit, action, effect]) => ({ min, max, suit, action, effect })) });

function npc(name, img, { hits, potency, resistance, rating, attacks = 1, description, rows, specials, potencyNote = "", disposition }) {
  return {
    _id: stableId(`shades/npc/${name}`),
    name,
    type: "npc",
    img,
    system: {
      hits: { value: hits, max: hits },
      potency,
      potencyNote,
      resistance,
      rating,
      attacks,
      disposition: disposition ?? { reaction: "Hostile", attitude: "Overwhelm", manner: "Hustling" },
      hitResolution: hr(rows),
      description: `<p>${description}</p>`,
      specials: specials.map(([n, t]) => `<p><strong>${esc(n)}:</strong> ${t}</p>`).join(""),
      marks: ""
    },
    prototypeToken: { name, actorLink: false, disposition: -1, texture: { src: img } },
    items: [],
    _stats: STATS
  };
}

/** Resistance: -1 none, 0 D4, 1 D6, 2 D8. Potency: negative Steps Down the Character's roll. Rating from Hits (Core p 46). */
export const shadesNpcs = [
  npc("Sewer Pig", "icons/svg/pawprint.svg", {
    hits: 2, potency: 0, resistance: 0, rating: 1,
    description: "Monstrously large, black-furred hogs, as ravenous and ferocious as they are numerous.",
    rows: [
      [1, 2, "hearts", "Terrifying", "An ear-splitting squeal. Target makes an INTELLECTUAL Challenge, F: can move or take an action on their next turn, but not both."],
      [3, 4, "clubs", "Charge", "PHYSICAL Challenge, F: Knocked Prone."],
      [5, 6, "diamonds", "Hooked", "A tusk caught in the flesh. Target is Bleeding and unable to act until they make a successful PHYSICAL Challenge on their action, or choose to suffer 1 Hit."],
      [7, 8, "spades", "Gored", "1 Hit, Bleeding."]
    ],
    specials: [
      ["Mother!", "Each Moment, Take a Chance (1d4). F: a new Sewer Pig arrives. The brood fight with increased ferocity: Potency +1, and Hits +1 per additional Sewer Pig."],
      ["Swine Flu", "A PHYSICAL Challenge by anyone wounded. F: Swine Flu (fever, lethargy; ulcers). Step Down on PHYSICAL Challenges until cured."],
      ["Swim", "Excellent swimmers. Able to move and attack freely on both water and land."]
    ]
  }),
  npc("Spring-heeled", "icons/svg/cowled.svg", {
    hits: 3, potency: -1, resistance: 1, rating: 2,
    description: "A cloaked figure, reputed to have eyes like balls of fire and hands like icy claws, able to bound across rooftops. Cowled with a bear fur cloak lined with mail.",
    rows: [
      [1, 2, "hearts", "Distract", "Take a Chance: [1-2] Bleeding, [3-6] Make Distance."],
      [3, 4, "clubs", "Strangle", "Take a Chance: [1-3] Bleeding and Choking, [4-6] Choking."],
      [5, 6, "diamonds", "Shredder", "Take a Chance: [1-4] 1 Hit, [5-6] Bleeding."],
      [7, 8, "spades", "Iron Claw", "1 Hit. Take a Chance: [1-2] Bleeding, [3-6] no additional effect."]
    ],
    specials: [
      ["Urban Terror", "Spring-heeled have the benefit of rampant rumour and folklore. Any Challenge to track or trail a member of the cult suffers a double Step Down."],
      ["Expertise", "The Spring-heeled possess Traversing, Street Savvy and Navigation (Urban), negating the benefit for anyone who Challenges them with the same Abilities and leaving those without at a Step Down."],
      ["Wealth", "Drawn from nobility, the Spring-heeled sway NPCs to aid them with the gift of coin and cannot themselves be swayed with bribery."]
    ]
  }),
  npc("Swell-Mobster", "icons/svg/mystery-man.svg", {
    hits: 3, potency: 0, resistance: 0, rating: 2,
    description: "A well-dressed, silver-tongued low-life, common to the streets both day and night. Possessed of a disarming manner, dressed in stolen finery and jewellery.",
    disposition: { reaction: "Inhospitable", attitude: "Mislead", manner: "Calculating" },
    rows: [
      [1, 2, "hearts", "Back Off", "Be crafty, and not too bold. Make Distance."],
      [3, 4, "clubs", "Graze", "A swift slice with a razor-edged blade. Bleeding."],
      [5, 6, "diamonds", "Solid Strike", "Dead men never repent. 1 Hit."],
      [7, 8, "spades", "Telling Blow", "This is your share. 1 Hit; PHYSICAL Challenge, F: Knocked Prone."]
    ],
    specials: [
      ["Ill-favoured", "Once per conflict, reflect damage suffered or a negative outcome onto a target Character. A Stepped Down SUPERNATURAL Challenge avoids it, if they wish."],
      ["Followers", "Commands 3d6+6 Rating worth of followers as a gang, generally R1 Urchins and R2 Brutes. Useful to harass or intimidate."]
    ]
  }),
  npc("The Beloved", "icons/svg/angel.svg", {
    hits: 3, potency: -1, resistance: -1, rating: 2,
    description: "Spirits driven by the need to love and be loved. In undeath, as in life, their need often tears themselves and the object of their affection apart.",
    disposition: { reaction: "Neutral", attitude: "Question", manner: "Proportionate" },
    rows: [
      [1, 2, "hearts", "A Vision of Beauty", "A visitation of a loved one manifests. Make Distance."],
      [3, 4, "clubs", "Green Eyed Monster", "Target swallowed: Choking. PHYSICAL Challenge to avoid 1 Hit."],
      [5, 6, "diamonds", "Dearest Heart", "Painful aching of the heart: Internal Bleeding."],
      [7, 8, "spades", "Love Sick", "Overcome with weakness. 1 Hit; SUPERNATURAL Challenge, F: afflicted with Melancholy."]
    ],
    specials: [
      ["Possessed", "Takes over and inhabits a living soul, who acts out its melancholic needs in moments of exhaustion. A SUPERNATURAL Challenge resists the possession, and again each time The Beloved tries to influence the victim."],
      ["Bonded", "Establishes a soul bond so that any harm inflicted on The Beloved is reflected onto the bonded victim. A SUPERNATURAL Challenge resists the bond."],
      ["Enraptured", "The target cannot harm, or have harm enacted on, The Beloved. A SUPERNATURAL Challenge resists this allure."],
      ["Unnatural", "Immune to physical attacks, unless Ward (Lover's True Name). Resistance: n/a."]
    ]
  }),
  npc("Pall", "icons/svg/skull.svg", {
    hits: 5, potency: 0, resistance: 0, rating: 4,
    description: "A wretched, ragged, sickly-looking soul, yet embodying unspeakable strength of body and spirit. A deranged cad self-inflicting mortal torment to tap the Blessing.",
    rows: [
      [1, 2, "hearts", "Jump Scare", "Moves with erratic speed. Make Distance and make the target Unsteady."],
      [3, 4, "clubs", "Tooth and Nail", "Battles with bestial rage. Take a Chance: [1-2] 1 Hit, [3-4] Bleeding."],
      [5, 6, "diamonds", "Gesundheit", "Wrestles to overwhelm, breathing foul vapours. 1 Hit. PHYSICAL Challenge, F: Seizure; else Knocked Prone."],
      [7, 8, "spades", "Bless Your Heart", "Tears flesh, seeking to gouge out the target's vital organs. 2 Hits."]
    ],
    specials: [
      ["Fouled Flesh", "Palls saturate their bodies with poisons. Anyone suffering Bleeding or a Hit must make a one-off PHYSICAL Challenge against a lesser toxin (Core p 39)."],
      ["Fate Forged", "Gifted with foresight, a Pall targets a Character, who Falters on a 1-3 during the next conflict."]
    ]
  }),
  npc("Horror", "icons/svg/terror.svg", {
    hits: 8, potency: -2, resistance: 2, rating: 7, attacks: 2,
    description: "Entities named and motivated by sin and the drive of base instinct. Shifting and inhuman manifestations of the netherworld, filled with rage, hunger and malice.",
    rows: [
      [1, 2, "hearts", "Baleful Blast", "1 Hit. PHYSICAL Challenge, F: Unsteady and Seizure; else Knocked Prone."],
      [3, 4, "clubs", "Spectral Scuffle", "Thick ropes of silvery tendrils grapple and tear. 2 Hits."],
      [5, 6, "diamonds", "Soul Scrape", "Flesh, bone and spirit scream as one. 3 Hits."],
      [7, 8, "spades", "Spirit Rend", "Silvery tendrils play with the target like a rag doll. 2 Hits. Take a Chance: [1-2] Step Down the target's SUPERNATURAL Resource, [3-4] Unsteady."]
    ],
    specials: [
      ["Hard to Kill", "Reducing it to 0 Hits drives it away, but the Characters must apply the proper Method to defeat it, and even that might not end its existence for good. A Horror's Method has as many steps as its Specials on the Average Antagonist Table (3 at Rating 7)."],
      ["Absorb the Dead", "If a ghost \"dies\" at the hand of the Horror, it gains +1 Hits."],
      ["Insensate", "Usually immune to the weaknesses of the living, such as disease, poison, charm and drowning. The Method may mean it remains vulnerable to one."],
      ["Spread", "Counts as two opponents, and so has two attacks per Moment."]
    ]
  })
];

/* -------------------------------------------- */
/*  Tables                                      */
/* -------------------------------------------- */

const TF = {
  lifepath: stableId("shades/tfolder/lifepath"),
  decorum: stableId("shades/tfolder/decorum"),
  hooks: stableId("shades/tfolder/hooks"),
  method: stableId("shades/tfolder/method")
};
export const shadesTableFolders = [
  { _id: TF.lifepath, name: "Lifepath", type: "RollTable", sorting: "m", color: COLOR, sort: 100, _stats: STATS },
  { _id: TF.decorum, name: "Decorum", type: "RollTable", sorting: "m", color: COLOR, sort: 200, _stats: STATS },
  { _id: TF.hooks, name: "Random Hooks", type: "RollTable", sorting: "m", color: COLOR, sort: 300, _stats: STATS },
  { _id: TF.method, name: "The Method", type: "RollTable", sorting: "m", color: COLOR, sort: 400, _stats: STATS }
];

const rows = list => list.map((x, i) => ({ min: i + 1, max: i + 1, name: x }));
const inFolder = (folder, t) => ({ ...t, folder });

export const DISMISSIVE = [
  "Abused and chased by taunting children",
  "Declined invitations from regular social partners (cards, dancing, etc.)",
  "Refused entry to club, hotel, guild hall, bank or other establishment",
  "Declined attempt to book a meal, high tea or similar engagement",
  "Requested to vacate current lodgings on short notice",
  "Pestered by the Police to prove identity, warrant current activity, etc.",
  "Passed over in favour of others for trusted tasks or responsibilities",
  "Old debts called in and line of credit severely limited or frozen",
  "Shunned socially and physically avoided: \"Sent to Coventry\"",
  "Treated like a child or a helpless soul"
];

export const HOOKS = {
  Contact: ["Associate from old Profession", "Acquaintance or Family", "Ordinary Citizen", "Trader or Shopkeeper", "Criminal or Washed-Up Figure", "Nobility, Celebrity or Cultist"],
  Offers: ["A Favour", "An Object", "A Service", "A Place to Stay or Use", "Nothing but Thanks", "Money (1d6: 1, Little to 6, Plenty)"],
  Task: ["Escort", "Protect", "Find", "Observe", "Disperse", "Destroy"],
  Something: ["Art, Display; Artist", "Valuable, Delivery; Courier", "Crypt, Grave, Church; Minister", "Letter, Book, Library; Scholar", "Residence, Lodging; Family", "Shop, Vault, Store; Shopkeeper"],
  Where: ["Tavern or Coaching Inn", "Slums, Den or Workhouse", "Street corner or Sewer tunnel", "Shop, Storehouse or Guild Hall", "Residence, Shelter or Home Town", "Church or Grand Hall"],
  Dilemma: ["A conflicting goal or competition", "A lot of attention or bystanders", "Problem escalates significantly", "Contact arrested or incapacitated", "A self-serving agenda", "A half truth or intentional lie"]
};

export const METHOD = [
  { name: "Destroy", kickers: ["Keepsake", "Place", "Plant", "Remains"], text: "Something anchors the Horror here, and only deliberate disconnection breaks the link: getting rid of an object completely, like chopping down a tree or burning a skeleton, or disconnecting it, like sanctifying a desecrated church." },
  { name: "Ward", kickers: ["Name", "Sign", "Incantation", "Sound"], text: "Words have power. A true name, an inscribed sigil, a recited poem or a recreated argument might be enough, if events don't conspire to interrupt or drown out the ward." },
  { name: "Contest", kickers: ["Riddle", "Challenge", "Scholarly/Folklore", "Personal"], text: "The Characters must confound the Horror to best it, like casting rice before a vampire or out-riddling the Sphinx." },
  { name: "Resolution", kickers: ["Debt", "Bond", "Task", "Ownership"], text: "A contract or spit-and-handshake agreement remains outstanding or has fallen into a long-standing dispute." },
  { name: "Recover", kickers: ["Object", "Keepsake", "Contract", "Memory"], text: "Loss burdens; restoring it means an arduous search for a needle in a haystack: a gift, a reward, a picture or a lost pledge." },
  { name: "Disperse", kickers: ["Weapon", "Symbol", "Gift", "Element (choose)"], text: "The ritual needs an item that touches, strikes or is scattered over the target: their grave dirt, an upturned horseshoe, a special blade." }
];

const lpText = e => ({ name: e.name, description: `${e.description ? `${esc(e.description)}<br>` : ""}<em>${esc(e.abilities.join(", "))}</em>` });

export const shadesTables = [
  inFolder(TF.lifepath, rollTable("shades/table/profession", "Shades: Profession ♣", "1d10", profession, lpText, { description: "What the Character did before their first ghost (p 6)." })),
  inFolder(TF.lifepath, rollTable("shades/table/diversion", "Shades: Diversion ♥", "1d10", diversion, lpText, { description: "An off-the-clock pursuit (p 6)." })),
  inFolder(TF.lifepath, rollTable("shades/table/awakening", "Shades: Awakening ♠", "1d10", awakening, lpText, { description: "The near death experience. The first Ability is supernatural (p 6)." })),
  inFolder(TF.decorum, rollTable("shades/table/reaction", "Shades: Reaction to a Slip", "1d10", REACTIONS, r => ({ name: r.name, description: r.description }), { description: "Roll with the die Decorum was before it Stepped Down: from D10 to D8, roll 1d10 (p 9). Edit the formula to match." })),
  inFolder(TF.decorum, rollTable("shades/table/dismissive", "Shades: Dismissive Behaviour", "1d10", rows(DISMISSIVE), r => ({ name: r.name }), { description: "How old friends, associates and daily contacts treat a Character after a slip (p 10)." })),
  ...Object.entries(HOOKS).map(([k, list], i) => inFolder(TF.hooks, rollTable(`shades/table/hook/${k}`, `Shades: Hook ${i + 1}. ${k}`, "1d6", rows(list), r => ({ name: r.name }), { description: "Random Hooks (p 19): roll some or all, or choose." }))),
  inFolder(TF.method, rollTable("shades/table/method", "Shades: The Method", "1d6", METHOD.map((m, i) => ({ min: i + 1, max: i + 1, ...m })), m => ({
    name: m.name, description: `${esc(m.text)}<br><em>1d4: ${m.kickers.map((k, j) => `${j + 1}, ${k}`).join("; ")}</em>`
  }), { description: "How to banish a Horror for good (p 21). Roll once per step of the Method, then roll its kicker." })),
  ...METHOD.map(m => inFolder(TF.method, rollTable(`shades/table/method/${m.name}`, `Shades: The Method, ${m.name}`, "1d4", rows(m.kickers), r => ({ name: `${m.name}: ${r.name}` }), { description: m.text })))
];

/* -------------------------------------------- */
/*  Macros                                      */
/* -------------------------------------------- */

const tableUuid = seed => `Compendium.${MODULE_ID}.shades-tables.RollTable.${stableId(seed)}`;

const DECORUM_MACRO = `// Roll Decorum for every selected token's character (or your own character).
const genre = game.sanction.getGenre();
const el = genre.elements.find(e => e.key === "decorum");
if (!el) return ui.notifications.warn("The active genre has no Decorum. Make In the Midst of Shades active first.");
const actors = canvas.tokens?.controlled.map(t => t.actor).filter(a => a?.type === "character") ?? [];
if (!actors.length && game.user.character) actors.push(game.user.character);
if (!actors.length) return ui.notifications.warn("Select one or more character tokens.");
for (const actor of actors) {
  await game.sanction.rolls.rollTrackDie({ actor, element: el, step: actor.elementState(el).step, target: el.target, path: "system.elements.decorum.step" });
}`;

const HOOK_MACRO = `// Roll on every Random Hooks table (Shades p 19) and post the results together.
const ids = ${JSON.stringify(Object.keys(HOOKS).map(k => tableUuid(`shades/table/hook/${k}`)))};
const lines = [];
for (const uuid of ids) {
  const table = await fromUuid(uuid);
  if (!table) continue;
  const { results, roll } = await table.roll();
  const label = table.name.replace(/^Shades: Hook \\d+\\. /, "");
  lines.push(\`<li><strong>\${label}</strong> (\${roll.total}): \${results.map(r => r.name ?? r.text).join(", ")}</li>\`);
}
ChatMessage.create({ content: \`<h3>Random Hook</h3><ul>\${lines.join("")}</ul>\`, whisper: ChatMessage.getWhisperRecipients("GM") });`;

const METHOD_MACRO = `// Roll a Horror's Method (Shades p 21): one step per Special, each with its kicker.
const steps = Number(await foundry.applications.api.DialogV2.prompt({
  window: { title: "The Method" },
  content: '<div class="form-group"><label>Steps (the Horror\\'s Specials)</label><input type="number" name="n" value="3" min="1" max="6"></div>',
  ok: { callback: (e, b) => b.form.elements.n.value },
  rejectClose: false
}) || 0);
if (!steps) return;
const method = await fromUuid("${tableUuid("shades/table/method")}");
const kickers = ${JSON.stringify(Object.fromEntries(METHOD.map(m => [m.name, tableUuid(`shades/table/method/${m.name}`)])))};
const lines = [];
for (let i = 0; i < steps; i++) {
  const { results } = await method.roll();
  const name = results[0]?.name ?? results[0]?.text;
  const kicker = await fromUuid(kickers[name]);
  const k = kicker ? (await kicker.roll()).results[0] : null;
  lines.push(\`<li>\${k?.name ?? k?.text ?? name}</li>\`);
}
ChatMessage.create({ content: \`<h3>The Method</h3><ol>\${lines.join("")}</ol>\`, whisper: ChatMessage.getWhisperRecipients("GM") });`;

const macro = (name, img, command) => ({
  _id: stableId(`shades/macro/${name}`), name, type: "script", img, command, scope: "global", author: null, ownership: { default: 0 }, flags: {}, _stats: STATS
});

export const shadesMacros = [
  macro("Shades: Roll Decorum", "icons/svg/eye.svg", DECORUM_MACRO),
  macro("Shades: Random Hook", "icons/svg/book.svg", HOOK_MACRO),
  macro("Shades: The Method", "icons/svg/skull.svg", METHOD_MACRO)
];

/* -------------------------------------------- */
/*  Journals                                    */
/* -------------------------------------------- */

const GJ = "shades/journal/guide";
const AJ = "shades/journal/adventure";

function lifepathHTML() {
  let html = "<p>Pick or roll one entry on each table, then choose three of the eight Abilities they offer (p 5). Supernatural Abilities are marked <strong>✦</strong>: a Character can only ever hold one, whether chosen now or learned later with Experience. The creator enforces this.</p>";
  for (const t of shadesGenre.system.lifepath.tables) {
    html += `<h2>${SUITS[t.suit]} ${esc(t.label)} <small>${t.formula}</small></h2><p>${esc(t.description)}</p><table><thead><tr><th>${t.formula}</th><th>${esc(t.label)}</th><th>Abilities</th></tr></thead><tbody>`;
    for (const e of t.entries) {
      const abilities = e.abilities.map(a => (SUPERNATURAL.includes(a) ? `<strong>✦ ${esc(a)}</strong>` : esc(a))).join(", ");
      html += `<tr><td>${e.min}</td><td>${esc(e.name)}${e.description ? `<br><em>${esc(e.description)}</em>` : ""}</td><td>${abilities}</td></tr>`;
    }
    html += "</tbody></table>";
  }
  return html;
}

function abilitiesHTML() {
  const names = Object.keys(ABILITY_TEXT).sort();
  return `<p>Some Abilities, defined to set their scope (p 7). The others mean what they say.</p><dl>${names.map(n => `<dt>${SUPERNATURAL.includes(n) ? "✦ " : ""}${esc(n)}</dt><dd>${esc(ABILITY_TEXT[n])}</dd>`).join("")}</dl>`;
}

export const shadesJournal = [{
  _id: stableId(GJ),
  name: "In the Midst of Shades: Genre Guide",
  pages: [
    page(GJ, "In the Midst of Shades", `<img src="${ASSETS}/shades-cover.webp" alt="In the Midst of Shades" style="max-width:320px;float:right;margin:0 0 1em 1em">${PITCH}
<h2>Getting started</h2><ol>
<li>Make this genre active: the welcome dialog offers <em>Use In the Midst of Shades</em>, or import the Genre Setup from this module's compendium and press <em>Make active</em> in the Genre Builder.</li>
<li>Create characters. The creator rolls or picks Profession, Diversion and Awakening, lets you assign Resource Steps (D4 plus three Steps, none above D10), and enforces the one supernatural Ability.</li>
<li>Every Character starts with 3 Hits, Decorum D10, two Ha'penny, and whatever equipment suits their Profession.</li>
<li>Create a Party for the Moment tracker. Use the <em>Roll Decorum</em>, <em>Random Hook</em> and <em>The Method</em> macros from this module.</li></ol>
<h2>No fun in pedantry</h2><p>This is the Victorian world seen through modern-media eyes, not a history exam (p 3). Agree the tone with your players at Session Zero, including how much of the period's hardship to show. The rampant inequalities of social class persist; the real-world prejudices that would spoil the game do not.</p>`, 100000),
    page(GJ, "Characters and Lifepath", `<h2>Resources</h2><p>Physical and Intellectual match the core Physical and Mental. Supernatural is an attunement with the otherness that has permeated the world since the change, reaching beyond the core game's Willpower (p 5).</p>${lifepathHTML()}`, 200000),
    page(GJ, "Abilities in Context", abilitiesHTML(), 300000),
    page(GJ, "Ha'penny", `<p>Each Character starts every investigation with two Ha'penny, and can't recover spent ones until the next investigation, however many sessions it runs (p 8). Experience can buy two more, as with Fortune (Core p 45). The sheet tracks them as a tally, and a chat card's <em>Spend Ha'penny</em> button handles a re-roll.</p>
<ul><li><strong>Re-roll:</strong> any roll, including the GM's behind the screen or another player's.</li>
<li><strong>Special Gear:</strong> temporary, non-unique, non-supernatural, single-use equipment of low to moderate value; not treasure. It can be protection, like a shield or something to parry with, that prevents damage to the Character for a Moment (all enemy damage until their next Action).</li>
<li><strong>Hail a Patterer:</strong> call on a contact who deals in information. Ask the GM a question and get a complete and beneficial answer that moves the story on, played out as an exchange with the Patterer. A Patterer can be approached at any time, but only this spend guarantees accuracy.</li></ul>`, 400000),
    page(GJ, "Decorum", `<p>${esc(DECORUM_TEXT)}</p>
<h2>Maintaining Decorum</h2><p>Roll whenever the public witnesses a Character acting inexplicably: an argument, chase or fight with an invisible counterpart, a visible effect of the dead such as flying through the air, or knowledge only the dead could have (p 9). Roll it from the character sheet's Elements, or select tokens and use the <em>Roll Decorum</em> macro.</p>
<h2>Reacting to a slip</h2><p>On a Falter the chat card rolls a fresh Reaction with the die Decorum was before it Stepped Down (1d10 when it falls from D10 to D8, and so on), so positive reactions dwindle fast. That Reaction can spread to anyone who might have heard about the slip. A Hostile member of the public won't attack, but treats the Character as a threat waiting to happen: they protect themselves, make distance, and may call in the Police in London, a constable elsewhere, or an angry mob. The <em>Dismissive Behaviour</em> table suits old friends and daily contacts (p 10).</p>
<h2>A lapse in Decorum</h2><p>Falling below D4 is a monumental lapse: the public raises the alarm and the Character is carted away. Play a final emotive scene, then bring in another Character so the player isn't idle (p 10). The Character misses the next adventure, recovering in a sanitarium or the countryside.</p><p>${esc(LAPSE_TEXT)} The chat card adds the lapse to <em>Lapses in Decorum</em> and rolls the 1d6 for you. After recovery, set Decorum back to D10 on the sheet.</p>`, 500000),
    page(GJ, "Grey Victoriana", `<p>The 1840s: railways, industry and the growth of cities, alongside cholera, depression and Chartism (p 12). Telegraph lines follow only the railways; people walk, ride, take the omnibus or try new-fangled bicycles; streets are gas-lit and homes rely on candles. Policing outside London is old school.</p>
<h2>London</h2><p>A city on the cusp: workers flood in for poor day labour, single-family homes become sub-let warrens, effluent chokes the Thames, and narrow alleys knot together like a spider's web.</p>
<h2>The Grand Cemetery</h2><p>Non-denominational cemeteries spread through the 1830s. The pinnacle is the Grand Cemetery by Primrose Hill: 150 acres of Greek Revival design by Francis Goodwin, with snaking paths, gardens and a Parthenon-like chapel for half a million souls. Goodwin hoped it would solve the problem of the city's dead. He couldn't have been more wrong.</p>
<h2>Arcadian Burials and Cemeteries (ABC)</h2><p>ABC bankrolled the Grand Cemetery and keeps expanding, its grey-suited sales-folk as common as costermongers. Its cemeteries around London are scrupulously maintained, heavily secured, and all follow one carefully mapped design of paths, water courses and chapels.</p>
<h2>The Blessed and the Lost</h2><p>Patterns have power. The Grand Cemetery's layout seems to have flipped the pathways of the dead: they can no longer move on and have become the Lost, each handling the delay in their own way. Those who survived a brush with death gained the Vision. Many were broken by it or block it out with drink, faith or denial. A few learned to live in a world crowded with the dead, and to lie about the strange things others see them do.</p>
<h2>The Glove and the Heel</h2><p>Some Blessed turn their gifts to crime. Stanfield Peace, shoemaker and burglar, built The Glove, a network of London's worst offenders marked by crimson leather mitts. Henry de La Poer Beresford, the Mad Marquis of Waterford, became the focus of wealthy, wayward types who terrorise the streets in disguise: the Spring-heeled.</p>`, 600000),
    page(GJ, "Adventures", `<p>Usually a ghost with an issue, met directly or through an intermediary, needs investigating. Then a complication puts the Characters in danger or under too much public attention (p 17). They are the only ones who can do the job, and the job is never as simple as it looked.</p>
<h2>Elements of play</h2><table><thead><tr><th>Characters investigate for</th><th>Ghosts seek release from</th><th>The End</th></tr></thead><tbody>
<tr><td><strong>Understanding:</strong> they have gifts, but how and why?</td><td><strong>Restriction:</strong> forces seek to control them.</td><td><strong>Horrors turned:</strong> a running battle against the Horrors.</td></tr>
<tr><td><strong>The Greater Good:</strong> no reward but knowing they help.</td><td><strong>Torment:</strong> cults and horrors threaten annihilation.</td><td><strong>Wedge removed:</strong> shift the path back so the dead can depart.</td></tr>
<tr><td><strong>Release:</strong> only the Blessed seek an answer to the stigma of the Vision.</td><td><strong>Existence:</strong> transition to the afterlife.</td><td><strong>Pattern erased:</strong> find the cause, likely ending with the destruction of part or all of the Grand Cemetery.</td></tr>
</tbody></table><p>Characters do this for good reasons, not self-serving ones. Ghosts want out; Horrors want in, driven by sinful appetites that hint at Hell. Mortals exploit ghosts too. A campaign peels back layers: battling Horrors is the start, opposing the ABC eases the path back, and restoring the balance means disrupting the Grand Cemetery (p 18).</p>
<h2>Random Hooks</h2><p>Roll or choose from Contact, Offers, Task, Something, Where and Dilemma (p 19), or use the <em>Random Hook</em> macro. You don't need every table.</p>`, 700000),
    page(GJ, "Menagerie and The Method", `<p>Recycle creatures from the core book or other Genre Setups freely (p 20). Sum up mundane NPCs as a Rating on the Average Antagonist Table (Core p 47) with an Ability from the Lifepath that helps them: an Urchin R1 [Traversing], an ex-Soldier R2 [Intimidation]. For Police, use the Guard (Beat Cop) from the core Sample Threats.</p>
<h2>The Lost and the Damned</h2><p>Ghosts, the Lost, seek release. Rather than fight, understand what traps them: people, an immoral group, or a bond to an act, item or place. They can still move on once their goals or torments are resolved. The Damned are Horrors leaking into our world, and they won't go easily back into the box. The Blessed can hurt and be hurt by spirits, but should always ask, "Can we make progress another way?"</p>
<h2>The Method</h2><p>Horrors are end-of-level bosses (p 21). Reducing one to 0 Hits only drives it away. To defeat it the Characters must uncover its weaknesses and apply them, then reduce it to 0 Hits: this is the Method, found in old books, esoteric lore, folk tradition, scary stories, or by trial and error. A Horror has as many steps to its Method as it has Specials on the Average Antagonist Table. Roll on <em>The Method</em> and its kicker tables, or use the macro.</p><ul>${METHOD.map(m => `<li><strong>${m.name}</strong> (${m.kickers.join(", ")}): ${esc(m.text)}</li>`).join("")}</ul>
<p>The six Threats from the Menagerie are in this module's <em>Menagerie</em> compendium.</p>`, 800000)
  ],
  ownership: { default: 2 },
  _stats: STATS
}];

/** The introductory adventure (pp 25-36), outlined for the GM. */
export const shadesAdventure = [{
  _id: stableId(AJ),
  name: "The End of It (GM)",
  pages: [
    page(AJ, "Overview", `<p>An introductory investigation for one 3 to 4 hour session, set around Lombard Street and Fenchurch Street in the City of London (p 25).</p>
<p><strong>The dilemma:</strong> a Horror is feasting on lost souls near the church of All Hallows Staining, claiming them through the keepsakes their loved ones leave on their graves.</p>
<p><strong>The task:</strong> retrieve a lost fob watch from the Horror to save the soul of Jasper Morley.</p>
<p><strong>Deep background:</strong> the Horror seeped into the disused crypt beneath All Hallows Staining, a hideout of the swell mobster Whitestaff and his thieving orphans. Whatever they promised one another, Whitestaff's crew now steal keepsakes from local graves, and the Horror uses them to drag the trapped dead to their doom. The deceased moneylender Jasper Morley is next.</p>
<p><strong>Key locations:</strong> George and Vulture, George Yard (intro and outro); Morley &amp; Shaw, Lime Street; the Burial Ground, Fen Court; Church of All Hallows Staining, Star Alley. Each location gives the senses, the people and events, <em>Patter</em> (gossip from NPCs, not the Ha'penny spend) and <em>Next</em>.</p>`, 100000),
    page(AJ, "George and Vulture (Intro)", `<p>Robert Caraway, a weary clerk at Ezekiel Shaw's counting house on Lime Street, meets the Characters in a comfortable old tavern off Lombard Street and offers half his fee now, half on completion (p 26). His seven-year-old son Christopher fled the counting house in terror a month ago and suffers nightmares of being smothered.</p>
<p><strong>Patter:</strong> Shaw is feared and respected round the Royal Exchange and merciless to debtors; his partner Jasper Morley died two years ago and was the gentler of the two; people think Caraway a fool to stay.</p><p><strong>Next:</strong> Caraway offers to introduce them to Shaw the next morning.</p>`, 200000),
    page(AJ, "Morley & Shaw", `<p><strong>Part 1 (p 29):</strong> Shaw, sharp-featured and old-fashioned, lives upstairs and won't let strangers poke about. He opens up a little to anyone of apparent status. Mid-conversation he pats his waistcoat for a watch that isn't there. Debtors arrive at eight and he tires of questions.</p>
<p><strong>Patter:</strong> Shaw has hardened since Morley died; he pays Whitestaff, who has sway in the Saffron Hill rookeries, to lean on debtors; Whitestaff is pushing into the City.</p>
<p><strong>Next:</strong> Shaw's routine (newsheets, the Royal Exchange at midday, dinner at the Spread Eagle, then Morley's grave in Fen Court) leaves the office empty, and Caraway can get them in.</p>
<p><strong>Part 2 (p 30):</strong> cold, sparse and oddly empty of ghosts, unlike the crowded streets. Upstairs, reminders of Morley remain. His ghost, young and sharp-featured, searches for his fob watch and blames Shaw. A silvery thread tugs him toward the front wall; a PHYSICAL Challenge, Stepped Up for each helper, holds him until it stops. The house has been silent of ghosts for a month.</p>
<p><strong>Patter:</strong> Shaw loved Morley like a brother in private; his mood has soured in the last few days.</p><p><strong>Next:</strong> Caraway hasn't seen the watch for days. The thread pulled east, toward the burial ground.</p>`, 300000),
    page(AJ, "Burial Ground, Fen Court", `<p>Rot, mildew, lichen-spotted box graves (p 32). Shaw visits Morley's grave each evening. Gifts left on graves vanish by dawn, and small footprints mark Morley's plot. A stake-out sees urchins carry the keepsakes across Fenchurch Street to All Hallows Staining, by the back route past the Clothworkers' Hall. Child ghosts copy them; a SUPERNATURAL Challenge keeps a Character's own belongings from being playfully pick-pocketed.</p>
<p><strong>Patter:</strong> crime is up as Ruby River and Whitestaff expand; light-fingered children plague Fenchurch Street.</p><p><strong>Next:</strong> follow the children to the church.</p>`, 400000),
    page(AJ, "All Hallows Staining", `<p>A decaying stone church with a tower over a vaulted crypt (p 33). The nave is strewn with rotting flowers and food, but no lasting keepsakes. Two locked doors off the tower landing need a Challenge each: up to the bell, down to the crypt.</p>
<p>A rat is caught by a silvery band and its essence dragged through the floor (Spirit, or a Stepped Down SUPERNATURAL Challenge, to see it). Investigating that spot draws an attack from the Horror; Danger Sense warns of it.</p>
<p>In the crypt, an occult pattern in sooty powder is arrayed with stolen keepsakes, the silver fob watch near its centre. Ethereal tendrils rise; a ghost in Sunday dress is dragged in through the wall and devoured. Linger and a thread pulls taut from the watch.</p>
<p>Use the <em>Horror</em> from the Menagerie. The best ending is to grab the watch and carry it beyond the church's bounds, breaking the thread. There is no expectation that the Characters defeat the Horror now: that lesson is better learned early.</p>`, 500000),
    page(AJ, "Resolution and Outro", `<p>Outside Lime Street, Morley's ghost waits. Given the watch, he is truly grateful. If you like, Shaw steps out, their bond briefly Blesses his sight, and the partners share a tearful farewell before Morley vanishes; Shaw catches the watch and, for once, smiles (p 35).</p>
<p>At the George and Vulture, Caraway pays up. His son's nightmares have stopped and Shaw invited the family in for tea. His fascination doesn't cost anyone Decorum. One Character notices an intense young man in a maroon waistcoat scribbling in a notebook: a local writer named Dickens.</p>
<h2>Expanding the adventure</h2><ul>
<li><strong>Banishing the Horror:</strong> its Method is Ward (Sound): ring the church bell in its presence. But the bell was taken, illegally via Whitestaff, by the Grocers' Guild Master to their hall on Princes Street.</li>
<li><strong>Whitestaff:</strong> hopes pleasing the Horror will pay like a deal with the Devil. His urchins mark the Characters, and he may have a bigger employer, perhaps the Guild Master.</li>
<li><strong>Shaw as a barrier:</strong> he may call the Police and accuse them of burglary if caught upstairs.</li>
<li><strong>Other keepsakes:</strong> the other items in the pattern must be dealt with or returned; their ghosts may seek the Characters out.</li>
<li><strong>The secret of All Hallows Staining:</strong> why is there a Horror there at all? A caretaker in the Rectory, a Clothworker, or a priest of St Olave's may want it kept quiet.</li></ul>`, 600000)
  ],
  ownership: { default: 0 },
  _stats: STATS
}];
