/**
 * Every photo on the site, in one place. All are stock photos from Pexels
 * (https://www.pexels.com), used under the Pexels license; the comment on each
 * entry gives the Pexels photo id. The files were downloaded, resized and
 * converted to webp with the optimize-image skill and are served from
 * public/images (see images.localPatterns in next.config.ts).
 */
export type Photo = { src: string; alt: string };

const local = (name: string, alt: string): Photo => ({
  src: `/images/${name}.webp`,
  alt,
});

export const photos = {
  hero: local("hero", "Sunlit café counter with an espresso machine, shelves of cups and tall windows"), // Pexels #34094296
  baristaPour: local("barista-pour", "Barista pouring steamed milk into a cup on a wooden counter"), // Pexels #30517818
  latteArt: local("latte-art", "Barista pouring a rosetta into a cappuccino"), // Pexels #302899
  baking: local("baking", "Hands kneading dough on a floured counter"), // Pexels #33593100
  founders: local("founders", "Two café owners standing behind their counter"), // Pexels #34164499
  openMic: local("open-mic", "Musician playing an acoustic guitar in a small café"), // Pexels #16015216
  tasting: local("tasting", "Cupping bowls and spoons set out on a wooden table for a coffee tasting"), // Pexels #34505585

  // Menu items, keyed by slug
  espresso: local("espresso", "Double espresso with thick crema in a short glass"), // Pexels #30910187
  cortado: local("cortado", "Cortado in a small glass cup on a wooden table"), // Pexels #1233528
  cappuccino: local("cappuccino", "Cappuccino with a heart in the foam, on a saucer with a spoon"), // Pexels #12620633
  "flat-white": local("flat-white", "Flat white with a tulip pattern, seen from above"), // Pexels #12703064
  latte: local("latte", "Latte with leaf latte art in a black cup"), // Pexels #312418
  mocha: local("mocha", "Mocha topped with chocolate shavings in a glass mug"), // Pexels #7994278
  "honey-cardamom-latte": local("honey-cardamom-latte", "Latte in a ceramic bowl cup next to a slice of pastry"), // Pexels #30707443
  "cold-brew": local("cold-brew", "Cold brew over ice in a cut-glass tumbler in the sun"), // Pexels #2775860
  "iced-latte": local("iced-latte", "Iced latte with milk swirling through espresso in a glass"), // Pexels #11136849
  "espresso-tonic": local("espresso-tonic", "Espresso tonic over ice in a tall glass on the bar"), // Pexels #28901490
  "iced-matcha-latte": local("iced-matcha-latte", "Iced matcha latte in a short glass on a white table"), // Pexels #8004562
  "sparkling-hibiscus-lemonade": local("sparkling-hibiscus-lemonade", "Red hibiscus lemonade over ice with a straw"), // Pexels #35262915
  "butter-croissant": local("butter-croissant", "Butter croissant on a wooden board"), // Pexels #3892469
  "almond-croissant": local("almond-croissant", "Two croissants on a red plate"), // Pexels #6207315
  "cardamom-bun": local("cardamom-bun", "Cardamom knot bun on a white stand"), // Pexels #4828349
  "sea-salt-chocolate-chip-cookie": local("sea-salt-chocolate-chip-cookie", "Chocolate chip cookies broken open to show melted chunks"), // Pexels #14133096
  "blueberry-muffin": local("blueberry-muffin", "Blueberry muffins cooling on a wire rack"), // Pexels #7935281
  "egg-and-cheddar": local("egg-and-cheddar", "Egg and cheese sandwich held in a paper wrap"), // Pexels #6529866
  "turkey-pesto": local("turkey-pesto", "Pressed sandwich with lettuce and tomato on a seeded roll"), // Pexels #15495552
  "caprese-focaccia": local("caprese-focaccia", "Sandwich with mozzarella, tomato and greens on a plate"), // Pexels #30925490
} satisfies Record<string, Photo>;
