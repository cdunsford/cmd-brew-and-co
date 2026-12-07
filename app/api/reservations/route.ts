import { CAFE_TIME_ZONE, cafe } from "../../data/events";
import { validateReservation, type ReservationState, type ReservationValues } from "../../data/reservations";

/** UTC offset of the café's time zone on a given date and time, e.g. "-05:00". */
function cafeOffset(date: string, time: string) {
  const probe = new Date(`${date}T${time}:00Z`);
  const name = new Intl.DateTimeFormat("en-US", { timeZone: CAFE_TIME_ZONE, timeZoneName: "longOffset" })
    .formatToParts(probe)
    .find((p) => p.type === "timeZoneName")?.value;
  const offset = name?.replace("GMT", "");
  return offset || "+00:00";
}

const text = (v: unknown) => (typeof v === "string" ? v : "");

const failure = (values: ReservationValues, status = 502) =>
  Response.json(
    {
      status: "error",
      errors: { form: `We couldn't book your table just now. Try again, or call us at ${cafe.phone}.` },
      values,
    } satisfies ReservationState,
    { status },
  );

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const values: ReservationValues = {
    name: text(body?.name),
    party: text(body?.party),
    date: text(body?.date),
    time: text(body?.time),
  };

  const result = validateReservation(values);
  if (result.status !== "success") return Response.json(result, { status: 422 });

  const webhookUrl = process.env.N8N_RESERVATION_WEBHOOK_URL;
  const webhookSecret = process.env.N8N_WEBHOOK_SECRET;
  if (!webhookUrl || !webhookSecret) {
    console.error("N8N_RESERVATION_WEBHOOK_URL or N8N_WEBHOOK_SECRET is not set");
    return failure(values, 500);
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-webhook-secret": webhookSecret },
      body: JSON.stringify({
        guest_name: values.name.trim(),
        group_size: Number(values.party),
        booking_time: `${values.date}T${values.time}:00${cafeOffset(values.date, values.time)}`,
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`Reservation webhook returned ${res.status}: ${await res.text().catch(() => "")}`);
      return failure(values);
    }
  } catch (err) {
    console.error("Reservation webhook request failed", err);
    return failure(values);
  }

  return Response.json(result);
}
