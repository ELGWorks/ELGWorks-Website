import type { Couple } from "../types";
import { Caps, Heading, Panel } from "../ui/parts";

const names = "font-[family-name:var(--font-serif)] text-[15px] leading-relaxed";
const label = "font-semibold text-[var(--accent)]";

export function Entourage({ couple: c }: { couple: Couple }) {
  const e = c.entourage;
  return (
    <Panel frame="entourage-frame">
      <Heading title="The Entourage" />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Caps className={label}>Parents of the Groom</Caps>
          {e.parents.groom.map((n) => <p key={n} className={names}>{n}</p>)}
        </div>
        <div>
          <Caps className={label}>Parents of the Bride</Caps>
          {e.parents.bride.map((n) => <p key={n} className={names}>{n}</p>)}
        </div>
      </div>

      <Caps className={`${label} mt-8`}>Principal Sponsors</Caps>
      <div className="mt-2 grid grid-cols-2 gap-x-4">
        {e.principalSponsors.map(([a, b]) => (
          <div key={a + b} className="contents">
            <p className={`${names} text-right`}>{a}</p>
            <p className={`${names} text-left`}>{b}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6">
        {e.roles.map((r) => (
          <div key={r.title}>
            <Caps className={label}>{r.title}</Caps>
            {r.names.map((n) => <p key={n} className={names}>{n}</p>)}
          </div>
        ))}
      </div>
    </Panel>
  );
}
