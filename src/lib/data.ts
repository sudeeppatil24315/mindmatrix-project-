export type Species = {
  id: string;
  name: string;
  kannadaName: string;
  scientificName: string;
  status: "Endangered" | "Vulnerable" | "Least Concern";
  location: string;
  image: string;
  emoji: string;
  weight: string;
  length: string;
  diet: string;
  habitat: string;
  fact: string;
};

export const SPECIES: Species[] = [
  {
    id: "tiger",
    name: "Bengal Tiger",
    kannadaName: "ಬೆಂಗಾಲ್ ಟೈಗರ್",
    scientificName: "Panthera tigris tigris",
    status: "Endangered",
    location: "Bandipur N.P.",
    image:
      "https://images.unsplash.com/photo-1508817628294-5a453fa118fb?auto=format&fit=crop&q=80&w=800",
    emoji: "🐅",
    weight: "220 - 660 lbs",
    length: "8 - 10 feet",
    diet: "Carnivore (Deer, wild boar)",
    habitat: "Tropical rainforests, mangroves",
    fact: "No two tigers have the same stripes! Their patterns are unique as fingerprints.",
  },
  {
    id: "elephant",
    name: "Indian Elephant",
    kannadaName: "ಭಾರತೀಯ ಆನೆ",
    scientificName: "Elephas maximus indicus",
    status: "Endangered",
    location: "Nagarhole N.P.",
    image:
      "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&q=80&w=800",
    emoji: "🐘",
    weight: "4,000 - 11,000 lbs",
    length: "18 - 21 feet",
    diet: "Herbivore (Grasses, bark, roots)",
    habitat: "Mixed deciduous forest",
    fact: "Elephants communicate through infrasonic vibrations felt in their feet!",
  },
  {
    id: "leopard",
    name: "Indian Leopard",
    kannadaName: "ಭಾರತೀಯ ಚಿರತೆ",
    scientificName: "Panthera pardus fusca",
    status: "Vulnerable",
    location: "Dandeli W.S.",
    image:
      "https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&q=80&w=800",
    emoji: "🐆",
    weight: "110 - 170 lbs",
    length: "3 - 5 feet",
    diet: "Carnivore (Small mammals, birds)",
    habitat: "Dense forests, rocky terrains",
    fact: "Leopards are excellent swimmers and can jump up to 6 meters!",
  },
  {
    id: "sloth-bear",
    name: "Sloth Bear",
    kannadaName: "ಕರಡಿ",
    scientificName: "Melursus ursinus",
    status: "Vulnerable",
    location: "Daroji Bear Sanctuary",
    image:
      "https://images.unsplash.com/photo-1627581561570-5b58ee110594?auto=format&fit=crop&q=80&w=800",
    emoji: "🐻",
    weight: "120 - 310 lbs",
    length: "5 - 6 feet",
    diet: "Omnivore (Termites, fruits)",
    habitat: "Dry deciduous forests",
    fact: "They have a specialized gap in their teeth to suck up termites!",
  },
  {
    id: "gaur",
    name: "Indian Bison (Gaur)",
    kannadaName: "ಕಾಡುಕೋಣ",
    scientificName: "Bos gaurus",
    status: "Vulnerable",
    location: "Bhadra Wildlife Sanctuary",
    image:
      "https://images.unsplash.com/photo-1626244696112-588aa93e7f90?auto=format&fit=crop&q=80&w=800",
    emoji: "🐃",
    weight: "1,500 - 3,300 lbs",
    length: "8 - 11 feet",
    diet: "Herbivore (Grasses, leaves)",
    habitat: "Evergreen and moist deciduous forests",
    fact: "Gaur are the largest extant bovine species in the world.",
  },
  {
    id: "malabar-squirrel",
    name: "Malabar Giant Squirrel",
    kannadaName: "ಮಲಬಾರ್ ಅಳಿಲು",
    scientificName: "Ratufa indica",
    status: "Least Concern",
    location: "Western Ghats",
    image:
      "https://images.unsplash.com/photo-1647413484258-fcd1f349f4c3?auto=format&fit=crop&q=80&w=800",
    emoji: "🐿️",
    weight: "3 - 5 lbs",
    length: "2.5 - 3 feet",
    diet: "Omnivore (Fruits, nuts, bark)",
    habitat: "Tropical deciduous and moist forests",
    fact: "They can leap up to 6 meters from tree to tree!",
  },
  {
    id: "king-cobra",
    name: "King Cobra",
    kannadaName: "ಕಾಳಿಂಗ ಸರ್ಪ",
    scientificName: "Ophiophagus hannah",
    status: "Vulnerable",
    location: "Agumbe Rainforest",
    image:
      "https://images.unsplash.com/photo-1634629437895-365d9c228d4e?auto=format&fit=crop&q=80&w=800",
    emoji: "🐍",
    weight: "13 - 20 lbs",
    length: "10 - 13 feet",
    diet: "Carnivore (Other snakes)",
    habitat: "Dense rainforests, bamboo thickets",
    fact: "The king cobra is the only snake in the world that builds a nest for its eggs.",
  },
  {
    id: "peafowl",
    name: "Indian Peafowl",
    kannadaName: "ನವಿಲು",
    scientificName: "Pavo cristatus",
    status: "Least Concern",
    location: "Statewide",
    image:
      "https://images.unsplash.com/photo-1621217646944-77bed793e798?auto=format&fit=crop&q=80&w=800",
    emoji: "🦚",
    weight: "9 - 13 lbs",
    length: "3 - 4 feet",
    diet: "Omnivore (Seeds, insects)",
    habitat: "Open forests, village outskirts",
    fact: "The peacock is the national bird of India and symbol of grace.",
  },
];

export const ALERTS = [
  {
    id: 1,
    title: "Elephant Herd Movement",
    location: "Bandipur Corridor North",
    expires: "2h",
    status: "Active",
    icon: "🐘",
  },
  {
    id: 2,
    title: "Lone Bull Elephant",
    location: "Nagarhole Perimeter Zone",
    expires: "1h 15m",
    status: "Active",
    icon: "🐘",
  },
  {
    id: 3,
    title: "Leopard Sighting",
    location: "Tea Estate Sector 4",
    expires: "Expired 4h ago",
    status: "Expired",
    icon: "🐆",
  },
];

export const SOUNDS = [
  {
    id: 1,
    name: "Indian Cuckoo",
    scientific: "Cuculus micropterus",
    fact: "Known for its distinctive four-note call.",
  },
  {
    id: 2,
    name: "Asian Elephant",
    scientific: "Elephas maximus",
    fact: "Can hear low-frequency sounds for miles.",
  },
  {
    id: 3,
    name: "Bengal Tiger",
    scientific: "Panthera tigris tigris",
    fact: "Roar can be heard 3 kilometers away.",
  },
  {
    id: 4,
    name: "King Cobra",
    scientific: "Ophiophagus hannah",
    fact: "Hiss sounds like a dog growl.",
  },
];

export const BADGES = [
  {
    id: "scout",
    title: "Forest Scout",
    icon: "🌱",
    desc: "Open app for the first time",
  },
  {
    id: "watcher",
    title: "Wildlife Watcher",
    icon: "👁️",
    desc: "Read 5 Wiki species",
  },
  {
    id: "hero",
    title: "Community Hero",
    icon: "🚨",
    desc: "Submit first alert",
  },
];

export const SAFETY_GUIDES = [
  {
    id: 1,
    title: "Elephant Encounters",
    color: "text-gold",
    icon: "Eye",
    content:
      "Elephants are highly intelligent and protective. Maintain distance and silence. 1. Stay silent. 2. Slowly back away. 3. Find sturdy cover.",
  },
  {
    id: 2,
    title: "Leopard Sightings",
    color: "text-primary-brand",
    icon: "Plus",
    content:
      "Never corner a big cat. Give them an escape route. 1. Do not run. 2. Make yourself look big. 3. Maintain eye contact while backing away.",
  },
  {
    id: 3,
    title: "Sloth Bear Safety",
    color: "text-primary-brand",
    icon: "Navigation",
    content:
      "Bears have poor eyesight. 1. Travel in groups. 2. Carry a stick. 3. Do not run; stand your ground if they charge.",
  },
];
