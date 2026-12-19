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
] as const satisfies readonly FourOptions[];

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
    options: [
      option("unhinged", "🤡", "Unhinged"),
      option("innocent", "😇", "Innocent"),
      option("delusional", "🥴", "Delusional"),
      option("evil", "😈", "Evil", "Cartoonishly villainous"),
    ],
  },
  {
    key: "appearance",
    emoji: "👀",
    label: "Appearance",
    options: [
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
  },
  {
    key: "vice",
    emoji: "🎰",
    label: "Vice",
    options: [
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
  },
  {
    key: "art_style",
    emoji: "🎨",
    label: "Art style",
    options: [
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

export const getRoundCategories = (roundNumber: number): VotingCategory[] => {
  const wildcardIndex = (roundNumber - 1) % WILDCARD_CATEGORIES.length;
  const wildcard = WILDCARD_CATEGORIES[wildcardIndex];
  if (!wildcard) {
    throw new Error("Wildcard category is missing.");
  }

  const speciesPoolIndex = (roundNumber - 1) % SPECIES_POOLS.length;
  const speciesOptions = SPECIES_POOLS[speciesPoolIndex];
  if (!speciesOptions) {
    throw new Error("Species pool is missing.");
  }

  const core = CORE_CATEGORIES.map((category) =>
    category.key === "species"
      ? { ...category, options: speciesOptions }
      : category
  );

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
