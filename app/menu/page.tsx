import type { Metadata } from "next";
import { MenuItemCard } from "../components/MenuItemCard";
import { SectionHeading } from "../components/SectionHeading";
import { categories, categoryId, itemsIn, type Category } from "../data/menu";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Espresso drinks, cold drinks, pastries baked every morning and pressed sandwiches at Brew & Co in Carroll Gardens, Brooklyn.",
};

const intros: Record<Category, string> = {
  "Espresso drinks": "Every drink starts with a double shot of our house blend.",
  "Cold drinks": "Poured over ice, from slow-steeped cold brew to a caffeine-free hibiscus lemonade.",
  Pastries: "Baked in our back room every morning. When they're gone, they're gone.",
  Sandwiches: "Made to order. The egg and cheddar is served until 11 am, the rest all day.",
};

export default function MenuPage() {
  return (
    <>
      <section data-tone="oat" aria-labelledby="menu-title" className="pb-section-sm">
        <div className="mx-auto max-w-sheet px-gutter pt-6">
          <h1
            id="menu-title"
            className="text-center font-display font-display-heavy uppercase text-display-hero text-headline"
          >
            Menu
          </h1>
          <p className="mx-auto mt-6 max-w-[46ch] text-center text-lead text-fg-muted">
            Coffee, pastries and light lunches, served from opening until close.
          </p>
        </div>
      </section>

      <nav
        aria-label="Menu sections"
        data-tone="oat"
        className="sticky top-0 z-20 border-b border-rule"
      >
        <ul className="mx-auto flex max-w-sheet gap-x-7 overflow-x-auto px-gutter [scrollbar-width:none] sm:justify-center">
          {categories.map((c) => (
            <li key={c} className="shrink-0">
              <a
                href={`#${categoryId(c)}`}
                className="inline-block py-3.5 text-label uppercase hover:underline underline-offset-[6px]"
              >
                {c}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {categories.map((c, i) => {
        const id = categoryId(c);
        return (
          <section
            key={c}
            id={id}
            data-tone={i % 2 === 0 ? "milk" : "oat"}
            aria-labelledby={`${id}-title`}
            className="scroll-mt-12 py-section-sm"
          >
            <div className="mx-auto max-w-sheet px-gutter">
              <SectionHeading id={`${id}-title`} title={c} intro={intros[c]} />
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {itemsIn(c).map((item) => (
                  <li key={item.slug} className="flex">
                    <MenuItemCard item={item} className="w-full" />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </>
  );
}
