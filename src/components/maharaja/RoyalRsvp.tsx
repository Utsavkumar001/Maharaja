import { Minus, Plus, Send } from "lucide-react";
import { useEffect, useId, useState, type FormEvent } from "react";

import { weddingData } from "@/config/weddingData";
import {
  ATTENDANCE_LABELS,
  RSVP_LIMITS,
  buildRsvpMessage,
  buildWhatsAppUrl,
  formatLongDate,
  getCalendarDateParts,
  isRsvpClosed,
  validateRsvp,
  type Attendance,
  type RsvpErrors,
  type RsvpInput,
} from "@/lib/wedding";

import { OrnateFrame, Reveal, SectionHeading, royalButtonClass } from "./ornaments";

const fieldClass =
  "mt-2 w-full border border-gold/60 bg-ivory px-4 py-3 text-base text-charcoal placeholder:text-charcoal/40 focus-visible:border-emerald focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald";
const labelClass = "block text-[0.66rem] font-medium uppercase tracking-[0.3em] text-emerald";
const errorClass = "mt-2 text-sm text-destructive";

const EMPTY: RsvpInput = { name: "", attendance: "", guests: 1, message: "" };

/** Section 08 — The Royal RSVP. Composes a WhatsApp message; nothing is stored. */
export function RoyalRsvp() {
  const { rsvp, couple, weddingDateTime, timeZone } = weddingData;
  const id = useId();
  const [form, setForm] = useState<RsvpInput>(EMPTY);
  const [errors, setErrors] = useState<RsvpErrors>({});
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    setClosed(isRsvpClosed(rsvp.closingDate, new Date()));
  }, [rsvp.closingDate]);

  const closing = getCalendarDateParts(rsvp.closingDate);
  const closingText = `${closing.day} ${closing.month} ${closing.year}`;

  const update = (patch: Partial<RsvpInput>) => {
    setForm((f) => ({ ...f, ...patch }));
    // Clear the errors of the fields being corrected.
    setErrors((current) => {
      const next = { ...current };
      for (const key of Object.keys(patch) as (keyof RsvpInput)[]) delete next[key];
      return next;
    });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateRsvp(form, rsvp.maxGuests);
    setErrors(found);
    if (Object.keys(found).length > 0 || form.attendance === "") return;
    const message = buildRsvpMessage(
      { ...form, attendance: form.attendance },
      {
        coupleNames: `${couple.brideName} & ${couple.groomName}`,
        weddingDate: formatLongDate(weddingDateTime, timeZone),
      },
    );
    const url = buildWhatsAppUrl(rsvp.whatsappNumber, message);
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const options: Attendance[] = ["accept", "decline"];

  return (
    <section id="rsvp" className="bg-ivory px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow="Kindly Respond" title="The Royal RSVP" />

        <Reveal className="mt-12">
          <OrnateFrame innerClassName="bg-parchment-texture px-5 py-12 sm:px-12 sm:py-14">
            {closed ? (
              <div className="text-center">
                <p className="font-display text-lg uppercase tracking-[0.18em] text-emerald">
                  RSVPs are now closed
                </p>
                <p className="mt-4 font-serif text-xl leading-relaxed text-charcoal/85">
                  Responses were requested by {closingText}. Please reach out to the families
                  directly if you still wish to share yours.
                </p>
              </div>
            ) : whatsappUrl ? (
              <div className="text-center" role="status">
                <p className="font-display text-lg uppercase tracking-[0.18em] text-emerald">
                  One last step
                </p>
                <p className="mt-4 font-serif text-xl leading-relaxed text-charcoal/85">
                  Your response has been written as a WhatsApp message. Press send in WhatsApp
                  to deliver it to the families — it is not sent until you do.
                </p>
                <div className="mt-8 flex flex-col items-center gap-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={royalButtonClass("emerald")}
                  >
                    <Send className="size-4" aria-hidden="true" />
                    Open WhatsApp
                  </a>
                  <button
                    type="button"
                    className="min-h-11 px-3 text-xs font-medium uppercase tracking-[0.25em] text-emerald underline underline-offset-4"
                    onClick={() => setWhatsappUrl(null)}
                  >
                    Edit my response
                  </button>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="space-y-7">
                <p className="text-center font-serif text-xl italic text-charcoal/85">
                  Kindly respond by {closingText}
                </p>

                <div>
                  <label htmlFor={`${id}-name`} className={labelClass}>
                    Guest name
                  </label>
                  <input
                    id={`${id}-name`}
                    type="text"
                    autoComplete="name"
                    maxLength={RSVP_LIMITS.nameMax}
                    value={form.name}
                    onChange={(e) => update({ name: e.target.value })}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? `${id}-name-error` : undefined}
                    className={fieldClass}
                  />
                  {errors.name ? (
                    <p id={`${id}-name-error`} className={errorClass}>
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <fieldset
                  aria-describedby={errors.attendance ? `${id}-attendance-error` : undefined}
                >
                  <legend className={labelClass}>Will you attend?</legend>
                  <div className="mt-2 grid gap-3 sm:grid-cols-2">
                    {options.map((option) => (
                      <label
                        key={option}
                        className="flex min-h-14 cursor-pointer items-center justify-center border border-gold/60 bg-ivory px-4 py-3 text-center font-serif text-xl text-emerald transition-colors has-checked:border-emerald has-checked:bg-emerald has-checked:text-champagne has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-emerald"
                      >
                        <input
                          type="radio"
                          name={`${id}-attendance`}
                          value={option}
                          checked={form.attendance === option}
                          onChange={() => update({ attendance: option })}
                          className="sr-only"
                        />
                        {ATTENDANCE_LABELS[option]}
                      </label>
                    ))}
                  </div>
                  {errors.attendance ? (
                    <p id={`${id}-attendance-error`} className={errorClass}>
                      {errors.attendance}
                    </p>
                  ) : null}
                </fieldset>

                {form.attendance === "accept" ? (
                  <div>
                    <label htmlFor={`${id}-guests`} className={labelClass}>
                      Number of guests
                    </label>
                    <div className="mt-2 grid grid-cols-[3rem_minmax(0,1fr)_3rem] items-stretch">
                      <button
                        type="button"
                        aria-label="Fewer guests"
                        disabled={form.guests <= 1}
                        onClick={() => update({ guests: Math.max(1, form.guests - 1) })}
                        className="flex min-h-12 items-center justify-center border border-gold/60 bg-ivory text-emerald disabled:opacity-40"
                      >
                        <Minus className="size-4" aria-hidden="true" />
                      </button>
                      <input
                        id={`${id}-guests`}
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={rsvp.maxGuests}
                        value={Number.isNaN(form.guests) ? "" : form.guests}
                        onChange={(e) => update({ guests: e.target.valueAsNumber })}
                        aria-invalid={errors.guests ? true : undefined}
                        aria-describedby={errors.guests ? `${id}-guests-error` : undefined}
                        className="w-full border-y border-gold/60 bg-ivory px-4 py-3 text-center font-serif text-2xl text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald"
                      />
                      <button
                        type="button"
                        aria-label="More guests"
                        disabled={form.guests >= rsvp.maxGuests}
                        onClick={() =>
                          update({
                            guests: Math.min(
                              rsvp.maxGuests,
                              (Number.isNaN(form.guests) ? 0 : form.guests) + 1,
                            ),
                          })
                        }
                        className="flex min-h-12 items-center justify-center border border-gold/60 bg-ivory text-emerald disabled:opacity-40"
                      >
                        <Plus className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                    {errors.guests ? (
                      <p id={`${id}-guests-error`} className={errorClass}>
                        {errors.guests}
                      </p>
                    ) : null}
                  </div>
                ) : null}

                <div>
                  <label htmlFor={`${id}-message`} className={labelClass}>
                    A message for the couple{" "}
                    <span className="normal-case tracking-normal text-charcoal/60">(optional)</span>
                  </label>
                  <textarea
                    id={`${id}-message`}
                    rows={4}
                    maxLength={RSVP_LIMITS.messageMax}
                    value={form.message}
                    onChange={(e) => update({ message: e.target.value })}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? `${id}-message-error` : undefined}
                    className={fieldClass}
                  />
                  {errors.message ? (
                    <p id={`${id}-message-error`} className={errorClass}>
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="text-center">
                  <button type="submit" className={royalButtonClass("emerald")}>
                    <Send className="size-4" aria-hidden="true" />
                    Send RSVP via WhatsApp
                  </button>
                  <p className="mt-4 text-xs leading-5 text-charcoal/70">
                    This opens WhatsApp with your response ready to send.
                  </p>
                </div>
              </form>
            )}
          </OrnateFrame>
        </Reveal>
      </div>
    </section>
  );
}
