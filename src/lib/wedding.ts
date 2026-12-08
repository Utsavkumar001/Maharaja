import type { WeddingEvent } from "@/config/weddingData";

/* ---------- Dates ---------- */

export interface DateParts {
  weekday: string;
  day: string;
  month: string;
  year: string;
}

/** Splits a moment into display parts in the given time zone. */
export function getDateParts(iso: string, timeZone: string): DateParts {
  const parts = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).formatToParts(new Date(iso));
  const read = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { weekday: read("weekday"), day: read("day"), month: read("month"), year: read("year") };
}

/** "Sunday, 14 February 2027" */
export function formatLongDate(iso: string, timeZone: string): string {
  const p = getDateParts(iso, timeZone);
  return `${p.weekday}, ${p.day} ${p.month} ${p.year}`;
}

/** Parts for a calendar date written as YYYY-MM-DD, independent of the viewer's time zone. */
export function getCalendarDateParts(date: string): DateParts {
  return getDateParts(`${date}T00:00:00Z`, "UTC");
}

/* ---------- Countdown ---------- */

export interface Countdown {
  isPast: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** Whole days since the wedding, when it is in the past. */
  daysSince: number;
}

export function getCountdown(target: Date, now: Date): Countdown {
  const diff = target.getTime() - now.getTime();
  if (Number.isNaN(diff) || diff <= 0) {
    const since = Number.isNaN(diff) ? 0 : Math.floor(-diff / 86_400_000);
    return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0, daysSince: since };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    isPast: false,
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    daysSince: 0,
  };
}

/* ---------- Events ---------- */

/** An event is shown only when it is not hidden and has a title, a date and a venue. */
export function isEventVisible(event: WeddingEvent): boolean {
  if (event.hidden) return false;
  return [event.title, event.date, event.venue].every((v) => v.trim().length > 0);
}

/* ---------- Venue ---------- */

export function buildMapsUrl(destination: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}

/* ---------- RSVP ---------- */

export type Attendance = "accept" | "decline";

export interface RsvpInput {
  name: string;
  attendance: Attendance | "";
  guests: number;
  message: string;
}

export type RsvpErrors = Partial<Record<"name" | "attendance" | "guests" | "message", string>>;

export const RSVP_LIMITS = { nameMax: 80, messageMax: 400 } as const;

export function validateRsvp(input: RsvpInput, maxGuests: number): RsvpErrors {
  const errors: RsvpErrors = {};
  const name = input.name.trim();
  if (name.length < 2) errors.name = "Please tell us your name.";
  else if (name.length > RSVP_LIMITS.nameMax)
    errors.name = `Please keep your name under ${RSVP_LIMITS.nameMax} characters.`;

  if (input.attendance !== "accept" && input.attendance !== "decline")
    errors.attendance = "Please let us know if you will attend.";

  if (input.attendance === "accept") {
    if (!Number.isInteger(input.guests) || input.guests < 1 || input.guests > maxGuests)
      errors.guests = `Please choose between 1 and ${maxGuests} guests.`;
  }

  if (input.message.trim().length > RSVP_LIMITS.messageMax)
    errors.message = `Please keep your message under ${RSVP_LIMITS.messageMax} characters.`;

  return errors;
}

export const ATTENDANCE_LABELS: Record<Attendance, string> = {
  accept: "Joyfully Accept",
  decline: "Regretfully Decline",
};

export function buildRsvpMessage(
  input: RsvpInput & { attendance: Attendance },
  context: { coupleNames: string; weddingDate: string },
): string {
  const lines = [
    `*Royal RSVP — ${context.coupleNames}*`,
    `Wedding: ${context.weddingDate}`,
    "",
    `Name: ${input.name.trim()}`,
    `Response: ${ATTENDANCE_LABELS[input.attendance]}`,
  ];
  if (input.attendance === "accept") lines.push(`Number of guests: ${input.guests}`);
  const message = input.message.trim();
  if (message) lines.push(`Message: ${message}`);
  return lines.join("\n");
}

export function buildWhatsAppUrl(number: string, message: string): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** RSVPs stay open through the end of the closing date (UTC). */
export function isRsvpClosed(closingDate: string, now: Date): boolean {
  const end = new Date(`${closingDate}T23:59:59Z`).getTime();
  return !Number.isNaN(end) && now.getTime() > end;
}
