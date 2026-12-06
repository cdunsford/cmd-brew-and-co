import Link from "next/link";
import { cafe, eventTimeRange, recurringEvents } from "../data/events";
import { Logo } from "./Logo";

const linkClass = "inline-block py-1.5 text-small text-fg hover:underline underline-offset-4";
const titleClass = "mb-4 font-mono text-label font-normal uppercase text-fg-muted";

export function Footer() {
  return (
    <footer data-tone="espresso" className="py-section-sm">
      <div className="mx-auto max-w-sheet px-gutter">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Logo className="h-14" />
            <address className="mt-6 text-small not-italic text-fg-muted">
              {cafe.street}
              <br />
              {cafe.area}
              <br />
              {cafe.phone}
            </address>
          </div>

          <div>
            <h2 className={titleClass}>Hours</h2>
            <ul className="text-small text-fg">
              {cafe.hoursText.map((line) => (
                <li key={line} className="py-1.5">
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={titleClass}>Café</h2>
            <ul>
              <li>
                <Link href="/menu" className={linkClass}>
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/about" className={linkClass}>
                  Our story
                </Link>
              </li>
              <li>
                <Link href="/#events" className={linkClass}>
                  Events
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={titleClass}>Every week</h2>
            <ul className="text-small text-fg">
              {recurringEvents.map((e) => (
                <li key={e.id} className="py-1.5">
                  {e.title}
                  <span className="block text-fg-muted">
                    {e.weekday === 5 ? "Fridays" : "Saturdays"}, {eventTimeRange(e)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="my-10 border-t border-rule" />

        <div className="flex flex-col gap-2 text-micro uppercase text-fg-muted sm:flex-row sm:justify-between">
          <p>Brew &amp; Co, Brooklyn</p>
          <p>
            Photos from{" "}
            <a
              href="https://www.pexels.com"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-fg"
            >
              Pexels (opens in new tab)
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
