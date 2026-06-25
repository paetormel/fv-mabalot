export const CONTACT = {
  address: {
    sitio: "Sitio Paa, Taleb",
    municipality: "Bantay, Ilocos Sur",
    full: "Sitio Paa, Taleb, Bantay, Ilocos Sur",
  },
  coordinates: {
    lat: 17.5827,
    lng: 120.4489,
    zoom: 15,
  },
  phones: [
    { display: "0906 355 1752", href: "tel:+639063551752" },
    { display: "0906 306 8210", href: "tel:+639063068210" },
  ],
  facebook: {
    url: "https://www.facebook.com/francis.mabalot.862440",
    label: "Francis Mabalot",
  },
} as const;

export type Product = {
  id: string;
  name: string;
  tag: string;
  note?: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "white-eggs",
    name: "White Eggs",
    tag: "Eggs",
    note: "Per tray",
    image: "/products/white-eggs.jpg",
    imageAlt: "Tray of fresh white eggs from FV-Mabalot",
    description:
      "Fresh white chicken eggs for households, carinderias, and daily cooking needs.",
  },
  {
    id: "red-eggs",
    name: "Red Eggs",
    tag: "Eggs",
    note: "Per tray",
    image: "/products/red-eggs.jpg",
    imageAlt: "Tray of fresh red-shelled eggs from FV-Mabalot",
    description:
      "Quality red-shelled eggs — a popular choice for local kitchens and food businesses.",
  },
  {
    id: "pugo",
    name: "Pugo",
    tag: "Specialty",
    image: "/products/pugo.jpg",
    imageAlt: "Fresh pugo quail eggs from FV-Mabalot",
    description:
      "Fresh quail eggs for snacks, skewers, and specialty Filipino dishes.",
  },
  {
    id: "balot",
    name: "Balot",
    tag: "Specialty",
    image: "/products/balot.jpg",
    imageAlt: "Balot from FV-Mabalot in Bantay, Ilocos Sur",
    description:
      "Available for retailers and stalls serving this well-loved local favorite.",
  },
  {
    id: "cooking-oil",
    name: "Cooking Oil",
    tag: "Pantry",
    image: "/products/cooking-oil.jpg",
    imageAlt: "Cooking oil available from FV-Mabalot",
    description:
      "Cooking oil available alongside our egg products for added convenience.",
  },
];
