import { ButtonLink } from "./components/Button";
import { EventCard } from "./components/EventCard";
import { FeaturePanel } from "./components/FeaturePanel";
import { IconTile } from "./components/IconTile";
import { Cup, Croissant, IcedGlass, Sandwich } from "./components/icons";
import { Logo } from "./components/Logo";
import { MenuItemCard } from "./components/MenuItemCard";
import { NotchedFrame } from "./components/NotchedFrame";
import { ReserveButton } from "./components/ReserveButton";
import { SectionHeading } from "./components/SectionHeading";
import { recurringEvents } from "./data/events";
import { photos } from "./data/images";
import { featuredItems } from "./data/menu";

const categoryTiles = [
  { href: "/menu#espresso-drinks", label: "See espresso drinks", icon: Cup },
  { href: "/menu#cold-drinks", label: "See cold drinks", icon: IcedGlass },
  { href: "/menu#pastries", label: "See pastries", icon: Croissant },
  { href: "/menu#sandwiches", label: "See sandwiches", icon: Sandwich },
];

export default function Home() {
  return (
    <>
      <section data-tone="oat" aria-labelledby="hero-title" className="pb-section-sm">
        <div className="mx-auto max-w-sheet px-gutter pt-6">
          <p className="text-center text-label uppercase text-fg-muted">Specialty coffee in Carroll Gardens, Brooklyn</p>
          <h1
            id="hero-title"
            className="mt-4 text-center font-display font-display-heavy uppercase text-display-hero text-headline"
          >
            Pull up a chair
          </h1>
          <p className="mx-auto mt-6 max-w-[46ch] text-center text-lead text-fg-muted">
            Coffee roasted in Red Hook, pastries out of the oven by 7, and lunch made to order.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ReserveButton size="lg" />
            <ButtonLink href="/menu" variant="ghost" size="lg">
              See the menu
            </ButtonLink>
          </div>
          <NotchedFrame
            className="mt-10"
            image={photos.hero}
            preload
            topEnd={categoryTiles.map((t) => (
              <IconTile key={t.href} {...t} />
            ))}
            bottomStart={<Logo variant="badge" />}
          />
        </div>
      </section>

      <section data-tone="milk" aria-labelledby="loved-title" className="py-section">
        <div className="mx-auto max-w-sheet px-gutter">
          <SectionHeading
            id="loved-title"
            title="Most loved"
            intro="What the neighborhood orders most, from the first cappuccino to the last cardamom bun."
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredItems.map((item) => (
              <li key={item.slug} className="flex">
                <MenuItemCard item={item} showCategory className="w-full" />
              </li>
            ))}
          </ul>
          <div className="mt-10 flex justify-center">
            <ButtonLink href="/menu" variant="ghost">
              See the full menu
            </ButtonLink>
          </div>
        </div>
      </section>

      <section id="events" data-tone="oat" aria-labelledby="events-title" className="py-section scroll-mt-4">
        <div className="mx-auto max-w-sheet px-gutter">
          <SectionHeading
            id="events-title"
            title="Coming up"
            intro="Open mic every Friday night and a coffee tasting every Saturday morning. Both are free."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {recurringEvents.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </div>
      </section>

      <section data-tone="oat" className="pb-section">
        <div className="mx-auto max-w-sheet px-gutter">
          <FeaturePanel
            id="story-title"
            title="Run by neighbors"
            photo={photos.baristaPour}
            caption={
              <p>
                Maya and Dan opened Brew &amp; Co in 2016 with one espresso machine and a borrowed oven. Ten years
                on, they still open the doors at 7 every morning.
              </p>
            }
            action={
              <ButtonLink href="/about" variant="on-dark">
                Read our story
              </ButtonLink>
            }
          />
        </div>
      </section>
    </>
  );
}
