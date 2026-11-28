import PaperPlaneScene from './PaperPlaneScene';

export default function Section() {
  return (
    <section id="home" className="relative min-h-svh overflow-hidden bg-[#1E1E1E] text-[#EDEAE4]">
      <PaperPlaneScene color="#FF2828" background="#1E1E1E" gridColor="#474747" />

      <div className="relative z-[1] max-w-[560px] px-5 pb-12 pt-[52svh] min-[900px]:px-12 min-[900px]:pt-[22vh]">
        <h1 className="text-[40px] font-semibold leading-[1.02] tracking-[-0.03em] min-[900px]:text-[clamp(40px,5.4vw,76px)]">
          Your headline goes here.
        </h1>
        <p className="mb-8 mt-6 max-w-[440px] text-lg leading-relaxed text-[#9a9894]">
          A short supporting line about what you do.
        </p>
        <a href="#contact" className="inline-block rounded-full bg-[#EDEAE4] px-5 py-3 text-[15px] text-[#1E1E1E]">
          Start a project
        </a>
      </div>
    </section>
  );
}