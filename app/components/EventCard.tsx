import Image from "next/image";
import { connection } from "next/server";
import { Suspense } from "react";
import { eventTimeRange, formatDay, upcomingEvents, type RecurringEvent } from "../data/events";

const dayName = (e: RecurringEvent) => (e.weekday === 5 ? "Fridays" : "Saturdays");

/** A weekly event series with its next few dates. */
export function EventCard({ event }: { event: RecurringEvent }) {
  return (
    <article className="rounded-frame bg-raised p-frame-pad">
      <div className="relative aspect-[4/3]">
        <Image
          src={event.photo.src}
          alt={event.photo.alt}
          fill
          sizes="(min-width: 64rem) 34rem, (min-width: 48rem) 45vw, 90vw"
          className="rounded-media object-cover"
        />
      </div>
      <div className="p-4 sm:p-6">
        <h3 className="font-display font-display-heavy uppercase text-display-md">{event.title}</h3>
        <p className="mt-2 text-body font-bold">
          {dayName(event)}, {eventTimeRange(event)}
        </p>
        <p className="mt-3 max-w-measure text-body text-fg-muted">{event.description}</p>
        <p className="mt-6 text-small text-fg">Next dates</p>
        <Suspense
          fallback={
            <p className="mt-2 text-small text-fg-muted">Every {event.weekday === 5 ? "Friday" : "Saturday"}</p>
          }
        >
          <NextDates event={event} />
        </Suspense>
      </div>
    </article>
  );
}

/** Dates depend on today, so they render per request (cacheComponents). */
async function NextDates({ event }: { event: RecurringEvent }) {
  await connection();
  const dates = upcomingEvents(new Date(), 6)
    .filter((d) => d.event.id === event.id)
    .slice(0, 3);
  return (
    <ul className="mt-2 flex flex-wrap gap-2">
      {dates.map(({ day }) => (
        <li key={day.toISOString()}>
          <time
            dateTime={day.toISOString().slice(0, 10)}
            className="inline-block rounded-control border border-rule px-3 py-2 text-small text-fg"
          >
            {formatDay(day, { weekday: "short", month: "short", day: "numeric" })}
          </time>
        </li>
      ))}
    </ul>
  );
}
