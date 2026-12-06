import { cafe, cafeNow, dayFromIso, formatClock, formatDay } from "./events";

export const BOOKING_WINDOW_DAYS = 60;

export type ReservationValues = { name: string; party: string; date: string; time: string };
export type ReservationErrors = Partial<Record<keyof ReservationValues, string>>;

export type ReservationState =
  | { status: "idle"; values?: ReservationValues }
  | { status: "error"; errors: ReservationErrors; values: ReservationValues }
  | { status: "success"; message: string; values: ReservationValues };

/** Half-hour seating slots from opening until 30 minutes before close. */
export function timeSlots() {
  const slots: { value: string; label: string; minutes: number }[] = [];
  for (let m = cafe.openHour * 60; m < cafe.closeHour * 60; m += 30) {
    const value = `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
    slots.push({ value, label: formatClock(m), minutes: m });
  }
  return slots;
}

export function addDays(iso: string, n: number) {
  const d = dayFromIso(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function validateReservation(values: ReservationValues, now = new Date()): ReservationState {
  const errors: ReservationErrors = {};
  const slots = timeSlots();
  const { isoDate: today, minutes: nowMinutes } = cafeNow(now);

  const name = values.name.trim();
  if (!name) errors.name = "Name is missing. Enter the name to book the table under.";
  else if (name.length > 80) errors.name = "That name is too long. Use 80 characters or fewer.";

  const party = Number(values.party);
  if (!Number.isInteger(party) || party < 1 || party > cafe.maxParty) {
    errors.party = `Party size must be 1 to ${cafe.maxParty}. For bigger groups, call us at ${cafe.phone}.`;
  }

  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(values.date) && !Number.isNaN(dayFromIso(values.date).getTime());
  if (!values.date) errors.date = "Date is missing. Choose the day you'd like to come in.";
  else if (!validDate) errors.date = "That date isn't valid. Use the date picker to choose a day.";
  else if (values.date < today) errors.date = "That date has passed. Choose today or a later day.";
  else if (values.date > addDays(today, BOOKING_WINDOW_DAYS))
    errors.date = `That date is too far ahead. Choose a day in the next ${BOOKING_WINDOW_DAYS} days.`;

  const slot = slots.find((s) => s.value === values.time);
  if (!slot) {
    errors.time = `Time is missing. Choose a time between ${slots[0].label} and ${slots.at(-1)!.label}.`;
  } else if (!errors.date && values.date === today && slot.minutes <= nowMinutes) {
    errors.time = "That time has already passed today. Choose a later time.";
  }

  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  const day = formatDay(dayFromIso(values.date), { weekday: "short", month: "short", day: "numeric" });
  return {
    status: "success",
    message: `Table reserved for ${party} ${party === 1 ? "person" : "people"} on ${day} at ${slot!.label}. See you then.`,
    values,
  };
}
