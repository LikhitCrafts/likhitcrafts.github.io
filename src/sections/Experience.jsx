
import SectionHeading from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";

export default function Experience() {
  const experience = (portfolio.experience || [])
    .filter((item) => item.visible !== false);

  if (experience.length === 0) return null;

  return (
    <section id="experience" className="section">
      <div className="container-custom">

        <SectionHeading
          label="Professional Journey"
          title="Professional Experience"
          description="Applying technical knowledge through practical development, professional collaboration, and continuous learning."
        />

        <div className="flex flex-col gap-6">

          {experience.map((item) => (
            <article
              key={item.id}
              className="professional-card"
            >
              <div className="
                grid gap-6
                md:grid-cols-[190px_1fr]
                md:gap-10
              ">

                {/* Duration */}
                <div>
                  <span className="
                    text-xs font-semibold
                    uppercase tracking-wider
                    text-slate-500
                  ">
                    Duration
                  </span>

                  <p className="
                    mt-2 text-sm
                    font-medium text-slate-700
                  ">
                    {item.duration}
                  </p>
                </div>

                {/* Experience details */}
                <div className="
                  md:border-l md:border-slate-200
                  md:pl-10
                ">
                  <h3 className="text-xl font-semibold md:text-2xl">
                    {item.role}
                  </h3>

                  <p className="
                    mt-2 font-medium text-blue-700
                  ">
                    {item.company}
                  </p>

                  {item.headline && (
                    <div className="
                      mt-6 border-t
                      border-slate-200 pt-5
                    ">
                      <h4 className="text-base font-semibold">
                        {item.headline}
                      </h4>
                    </div>
                  )}

                  <ul className="mt-4 space-y-3">
                    {(item.description || []).map(
                      (point, index) => (
                        <li
                          key={index}
                          className="
                            flex items-start gap-3
                            text-sm leading-relaxed
                            text-slate-600
                          "
                        >
                          <span className="
                            mt-2 h-1.5 w-1.5 shrink-0
                            rounded-full bg-blue-700
                          " />

                          <span>{point}</span>
                        </li>
                      )
                    )}
                  </ul>

                  {/* Technologies */}
                  {item.technologies?.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="tech-tag"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Internship certificate */}
                  {item.certificate && (
                    <div className="
                      mt-6 border-t
                      border-slate-200 pt-5
                    ">
                      <a
                        href={item.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex items-center gap-2
                          text-sm font-medium text-blue-700
                          hover:underline
                        "
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                          <path d="M14 2v6h6M9 15l2 2 4-4" />
                        </svg>

                        View Internship Certificate ↗
                      </a>
                    </div>
                  )}

                </div>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
