"use client";

import { useActionState, useEffect, useState } from "react";
import { reserve } from "../actions/reserve";
import { cafe, cafeNow } from "../data/events";
import { addDays, BOOKING_WINDOW_DAYS, nextOpenDay, timeSlots, type ReservationState } from "../data/reservations";
import { buttonClasses } from "./Button";
import { SelectField, TextField } from "./Field";
import { useToast } from "./ToastProvider";

const initial: ReservationState = { status: "idle" };
const partyOptions = Array.from({ length: cafe.maxParty }, (_, i) => {
  const n = String(i + 1);
  return { value: n, label: i === 0 ? "1 person" : `${n} people` };
});

export function ReservationForm({ onDone }: { onDone: () => void }) {
  const [state, action, pending] = useActionState(reserve, initial);
  const toast = useToast();
  // Only rendered once the dialog opens, so this runs in the browser.
  const [today] = useState(() => cafeNow().isoDate);
  const [date, setDate] = useState(() => state.values?.date ?? nextOpenDay(today));
  const slots = /^\d{4}-\d{2}-\d{2}$/.test(date) ? timeSlots(date) : [];
  const timeOptions = [
    { value: "", label: slots.length > 0 || !date ? "Choose a time" : "Closed that day" },
    ...slots,
  ];

  useEffect(() => {
    if (state.status === "success") {
      toast(state.message);
      onDone();
    }
  }, [state, toast, onDone]);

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
        defaultValue={values?.party ?? "2"}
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
        defaultValue={values?.time ?? ""}
        error={errors.time}
      />
      <div className="sm:col-span-2">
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
