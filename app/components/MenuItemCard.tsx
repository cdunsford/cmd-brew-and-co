import Image from "next/image";
import { photoFor, type MenuItem } from "../data/menu";
import { Price } from "./Price";

/**
 * A café menu item. Adapted from the product card spec without add-to-cart:
 * photo on top, then name and price on one line as on a printed menu, then
 * the description. Flags are text labels, never colour alone.
 */
export function MenuItemCard({
  item,
  showCategory = false,
  className = "",
}: {
  item: MenuItem;
  showCategory?: boolean;
  className?: string;
}) {
  const photo = photoFor(item);
  const flags = [item.houseFavorite && "House favorite", item.popular && "Popular"].filter(Boolean) as string[];

  return (
    <article className={`flex flex-col overflow-hidden rounded-card bg-raised ${className}`}>
      <div className="relative aspect-[4/3]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 45vw, 90vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        {showCategory && <p className="text-label uppercase text-fg-muted">{item.category}</p>}
        <div className={`flex items-baseline justify-between gap-4 ${showCategory ? "mt-2" : ""}`}>
          <h3 className="font-display font-display-heavy uppercase text-display-md">{item.name}</h3>
          <Price amount={item.price} />
        </div>
        <p className="mt-3 text-small text-fg-muted">{item.description}</p>
        {flags.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-4" aria-label="Notes">
            {flags.map((f) => (
              <li key={f} className="rounded-tag border border-rule px-2 py-1 text-micro uppercase text-fg">
                {f}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
