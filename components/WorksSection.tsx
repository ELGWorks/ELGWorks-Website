import Image from "next/image";
import Reveal from "./Reveal";

export default function WorksSection() {
  return (
    <section
      id="works"
      className="relative flex min-h-[calc(100svh-var(--nav-h))] flex-col bg-[#111111] px-5 py-16 lg:px-35 xl:px-70"
    >
      {/* Faint grid, fading out at the edges */}
      <div className="pointer-events-none absolute inset-0 z-0 blur-[1px] bg-[linear-gradient(to_right,#474747_1px,transparent_1px),linear-gradient(to_bottom,#474747_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <Reveal className="relative z-10 text-center">
        <h2 className="text-[25px] font-bold leading-relaxed sm:text-[30px] md:text-[40px] text-white">
          Works
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-[#9a9894] md:text-lg">
          Here are some of my products.
        </p>
      </Reveal>

      <div className="relative z-10 flex flex-1 items-center py-12">
        <div className="grid w-full gap-5 md:grid-cols-3 lg:gap-10">
          {/* Card 1: Custom Websites */}
          <Reveal className="h-full">
            <div className="group flex h-full flex-col gap-4 rounded-xl border border-white/5 bg-[#111111] p-6 text-white">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                <Image
                  src="/images/The_Grand_Velora_Hotel_Image.webp"
                  alt="The Grand Velora Hotel website"
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex justify-center">
                <h3 className="text-lg font-bold">The Grand Velora Hotel</h3>
              </div>

              <p className="text-[#9a9894]">
                A hotel site where guests browse rooms and book a stay.
              </p>
              <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4 text-sm">
                <span className="text-[#9a9894]">React.js · Tailwind</span>
                <a
                  href="https://the-grand-velora-hotel.pages.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EDEAE4] hover:text-[#FF2828]"
                >
                  View demo →
                </a>
              </div>
            </div>
          </Reveal>

          {/* Card 2: Point of Sale Systems */}
          <Reveal className="h-full" delay={0.12}>
            <div className="group flex h-full flex-col gap-4 rounded-xl border border-white/5 bg-[#111111] p-6 text-white">
              <div className="flex items-center justify-center">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                  <Image
                    src="/images/YourCoffee_POS_Image.webp"
                    alt="YourCoffee POS"
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex justify-center">
                <h3 className="text-lg font-bold">YourCoffee</h3>
              </div>
              <p className="text-[#9a9894]">
                A web-based POS system designed for small coffee shops or food
                vendors.
              </p>
              <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4 text-sm">
                <span className="text-[#9a9894]">Next.js · Laravel</span>
                <a
                  href="https://your-coffee-pos.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EDEAE4] hover:text-[#FF2828]"
                >
                  View demo →
                </a>
              </div>
            </div>
          </Reveal>

          {/* Card 3: Digital Invitations */}
          <Reveal className="h-full" delay={0.24}>
            <div className="group flex h-full flex-col gap-4 rounded-xl border border-white/5 bg-[#111111] p-6 text-white">
              <div className="flex items-center justify-center">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                  <Image
                    src="/images/Envelopes_Image.webp"
                    alt="Digital invitation envelopes"
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="flex justify-center">
                <h3 className="text-lg font-bold">Digital Invitations</h3>
              </div>
              <p className="text-[#9a9894]">Pre-built wedding invitation.</p>
              <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4 text-sm">
                <span className="text-[#9a9894]">React.js · Tailwind</span>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <a
                  href="/invites"
                  className="text-[#EDEAE4] hover:text-[#FF2828]"
                >
                  View demo →
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}