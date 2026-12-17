import type { SheetPersona } from "@/lib/moodboard-store";

/** Fresh faces and names for newly created audience personas. */
const CAST = [
  { name: "Noor El-Sayed", city: "Barcelona", age: 26 },
  { name: "Hana Sato", city: "Grenoble", age: 23 },
  { name: "Ivy Chen", city: "Berlin", age: 28 },
  { name: "Sofia Reyes", city: "Lisbon", age: 31 },
  { name: "Amira Hassan", city: "Amsterdam", age: 27 },
  { name: "Elena Popov", city: "Prague", age: 29 },
  { name: "Nina Volkova", city: "Tallinn", age: 25 },
  { name: "Clara Mendes", city: "Porto", age: 30 },
  { name: "Zara Okonkwo", city: "Manchester", age: 24 },
  { name: "Yuna Park", city: "Vienna", age: 26 },
  { name: "Leila Farouk", city: "Marseille", age: 33 },
  { name: "Ines Duarte", city: "Zurich", age: 28 },
] as const;

export function portraitUrlFor(seed: string) {
  const value = encodeURIComponent(seed.trim().toLowerCase() || "persona");
  return `https://api.dicebear.com/9.x/notionists/png?seed=${value}&size=256`;
}

function hashSeed(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function slugId(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Give each persona a unique name, city, id and portrait photo.
 * Keeps pain, role, habits and the rest of the analysis intact.
 */
export function mintPersonaCast(people: SheetPersona[], seed: string): SheetPersona[] {
  if (!people.length) return people;
  const offset = hashSeed(seed) % CAST.length;
  const used = new Set<string>();

  return people.map((person, index) => {
    let pick = CAST[(offset + index) % CAST.length];
    let guard = 0;
    while (used.has(pick.name) && guard < CAST.length) {
      pick = CAST[(offset + index + guard + 1) % CAST.length];
      guard += 1;
    }
    used.add(pick.name);
    const id = `${slugId(pick.name)}-${hashSeed(`${seed}:${index}`) % 10000}`;
    return {
      ...person,
      id,
      name: pick.name,
      age: pick.age,
      city: pick.city,
      portrait: portraitUrlFor(id),
      geography: `Lives in ${pick.city}. Moves between home, work and the places her week already takes her.`,
    };
  });
}
