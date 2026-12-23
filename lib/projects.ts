import { products, type Img } from "./products";

export type Space = { slug: string; name: string; text: string; product: string; images: Img[] };

const of = (slug: string, ...idx: number[]) => {
  const p = products.find((x) => x.slug === slug)!;
  return idx.map((i) => p.images[i]);
};

// These are reference interiors, not completed Srishti projects. Replace the images
// with photographs of real installations when they are available.
export const spaces: Space[] = [
  {
    slug: "corporate-interiors",
    name: "Corporate office interiors",
    text: "Complete floors where desks, glazing and breakout space share one palette.",
    product: "modular-interiors",
    images: [...of("modular-interiors", 0, 1, 3), ...of("office-partitions-and-cubicles", 0)],
  },
  {
    slug: "executive-cabins",
    name: "Modern executive cabins",
    text: "Private rooms with space to think, and a second place to sit and talk.",
    product: "executive-office-furniture",
    images: of("executive-office-furniture", 0, 1, 2, 3),
  },
  {
    slug: "workstations",
    name: "Modular workstations",
    text: "Shared desking from tight four-seat clusters to full open floors.",
    product: "modular-office-workstations",
    images: of("modular-office-workstations", 0, 3, 2, 1),
  },
  {
    slug: "conference-rooms",
    name: "Conference rooms",
    text: "Tables shaped to the room, from six seats to a full board.",
    product: "conference-tables",
    images: of("conference-tables", 0, 2, 1, 3),
  },
  {
    slug: "reception-areas",
    name: "Reception areas",
    text: "Counters and seating that say who you are before anyone speaks.",
    product: "reception-furniture",
    images: of("reception-furniture", 0, 1, 2, 3),
  },
  {
    slug: "custom-furniture",
    name: "Customized furniture projects",
    text: "Joinery and fitted pieces drawn for one particular room.",
    product: "customized-furniture-solutions",
    images: [...of("customized-furniture-solutions", 1, 0, 3), ...of("storage-and-filing-systems", 1)],
  },
];
