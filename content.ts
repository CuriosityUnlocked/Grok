export type NicheId = "inventions" | "space" | "money" | "kitchen" | "words";
export type Visual = "type" | "orbit" | "grid" | "bars" | "ring";
export type VoiceId = "dry" | "warm" | "punchy";
export type Privacy = "unlisted" | "public";
export type Cadence = "weekdays" | "daily";
export type ShortStatus = "queued" | "published";

export type Beat = {
  kicker: string;
  line: string;
  say: string;
  visual: Visual;
};

export type ShortItem = {
  id: string;
  title: string;
  caption: string;
  tags: string[];
  beats: Beat[];
  status: ShortStatus;
  custom?: boolean;
};

export type Niche = {
  id: NicheId;
  label: string;
  name: string;
  handle: string;
};

export const NICHES: Niche[] = [
  { id: "inventions", label: "Machines", name: "Plain Machines", handle: "@plainmachines" },
  { id: "space", label: "Space", name: "Plain Space", handle: "@plainspace" },
  { id: "money", label: "Money", name: "Plain Money", handle: "@plainmoney" },
  { id: "kitchen", label: "Kitchen", name: "Plain Kitchen", handle: "@plainkitchen" },
  { id: "words", label: "Words", name: "Plain Words", handle: "@plainwords" },
];

export const VOICES: { id: VoiceId; label: string; engine: string }[] = [
  { id: "dry", label: "Dry", engine: "en-US-AndrewNeural" },
  { id: "warm", label: "Warm", engine: "en-US-JennyNeural" },
  { id: "punchy", label: "Punchy", engine: "en-US-GuyNeural" },
];

const BANK: Record<NicheId, ShortItem[]> = {
  inventions: [
    {
      id: "inventions-kodak",
      title: "Kodak already had the digital camera",
      caption: "Steve Sasson demoed a digital camera at Kodak in 1975. The company stayed with film.",
      tags: ["Kodak", "inventions", "history"],
      status: "queued",
      beats: [
        {
          kicker: "1975",
          line: "Kodak already built digital",
          say: "In 1975, Kodak engineer Steve Sasson demoed a digital camera. It weighed about eight pounds.",
          visual: "type",
        },
        {
          kicker: "The catch",
          line: "A photo took 23 seconds",
          say: "It needed about twenty-three seconds to record a hundred-by-hundred pixel image onto cassette tape.",
          visual: "bars",
        },
        {
          kicker: "The choice",
          line: "Film was the business",
          say: "Leadership protected the film business instead of the camera their own lab had just built.",
          visual: "grid",
        },
        {
          kicker: "The lesson",
          line: "The threat was in the building",
          say: "The thing that replaces a product is often already inside the company. Kodak left it on the shelf.",
          visual: "ring",
        },
      ],
    },
    {
      id: "inventions-electric",
      title: "The electric car is older than you think",
      caption: "Andreas Flocken built a four-wheeled electric car in Germany in 1888.",
      tags: ["electric cars", "history", "inventions"],
      status: "queued",
      beats: [
        {
          kicker: "1888",
          line: "Electric cars are not new",
          say: "The electric car is not a twenty-first century idea. Andreas Flocken built one in Germany in 1888.",
          visual: "type",
        },
        {
          kicker: "The machine",
          line: "Four wheels, no gasoline",
          say: "It was a four-wheeled electric carriage. Quiet, and it did not need a hand crank.",
          visual: "orbit",
        },
        {
          kicker: "What won",
          line: "Gas got cheap. Batteries did not.",
          say: "Cheap gasoline and better gas-car starters pushed electric cars off the road.",
          visual: "bars",
        },
        {
          kicker: "Now",
          line: "The idea waited on a battery",
          say: "The comeback took more than a century, and it waited on a battery worth carrying.",
          visual: "ring",
        },
      ],
    },
    {
      id: "inventions-antikythera",
      title: "A computer from a Greek shipwreck",
      caption: "The Antikythera mechanism is a geared device from around the second century BCE that tracked the sky.",
      tags: ["Antikythera", "history", "science"],
      status: "queued",
      beats: [
        {
          kicker: "Shipwreck",
          line: "A computer older than the compass",
          say: "A Greek shipwreck held a lump of bronze gears. It is called the Antikythera mechanism.",
          visual: "type",
        },
        {
          kicker: "About 100 BCE",
          line: "It tracked the sun and moon",
          say: "Dated to around the second century BCE, it modeled the sun, the moon, and eclipses.",
          visual: "orbit",
        },
        {
          kicker: "The gap",
          line: "Then the skill disappears",
          say: "Nothing else this fine shows up in the record for more than a thousand years.",
          visual: "grid",
        },
        {
          kicker: "Payoff",
          line: "Progress can be lost",
          say: "Progress is not a straight line. A whole craft can sink, and stay sunk.",
          visual: "ring",
        },
      ],
    },
    {
      id: "inventions-babbage",
      title: "The computer that waited 160 years",
      caption: "Babbage's Difference Engine No. 2 was built from his drawings by the Science Museum in 1991. It worked.",
      tags: ["Babbage", "computing", "history"],
      status: "queued",
      beats: [
        {
          kicker: "1820s",
          line: "Babbage designed a computer",
          say: "In the eighteen twenties, Charles Babbage designed a machine to calculate tables with gears, not electricity.",
          visual: "type",
        },
        {
          kicker: "The stall",
          line: "It was never finished",
          say: "The government funded it, then walked away. It was not completed in his lifetime.",
          visual: "bars",
        },
        {
          kicker: "1991",
          line: "The museum built it",
          say: "In 1991 the Science Museum in London built Difference Engine Number Two from his drawings.",
          visual: "grid",
        },
        {
          kicker: "The result",
          line: "The drawings were right",
          say: "It worked. The design was fine. The century around it was not ready.",
          visual: "ring",
        },
      ],
    },
  ],
  space: [
    {
      id: "space-venus",
      title: "A day on Venus is a mess",
      caption: "Venus takes longer to spin once than to orbit the sun, but sunrise to sunrise is shorter because it spins backward.",
      tags: ["Venus", "space", "astronomy"],
      status: "queued",
      beats: [
        {
          kicker: "Venus",
          line: "Its spin is slower than its year",
          say: "Venus takes about two hundred forty-three Earth days to spin once, and about two hundred twenty-five to orbit the sun.",
          visual: "orbit",
        },
        {
          kicker: "The meme",
          line: "That is not the sunrise",
          say: "People say a day there is longer than a year. That is the full spin, not sunrise to sunrise.",
          visual: "type",
        },
        {
          kicker: "Backward",
          line: "The sun rises in the west",
          say: "Venus spins backward, so a solar day is closer to one hundred seventeen Earth days.",
          visual: "ring",
        },
        {
          kicker: "Still brutal",
          line: "A calendar from another planet",
          say: "Still a brutal clock. A day and a year are local ideas, and Venus does not use ours.",
          visual: "grid",
        },
      ],
    },
    {
      id: "space-jupiter",
      title: "You cannot stand on Jupiter",
      caption: "Jupiter is mostly hydrogen and helium. The bands you see are clouds, not ground.",
      tags: ["Jupiter", "space", "planets"],
      status: "queued",
      beats: [
        {
          kicker: "Jupiter",
          line: "There is no ground to land on",
          say: "Jupiter is almost all hydrogen and helium. The stripes are clouds, not continents.",
          visual: "type",
        },
        {
          kicker: "Go down",
          line: "Gas, then liquid metal",
          say: "Fall in and the gas packs into liquid hydrogen, then into metallic hydrogen.",
          visual: "bars",
        },
        {
          kicker: "The crush",
          line: "A probe dies on the way",
          say: "Pressure and heat would crush a probe long before any deep core.",
          visual: "grid",
        },
        {
          kicker: "The surface",
          line: "The cloud deck is the face",
          say: "The only surface anyone sees is the cloud tops. There is nowhere to put a flag.",
          visual: "ring",
        },
      ],
    },
    {
      id: "space-moon",
      title: "The moon is leaving",
      caption: "Lunar laser ranging puts the Moon's drift at about 3.8 centimeters a year.",
      tags: ["Moon", "space", "tides"],
      status: "queued",
      beats: [
        {
          kicker: "Tonight",
          line: "The moon is drifting off",
          say: "The moon is leaving. Not fast. About three point eight centimeters a year.",
          visual: "orbit",
        },
        {
          kicker: "Why",
          line: "Tides push back",
          say: "The moon pulls on the oceans. The tidal bulge pulls back and slowly hands the moon energy.",
          visual: "bars",
        },
        {
          kicker: "The measure",
          line: "Lasers off the mirrors",
          say: "Apollo crews left mirrors. Lasers from Earth time the round trip, and the distance grows.",
          visual: "grid",
        },
        {
          kicker: "Look up",
          line: "You will not see it move",
          say: "In the age of the dinosaurs it hung larger. Year to year, three point eight centimeters is invisible.",
          visual: "ring",
        },
      ],
    },
    {
      id: "space-neutron",
      title: "A teaspoon of neutron star",
      caption: "A neutron star packs about a sun's mass into a city-sized sphere. A teaspoon would weigh on the order of a billion tons.",
      tags: ["neutron star", "space", "physics"],
      status: "queued",
      beats: [
        {
          kicker: "Leftover star",
          line: "A sun, crushed to a city",
          say: "When a massive star collapses, it can leave a neutron star. About a sun of mass, in a sphere the size of a city.",
          visual: "type",
        },
        {
          kicker: "The spoon",
          line: "A teaspoon. A billion tons.",
          say: "A teaspoon of that matter, brought to Earth, would weigh on the order of a billion tons.",
          visual: "bars",
        },
        {
          kicker: "Why",
          line: "The space is gone",
          say: "Atoms are mostly empty. Here the empty space has been squeezed out, and neutrons sit against neutrons.",
          visual: "grid",
        },
        {
          kicker: "Scale",
          line: "You do not pick it up",
          say: "There is no spoon that survives the trip. The number is just there to make the density feel real.",
          visual: "ring",
        },
      ],
    },
  ],
  money: [
    {
      id: "money-fee",
      title: "The fee that eats the pile",
      caption: "A one percent annual fee compounds against you for as long as the money stays invested.",
      tags: ["fees", "investing", "index funds"],
      status: "queued",
      beats: [
        {
          kicker: "One percent",
          line: "A one percent fee sounds tiny",
          say: "A one percent annual fee sounds like nothing. It is one dollar on a hundred, once.",
          visual: "type",
        },
        {
          kicker: "The trick",
          line: "It takes a cut of the growth",
          say: "Leave it on for thirty years and that percent comes off the pile and off every year's growth.",
          visual: "bars",
        },
        {
          kicker: "The compare",
          line: "Cheap beats clever",
          say: "A plain index fund charging a few hundredths of a percent keeps far more of the same market.",
          visual: "grid",
        },
        {
          kicker: "The habit",
          line: "Read the fee first",
          say: "Before the story, the manager, or the ticker, read the fee. It is the part that is guaranteed.",
          visual: "ring",
        },
      ],
    },
    {
      id: "money-creep",
      title: "The raise you never see",
      caption: "A raise that disappears into a nicer version of the same life never becomes savings.",
      tags: ["saving", "lifestyle", "money"],
      status: "queued",
      beats: [
        {
          kicker: "Payday",
          line: "The raise vanishes",
          say: "A raise feels like new money. Then the nicer version of the same life quietly absorbs it.",
          visual: "type",
        },
        {
          kicker: "The name",
          line: "That is lifestyle creep",
          say: "The rent steps up. The dinners step up. The savings rate stays exactly where it was.",
          visual: "bars",
        },
        {
          kicker: "The move",
          line: "Move the difference first",
          say: "The day the raise hits, send the difference to savings automatically. Spend what is left.",
          visual: "orbit",
        },
        {
          kicker: "The result",
          line: "The raise you do not see sticks",
          say: "The raise you never get used to is the one that is still there in ten years.",
          visual: "ring",
        },
      ],
    },
    {
      id: "money-index",
      title: "Most stock pickers lag",
      caption: "Over long stretches, most active stock funds lag their benchmark after fees.",
      tags: ["index funds", "SPIVA", "investing"],
      status: "queued",
      beats: [
        {
          kicker: "The pitch",
          line: "Someone promises to beat the market",
          say: "Active funds sell a simple promise. Pay us, and we will beat the market.",
          visual: "type",
        },
        {
          kicker: "The record",
          line: "Most of them do not",
          say: "Over long stretches, most active stock funds lag their own benchmark once the fee is counted.",
          visual: "bars",
        },
        {
          kicker: "Why",
          line: "The fee is the hurdle",
          say: "They have to win by more than they charge, every year, against everyone else trying the same thing.",
          visual: "grid",
        },
        {
          kicker: "The boring move",
          line: "Own the market. Keep the fee tiny.",
          say: "For most people, over most decades, a broad cheap index is the harder strategy to mess up.",
          visual: "ring",
        },
      ],
    },
    {
      id: "money-cash",
      title: "Cash before the clever idea",
      caption: "High-interest debt and no cash cushion will wreck a portfolio plan.",
      tags: ["emergency fund", "debt", "money"],
      status: "queued",
      beats: [
        {
          kicker: "Order",
          line: "The clever fund can wait",
          say: "A perfect portfolio does not help if the next surprise goes on a credit card.",
          visual: "type",
        },
        {
          kicker: "First",
          line: "Kill the expensive debt",
          say: "High-interest debt grows faster than a sensible fund is likely to. That one is not a close call.",
          visual: "bars",
        },
        {
          kicker: "Second",
          line: "Keep a few months of cash",
          say: "A common target is three to six months of real expenses, somewhere boring and reachable.",
          visual: "grid",
        },
        {
          kicker: "Then",
          line: "Now take the long risk",
          say: "After that, the stock market is a tool. Before that, it is a way to sell at the worst moment.",
          visual: "ring",
        },
      ],
    },
  ],
  kitchen: [
    {
      id: "kitchen-onion",
      title: "Why onions make you cry",
      caption: "Cut an onion and enzymes make syn-propanethial-S-oxide, a gas that stings wet eyes.",
      tags: ["onions", "cooking", "science"],
      status: "queued",
      beats: [
        {
          kicker: "The cut",
          line: "An onion is a chemistry set",
          say: "Cutting an onion breaks cells that were keeping two ingredients apart.",
          visual: "type",
        },
        {
          kicker: "The gas",
          line: "Enzymes build a sting",
          say: "Those ingredients mix and make a gas called syn-propanethial-S-oxide.",
          visual: "orbit",
        },
        {
          kicker: "Your eyes",
          line: "It hits the water in your eyes",
          say: "The gas reaches your eyes, meets the water there, and the sting is a little acid.",
          visual: "ring",
        },
        {
          kicker: "Less of it",
          line: "Sharp knife. Cold onion.",
          say: "A sharp knife crushes fewer cells. A cold onion releases less gas. Tears are optional.",
          visual: "grid",
        },
      ],
    },
    {
      id: "kitchen-bread",
      title: "Stale bread is not just dry",
      caption: "Bread stales when starch recrystallizes. The fridge speeds that up. The freezer pauses it.",
      tags: ["bread", "cooking", "science"],
      status: "queued",
      beats: [
        {
          kicker: "Day two",
          line: "Stale is not just dry",
          say: "Yesterday's bread is not only losing water. The starch inside is recrystallizing.",
          visual: "type",
        },
        {
          kicker: "The name",
          line: "That is retrogradation",
          say: "The process is called retrogradation. The crumb firms up even in a sealed bag.",
          visual: "grid",
        },
        {
          kicker: "The fridge",
          line: "The fridge makes it worse",
          say: "A fridge speeds that crystallization up. A freezer pauses it. The counter is kinder than the cold shelf.",
          visual: "bars",
        },
        {
          kicker: "The fix",
          line: "Heat softens it again",
          say: "Toast or a hot pan melts those crystals for a while. That is why stale bread wants a pan, not a lecture.",
          visual: "ring",
        },
      ],
    },
    {
      id: "kitchen-steak",
      title: "Rest the steak",
      caption: "A hot steak's muscle fibers are still tense. A few minutes of rest means less juice on the board.",
      tags: ["steak", "cooking", "resting meat"],
      status: "queued",
      beats: [
        {
          kicker: "Off the heat",
          line: "Do not cut it yet",
          say: "A steak straight off the heat is still tense. Cut it now and the juice runs onto the board.",
          visual: "type",
        },
        {
          kicker: "What people say",
          line: "The juice does not crawl back in",
          say: "The old line says the juices reabsorb. What actually changes is the muscle.",
          visual: "bars",
        },
        {
          kicker: "What happens",
          line: "The fibers relax",
          say: "Give it a few minutes. The fibers loosen, so a slice squeezes out less of what is inside.",
          visual: "orbit",
        },
        {
          kicker: "The plate",
          line: "Rest it. Then slice.",
          say: "Tent it loosely and wait. The steak stays hotter than you think, and the slice stays wetter.",
          visual: "ring",
        },
      ],
    },
    {
      id: "kitchen-salt",
      title: "Salt the pasta water for taste",
      caption: "Salted pasta water seasons the noodle as it hydrates. The boiling-point change is tiny.",
      tags: ["pasta", "salt", "cooking"],
      status: "queued",
      beats: [
        {
          kicker: "The pot",
          line: "Salt the water. Not for boiling.",
          say: "People salt pasta water and argue about boiling points. That is the wrong reason.",
          visual: "type",
        },
        {
          kicker: "The myth",
          line: "The boil barely moves",
          say: "A normal handful of salt changes the boiling point by a fraction of a degree. You will not notice.",
          visual: "bars",
        },
        {
          kicker: "The real reason",
          line: "The noodle drinks the salt",
          say: "The noodle hydrates in that water, so the salt seasons it all the way through.",
          visual: "orbit",
        },
        {
          kicker: "Too late",
          line: "Sauce on top cannot catch up",
          say: "Salt tossed on at the end sits on the surface. The water was your only chance inside the noodle.",
          visual: "ring",
        },
      ],
    },
  ],
  words: [
    {
      id: "words-goodbye",
      title: "Goodbye is a blessing",
      caption: "Goodbye is worn down from God be with ye.",
      tags: ["etymology", "English", "words"],
      status: "queued",
      beats: [
        {
          kicker: "At the door",
          line: "Goodbye is a worn-down blessing",
          say: "Goodbye did not start as a bland sign-off. It is what is left of God be with ye.",
          visual: "type",
        },
        {
          kicker: "The wear",
          line: "Said fast, for centuries",
          say: "People said it quickly, for centuries, until the words glued themselves into one.",
          visual: "bars",
        },
        {
          kicker: "Still in there",
          line: "God be with ye",
          say: "You can still hear the shape of it if you slow the word all the way down.",
          visual: "orbit",
        },
        {
          kicker: "Tonight",
          line: "You are still blessing them",
          say: "So when you say goodbye, you are still, technically, wishing someone well at the door.",
          visual: "ring",
        },
      ],
    },
    {
      id: "words-ok",
      title: "OK started as a joke",
      caption: "OK shows up in a Boston newspaper in 1839 as a joke shortening of oll korrect.",
      tags: ["OK", "etymology", "Boston"],
      status: "queued",
      beats: [
        {
          kicker: "1839",
          line: "OK started as a misspelling",
          say: "The most useful word in English shows up as a joke. Boston, 1839.",
          visual: "type",
        },
        {
          kicker: "The gag",
          line: "Oll korrect",
          say: "A newspaper abbreviated oll korrect, a deliberate misspelling of all correct, down to O.K.",
          visual: "grid",
        },
        {
          kicker: "1840",
          line: "A campaign spread it",
          say: "The next year, Martin Van Buren's nickname, Old Kinderhook, gave the letters another push.",
          visual: "bars",
        },
        {
          kicker: "Now",
          line: "A joke that conquered the language",
          say: "The gag stuck, then left the joke behind. OK is now the word you use when you agree to anything.",
          visual: "ring",
        },
      ],
    },
    {
      id: "words-salary",
      title: "Salary still carries salt",
      caption: "Salary comes from Latin salarium, tied to sal, salt. The paid-in-salt story is the disputed part.",
      tags: ["salary", "etymology", "Latin"],
      status: "queued",
      beats: [
        {
          kicker: "Latin",
          line: "Salary comes from salt",
          say: "Salary comes from the Latin salarium, and that word is tied to sal, salt.",
          visual: "type",
        },
        {
          kicker: "The slogan",
          line: "Soldiers paid in salt",
          say: "The tidy story says Roman soldiers were paid in salt. The sources are shakier than the slogan.",
          visual: "bars",
        },
        {
          kicker: "What holds",
          line: "The word kept the salt",
          say: "What we can say cleanly is the word for pay still carries the word for salt.",
          visual: "grid",
        },
        {
          kicker: "Worth",
          line: "Are you worth your salt",
          say: "Worth your salt survived. The payroll story is the part to hold lightly.",
          visual: "ring",
        },
      ],
    },
    {
      id: "words-nightmare",
      title: "Nightmare was not a horse",
      caption: "In Old English, a mare was a crushing spirit said to sit on a sleeper's chest. The horse came later.",
      tags: ["nightmare", "etymology", "folklore"],
      status: "queued",
      beats: [
        {
          kicker: "Old English",
          line: "The mare was not a horse",
          say: "In nightmare, mare is not the animal. In Old English a mare was a spirit that tormented sleepers.",
          visual: "type",
        },
        {
          kicker: "The visit",
          line: "It sat on your chest",
          say: "The story says it sat on your chest in the dark and pinned you there.",
          visual: "ring",
        },
        {
          kicker: "The word",
          line: "Night plus that spirit",
          say: "Night plus mare simply named the thing that came for you after dark.",
          visual: "orbit",
        },
        {
          kicker: "The pictures",
          line: "Painters added the horse",
          say: "Horses showed up later, in the paintings. The word was about pressure, not a stable.",
          visual: "grid",
        },
      ],
    },
  ],
};

export function nicheById(id: NicheId): Niche {
  return NICHES.find((niche) => niche.id === id) ?? NICHES[0];
}

export function bankFor(niche: NicheId): ShortItem[] {
  return BANK[niche].map((item) => ({
    ...item,
    status: "queued" as const,
    beats: item.beats.map((beat) => ({ ...beat })),
    tags: [...item.tags],
  }));
}

export function defaultName(name: string): boolean {
  return NICHES.some((niche) => niche.name === name);
}

export function isReady(item: ShortItem): boolean {
  return (
    item.title.trim().length > 0 &&
    item.title.trim().toLowerCase() !== "untitled short" &&
    item.beats.every((beat) => beat.line.trim().length > 0 && beat.say.trim().length > 0)
  );
}

export function cronFor(hourLocal: number, cadence: Cadence): string {
  const probe = new Date();
  probe.setHours(hourLocal, 0, 0, 0);
  const utcHour = probe.getUTCHours();
  const days = cadence === "weekdays" ? "1-5" : "*";
  return `0 ${utcHour} * * ${days}`;
}

export function formatHour(hour: number): string {
  const suffix = hour >= 12 ? "PM" : "AM";
  const hr = hour % 12 === 0 ? 12 : hour % 12;
  return `${hr}:00 ${suffix}`;
}

export function voiceEngine(voice: VoiceId): string {
  return VOICES.find((item) => item.id === voice)?.engine ?? VOICES[0].engine;
}

export function blankShort(): ShortItem {
  const id = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now());
  return {
    id: `custom-${id}`,
    title: "Untitled short",
    caption: "",
    tags: ["Shorts"],
    status: "queued",
    custom: true,
    beats: [
      { kicker: "Hook", line: "", say: "", visual: "type" },
      { kicker: "Turn", line: "", say: "", visual: "orbit" },
      { kicker: "Proof", line: "", say: "", visual: "bars" },
      { kicker: "Payoff", line: "", say: "", visual: "ring" },
    ],
  };
}
