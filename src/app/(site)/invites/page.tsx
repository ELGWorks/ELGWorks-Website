import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { NavigationBar } from "../../../../components/NavigationBar";
import { Footer } from "../../../../components/Footer";

export const metadata: Metadata = {
  title: "Digital Invitation Designs | ELGWorks",
  description:
    "Pick a color and a style for your wedding invitation website. Tap a design to see the live demo.",
};

/** One design. Opens its live demo in a new tab. */
function Variant({ id, style }: { id: string; style: string }) {
  return (
    <a
      href={`/invites/${id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group mx-auto block w-full max-w-[260px]"
    >
      <div className="overflow-hidden rounded-xl border border-white/10 transition duration-300 group-hover:-translate-y-1 group-hover:border-[#FF2828]/60 group-hover:shadow-[0_0_40px_-12px_#FF2828]">
        <Image
          src={`/images/invites/${id}.webp`}
          alt={`${style} design preview`}
          width={390}
          height={650}
          sizes="(min-width: 768px) 260px, 30vw"
          className="h-auto w-full"
        />
      </div>
      <p className="mt-3 text-center text-sm font-semibold text-white sm:text-base">
        {style}
      </p>
    </a>
  );
}

/** A color and its three designs. */
function Row({
  color,
  delay,
  children,
}: {
  color: string;
  delay: number;
  children: ReactNode;
}) {
  return (
    <section
      style={{ animationDelay: `${delay}s` }}
      className="mb-14 animate-[jumpIn_0.7s_ease-out_both] last:mb-0"
    >
      <h2 className="mb-5 text-center text-lg font-bold uppercase tracking-[0.25em] text-white sm:text-xl">
        {color}
      </h2>
      <div className="grid grid-cols-3 gap-3 sm:gap-8">{children}</div>
    </section>
  );
}

export default function InvitesPage() {
  return (
    <>
      <NavigationBar />
      <main className="min-h-svh bg-[#111111] px-5 pb-12 pt-[calc(var(--nav-h)+2rem)] text-white sm:pb-16 lg:px-20">
        <div className="mx-auto max-w-5xl">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="text-sm text-[#9a9894] transition hover:text-white"
          >
            ← ELGWorks
          </a>

          <header className="mx-auto mt-8 mb-12 max-w-xl animate-[jumpIn_0.7s_ease-out_both] text-center">
            <h1 className="text-[28px] font-bold leading-tight sm:text-4xl">
              Digital Invitation Designs
            </h1>
            <p className="mt-3 text-[#9a9894] md:text-lg">
              5 colors, 3 styles each. Tap a design to see the live demo, then
              just tell us which one you like.
            </p>
            <p className="mt-3 text-sm text-[#9a9894]">
              <span className="text-white">Soft</span> is light and pastel.{" "}
              <span className="text-white">Classic</span> is elegant and formal.{" "}
              <span className="text-white">Vibrant</span> is colorful and
              expressive.
            </p>
          </header>

          <Row color="Red" delay={0.15}>
            <Variant id="red_soft" style="Soft" />
            <Variant id="red_classic" style="Classic" />
            <Variant id="red_vibrant" style="Vibrant" />
          </Row>
          <Row color="Green" delay={0.27}>
            <Variant id="green_soft" style="Soft" />
            <Variant id="green_classic" style="Classic" />
            <Variant id="green_vibrant" style="Vibrant" />
          </Row>
          <Row color="Blue" delay={0.39}>
            <Variant id="blue_soft" style="Soft" />
            <Variant id="blue_classic" style="Classic" />
            <Variant id="blue_vibrant" style="Vibrant" />
          </Row>
          <Row color="Brown" delay={0.51}>
            <Variant id="brown_soft" style="Soft" />
            <Variant id="brown_classic" style="Classic" />
            <Variant id="brown_vibrant" style="Vibrant" />
          </Row>
          <Row color="White" delay={0.63}>
            <Variant id="white_soft" style="Soft" />
            <Variant id="white_classic" style="Classic" />
            <Variant id="white_vibrant" style="Vibrant" />
          </Row>

          <p className="mt-16 text-center text-[#9a9894]">
            Found one you like?{" "}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/#contact"
              className="text-[#EDEAE4] underline-offset-4 hover:underline"
            >
              Get in touch →
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
