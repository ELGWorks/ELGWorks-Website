export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative isolate flex min-h-[calc(100svh-var(--nav-h))] flex-col bg-[#1E1E1E] px-5 py-16 lg:px-35 xl:px-70"
    >
      {/* Fade into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-b from-transparent to-[#111111]" />

      <div className="text-center">
        <h2 className="text-[25px] font-bold leading-relaxed sm:text-[30px] md:text-[40px]">
          About
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-[#9a9894] md:text-lg">
          Who we are and how we work.
        </p>
      </div>

      {/* Fills the leftover height and centres the content in it */}
      <div className="z-10 flex flex-1 items-center py-12">
        <div className="grid w-full gap-12 md:grid-cols-2 md:gap-20">
          {/* Left: who we are */}
          <div>
            <p className="mb-4 leading-relaxed text-[#9a9894] md:text-lg">
              ELGWorks is a small team that designs, builds and looks after software
              for businesses that would rather spend their time running the business.
            </p>
            <p className="leading-relaxed text-[#9a9894] md:text-lg">
              You talk directly to the people writing your code. No account managers,
              no hand-offs to a team you've never met.
            </p>
          </div>

          {/* Right: what we stand for */}
          <ul className="divide-y divide-white/10 border-y border-white/10">
            <li className="py-5">
              <h3 className="font-bold text-[#EDEAE4]">Simple</h3>
              <p className="text-[#9a9894]">Only what you need, nothing that gets in the way.</p>
            </li>
            <li className="py-5">
              <h3 className="font-bold text-[#EDEAE4]">Efficient</h3>
              <p className="text-[#9a9894]">Fast to use, fast to load, quick to launch.</p>
            </li>
            <li className="py-5">
              <h3 className="font-bold text-[#EDEAE4]">Secure</h3>
              <p className="text-[#9a9894]">Built with care for your data and your customers.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}