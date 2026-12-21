interface ExperienceEntry {
  company: string;
  role: string;
  location: string;
  period: string;
}

const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    company: 'Vitashop',
    role: 'Graphic & Web Designer',
    location: 'Toronto, Canada',
    period: '2021 — Present',
  },
  {
    company: 'Manmoafood',
    role: 'Graphic & Web Designer',
    location: 'Busan, South Korea',
    period: '2020 — 2021',
  },
];

const EXPERTISE_ITEMS = [
  'Brand Identity',
  'Art Direction',
  'Packaging Design',
  'Digital & UI/UX Design',
  'Visual Communication',
];

export function AboutView() {
  return (
    <div className="bg-[#FAF9F6] text-[#202020] overflow-x-clip">
      <div className="max-w-[1600px] mx-auto px-4 min-[360px]:px-5 md:px-12 lg:px-[80px]">
        {/* 01. Hero */}
        <section
          aria-label="About Hero"
          className="pt-10 pb-12 sm:pt-14 sm:pb-16 md:pt-20 md:pb-24 border-b border-[#E8E6DF]"
        >
          <p className="hero-seq-item font-sans text-[11px] md:text-[12px] font-medium tracking-[0.16em] sm:tracking-[0.18em] uppercase text-[#777570]">
            HALYN LEE — TORONTO, CANADA
          </p>

          <h1 className="hero-seq-item hero-seq-delay-1 mt-5 sm:mt-6 md:mt-8 text-[clamp(2.25rem,5vw+0.65rem,5.5rem)] leading-[1.04] md:leading-[1.02] tracking-[-0.04em] md:tracking-[-0.045em] text-[#202020]">
            <span className="block">
              <span className="font-display font-medium">Design with </span>
              <span className="font-serif-italic font-normal tracking-[-0.02em]">
                intention.
              </span>
            </span>
            <span className="block mt-1">
              <span className="font-display font-medium">Create with </span>
              <span className="font-serif-italic font-normal tracking-[-0.02em]">
                curiosity.
              </span>
            </span>
          </h1>
        </section>

        {/* 02. About Me */}
        <section
          aria-label="About Me"
          className="py-10 sm:py-14 md:py-20 border-b border-[#E8E6DF]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-5 sm:gap-y-6 lg:gap-x-10 hero-seq-item hero-seq-delay-2">
            <div className="lg:col-span-4 min-w-0">
              <p className="font-sans text-[11px] md:text-[12px] font-medium tracking-[0.16em] uppercase text-[#777570]">
                02 · About Me
              </p>
            </div>

            <div className="lg:col-span-8 min-w-0 max-w-[44em] space-y-5 sm:space-y-6 font-sans text-[clamp(0.9375rem,0.5vw+0.8rem,1.25rem)] font-normal leading-[1.64] tracking-[-0.012em] text-[#202020]">
              <p>
                I&apos;m Halyn, a multidisciplinary designer based in Toronto,
                Canada.
              </p>
              <p className="text-[#4A4844]">
                With over five years of experience in graphic and web design, I
                work across brand identity, visual communication and digital
                experiences.
              </p>
              <p className="text-[#4A4844]">
                My approach combines creative curiosity, visual precision and
                thoughtful problem-solving to create meaningful and intuitive
                design experiences.
              </p>
            </div>
          </div>
        </section>

        {/* 03. Experience */}
        <section
          aria-label="Experience"
          className="py-10 sm:py-14 md:py-20 border-b border-[#E8E6DF]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 sm:gap-y-8 lg:gap-x-10">
            <div className="lg:col-span-4 min-w-0">
              <p className="font-sans text-[11px] md:text-[12px] font-medium tracking-[0.16em] uppercase text-[#777570]">
                03 · Experience
              </p>
            </div>

            <div className="lg:col-span-8 min-w-0 divide-y divide-[#E8E6DF]">
              {EXPERIENCE_ENTRIES.map((entry, idx) => (
                <div
                  key={entry.company}
                  className={`flex flex-col sm:flex-row sm:items-baseline justify-between gap-y-2 gap-x-8 ${
                    idx === 0 ? 'pb-7 sm:pb-8 md:pb-10' : 'pt-7 sm:pt-8 md:pt-10'
                  }`}
                >
                  <div className="min-w-0">
                    <h2 className="font-display font-medium text-[clamp(1.25rem,1vw+1rem,1.875rem)] leading-[1.18] tracking-[-0.025em] md:tracking-[-0.03em] text-[#202020]">
                      {entry.company}
                    </h2>
                    <p className="mt-1.5 sm:mt-2 font-sans text-[14px] sm:text-[15px] md:text-[16px] leading-[1.5] text-[#202020]">
                      {entry.role}
                    </p>
                    <p className="mt-0.5 font-sans text-[14px] leading-[1.5] text-[#777570]">
                      {entry.location}
                    </p>
                  </div>

                  <p className="font-sans text-[13px] md:text-[14px] tracking-[0.02em] text-[#777570] shrink-0 tabular-nums">
                    {entry.period}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 04. Expertise */}
        <section
          aria-label="Expertise"
          className="py-10 sm:py-14 md:py-20 border-b border-[#E8E6DF]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 sm:gap-y-8 lg:gap-x-10">
            <div className="lg:col-span-4 min-w-0">
              <p className="font-sans text-[11px] md:text-[12px] font-medium tracking-[0.16em] uppercase text-[#777570]">
                04 · Expertise
              </p>
            </div>

            <ul className="lg:col-span-8 min-w-0 divide-y divide-[#E8E6DF] border-t border-b border-[#E8E6DF] lg:border-t-0 lg:border-b-0">
              {EXPERTISE_ITEMS.map((item, idx) => (
                <li
                  key={item}
                  className={`font-display font-normal text-[clamp(1.125rem,0.9vw+0.95rem,1.75rem)] leading-[1.3] tracking-[-0.02em] md:tracking-[-0.025em] text-[#202020] ${
                    idx === 0
                      ? 'py-3.5 sm:py-4 lg:pt-0 lg:pb-5'
                      : idx === EXPERTISE_ITEMS.length - 1
                        ? 'py-3.5 sm:py-4 lg:pt-5 lg:pb-0'
                        : 'py-3.5 sm:py-4 lg:py-5'
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 05. Closing */}
        <section aria-label="Closing" className="py-12 sm:py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-8 lg:col-start-5 min-w-0">
              <p className="text-[clamp(1.75rem,4.4vw,3.75rem)] leading-[1.08] tracking-[-0.035em] md:tracking-[-0.04em] text-[#202020]">
                <span className="block font-display font-medium">
                  Always curious.
                </span>
                <span className="block font-serif-italic font-normal tracking-[-0.02em] text-[#202020]/90">
                  Always creating.
                </span>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
