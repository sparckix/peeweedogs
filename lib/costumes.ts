// The PeeWeeDogs costume closet. Each costume has a fun label, an emoji,
// and a prompt fragment fed to the image model. Prompts are written to ADD a
// costume to the *existing* dog while preserving its face, fur, and pose.

export type Costume = {
  id: string;
  label: string;
  emoji: string;
  // Description of just the outfit; the route wraps it with preservation rules.
  outfit: string;
};

export const COSTUMES: Costume[] = [
  {
    id: "pirate",
    label: "Salty Sea Dog",
    emoji: "🏴‍☠️",
    outfit:
      "a black tricorn pirate hat with a skull-and-crossbones, a tiny eyepatch, and a red sash",
  },
  {
    id: "wizard",
    label: "Wizard of Wiener",
    emoji: "🧙",
    outfit:
      "a tall purple wizard hat covered in golden stars and a small matching star-spangled cape",
  },
  {
    id: "superhero",
    label: "Super Floof",
    emoji: "🦸",
    outfit:
      "a shiny red superhero cape, a blue chest emblem, and a tiny domino mask",
  },
  {
    id: "royal",
    label: "Royal Highness",
    emoji: "👑",
    outfit:
      "a golden jeweled crown and a regal red velvet robe trimmed with white ermine fur",
  },
  {
    id: "cowboy",
    label: "Wild West Wiener",
    emoji: "🤠",
    outfit:
      "a brown cowboy hat, a red bandana around the neck, and a little sheriff star badge",
  },
  {
    id: "astronaut",
    label: "Major Tom Wiener",
    emoji: "🚀",
    outfit:
      "a white NASA-style astronaut spacesuit with a bubble helmet and mission patches",
  },
  {
    id: "disco",
    label: "Disco Dachshund",
    emoji: "🕺",
    outfit:
      "a sparkly silver disco jacket, oversized 70s sunglasses, and a gold medallion",
  },
  {
    id: "chef",
    label: "Chef Bratwurst",
    emoji: "👨‍🍳",
    outfit: "a tall white chef's toque hat and a little checkered apron",
  },
  {
    id: "hotdog",
    label: "Meta Hotdog",
    emoji: "🌭",
    outfit:
      "a soft hotdog-bun costume with a squiggle of mustard, worn like a snug bun around the body (very meta for a wiener dog)",
  },
  {
    id: "punk",
    label: "Punk Rock Pup",
    emoji: "🎸",
    outfit:
      "a rainbow mohawk, tiny black leather jacket with studs, and spiked collar",
  },
  {
    id: "winter",
    label: "Cozy Snow Wiener",
    emoji: "🧣",
    outfit:
      "a chunky knitted winter sweater, a fluffy pom-pom beanie, and a striped scarf",
  },
  {
    id: "business",
    label: "CEO of Borking",
    emoji: "💼",
    outfit:
      "a tiny pinstripe business suit with a red power tie and small round glasses",
  },
];

export const COSTUME_MAP: Record<string, Costume> = Object.fromEntries(
  COSTUMES.map((c) => [c.id, c])
);
