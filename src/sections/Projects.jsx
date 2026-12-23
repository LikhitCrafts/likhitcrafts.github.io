
import SectionHeading from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";

export default function Projects() {
  const projects = (portfolio.projects ?? []).filter(
    item => item.visible
  );

  return (
    <section id="projects" className="section section-alternate">

      <div className="container-custom">

        <SectionHeading
          label="Portfolio"
          title="Selected Projects"
          description="Practical applications of AI, machine learning and software engineering."
        />

        <div className="grid gap-6 md:grid-cols-2">

          {projects.map(project => (
            <article
              key={project.id}
              className="professional-card flex flex-col"
            >

              {/* Optional project image */}

              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="mb-6 aspect-video w-full rounded-lg border border-[var(--border)] object-cover"
                />
              )}

              {/* Project category */}

              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                {project.category}
              </span>

              {/* Project title */}

              <h3 className="mt-3 text-xl font-semibold">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed">
                {project.description}
              </p>

              {/* Project highlights */}

              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--secondary)]">

                {(project.highlights ?? []).map((point, index) => (
                  <li key={index}>
                    {point}
                  </li>
                ))}

              </ul>

              {/* Technologies */}

              <div className="mb-6 mt-6 flex flex-wrap gap-2">

                {(project.technologies ?? []).map(tech => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}

              </div>

              {/* Project links */}

              <div className="mt-auto flex flex-wrap gap-5 border-t border-[var(--border)] pt-5">

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold hover:text-[var(--accent)]"
                  >
                    View on GitHub ↗
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold hover:text-[var(--accent)]"
                  >
                    Live Demo ↗
                  </a>
                )}

              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}
