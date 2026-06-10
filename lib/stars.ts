// Metadata for the AI-generated "Hall of Fame" dachshund celebrities.
// Image files live in /public/gallery/<id>.png (see scripts/generate-gallery.mjs).

export type Star = {
  id: string;
  name: string;
  title: string;
  bio: string;
};

export const STARS: Star[] = [
  {
    id: "wigglesworth",
    name: "Sir Wigglesworth III",
    title: "🏴‍☠️ Salty Sea Dog",
    bio: "Captain of the S.S. Snausage. Buries treats like buried treasure.",
  },
  {
    id: "barksalot",
    name: "Professor Barksalot",
    title: "🧙 Wizard of Wiener",
    bio: "Tenured in Advanced Borkology. Has never once fetched the stick.",
  },
  {
    id: "captainfloof",
    name: "Captain Floof",
    title: "🦸 Super Floof",
    bio: "Defender of the dropped treat. Weakness: vacuum cleaners.",
  },
  {
    id: "duchess",
    name: "Duchess Pennylick",
    title: "👑 Royal Highness",
    bio: "Will allow you to pet her. Once. Demands the good blanket.",
  },
  {
    id: "texmcnoodle",
    name: "Tex McNoodle",
    title: "🤠 Wild West Wiener",
    bio: "Fastest paw in the West. Wanted in three yards for unlicensed digging.",
  },
  {
    id: "majortom",
    name: "Major Tom Wiener",
    title: "🚀 Spacedog",
    bio: "Ground control to Major Floof. First wiener on the couch... I mean moon.",
  },
  {
    id: "djsausage",
    name: "DJ Sausage",
    title: "🕺 Disco Dachshund",
    bio: "Drops the beat AND the leash. Spins records, chases tail.",
  },
  {
    id: "dotcomstein",
    name: "Dot Comstein",
    title: "💼 CEO of Borking",
    bio: "Disrupting the belly-rub industry. Synergizing snacks since 1999.",
  },
];
