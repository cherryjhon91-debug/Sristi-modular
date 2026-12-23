// Company facts, taken from srishtimodularsystems.com. Edit here to update the whole site.
export const site = {
  name: "Srishti Modular Systems",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://srishtimodularsystems.com").replace(/\/$/, ""),
  description:
    "Srishti Modular Systems designs, manufactures and supplies modular office furniture and interiors from Secunderabad: workstations, partitions, executive desks, conference tables, reception and storage.",
  email: "srishtimodular@gmail.com",
  contactPerson: "Mr. N. Ramana",
  phones: [
    { label: "+91 98490 07770", href: "tel:+919849007770" },
    { label: "+91 96764 67770", href: "tel:+919676467770" },
    { label: "040 4017 2897", href: "tel:+914040172897" },
  ],
  // Digits only, with country code.
  whatsapp: "919849007770",
  address: ["403A, 4th Floor, Amsri Classic", "S.D. Road, Secunderabad 500003"],
  geo: { lat: 17.441098, lng: 78.501313 },
  mapEmbed: "https://www.google.com/maps?q=17.441098,78.501313(Srishti+Modular+Systems)&z=16&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Srishti+Modular+Systems+Amsri+Classic+Secunderabad",
};

export const nav = [
  { href: "/products", label: "Products" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const whatsappLink = (text = "Hello Srishti Modular Systems, I would like to discuss office furniture.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
