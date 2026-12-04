"use client";

import { useState, type FormEvent } from "react";
import type { Couple } from "../types";
import { Caps, Divider, Panel, Photo } from "../ui/parts";

const field =
  "w-full rounded-lg border border-[var(--gold)]/60 bg-[var(--paper-2)] px-4 py-3 font-[family-name:var(--font-serif)] text-lg text-[var(--ink)] outline-none transition focus:border-[var(--accent)]";

export function Rsvp({ couple: c }: { couple: Couple }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [attending, setAttending] = useState<"yes" | "no">("yes");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!c.rsvp.endpoint) {
      console.warn("RSVP endpoint is empty: set rsvp.endpoint in this couple's file.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    const data = new URLSearchParams(new FormData(form) as unknown as Record<string, string>);
    data.set("couple", c.slug);
    try {
      // Apps Script doesn't send CORS headers, so the reply can't be read ("no-cors").
      // If the request goes out without a network error, the row was saved.
      await fetch(c.rsvp.endpoint, { method: "POST", mode: "no-cors", body: data });
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <Panel frame="rsvp-frame" className="!pt-0">
      <Photo
        src={c.photos.rsvp}
        alt={`${c.partner1.first} and ${c.partner2.first}`}
        slot="rsvp photo"
        className="-mx-7 aspect-[3/2]"
      />

      <p className="mt-8 font-[family-name:var(--font-script)] text-6xl text-[var(--accent)]">RSVP</p>
      <Caps className="mt-3 text-[var(--muted)]">Kindly respond on or before</Caps>
      <p className="mt-1 font-[family-name:var(--font-serif)] text-2xl font-medium text-[var(--accent)]">
        {c.rsvp.deadline}
      </p>
      <Divider />

      {status === "sent" ? (
        <div className="py-10" role="status">
          <p className="font-[family-name:var(--font-script)] text-4xl text-[var(--accent)]">Thank you!</p>
          <p className="mt-2 font-[family-name:var(--font-serif)] text-lg italic">Your response has been received.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-4 text-left">
          <label className="block">
            <Caps className="mb-2 text-[var(--muted)]">Full name</Caps>
            <input name="name" required autoComplete="name" className={field} />
          </label>

          <fieldset>
            <legend className="mb-2 font-[family-name:var(--font-caps)] text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">
              Will you attend?
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ["yes", "Joyfully accept"],
                  ["no", "Regretfully decline"],
                ] as const
              ).map(([v, text]) => (
                <label
                  key={v}
                  className={`cursor-pointer rounded-lg border px-3 py-3 text-center font-[family-name:var(--font-serif)] text-[17px] transition ${
                    attending === v
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]"
                      : "border-[var(--gold)]/60 bg-[var(--paper-2)]"
                  }`}
                >
                  <input
                    type="radio"
                    name="attending"
                    value={v}
                    checked={attending === v}
                    onChange={() => setAttending(v)}
                    className="sr-only"
                  />
                  {text}
                </label>
              ))}
            </div>
          </fieldset>

          {attending === "yes" && (
            <label className="block">
              <Caps className="mb-2 text-[var(--muted)]">Number of guests (including you)</Caps>
              <select name="guests" defaultValue="1" className={field}>
                {[1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
          )}

          <label className="block">
            <Caps className="mb-2 text-[var(--muted)]">Message for the couple (optional)</Caps>
            <textarea name="message" rows={3} className={`${field} resize-none`} />
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full cursor-pointer rounded-full bg-[var(--accent)] py-3.5 font-[family-name:var(--font-caps)] text-xs uppercase tracking-[0.25em] text-[var(--on-accent)] transition hover:brightness-125 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send RSVP"}
          </button>

          {status === "error" && (
            <p role="alert" className="text-center font-[family-name:var(--font-serif)] italic text-[var(--accent)]">
              Something went wrong. Please try again.
            </p>
          )}
        </form>
      )}
    </Panel>
  );
}
