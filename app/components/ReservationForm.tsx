"use client";

import { useActionState, useEffect, useState } from "react";
import { cafe, cafeNow } from "../data/events";
import {
  addDays,
  BOOKING_WINDOW_DAYS,
  nextOpenDay,
  timeSlots,
  type ReservationState,
  type ReservationValues,
} from "../data/reservations";
import { buttonClasses } from "./Button";
import { SelectField, TextField } from "./Field";

const initial: ReservationState = { status: "idle" };
const partyOptions = Array.from({ length: cafe.maxParty }, (_, i) => {
  const n = String(i + 1);
  return { value: n, label: i === 0 ? "1 person" : `${n} people` };
});

const text = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

/** Sends the form to /api/reservations, which validates it and books the table through n8n on the server. */
async function reserve(_prev: ReservationState, formData: FormData): Promise<ReservationState> {
  const values: ReservationValues = {
    name: text(formData.get("name")),
    party: text(formData.get("party")),
    date: text(formData.get("date")),
    time: text(formData.get("time")),
  };
  try {
    const res = await fetch("/api/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    return (await res.json()) as ReservationState;
  } catch {
    return {
      status: "error",
      errors: { form: `We couldn't reach the booking system. Check your connection and try again, or call us at ${cafe.phone}.` },
      values,
    };
  }
}

export function ReservationForm({ onBooked }: { onBooked: (message: string) => void }) {
  const [state, action, pending] = useActionState(reserve, initial);
  // Only rendered once the dialog opens, so this runs in the browser.
  const [today] = useState(() => cafeNow().isoDate);
  const [date, setDate] = useState(() => state.values?.date ?? nextOpenDay(today));
  // Selects are controlled: React's reset after a form action would otherwise
  // put them back to their first value and lose the guest's choice.
  const [party, setParty] = useState("2");
  const [time, setTime] = useState("");
  const slots = /^\d{4}-\d{2}-\d{2}$/.test(date) ? timeSlots(date) : [];
  const timeOptions = [
    { value: "", label: slots.length > 0 || !date ? "Choose a time" : "Closed that day" },
    ...slots,
  ];

  useEffect(() => {
    if (state.status === "success") {
      onBooked(state.message);
    }
  }, [state, onBooked]);

  const errors = state.status === "error" ? state.errors : {};
  const values = state.values;

  return (
    <form action={action} noValidate className="mt-8 grid gap-5 sm:grid-cols-2">
      <TextField
        label="Name"
        name="name"
        autoComplete="name"
        defaultValue={values?.name}
        error={errors.name}
        className="sm:col-span-2"
      />
      <SelectField
        label="Party size"
        name="party"
        options={partyOptions}
        value={party}
        onChange={(e) => setParty(e.target.value)}
        error={errors.party}
        className="sm:col-span-2"
      />
      <TextField
        label="Date"
        name="date"
        type="date"
        min={today}
        max={addDays(today, BOOKING_WINDOW_DAYS)}
        value={date}
        onChange={(e) => setDate(e.target.value)}
        error={errors.date}
        help="Open Monday to Saturday."
      />
      <SelectField
        label="Time"
        name="time"
        options={timeOptions}
        value={time}
        onChange={(e) => setTime(e.target.value)}
        error={errors.time}
      />
      <div className="sm:col-span-2">
        {errors.form && (
          <p role="alert" className="mb-4 text-small text-cherry-600">
            {errors.form}
          </p>
        )}
        <button
          type="submit"
          aria-busy={pending || undefined}
          disabled={pending}
          className={buttonClasses("primary", "lg", "w-full")}
        >
          {pending ? "Reserving…" : "Reserve a table"}
        </button>
      </div>
    </form>
  );
}
