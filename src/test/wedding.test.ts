import { describe, expect, it } from "vitest";

import type { WeddingEvent } from "@/config/weddingData";
import {
  buildMapsUrl,
  buildRsvpMessage,
  buildWhatsAppUrl,
  formatLongDate,
  getCalendarDateParts,
  getCountdown,
  isEventVisible,
  isRsvpClosed,
  validateRsvp,
} from "@/lib/wedding";

const image = { src: "x", alt: "", width: 1, height: 1 };
const event = (over: Partial<WeddingEvent>): WeddingEvent => ({
  id: "e",
  title: "Sangeet",
  date: "2027-02-13",
  time: "7:30 PM",
  venue: "Durbar Hall",
  description: "",
  image,
  ...over,
});

describe("countdown", () => {
  it("counts days, hours, minutes and seconds to the configured wedding date", () => {
    const target = new Date("2027-02-14T19:00:00+05:30");
    const now = new Date("2027-02-12T17:58:57+05:30");
    expect(getCountdown(target, now)).toMatchObject({
      isPast: false,
      days: 2,
      hours: 1,
      minutes: 1,
      seconds: 3,
    });
  });

  it("handles a wedding date in the past without negative numbers", () => {
    const target = new Date("2027-02-14T19:00:00+05:30");
    const now = new Date("2027-02-17T20:00:00+05:30");
    expect(getCountdown(target, now)).toEqual({
      isPast: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      daysSince: 3,
    });
  });
});

describe("dates", () => {
  it("shows the wedding date in the wedding's time zone", () => {
    expect(formatLongDate("2027-02-14T19:00:00+05:30", "Asia/Kolkata")).toBe(
      "Sunday, 14 February 2027",
    );
  });

  it("derives the weekday of an event from its date", () => {
    expect(getCalendarDateParts("2027-02-12").weekday).toBe("Friday");
  });
});

describe("event visibility", () => {
  it("shows an event that has its details", () => {
    expect(isEventVisible(event({}))).toBe(true);
  });

  it("hides an event without a date or venue, or one marked hidden", () => {
    expect(isEventVisible(event({ date: "" }))).toBe(false);
    expect(isEventVisible(event({ venue: "  " }))).toBe(false);
    expect(isEventVisible(event({ hidden: true }))).toBe(false);
  });
});

describe("RSVP", () => {
  const valid = { name: "Rohan Mehta", attendance: "accept" as const, guests: 2, message: "" };

  it("accepts a complete response", () => {
    expect(validateRsvp(valid, 6)).toEqual({});
  });

  it("requires a name and an attendance choice", () => {
    const errors = validateRsvp({ name: " ", attendance: "", guests: 1, message: "" }, 6);
    expect(errors.name).toBeDefined();
    expect(errors.attendance).toBeDefined();
  });

  it("limits the number of guests when accepting, and ignores it when declining", () => {
    expect(validateRsvp({ ...valid, guests: 7 }, 6).guests).toBeDefined();
    expect(validateRsvp({ ...valid, guests: 0 }, 6).guests).toBeDefined();
    expect(validateRsvp({ ...valid, attendance: "decline", guests: 0 }, 6)).toEqual({});
  });

  it("writes a formatted WhatsApp message", () => {
    const context = { coupleNames: "Aadhya & Vikram", weddingDate: "Sunday, 14 February 2027" };
    expect(buildRsvpMessage({ ...valid, message: " See you there! " }, context)).toBe(
      [
        "*Royal RSVP — Aadhya & Vikram*",
        "Wedding: Sunday, 14 February 2027",
        "",
        "Name: Rohan Mehta",
        "Response: Joyfully Accept",
        "Number of guests: 2",
        "Message: See you there!",
      ].join("\n"),
    );
    expect(buildRsvpMessage({ ...valid, attendance: "decline" }, context)).not.toContain(
      "Number of guests",
    );
  });

  it("addresses the message to the configured WhatsApp number", () => {
    expect(buildWhatsAppUrl("+91 98000 00000", "Hello & welcome")).toBe(
      "https://wa.me/919800000000?text=Hello%20%26%20welcome",
    );
  });

  it("closes after the RSVP closing date", () => {
    expect(isRsvpClosed("2027-01-20", new Date("2027-01-20T12:00:00Z"))).toBe(false);
    expect(isRsvpClosed("2027-01-20", new Date("2027-01-21T00:00:01Z"))).toBe(true);
  });
});

describe("venue directions", () => {
  it("links to Google Maps directions for the configured destination", () => {
    expect(buildMapsUrl("City Palace, Udaipur")).toBe(
      "https://www.google.com/maps/dir/?api=1&destination=City%20Palace%2C%20Udaipur",
    );
  });
});
