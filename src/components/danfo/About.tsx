import { plainNow, plainStory } from "../../data/conceptsData";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-lagoon text-white scroll-mt-16">
      <div className="grid lg:grid-cols-12">
        <div className="lg:col-span-5 relative bg-sun min-h-[340px] sm:min-h-[460px] overflow-hidden">
          <img
            src="/mahmudtella.jpg"
            alt="Line drawing of an astronaut sitting with a laptop"
            width={2048}
            height={2048}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover scale-[1.25] mix-blend-multiply"
          />
        </div>
        <div className="lg:col-span-7 px-5 sm:px-8 lg:px-16 py-16 sm:py-24 max-w-[860px]">
          <h2 id="about-title" className="font-display leading-[1] text-[clamp(2.5rem,6.4vw,6rem)]">
            {plainStory.heading}
          </h2>
          <p className="mt-8 text-[clamp(1.4rem,2.3vw,2rem)] font-semibold leading-[1.25] tracking-[-0.015em]">
            {plainStory.lead}
          </p>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-white/90 max-w-[62ch]">
            {plainStory.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-5">
            {plainNow.map((item) => (
              <div key={item.label}>
                <dt className="text-white/75">{item.label}</dt>
                <dd className="text-lg font-semibold">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* The road so far: chapters as stops along a lane */}
      <div className="bg-[#2a2a31]">
        <ol className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 grid md:grid-cols-3 gap-10 md:gap-0">
          {plainStory.chapters.map((chapter) => (
            <li key={chapter.period} className="md:pr-10">
              <p className="font-display text-[clamp(1.6rem,2.7vw,2.5rem)] leading-none text-sun">{chapter.period}</p>
              <div aria-hidden="true" className="my-6 md:-mr-10 h-[7px] bg-[repeating-linear-gradient(90deg,#fff_0_52px,transparent_52px_92px)]" />
              <h3 className="text-xl font-bold leading-tight">{chapter.title}</h3>
              <p className="mt-2 leading-relaxed text-white/85 max-w-[40ch]">{chapter.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
