import { plainPrinciples } from "../../data/conceptsData";

export function Rules() {
  return (
    <section
      id="principles"
      data-stop="principles"
      aria-labelledby="rules-title"
      className="relative px-5 py-32 sm:px-10 sm:py-40"
    >
      <div className="stop-content mx-auto max-w-[1500px]">
        <h2 id="rules-title" className="display text-shade max-w-[16ch] text-[clamp(2.1rem,5.6vw,5.6rem)]">
          How I avoid collisions
        </h2>
        <div className="mt-20 space-y-24 sm:mt-32 sm:space-y-40">
          {plainPrinciples.map((rule, i) => (
            <article
              key={rule.title}
              className={`max-w-xl rounded-3xl bg-void/72 p-6 sm:p-9 ${
                ["", "lg:ml-[34%]", "lg:ml-auto"][i % 3]
              }`}
            >
              <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">{rule.title}</h3>
              <p className="mt-5 leading-relaxed sm:text-lg">{rule.productView}</p>
              <p className="mt-3 leading-relaxed text-dust sm:text-lg">{rule.systemsView}</p>
              <p className="mt-6">
                <a href={rule.proofUrl} target="_blank" rel="noopener noreferrer" className="text-link font-semibold">
                  See it in {rule.proof}
                </a>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
