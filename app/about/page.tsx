import type { Metadata } from "next";
import Image from "next/image";
import { PhotoStrip } from "../components/PhotoStrip";
import { ReserveButton } from "../components/ReserveButton";
import { SectionHeading } from "../components/SectionHeading";
import { cafe } from "../data/events";
import { photos } from "../data/images";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "How Maya Okafor and Dan Reyes turned an old hardware store on Court Street into Brew & Co, a neighborhood café in Brooklyn.",
};

const values = [
  { photo: photos["flat-white"], caption: "Coffee we choose and taste every week" },
  { photo: photos.baking, caption: "Dough started the night before" },
  { photo: photos["caprese-focaccia"], caption: "Lunch made to order" },
  { photo: photos["butter-croissant"], caption: "Croissants out by 7" },
];

export default function AboutPage() {
  return (
    <>
      <section data-tone="oat" aria-labelledby="about-title" className="pb-section-sm">
        <div className="mx-auto max-w-sheet px-gutter pt-6">
          <h1
            id="about-title"
            className="text-center font-display font-display-heavy uppercase text-display-hero text-headline"
          >
            Our story
          </h1>
          <p className="mx-auto mt-6 max-w-[46ch] text-center text-lead text-fg-muted">
            Two friends, an old hardware store and ten years of mornings on Court Street.
          </p>
          <div className="relative mt-10 aspect-[4/5] sm:aspect-video">
            <Image
              src={photos.founders.src}
              alt={photos.founders.alt}
              fill
              preload
              sizes="(min-width: 72rem) 70rem, 100vw"
              className="rounded-media object-cover object-[50%_30%]"
            />
          </div>
        </div>
      </section>

      <section data-tone="milk" aria-labelledby="start-title" className="py-section">
        <div className="mx-auto max-w-sheet px-gutter">
          <SectionHeading id="start-title" title="How it started" />
        </div>
        <div className="mx-auto grid max-w-sheet gap-10 px-gutter lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <div className="max-w-measure space-y-5 text-body">
              <p>
                Maya Okafor grew up above her aunt&apos;s bakery in Flatbush, folding dough before school. Dan Reyes
                spent eight years pulling shots and roasting coffee at a small roastery in Red Hook. Every morning,
                Maya came in for a cortado on her way to a pastry shift in Manhattan.
              </p>
              <p>
                They talked about opening a place together for three years, mostly across that counter. In the
                spring of 2016, the old Moretti hardware store on Court Street came up for rent. It still had the
                tin ceiling, the 1920s shopfront and a back room just big enough for an oven. They signed the lease
                the same week.
              </p>
              <p>
                The first winter was slow. Dan kept the second-hand espresso machine running with parts he found
                online. Maya baked forty croissants a day and gave away whatever was left at closing. Neighbors
                started bringing friends. A songwriter from down the street asked if she could play one Friday
                night, and the open mic has run every week since.
              </p>
              <p>
                Today there are eleven of us. Dan still chooses every coffee we serve and runs the Saturday
                tastings himself. Maya is in at 4:30 every morning, laminating dough. The hardware store&apos;s old
                key drawers hold our loose-leaf tea, and the regular who first asked us for an oat flat white still
                sits by the window.
              </p>
              <blockquote className="max-w-[46ch] border-s-2 border-rule ps-5 text-lead">
                <p>&ldquo;We wanted a place where you see the same faces every morning. Turns out that&apos;s the whole job.&rdquo;</p>
                <footer className="mt-2 text-small text-fg-muted">Maya Okafor, co-founder</footer>
              </blockquote>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] lg:sticky lg:top-8">
              <Image
                src={photos.latteArt.src}
                alt={photos.latteArt.alt}
                fill
                sizes="(min-width: 64rem) 28rem, 90vw"
                className="rounded-media object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section data-tone="oat" aria-labelledby="care-title" className="py-section">
        <div className="mx-auto max-w-sheet px-gutter">
          <SectionHeading
            id="care-title"
            title="Made here"
            intro="Everything on the counter is made here or by people we know by name."
          />
          <PhotoStrip items={values} />
        </div>
      </section>

      <section data-tone="sand" aria-labelledby="visit-title" className="py-section">
        <div className="mx-auto max-w-sheet px-gutter text-center">
          <SectionHeading
            id="visit-title"
            title="Come and say hello"
            intro={`${cafe.street}, ${cafe.area}. Open every day from 7 am.`}
          />
          <ReserveButton size="lg" />
        </div>
      </section>
    </>
  );
}
