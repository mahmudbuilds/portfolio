import { ProjectCard } from "./ProjectCard";
import { projectsData } from "../data/portfolioData";
import { EditorialRule } from "./MotionPrimitives";

export function ProjectsSection() {
  const featuredProjects = projectsData.filter((p) => p.featured);
  const moreProjects = projectsData.filter((p) => !p.featured);

  return (
    <section id="projects" className="space-y-12 scroll-mt-24">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.05] tracking-[-0.025em] font-normal text-ink text-balance">
            Selected Work
          </h2>
          <p className="text-sm sm:text-[15px] text-ink-muted max-w-[44ch] sm:text-right">
            Production web applications, concurrency-safe backends, and
            browser-native software.
          </p>
        </div>
        <EditorialRule className="bg-line-strong/70" />
      </div>

      {/* Alternating Flagship Editorial Spreads */}
      <div className="space-y-8 sm:space-y-10">
        {featuredProjects.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            variant="featured"
            spreadIndex={idx}
          />
        ))}
      </div>

      {/* Additional Projects Index */}
      {moreProjects.length > 0 && (
        <div className="space-y-4 pt-6">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-serif text-xl sm:text-2xl tracking-[-0.02em] font-normal text-ink">
              More Work
            </h3>
            <span className="font-mono text-xs text-ink-muted tabular-nums">
              {moreProjects.length} shipped projects
            </span>
          </div>
          <div className="border-t border-b border-line divide-y divide-line">
            {moreProjects.map((project) => (
              <ProjectCard key={project.id} project={project} variant="index" />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
