import Image from "next/image";
import type { Couple } from "../types";
import { Caps, Heading, Panel } from "../ui/parts";
import { MockQr } from "../ui/MockQr";
import { CopyButton } from "../ui/CopyButton";
import { Zoom } from "../ui/Zoom";

export function Gifts({ couple: c }: { couple: Couple }) {
  return (
    <Panel frame="gifts-frame">
      <Heading title="Gift Guide" sub="Our future home" />
      <p className="mx-auto max-w-[32ch] font-[family-name:var(--font-serif)] text-lg italic leading-snug text-[var(--muted)]">
        {c.giftNote}
      </p>

      {c.gifts && c.gifts.length > 0 && (
        <ul className="mt-8 flex flex-col gap-5">
          {c.gifts.map((g, i) => (
            <li key={g.number} className="rounded-[calc(var(--radius)/2)] border border-[var(--gold)]/50 bg-[var(--paper-2)] px-5 py-6">
              <Caps className="text-[var(--gold)]">E-Wallet</Caps>
              <Caps className="mt-1 font-semibold text-[var(--ink)]">GCash</Caps>

              <Zoom
                label={`Enlarge ${g.name}'s QR code`}
                className="mx-auto mt-4 rounded-lg bg-white p-3 shadow-sm"
                big={
                  <div className="w-full max-w-sm rounded-xl bg-white p-5">
                    {g.qr ? (
                      <Image src={g.qr} alt={`${g.name} GCash QR code`} width={640} height={640} className="h-auto w-full" />
                    ) : (
                      <MockQr seed={i + 1} className="w-full text-neutral-900" />
                    )}
                  </div>
                }
              >
                <div className="h-36 w-36">
                  {g.qr ? (
                    <Image src={g.qr} alt={`${g.name} GCash QR code`} width={288} height={288} className="h-full w-full object-contain" />
                  ) : (
                    <MockQr seed={i + 1} className="h-full w-full text-neutral-900" />
                  )}
                </div>
              </Zoom>
              <Caps className="mt-2 text-[var(--muted)]">Tap to zoom</Caps>

              <p className="mt-4 font-[family-name:var(--font-script)] text-3xl text-[var(--accent)]">{g.name}</p>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-md border border-[var(--gold)]/40 bg-[var(--paper)] px-4 py-2.5">
                <span className="font-[family-name:var(--font-caps)] text-sm tracking-widest text-[var(--ink)]">{g.number}</span>
                <CopyButton text={g.number.replace(/\s/g, "")} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
