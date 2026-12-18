import { useState } from 'react';

export default function Hero() {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#101416] text-stone-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_48%,rgba(163,230,53,0.12),transparent_34%),linear-gradient(115deg,#101416_0%,#151d1f_55%,#080a0b_100%)]" />
      <div className="absolute -right-24 top-1/2 h-[min(72vw,760px)] w-[min(72vw,760px)] -translate-y-1/2 rounded-full border border-lime-300/20 shadow-[0_0_90px_rgba(163,230,53,0.12),inset_0_0_70px_rgba(163,230,53,0.08)] md:right-[3%]" />
      <div className="absolute right-[12%] top-1/2 h-[min(58vw,620px)] w-[min(58vw,620px)] -translate-y-1/2 rounded-full border border-lime-300/10" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-between px-6 pb-10 pt-28 md:grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center md:gap-8 md:px-8 md:pb-8 md:pt-24">
        <div className="relative z-10 max-w-xl animate-hero-copy">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.4em] text-lime-300">AI Engineer</p>
          <h1 className="max-w-lg text-5xl font-semibold leading-[0.98] tracking-tight text-stone-50 sm:text-6xl md:text-7xl">
            Shubham Shelar
          </h1>
          <p className="mt-6 max-w-md text-xl font-light leading-relaxed text-lime-100/90 md:text-2xl">AI Engineer</p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-stone-300 md:text-lg">
            I&apos;m an AI Engineer passionate about Artificial Intelligence, Machine Learning and building modern technology solutions.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4 text-sm font-medium">
            <a href="#work" className="rounded-sm bg-lime-300 px-6 py-3 text-stone-950 transition-transform hover:-translate-y-0.5 hover:bg-lime-200">View My Work</a>
            <a href="#contact" className="rounded-sm border border-lime-200/40 px-6 py-3 text-lime-100 transition-colors hover:border-lime-200 hover:bg-lime-200/10">Let&apos;s Work Together</a>
          </div>
        </div>

        <div className="relative flex min-h-[52vh] items-end justify-center md:h-[92vh] md:min-h-0 md:items-end">
          <div className="absolute bottom-[8%] h-3/4 w-4/5 rounded-full bg-lime-300/10 blur-3xl" />
          <img
            src={`${import.meta.env.BASE_URL}assets/hero/portrait.webp`}
            alt="Portrait of Shubham Shelar"
            onLoad={() => setImageLoaded(true)}
            className={`relative z-10 h-auto max-h-[72vh] w-full max-w-[720px] object-contain object-bottom mix-blend-lighten transition-all duration-1000 md:max-h-[96vh] ${imageLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          />
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-[10px] uppercase tracking-[0.3em] text-lime-200/60">Scroll to explore</div>
    </section>
  );
}
