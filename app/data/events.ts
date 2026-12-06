import { photos, type Photo } from "./images";

export type OpeningHours = { open: number; close: number } | null;

const weekdayHours: OpeningHours = { open: 6 * 60, close: 20 * 60 };

/** Shop details shared by the footer, the reservation form and the events. */
export const cafe = {
  name: "Brew & Co",
  street: "214 Court Street",
  area: "Carroll Gardens, Brooklyn, NY 11231",
  phone: "(718) 555-0142",
  /**
   * Opening and closing time in minutes since midnight, indexed by weekday
   * (0 = Sunday … 6 = Saturday). null means closed. Reservations are taken
   * from opening to the last half-hour slot before close.
   */
  hours: [
    null,
    weekdayHours,
    weekdayHours,
    weekdayHours,
    weekdayHours,
    weekdayHours,
    { open: 7 * 60, close: 21 * 60 },
  ] satisfies OpeningHours[],
  /** The hours above as shown in the footer. Keep the two in step. */
  hoursText: ["Monday to Friday, 6 am to 8 pm", "Saturday, 7 am to 9 pm", "Sunday, closed"],
  maxParty: 8,
};

export type RecurringEvent = {
  id: "open-mic" | "tasting";
  title: string;
  /** 0 = Sunday … 6 = Saturday */
  weekday: number;
  startHour: number;
  startMinute: number;
  endHour: number;
  description: string;
  photo: Photo;
};

export const recurringEvents: RecurringEvent[] = [
  {
    id: "open-mic",
    title: "Open mic night",
    weekday: 5,
    startHour: 19,
    startMinute: 0,
    endHour: 20,
    description:
      "Songs, poems and the odd stand-up set. The sign-up sheet goes on the counter at 6:30 pm. Ten minutes each.",
    photo: photos.openMic,
  },
  {
    id: "tasting",
    title: "Saturday coffee tasting",
    weekday: 6,
    startHour: 10,
    startMinute: 0,
    endHour: 11,
    description:
      "Taste three coffees side by side with Dan, who chooses every coffee we serve, and learn what makes each one different. Free, twelve seats.",
    photo: photos.tasting,
  },
];

export const CAFE_TIME_ZONE = "America/New_York";

/** Calendar date and wall-clock minutes right now at the café, whatever the server's zone. */
export function cafeNow(now: Date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone: CAFE_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  return {
    /** YYYY-MM-DD */
    isoDate: `${parts.year}-${parts.month}-${parts.day}`,
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

/** A calendar day as a UTC-midnight Date, so weekday and formatting never shift by zone. */
export function dayFromIso(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function formatDay(day: Date, opts: Intl.DateTimeFormatOptions) {
  return day.toLocaleDateString("en-US", { timeZone: "UTC", ...opts });
}

export type EventDate = { event: RecurringEvent; day: Date };

/** The next `count` event dates at the café (today included if it hasn't started yet). */
export function upcomingEvents(now: Date, count = 4): EventDate[] {
  const { isoDate, minutes } = cafeNow(now);
  const today = dayFromIso(isoDate);
  const out: EventDate[] = [];
  for (let i = 0; out.length < count && i < 21; i++) {
    const day = new Date(today);
    day.setUTCDate(today.getUTCDate() + i);
    for (const event of recurringEvents) {
      if (day.getUTCDay() !== event.weekday || out.length >= count) continue;
      if (i === 0 && minutes >= event.startHour * 60 + event.startMinute) continue;
      out.push({ event, day });
    }
  }
  return out;
}

/** House time style: "7 am", "6:30 pm". Takes minutes since midnight. */
export function formatClock(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
}

const time = (h: number, m = 0) => formatClock(h * 60 + m);

export function eventTimeRange(e: RecurringEvent) {
  return `${time(e.startHour, e.startMinute)} to ${time(e.endHour)}`;
}
