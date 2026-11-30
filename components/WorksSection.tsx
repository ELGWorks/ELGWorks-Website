import Image from "next/image";

export default function WorksSection() {
  return (
    <section
      id="works"
      className="relative flex min-h-[calc(100svh-var(--nav-h))] flex-col bg-[#111111] px-5 py-16 lg:px-35 xl:px-70"
    >
      {/* Faint grid, fading out at the edges */}
      <div className="pointer-events-none absolute inset-0 z-0 blur-[1px] bg-[linear-gradient(to_right,#474747_1px,transparent_1px),linear-gradient(to_bottom,#474747_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <div className="relative z-10 text-center animate-[jumpIn_0.7s_ease-out_both]">
        <h2 className="text-[25px] font-bold leading-relaxed sm:text-[30px] md:text-[40px]">
          Works
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-[#9a9894] md:text-lg">
          Our products, ready to ship.
        </p>
      </div>

      <div className="relative z-10 flex flex-1 items-center py-12 animate-[jumpIn_0.7s_ease-out_both]">
        <div className="grid w-full gap-5 md:grid-cols-3 lg:gap-10">
          {/* Card 1: Custom Websites */}
          <div className="group flex flex-col gap-4 rounded-xl border border-white/5 bg-[#111111] p-6 text-white transition duration-300 hover:-translate-y-1 hover:border-[#FF2828]/50 hover:shadow-[0_0_40px_-12px_#FF2828]">
            <div className="flex items-center justify-center">
              <div className="flex h-40 w-40 items-center justify-center">
                <Image src="/icons/globe.svg" alt="" width={100} height={100} />
              </div>
            </div>
            <div className="flex justify-center">
              <h3 className="text-lg font-bold">Custom Websites</h3>
            </div>
            <p className="text-[#9a9894]">
              Websites built around how your business actually works.
            </p>
            <ul className="mt-auto space-y-2 border-t border-white/5 pt-4 text-sm">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2828]" />
                Designed for your brand
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2828]" />
                Fast and mobile-friendly
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2828]" />
                Easy to update
              </li>
            </ul>
          </div>

          {/* Card 2: Point of Sale Systems */}
          <div className="group flex flex-col gap-4 rounded-xl border border-white/5 bg-[#111111] p-6 text-white transition duration-300 hover:-translate-y-1 hover:border-[#FF2828]/50 hover:shadow-[0_0_40px_-12px_#FF2828]">
            <div className="flex items-center justify-center">
              <div className="flex h-40 w-40 items-center justify-center">
                <Image src="/icons/cash-register.svg" alt="" width={100} height={100} />
              </div>
            </div>
            <div className="flex justify-center">
              <h3 className="text-lg font-bold">YourCoffee</h3>
            </div>
            <p className="text-[#9a9894]">
              An online POS designed for small businesses.
            </p>
            <ul className="mt-auto space-y-2 border-t border-white/5 pt-4 text-sm">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2828]" />
                Online orders
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2828]" />
                Sales reports
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2828]" />
                Quick setup
              </li>
            </ul>
          </div>

          {/* Card 3: Digital Invitations */}
          <div className="group flex flex-col gap-4 rounded-xl border border-white/5 bg-[#111111] p-6 text-white transition duration-300 hover:-translate-y-1 hover:border-[#FF2828]/50 hover:shadow-[0_0_40px_-12px_#FF2828]">
            <div className="flex items-center justify-center">
              <div className="flex h-40 w-40 items-center justify-center">
                <Image src="/icons/envelope-simple.svg" alt="" width={100} height={100} />
              </div>
            </div>
            <div className="flex justify-center">
              <h3 className="text-lg font-bold">Digital Invitations</h3>
            </div>
            <p className="text-[#9a9894]">
              Pre-built invitations for weddings and birthdays.
            </p>
            <ul className="mt-auto space-y-2 border-t border-white/5 pt-4 text-sm">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2828]" />
                Shareable link
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2828]" />
                RSVP tracking
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2828]" />
                Your own photos and details
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}