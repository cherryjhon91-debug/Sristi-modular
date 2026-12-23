export type Img = { src: string; alt: string };
export type Product = {
  slug: string;
  name: string;
  short: string;
  headline: string;
  summary: string;
  body: string;
  range: { name: string; note: string }[];
  specs?: { label: string; value: string }[];
  images: [Img, Img, Img, Img];
  thickness?: boolean;
};

const img = (name: string, alt: string): Img => ({ src: `/images/${name}.jpg`, alt });

// Ranges and specifications come from the company's published product list and
// specification sheet. Do not add figures here that Srishti has not confirmed.
export const products: Product[] = [
  {
    slug: "modular-office-workstations",
    name: "Modular office workstations",
    short: "workstations",
    headline: "Desks that grow with the team",
    summary: "Shared desking built on a sliding-tile panel system, with power and data carried inside the spine.",
    body: "Each workstation hangs off a panel spine, so a row of two can become a row of six without starting again. Choose fabric, glass, metal or marker-board tiles above the desk, and laminate below it. Cables run through raceways in the panel rather than across the floor.",
    range: [
      { name: "Straight and linear", note: "Face-to-face rows for open floors" },
      { name: "120 degree", note: "Three-way clusters with a wider reach" },
      { name: "Pentagon", note: "Corner-led desks for focused work" },
      { name: "Managerial", note: "More surface and storage for team leads" },
      { name: "Lab and classroom", note: "Training rooms and computer labs" },
    ],
    specs: [
      { label: "Four-sharing size", value: "3000 mm long, 600 mm deep, 1200 mm high" },
      { label: "Panel system", value: "60 mm sliding tile, CRCA steel or aluminium" },
      { label: "Table top", value: "25 mm pre-laminated particle board" },
      { label: "Edges", value: "2 mm edge banding all round" },
      { label: "Wiring", value: "Two-level raceway in the spine, skirting raceway for data" },
      { label: "Side storage", value: "900 × 450 × 720 mm" },
    ],
    images: [
      img("workstations-1", "Long shared workstation between glass partitions, with mesh chairs and open shelving"),
      img("workstations-2", "Open office floor with rows of low-screen workstations"),
      img("workstations-3", "White workstations with pedestal drawers and mesh task chairs"),
      img("workstations-4", "Large office floor with timber-fronted workstations and a shared table"),
    ],
  },
  {
    slug: "executive-office-furniture",
    name: "Executive office furniture",
    short: "executive furniture",
    headline: "A cabin that works as hard as you do",
    summary: "Executive, director and managerial desks with matching storage and room for visitors.",
    body: "A cabin has to handle focused work, a quick meeting and a first impression. We plan the desk, side unit and back storage together, so finishes match and everything you reach for is close by.",
    range: [
      { name: "Executive tables", note: "Main desk with side return" },
      { name: "Director tables", note: "Larger tops with back storage" },
      { name: "Managerial workstations", note: "Semi-private desks for team leads" },
      { name: "Chairs", note: "Executive and visitor seating" },
    ],
    images: [
      img("executive-1", "Executive cabin with a pale desk, dark panelling and two upholstered visitor chairs"),
      img("executive-2", "Walnut executive desk in front of blue shelving and a glazed meeting room"),
      img("executive-3", "Bright cabin with a sculpted white desk and wall-mounted storage"),
      img("executive-4", "Executive desk beside full-height windows with a dark credenza behind"),
    ],
  },
  {
    slug: "office-partitions-and-cubicles",
    name: "Office partitions and cubicles",
    short: "partitions",
    headline: "Divide the floor, keep the light",
    summary: "Full-height and desk-height partitions from 30 to 75 mm thick, solid or glazed.",
    body: "Partitions decide how a floor sounds, how far daylight travels and how easily the plan can change. Ours are built from metal channels and removable tiles, with raceways for cabling and pin-up or magnetic boards where a team needs them.",
    range: [
      { name: "Full-height partitions", note: "Cabins and meeting rooms" },
      { name: "Desk-height cubicles", note: "Privacy while seated" },
      { name: "Glazed panels", note: "Separation without losing daylight" },
      { name: "Fabric and laminate tiles", note: "Softer sound, hard-wearing base" },
      { name: "Pin-up and magnetic boards", note: "Fitted into the panel" },
    ],
    specs: [
      { label: "Thicknesses", value: "75, 60, 50 and 30 mm" },
      { label: "Channels", value: "CRCA steel or aluminium, 1.2 to 1.6 mm" },
      { label: "Raceway", value: "100 mm internal height" },
      { label: "Finish", value: "Powder coated or anodised" },
    ],
    images: [
      img("partitions-1", "Corridor lined with full-height black-framed glass partitions"),
      img("partitions-2", "Glazed meeting rooms either side of a polished concrete corridor"),
      img("partitions-3", "Framed glass meeting room inside a dark stone office"),
      img("partitions-4", "Office corridor with a coloured glass partition wall"),
    ],
    thickness: true,
  },
  {
    slug: "conference-tables",
    name: "Conference tables",
    short: "conference tables",
    headline: "Everyone at the same table",
    summary: "Conference, discussion and training tables sized to the room and the number of seats.",
    body: "We start with how many people meet and how often, then work out the table shape and the space needed to move around it. Tops can be planned with a central channel, so laptops and screens connect without trailing cables.",
    range: [
      { name: "Conference tables", note: "Boardrooms and larger meetings" },
      { name: "Discussion tables", note: "Small rooms and cabins" },
      { name: "Training tables", note: "Classroom and workshop layouts" },
    ],
    images: [
      img("conference-1", "Oval conference table with tan leather chairs beside a glass wall"),
      img("conference-2", "Timber-panelled meeting room with a boat-shaped table"),
      img("conference-3", "Long boardroom table under a slatted ceiling"),
      img("conference-4", "Conference room with a wraparound window and high-backed chairs"),
    ],
  },
  {
    slug: "reception-furniture",
    name: "Reception furniture",
    short: "reception furniture",
    headline: "The first thing visitors touch",
    summary: "Reception counters and waiting areas that set the tone for the rest of the office.",
    body: "A counter has to greet standing visitors and suit someone seated behind it all day. We design both sides of it: the front that people see, and the working surface, storage and wiring they don't.",
    range: [
      { name: "Reception tables", note: "Straight, curved and L-shaped counters" },
      { name: "Waiting seating", note: "Multi-seaters and visitor chairs" },
    ],
    images: [
      img("reception-1", "Fluted walnut reception desk against a plaster wall with an olive tree"),
      img("reception-2", "Backlit stone reception counter framed by vertical timber slats"),
      img("reception-3", "Reception lobby with timber ceiling, stone counter and lounge seating"),
      img("reception-4", "Pale timber lobby with a stone desk and curved seating"),
    ],
  },
  {
    slug: "storage-and-filing-systems",
    name: "Storage and filing systems",
    short: "storage",
    headline: "A place for all of it",
    summary: "Pedestals, overhead cabinets, lockers and full-height storage that match your desks.",
    body: "Storage works when it sits where people need it. Pedestals roll under the desk, overhead cabinets use the panel above it, and full-height units double as a divider between teams.",
    range: [
      { name: "Filing storage", note: "Drawers and cabinets for records" },
      { name: "Low-height storage", note: "Units that double as a surface" },
      { name: "Full-height storage", note: "Floor-to-ceiling capacity" },
      { name: "Overhead cabinets", note: "Fixed to the workstation panel" },
      { name: "Pedestal units", note: "Mobile drawers for each desk" },
      { name: "Lockers", note: "Personal storage for shared floors" },
    ],
    specs: [
      { label: "Metal tiles", value: "0.6 mm CRCA steel, grade D (IS 513)" },
      { label: "Finish", value: "Epoxy-polyester powder coat" },
      { label: "Fittings", value: "Auto-closing hinges, recessed handles, locks" },
      { label: "Base", value: "Levellers on every unit" },
    ],
    images: [
      img("storage-1", "Low walnut office cabinet with metal handles beside a task chair"),
      img("storage-2", "Full-height dark timber shelving lit from within"),
      img("storage-3", "Wall of grey filing drawers with several left open"),
      img("storage-4", "Bank of personal lockers with recessed handles in sunlight"),
    ],
  },
  {
    slug: "modular-interiors",
    name: "Modular interiors",
    short: "interiors",
    headline: "The whole floor, planned as one",
    summary: "Furniture, partitions, storage and breakout areas designed together for the full office.",
    body: "When one team plans the whole floor, finishes match and the gaps disappear. Bring us a floor plan and headcount. We'll work through where people sit, meet, wait and eat, then furnish it.",
    range: [
      { name: "Open desking", note: "Flexible floors without fixed panels" },
      { name: "Cafeteria and canteen", note: "Tables and seating for breaks" },
      { name: "Labs and classrooms", note: "Rows planned around sight lines" },
      { name: "Breakout areas", note: "Informal seating between teams" },
    ],
    images: [
      img("interiors-1", "Office floor with lounge seating, timber ceiling and glazed rooms"),
      img("interiors-2", "Double-height breakout space with a planted stone wall and coral sofas"),
      img("interiors-3", "Fitted cabinetry with open shelving and globe pendant lights"),
      img("interiors-4", "Light breakout area with shell chairs and a long upholstered bench"),
    ],
  },
  {
    slug: "customized-furniture-solutions",
    name: "Customized furniture solutions",
    short: "custom furniture",
    headline: "Made to your drawing",
    summary: "One-off pieces and adapted systems for rooms that standard sizes don't fit.",
    body: "Some rooms have a column in the wrong place, or need a desk nobody makes. Send us a sketch, a photo or a measurement and our design team will develop it into something that can be built.",
    range: [
      { name: "Tailor-made desks and tables", note: "Your sizes and shapes" },
      { name: "Fitted storage", note: "Built around the room" },
      { name: "Fabric and finish matching", note: "Colours chosen to suit your interior" },
      { name: "Accessories", note: "Keyboard trays and CPU stands" },
    ],
    images: [
      img("custom-3", "Close view of hexagonal walnut marquetry and an oiled timber edge"),
      img("custom-2", "Office with a curved glass room, planter bench and fitted desks"),
      img("custom-1", "Birch plywood drawer unit with a clean finger-pull front"),
      img("custom-4", "Fitted ash storage wall with dark recessed handles"),
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
