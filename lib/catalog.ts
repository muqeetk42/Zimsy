export const collections = [
  { id: 0, name: "Bouquets", image: "/images/bouquets.webp", alt: "Blush and ivory chenille flowers wrapped in paper", description: "Soft chenille flowers, carefully arranged into a little forever bouquet." },
  { id: 1, name: "Keychains", image: "/images/keychains.webp", alt: "A handmade daisy charm with a gold-tone keyring", description: "A little keepsake for your keys, bag, or someone who makes you smile." },
  { id: 2, name: "Diya holders", image: "/images/diya-holders.webp", alt: "Pink lotus-shaped diya holder with a tealight", description: "Handcrafted petals that bring a little warmth to everyday moments." },
] as const;
export type Collection = (typeof collections)[number];
