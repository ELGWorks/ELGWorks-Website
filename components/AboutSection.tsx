import Reveal from "./Reveal";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative isolate flex min-h-[calc(100svh-var(--nav-h))] flex-col bg-[#111111] px-5 py-16 lg:px-35 xl:px-70"
    >
      {/* Background: soft red glow behind the text */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_55%_at_50%_50%,rgba(255,40,40,0.10)_0%,rgba(255,40,40,0.04)_45%,transparent_100%)]" />

      <Reveal className="text-center">
        <h2 className="text-[25px] font-bold leading-relaxed sm:text-[30px] md:text-[40px] text-white">
          About
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-[#9a9894] md:text-lg">
          The person behind the works.
        </p>
      </Reveal>

      {/* Fills the leftover height and centres the content in it */}
      <Reveal className="z-10 flex flex-1 items-center py-12" delay={0.15}>
        <div className="flex w-full gap-12 justify-center items-center">
          <p className="mb-4 leading-loose text-[#9a9894] md:text-lg">
            ELGWorks was founded in late 2025 to build software solutions. It's a one-person studio, so you work directly with the person
            writing your code.
            <br />
            Want to know more about me? Visit my personal website{" "}
            <a
              href="https://www.emmanuelgonzales.dev/"
              className="leading-relaxed text-white md:text-lg hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              here.
            </a>
          </p>
        </div>
      </Reveal>
    </section>
  );
}