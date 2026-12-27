import { plainStory } from "../../data/conceptsData";

export function About() {
  return (
    <section
      id="about"
      data-stop="about"
      aria-labelledby="about-title"
      className="relative px-5 pb-24 pt-[24svh] sm:px-10 sm:pb-32 lg:pt-[12svh]"
    >
      {/* Turns the black-on-white portrait into light lines with nothing behind them. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="starlight-ink" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
          <feColorMatrix values="0 0 0 0 0.953  0 0 0 0 0.929  0 0 0 0 0.886  -0.34 -0.33 -0.33 0 1" />
        </filter>
      </svg>

      <div className="stop-content mx-auto max-w-[1500px]">
        {/* The drawing has a short horizon line 67% of the way down. This carries it across the page. */}
        <div className="relative -mx-5 -mb-[4rem] sm:-mx-10">
          <div aria-hidden="true" className="absolute inset-x-0 top-[67.35%] h-1 -translate-y-1/2 bg-bone" />
          <img
            src="/mahmudtella.jpg"
            alt="Line drawing of Mahmud as an astronaut, sitting on the horizon with a laptop"
            width={2048}
            height={2048}
            loading="lazy"
            className="relative ml-[2%] aspect-square w-[min(92vw,31rem)] sm:ml-[6%]"
            style={{ filter: "url(#starlight-ink)" }}
          />
        </div>

        <div className="reading-shade relative mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="about-title" className="display text-shade text-[clamp(2rem,4.6vw,4.6rem)]">
              The person flying this
            </h2>
            <p className="text-shade mt-8 max-w-[40ch] text-xl leading-snug sm:text-2xl">{plainStory.lead}</p>
            {plainStory.paragraphs.map((p) => (
              <p key={p} className="text-shade mt-5 max-w-[62ch] leading-relaxed text-dust sm:text-lg">
                {p}
              </p>
            ))}
          </div>

          <ol className="space-y-8 self-end lg:col-span-4 lg:col-start-9">
            {plainStory.chapters.map((c) => (
              <li key={c.period} className="border-t border-line pt-4">
                <p className="display text-2xl sm:text-3xl">{c.period}</p>
                <h3 className="mt-3 font-semibold">{c.title}</h3>
                <p className="text-shade mt-1 leading-relaxed text-dust">{c.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
