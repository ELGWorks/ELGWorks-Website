import Image from "next/image";
import Reveal from "./Reveal";

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative flex min-h-[calc(100svh-var(--nav-h))] flex-col bg-[#111111] px-5 py-16 lg:px-35 xl:px-70"
    >
      {/* Fade into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[0] h-40 bg-gradient-to-b from-transparent to-[#111111]" />

      <Reveal className="relative z-10 text-center">
        <h2 className="text-[25px] font-bold leading-relaxed sm:text-[30px] md:text-[40px] text-white">
          Services
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-[#9a9894] md:text-lg">
          What I build for businesses and special occasions.
        </p>
      </Reveal>

      <div className="relative z-10 flex flex-1 items-center py-12">
        <div className="grid w-full gap-5 md:grid-cols-3 lg:gap-10">
          {/* Card 1: Custom Websites */}
          <Reveal className="h-full">
            <div className="group flex h-full flex-col gap-4 rounded-xl border border-white/5 bg-[#111111] p-6 text-white transition duration-300 hover:-translate-y-1 hover:border-[#FF2828]/50 hover:shadow-[0_0_40px_-12px_#FF2828]">
              <div className="flex items-center justify-center">
                <div className="flex h-40 w-40 items-center justify-center">
                  <Image src="/icons/globe.svg" alt="" width={100} height={100} />
                </div>
              </div>
              <div className="flex justify-center">
                <h3 className="text-lg font-bold">Custom Websites</h3>
              </div>
              <p className="text-[#9a9894] flex justify-center">
                Websites built around how your business works.
              </p>
            </div>
          </Reveal>

          {/* Card 2: Point of Sale Systems */}
          <Reveal className="h-full" delay={0.12}>
            <div className="group flex h-full flex-col gap-4 rounded-xl border border-white/5 bg-[#111111] p-6 text-white transition duration-300 hover:-translate-y-1 hover:border-[#FF2828]/50 hover:shadow-[0_0_40px_-12px_#FF2828]">
              <div className="flex items-center justify-center">
                <div className="flex h-40 w-40 items-center justify-center">
                  <Image
                    src="/icons/cash-register.svg"
                    alt=""
                    width={100}
                    height={100}
                  />
                </div>
              </div>
              <div className="flex justify-center">
                <h3 className="text-lg font-bold">Point of Sale Systems</h3>
              </div>
              <p className="text-[#9a9894] flex justify-center">
                Ready-made POS for small food businesses.
              </p>
            </div>
          </Reveal>

          {/* Card 3: Digital Invitations */}
          <Reveal className="h-full" delay={0.24}>
            <div className="group flex h-full flex-col gap-4 rounded-xl border border-white/5 bg-[#111111] p-6 text-white transition duration-300 hover:-translate-y-1 hover:border-[#FF2828]/50 hover:shadow-[0_0_40px_-12px_#FF2828]">
              <div className="flex items-center justify-center">
                <div className="flex h-40 w-40 items-center justify-center">
                  <Image
                    src="/icons/envelope-simple.svg"
                    alt=""
                    width={100}
                    height={100}
                  />
                </div>
              </div>
              <div className="flex justify-center">
                <h3 className="text-lg font-bold">Digital Invitations</h3>
              </div>
              <p className="text-[#9a9894] flex justify-center">
                Pre-built invitations for weddings and birthdays.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal className="relative z-10 text-center text-[#9a9894]" delay={0.3}>
        Not sure what you need?{" "}
        <a
          href="#contact"
          className="text-[#EDEAE4] underline-offset-4 hover:underline"
        >
          Tell me about your project →
        </a>
      </Reveal>
    </section>
  );
}