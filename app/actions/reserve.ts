"use server";

import { validateReservation, type ReservationState } from "../data/reservations";

const text = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

export async function reserve(_prev: ReservationState, formData: FormData): Promise<ReservationState> {
  const result = validateReservation({
    name: text(formData.get("name")),
    party: text(formData.get("party")),
    date: text(formData.get("date")),
    time: text(formData.get("time")),
  });

  // TODO(booking backend): nothing is stored yet. When the café picks a
  // booking system, save or email the confirmed reservation here, before
  // returning success.
  return result;
}
