/**
 * Café menu.
 *
 * SOURCE: docs/menu-items.csv. This module is a typed copy of that file.
 * When the CSV changes, regenerate the `items` array below to match it
 * (one entry per row, same order; price converted to cents). Each slug
 * also needs a photo in app/data/images.ts.
 */
import { photos, type Photo } from "./images";

export const categories = [
  "Espresso drinks",
  "Cold drinks",
  "Pastries",
  "Sandwiches",
] as const;

export type Category = (typeof categories)[number];

export type MenuItem = {
  slug: keyof typeof photos;
  category: Category;
  name: string;
  description: string;
  /** Price in cents */
  price: number;
  popular: boolean;
  houseFavorite: boolean;
};

const items: MenuItem[] = [
  { slug: "espresso", category: "Espresso drinks", name: "Espresso", description: "A double shot of our house blend. Notes of milk chocolate and stone fruit.", price: 350, popular: false, houseFavorite: false },
  { slug: "cortado", category: "Espresso drinks", name: "Cortado", description: "Double shot cut with an equal pour of steamed milk. Small, strong and smooth.", price: 450, popular: false, houseFavorite: false },
  { slug: "cappuccino", category: "Espresso drinks", name: "Cappuccino", description: "Double shot under a deep layer of foamed milk. 6 oz.", price: 500, popular: true, houseFavorite: false },
  { slug: "flat-white", category: "Espresso drinks", name: "Flat white", description: "Double ristretto with thin, silky microfoam. 8 oz.", price: 525, popular: false, houseFavorite: false },
  { slug: "latte", category: "Espresso drinks", name: "Latte", description: "Double shot with steamed milk and a thin layer of foam. 12 oz.", price: 550, popular: true, houseFavorite: false },
  { slug: "mocha", category: "Espresso drinks", name: "Mocha", description: "Double shot, dark chocolate ganache made in house, and steamed milk.", price: 600, popular: false, houseFavorite: false },
  { slug: "honey-cardamom-latte", category: "Espresso drinks", name: "Honey cardamom latte", description: "Our latte sweetened with local wildflower honey and freshly ground cardamom.", price: 625, popular: true, houseFavorite: true },
  { slug: "cold-brew", category: "Cold drinks", name: "Cold brew", description: "Single-origin Huila steeped for 18 hours. Served over ice, black or with milk.", price: 500, popular: true, houseFavorite: false },
  { slug: "iced-latte", category: "Cold drinks", name: "Iced latte", description: "Double shot poured over ice and cold whole milk. Oat milk on request.", price: 575, popular: true, houseFavorite: false },
  { slug: "espresso-tonic", category: "Cold drinks", name: "Espresso tonic", description: "Double shot over tonic water, ice and an orange twist. Bright and bitter.", price: 575, popular: false, houseFavorite: true },
  { slug: "iced-matcha-latte", category: "Cold drinks", name: "Iced matcha latte", description: "Ceremonial-grade matcha whisked to order, over ice with your choice of milk.", price: 600, popular: false, houseFavorite: false },
  { slug: "sparkling-hibiscus-lemonade", category: "Cold drinks", name: "Sparkling hibiscus lemonade", description: "Fresh lemon juice, hibiscus tea and sparkling water. Caffeine free.", price: 475, popular: false, houseFavorite: false },
  { slug: "butter-croissant", category: "Pastries", name: "Butter croissant", description: "Laminated over three days and baked every morning. Crisp outside, soft inside.", price: 425, popular: true, houseFavorite: false },
  { slug: "almond-croissant", category: "Pastries", name: "Almond croissant", description: "Twice-baked croissant filled with almond frangipane and topped with toasted almonds.", price: 525, popular: false, houseFavorite: false },
  { slug: "cardamom-bun", category: "Pastries", name: "Cardamom bun", description: "Swedish-style knot rolled with cardamom butter and pearl sugar.", price: 475, popular: true, houseFavorite: true },
  { slug: "sea-salt-chocolate-chip-cookie", category: "Pastries", name: "Sea salt chocolate chip cookie", description: "Brown butter dough, dark chocolate chunks and flaky sea salt. Baked twice a day.", price: 350, popular: false, houseFavorite: false },
  { slug: "blueberry-muffin", category: "Pastries", name: "Blueberry muffin", description: "Buttermilk muffin with fresh blueberries and a lemon sugar crust.", price: 400, popular: false, houseFavorite: false },
  { slug: "egg-and-cheddar", category: "Sandwiches", name: "Egg and cheddar", description: "Soft-scrambled eggs, aged cheddar and chive butter on a toasted brioche bun. Served until 11 am.", price: 850, popular: true, houseFavorite: false },
  { slug: "turkey-pesto", category: "Sandwiches", name: "Turkey pesto", description: "Roast turkey, basil pesto, provolone, tomato and arugula on ciabatta, pressed.", price: 1150, popular: false, houseFavorite: false },
  { slug: "caprese-focaccia", category: "Sandwiches", name: "Caprese focaccia", description: "Fresh mozzarella, heirloom tomato, basil and balsamic glaze on rosemary focaccia. Vegetarian.", price: 1050, popular: false, houseFavorite: true },
];

export const menuItems = items;

export function itemsIn(category: Category) {
  return items.filter((i) => i.category === category);
}

export function categoryId(category: Category) {
  return category.toLowerCase().replace(/\s+/g, "-");
}

/**
 * Home page "Most loved": popular items, taken one category at a time so the
 * grid mixes drinks and food, house favorites first. At most six.
 */
export const featuredItems: MenuItem[] = (() => {
  const queues = categories.map((c) =>
    itemsIn(c)
      .filter((i) => i.popular)
      .sort((a, b) => Number(b.houseFavorite) - Number(a.houseFavorite)),
  );
  const out: MenuItem[] = [];
  while (out.length < 6 && queues.some((q) => q.length)) {
    for (const q of queues) if (q.length && out.length < 6) out.push(q.shift()!);
  }
  return out;
})();

export function photoFor(item: MenuItem): Photo {
  return photos[item.slug];
}
