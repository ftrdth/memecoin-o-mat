export interface VotingOption {
  emoji: string;
  id: string;
  label: string;
  promptHint?: string;
}

export type FourOptions = readonly [
  VotingOption,
  VotingOption,
  VotingOption,
  VotingOption,
];

export interface VotingCategory {
  emoji: string;
  key: string;
  label: string;
  options: FourOptions;
}

export interface WinningTrait {
  category: string;
  categoryKey: string;
  optionId: string;
  promptHint?: string;
  value: string;
}

const option = (
  id: string,
  emoji: string,
  label: string,
  promptHint?: string
): VotingOption => ({
  id,
  emoji,
  label,
  ...(promptHint ? { promptHint } : {}),
});

export const SPECIES_POOLS = [
  [
    option(
      "frog",
      "🐸",
      "Frog",
      "An original frog mascot, not Pepe or any existing meme frog"
    ),
    option(
      "dog",
      "🐶",
      "Dog",
      "An original dog mascot, not Doge or any existing meme dog"
    ),
    option("cat", "🐱", "Cat", "An original cat mascot"),
    option("monkey", "🐵", "Monkey", "An original monkey mascot"),
  ],
  [
    option("raccoon", "🦝", "Raccoon", "An original raccoon mascot"),
    option("goat", "🐐", "Goat", "An original goat mascot"),
    option("duck", "🦆", "Duck", "An original duck mascot"),
    option("penguin", "🐧", "Penguin", "An original penguin mascot"),
  ],
  [
    option(
      "human",
      "👤",
      "Human",
      "An entirely fictional person, not a real individual, celebrity, or existing meme character"
    ),
    option(
      "doomer",
      "😞",
      "Doomer",
      "An original doomer mascot with tired eyes and a heavy comic mood, not Wojak or any existing doomer character"
    ),
    option("alien", "👽", "Alien", "An original alien mascot"),
    option("robot", "🤖", "Robot", "An original robot mascot"),
  ],
  [
    option("hamster", "🐹", "Hamster", "An original hamster mascot"),
    option("owl", "🦉", "Owl", "An original owl mascot"),
    option("shark", "🦈", "Shark", "An original shark mascot"),
    option(
      "bull",
      "🐂",
      "Bull",
      "An original bull mascot, comic character only, no market promises"
    ),
  ],
  [
    option(
      "bear",
      "🐻",
      "Bear",
      "An original bear mascot, comic character only, no market promises"
    ),
    option(
      "whale",
      "🐋",
      "Whale",
      "An original whale mascot, comic character only, no market promises"
    ),
    option("fox", "🦊", "Fox", "An original fox mascot"),
    option("sloth", "🦥", "Sloth", "An original sloth mascot"),
  ],
  [
    option(
      "panda",
      "🐼",
      "Panda",
      "An original panda mascot inspired by viral China zoo animals, not a named real animal or existing meme character"
    ),
    option(
      "capybara",
      "🦫",
      "Capybara",
      "An original capybara mascot inspired by viral China zoo animals, not a named real animal or existing meme character"
    ),
    option(
      "red_panda",
      "🧡",
      "Red panda",
      "An original red panda mascot inspired by viral China zoo animals, not a named real animal or existing meme character"
    ),
    option(
      "goldfish",
      "🐟",
      "Goldfish",
      "An original goldfish mascot inspired by viral China animal memes, not a named real animal or existing meme character"
    ),
  ],
  [
    option("dragon", "🐉", "Dragon", "An original dragon mascot"),
    option("snake", "🐍", "Snake", "An original snake mascot"),
    option("horse", "🐴", "Horse", "An original horse mascot"),
    option("rabbit", "🐰", "Rabbit", "An original rabbit mascot"),
  ],
  [
    option("hippo", "🦛", "Hippo", "An original hippo mascot"),
    option("squirrel", "🐿️", "Squirrel", "An original squirrel mascot"),
    option("pig", "🐷", "Pig", "An original pig mascot"),
    option("rooster", "🐓", "Rooster", "An original rooster mascot"),
  ],
] as const satisfies readonly FourOptions[];

export const PERSONALITY_POOLS = [
  [
    option("unhinged", "🤡", "Unhinged"),
    option("innocent", "😇", "Innocent"),
    option("delusional", "🥴", "Delusional"),
    option("evil", "😈", "Evil", "Cartoonishly villainous"),
  ],
  [
    option("paranoid", "😰", "Paranoid", "A paranoid comic personality"),
    option("smug", "😏", "Smug", "A smug comic personality"),
    option("desperate", "😩", "Desperate", "A desperate comic personality"),
    option("unbothered", "🗿", "Unbothered", "An unbothered comic personality"),
  ],
  [
    option("gigabrain", "🧠", "Gigabrain", "A self-serious comic genius"),
    option("smoothbrain", "🫠", "Smoothbrain", "A comic smoothbrain"),
    option("feral", "🦷", "Feral", "A feral comic personality"),
    option("polite", "🫡", "Polite", "Aggressively polite as a comic bit"),
  ],
  [
    option(
      "main_character",
      "🌟",
      "Main character",
      "Treats every moment like the main character"
    ),
    option("lurker", "👀", "Lurker", "A silent lurker comic personality"),
    option("menace", "😼", "Menace", "A pint-sized comic menace"),
    option(
      "soft",
      "🥺",
      "Soft",
      "A soft, easily overwhelmed comic personality"
    ),
  ],
] as const satisfies readonly FourOptions[];

export const APPEARANCE_POOLS = [
  [
    option("cute", "🎀", "Cute"),
    option("cursed", "💀", "Cursed"),
    option("buff", "💪", "Buff"),
    option(
      "dripped",
      "🕶️",
      "Dripped",
      "Flashy streetwear drip that stays readable at avatar size"
    ),
  ],
  [
    option("chubby", "🍔", "Chubby", "A chubby mascot silhouette"),
    option("gaunt", "🦴", "Gaunt", "A gaunt, hollow-cheeked mascot"),
    option(
      "tiny",
      "🐜",
      "Tiny",
      "A tiny mascot that still reads at avatar size"
    ),
    option("huge", "🦣", "Huge", "A huge mascot cropped into a square avatar"),
  ],
  [
    option("sleepy", "😴", "Sleepy", "Heavy eyelids and a sleepy pose"),
    option("sweaty", "💦", "Sweaty", "Visibly sweaty as a comic look"),
    option(
      "laser_eyes",
      "🔴",
      "Laser eyes",
      "Glowing laser eyes as a signature PFP detail"
    ),
    option(
      "hooded",
      "🧥",
      "Hooded",
      "Wears a hoodie pulled up around the face"
    ),
  ],
  [
    option("bald", "🥚", "Bald", "A bald mascot with a readable silhouette"),
    option("masked", "😷", "Masked", "Wears a simple face mask or bandana"),
    option("glowing", "✨", "Glowing", "A softly glowing mascot"),
    option("melting", "🫠", "Melting", "A melting, slightly cursed silhouette"),
  ],
] as const satisfies readonly FourOptions[];

export const VICE_POOLS = [
  [
    option(
      "charts",
      "📈",
      "Charts",
      "Obsessed with staring at charts as a comic personality trait, no investment promises"
    ),
    option(
      "shitposting",
      "📱",
      "Shitposting",
      "Compulsively shitposts as a comic personality trait"
    ),
    option(
      "hopium",
      "🎈",
      "Hopium",
      "Irrational comic optimism, no investment promises"
    ),
    option(
      "jeeting",
      "🏃",
      "Jeeting",
      "Panic-sells as a comic personality trait, no trading advice"
    ),
  ],
  [
    option(
      "leverage",
      "📉",
      "Leverage",
      "Obsessed with leverage as a comic personality trait, no trading advice"
    ),
    option(
      "copium",
      "😮‍💨",
      "Copium",
      "Huffs copium as a comic personality trait, no investment promises"
    ),
    option(
      "fomo",
      "😨",
      "FOMO",
      "Chronic FOMO as a comic personality trait, no trading advice"
    ),
    option(
      "doomscroll",
      "📜",
      "Doomscroll",
      "Doomscrolls as a comic personality trait"
    ),
  ],
  [
    option(
      "apeing",
      "🦍",
      "Apeing",
      "Apes into everything as a comic personality trait, no trading advice"
    ),
    option(
      "farming",
      "🌾",
      "Farming",
      "Farms points and airdrops as a comic personality trait, no investment promises"
    ),
    option(
      "sniping",
      "🎯",
      "Sniping",
      "Tries to be first as a comic personality trait, no trading advice"
    ),
    option(
      "revenge",
      "😤",
      "Revenge",
      "Revenge-trades as a comic personality trait, no trading advice"
    ),
  ],
  [
    option(
      "caffeine",
      "☕",
      "Caffeine",
      "Runs on caffeine as a comic personality trait"
    ),
    option(
      "all_nighter",
      "🌙",
      "All-nighter",
      "Pulls all-nighters as a comic personality trait"
    ),
    option(
      "reply_guy",
      "💬",
      "Reply guy",
      "A compulsive reply guy as a comic personality trait"
    ),
    option(
      "touch_grass",
      "🌱",
      "Touch grass",
      "Keeps promising to touch grass as a comic personality trait"
    ),
  ],
] as const satisfies readonly FourOptions[];

export const ART_STYLE_POOLS = [
  [
    option("ms_paint", "🖍️", "MS Paint"),
    option("bad_3d", "🗿", "Bad 3D"),
    option("pixel_art", "👾", "Pixel art"),
    option(
      "claymation",
      "🧱",
      "Claymation",
      "Handmade clay figure with fingerprint texture, like a stop-motion still"
    ),
  ],
  [
    option(
      "rage_comic",
      "😡",
      "Rage comic",
      "Crude black-and-white rage-comic line art with an original face"
    ),
    option(
      "anime",
      "🌸",
      "Anime",
      "Bold anime mascot illustration with an original character"
    ),
    option(
      "sticker",
      "🏷️",
      "Sticker",
      "Die-cut sticker mascot with a thick outline, readable at avatar size"
    ),
    option("crayon", "✏️", "Crayon", "Waxy crayon drawing with visible strokes"),
  ],
  [
    option(
      "low_poly",
      "🔷",
      "Low poly",
      "Chunky low-poly 3D mascot with readable facets"
    ),
    option(
      "comic_book",
      "💥",
      "Comic book",
      "Bold comic-book inks, halftone, and a strong silhouette"
    ),
    option(
      "spray_paint",
      "🎨",
      "Spray paint",
      "Street spray-paint mascot with drips and a clear silhouette"
    ),
    option(
      "felt",
      "🧶",
      "Felt",
      "Handmade felt puppet with visible stitching, like a craft still"
    ),
  ],
  [
    option(
      "deep_fried",
      "🍟",
      "Deep fried",
      "Deep-fried meme image with crunchy compression, still an original mascot"
    ),
    option(
      "glitch",
      "📡",
      "Glitch",
      "Glitch-art mascot with RGB splits, still readable at avatar size"
    ),
    option(
      "vaporwave",
      "🌴",
      "Vaporwave",
      "Vaporwave mascot with neon dusk colors and a clear silhouette"
    ),
    option(
      "paper_cut",
      "✂️",
      "Paper cut",
      "Layered paper-cut mascot with clean shapes and a strong silhouette"
    ),
  ],
] as const satisfies readonly FourOptions[];

export const CORE_TRAIT_POOLS = {
  species: SPECIES_POOLS,
  personality: PERSONALITY_POOLS,
  appearance: APPEARANCE_POOLS,
  vice: VICE_POOLS,
  art_style: ART_STYLE_POOLS,
} as const;

export const CORE_CATEGORIES = [
  {
    key: "species",
    emoji: "🧬",
    label: "Species",
    options: SPECIES_POOLS[0],
  },
  {
    key: "personality",
    emoji: "🧠",
    label: "Personality",
    options: PERSONALITY_POOLS[0],
  },
  {
    key: "appearance",
    emoji: "👀",
    label: "Appearance",
    options: APPEARANCE_POOLS[0],
  },
  {
    key: "vice",
    emoji: "🎰",
    label: "Vice",
    options: VICE_POOLS[0],
  },
  {
    key: "art_style",
    emoji: "🎨",
    label: "Art style",
    options: ART_STYLE_POOLS[0],
  },
] as const satisfies readonly VotingCategory[];

export const WILDCARD_CATEGORIES = [
  {
    key: "degen_job",
    emoji: "💼",
    label: "Degen job",
    options: [
      option(
        "sniper",
        "🎯",
        "Sniper",
        "A fictional mascot who tries to be first, comic character role only"
      ),
      option(
        "jeet",
        "🧻",
        "Jeet",
        "A fictional mascot who sells too early, comic character role only"
      ),
      option(
        "bagworker",
        "👜",
        "Bagworker",
        "A fictional mascot who shills their own bag, comic character role only"
      ),
      option("intern", "🧑‍💻", "Intern", "A fictional unpaid intern mascot"),
    ],
  },
  {
    key: "habitat",
    emoji: "🏚️",
    label: "Habitat",
    options: [
      option(
        "trenches",
        "🪖",
        "The trenches",
        "The chaotic memecoin trenches as a comic setting"
      ),
      option(
        "group_chat",
        "💬",
        "Group chat",
        "A chaotic group chat as a comic setting"
      ),
      option(
        "discord",
        "🎧",
        "Discord",
        "A chat-server hangout as a comic setting, no real brand logos"
      ),
      option(
        "chart",
        "🕯️",
        "A chart",
        "Lives inside a glowing price chart as a comic setting, no investment promises"
      ),
    ],
  },
  {
    key: "superpower",
    emoji: "⚡",
    label: "Superpower",
    options: [
      option("time_travel", "⏳", "Time travel"),
      option("toast", "🍞", "Makes toast"),
      option("invisibility", "🫥", "Invisibility"),
      option("sonic_scream", "📢", "Sonic scream"),
    ],
  },
  {
    key: "backstory",
    emoji: "📖",
    label: "Backstory",
    options: [
      option("escaped_lab", "🧪", "Escaped a lab"),
      option("divorced", "💔", "Divorced"),
      option("lost_space", "🚀", "Lost in space"),
      option("delivered_mistake", "📦", "Delivered by mistake"),
    ],
  },
  {
    key: "cope",
    emoji: "🫠",
    label: "Cope",
    options: [
      option(
        "its_early",
        "⏰",
        "It's early",
        "Repeats that it is early as a comic catchphrase, no investment promises"
      ),
      option(
        "dev_based",
        "🛠️",
        "Dev is based",
        "Insists the imaginary dev is based, comic lore only"
      ),
      option(
        "so_back",
        "🔁",
        "We're so back",
        "Declares we are so back as a comic catchphrase"
      ),
      option(
        "cto",
        "🤝",
        "CTO",
        "Claims a community takeover as comic lore, no investment promises"
      ),
    ],
  },
  {
    key: "intelligence",
    emoji: "🧩",
    label: "Intelligence",
    options: [
      option("one_brain_cell", "🫠", "One brain cell"),
      option("genius", "🤓", "Genius"),
      option("bug_brain", "🐛", "Bug brain"),
      option("omniscient", "🔮", "Omniscient"),
    ],
  },
  {
    key: "prop",
    emoji: "🎒",
    label: "Prop",
    options: [
      option(
        "pixel_shades",
        "🕶️",
        "Pixel shades",
        "Wears chunky pixel sunglasses as a signature PFP detail"
      ),
      option(
        "energy_drink",
        "🥫",
        "Energy drink",
        "Always holding a generic energy drink, no real brand"
      ),
      option(
        "tiny_laptop",
        "💻",
        "Tiny laptop",
        "Clutches a tiny laptop as a signature PFP detail"
      ),
      option(
        "gold_chain",
        "🔗",
        "Gold chain",
        "Wears a chunky gold chain as a signature PFP detail"
      ),
    ],
  },
  {
    key: "secret",
    emoji: "🤫",
    label: "Darkest secret",
    options: [
      option("hates_pizza", "🍕", "Hates pizza"),
      option("fake_wizard", "🎭", "Fake wizard"),
      option("steals_socks", "🧦", "Steals socks"),
      option("snail", "🐌", "Actually a snail"),
    ],
  },
  {
    key: "era",
    emoji: "⏰",
    label: "Era",
    options: [
      option("prehistoric", "🦖", "Prehistoric"),
      option("medieval", "🏰", "Medieval"),
      option("1980s", "🕺", "1980s"),
      option("3000", "🤖", "Year 3000"),
    ],
  },
  {
    key: "goal",
    emoji: "🏆",
    label: "Life goal",
    options: [
      option("pillow_fort", "🏰", "Build a pillow fort"),
      option("rule_world", "🌍", "Rule the world"),
      option("nap", "💤", "Take a nap"),
      option("dance_off", "🏅", "Win a dance-off"),
    ],
  },
  {
    key: "catchphrase",
    emoji: "📢",
    label: "Catchphrase",
    options: [
      option(
        "just_one_more",
        "🔂",
        "Just one more",
        "The mascot's repeating catchphrase is Just one more"
      ),
      option(
        "so_over",
        "💀",
        "It's so over",
        "The mascot's repeating catchphrase is It's so over"
      ),
      option(
        "few_understand",
        "🧠",
        "Few understand",
        "The mascot's repeating catchphrase is Few understand"
      ),
      option(
        "probably_nothing",
        "🫥",
        "Probably nothing",
        "The mascot's repeating catchphrase is Probably nothing"
      ),
    ],
  },
  {
    key: "vibe",
    emoji: "🎭",
    label: "Vibe",
    options: [
      option("based", "🗿", "Based", "A based, unbothered comic vibe"),
      option("schizo", "🌀", "Schizo", "A chaotic schizo-posting comic vibe"),
      option("npc", "😐", "NPC", "An NPC comic vibe with a blank stare"),
      option("wholesome", "🥰", "Wholesome", "A wholesome comic vibe"),
    ],
  },
] as const satisfies readonly VotingCategory[];

export const CATEGORIES_PER_ROUND = 6;
export const OPTIONS_PER_CATEGORY = 4;
export const VOTING_DURATION_MS = 30_000;
export const GENERATION_LEASE_MS = 5 * 60_000;
export const MAX_GENERATION_ATTEMPTS = 3;
export const GENERATION_RETRY_DELAY_MS = 2000;
export const MAX_VOTES_PER_ROUND = 6;

const poolForRound = (
  pools: readonly FourOptions[],
  roundNumber: number
): FourOptions => {
  const pool = pools[(roundNumber - 1) % pools.length];
  if (!pool) {
    throw new Error("Trait pool is missing.");
  }
  return pool;
};

const poolsForCoreCategory = (
  key: string
): readonly FourOptions[] | undefined => {
  if (key === "species") {
    return SPECIES_POOLS;
  }
  if (key === "personality") {
    return PERSONALITY_POOLS;
  }
  if (key === "appearance") {
    return APPEARANCE_POOLS;
  }
  if (key === "vice") {
    return VICE_POOLS;
  }
  if (key === "art_style") {
    return ART_STYLE_POOLS;
  }
  return undefined;
};

export const getRoundCategories = (roundNumber: number): VotingCategory[] => {
  const wildcardIndex = (roundNumber - 1) % WILDCARD_CATEGORIES.length;
  const wildcard = WILDCARD_CATEGORIES[wildcardIndex];
  if (!wildcard) {
    throw new Error("Wildcard category is missing.");
  }

  const core = CORE_CATEGORIES.map((category) => {
    const pools = poolsForCoreCategory(category.key);
    if (!pools) {
      return category;
    }
    return { ...category, options: poolForRound(pools, roundNumber) };
  });

  return [...core, wildcard];
};

export const assertRoundCatalog = (categories: VotingCategory[]) => {
  if (categories.length !== CATEGORIES_PER_ROUND) {
    throw new Error("A voting round must contain exactly six categories.");
  }

  const categoryKeys = new Set(categories.map((category) => category.key));
  if (categoryKeys.size !== categories.length) {
    throw new Error("Voting category keys must be unique.");
  }

  for (const category of categories) {
    if (category.options.length !== OPTIONS_PER_CATEGORY) {
      throw new Error(
        "Each voting category must contain exactly four options."
      );
    }

    const optionIds = new Set(category.options.map((entry) => entry.id));
    if (optionIds.size !== category.options.length) {
      throw new Error("Voting option IDs must be unique within a category.");
    }
  }
};

interface CountedOption {
  count: number;
  id: string;
}

export const pickWinner = (
  options: CountedOption[],
  tieBreakOrder: string[]
): string => {
  if (
    options.length !== OPTIONS_PER_CATEGORY ||
    new Set(options.map((entry) => entry.id)).size !== OPTIONS_PER_CATEGORY ||
    tieBreakOrder.length !== OPTIONS_PER_CATEGORY ||
    new Set(tieBreakOrder).size !== OPTIONS_PER_CATEGORY ||
    !tieBreakOrder.every((id) => options.some((entry) => entry.id === id))
  ) {
    throw new Error("Invalid category snapshot");
  }

  const max = Math.max(...options.map((entry) => entry.count));
  const winner = tieBreakOrder.find((id) =>
    options.some((entry) => entry.id === id && entry.count === max)
  );
  if (!winner) {
    throw new Error("Missing winner");
  }
  return winner;
};

export const shuffleIds = (ids: string[]): string[] => {
  const remaining = [...ids];
  const shuffled: string[] = [];

  while (remaining.length > 0) {
    const index = Math.floor(Math.random() * remaining.length);
    const [picked] = remaining.splice(index, 1);
    if (picked) {
      shuffled.push(picked);
    }
  }

  return shuffled;
};
