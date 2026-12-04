import type { Couple, Venue } from "../types";
import { ArtSlot } from "../ui/ArtSlot";
import { Caps, Divider, Heading, Panel } from "../ui/parts";

function Place({ label, venue, art }: { label: string; venue: Venue; art: string }) {
  return (
    <div>
      <ArtSlot name={art} note="line illustration" className="mx-auto h-24 w-32" />
      <p className="mt-3 font-[family-name:var(--font-script)] text-4xl text-[var(--accent)]">{label}</p>
      <Caps className="mt-2 font-semibold text-[var(--ink)]">{venue.name}</Caps>
      <p className="mt-1 font-[family-name:var(--font-serif)] italic text-[var(--muted)]">{venue.address}</p>
      <a
        href={venue.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent)] px-5 py-2 font-[family-name:var(--font-caps)] text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
          <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
        </svg>
        Open in Google Maps
      </a>
    </div>
  );
}

export function Location({ couple: c }: { couple: Couple }) {
  return (
    <Panel frame="location-frame">
      <Heading title="The Location" />
      <Place label="Ceremony" venue={c.ceremony} art="church" />
      <div className="my-8">
        <Divider />
      </div>
      <Place label="Reception" venue={c.reception} art="reception venue" />
    </Panel>
  );
}
