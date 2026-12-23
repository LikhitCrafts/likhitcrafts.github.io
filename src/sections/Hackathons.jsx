
import SectionHeading from "../components/SectionHeading";
import PhotoGallery from "../components/PhotoGallery";
import { portfolio } from "../data/portfolio";

export default function Hackathons() {
  const hackathons = (portfolio.hackathons || [])
    .filter((item) => item.visible !== false);

  if (hackathons.length === 0) return null;

  return (
    <section id="hackathons" className="section section-alternate">
      <div className="container-custom">

        <SectionHeading
          label="Innovation in Action"
          title="Hackathons & Innovation"
          description="Exploring real-world challenges, transforming ideas into prototypes, and learning through collaborative innovation."
        />

        <div className="flex flex-col gap-8">

          {hackathons.map((item, index) => (
            <article
              key={item.id}
              className={`
                professional-card overflow-hidden
                ${
                  item.featured
                    ? "border-blue-200 bg-slate-50"
                    : ""
                }
              `}
            >

              {/* Experience number and category */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Experience {String(index + 1).padStart(2, "0")}
                </span>

                {item.featured && (
                  <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
                    Featured Experience
                  </span>
                )}
              </div>

              <div
                className={`
                  grid items-start gap-8
                  ${
                    item.featured
                      ? "grid-cols-1"
                      : "lg:grid-cols-2"
                  }
                `}
              >

                {/* Photographs */}
                <div
                  className={
                    index % 2 === 0 && index !== 0
                      ? "lg:order-2"
                      : ""
                  }
                >
                  <PhotoGallery
                    images={item.images || []}
                    title={item.title}
                    fit="cover"
                  />
                </div>

                {/* Storytelling content */}
                <div>

                  <div className="mb-3 flex flex-wrap gap-2">
                    {item.date && (
                      <span className="tech-tag">
                        {item.date}
                      </span>
                    )}

                    {item.duration && (
                      <span className="tech-tag">
                        {item.duration}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`
                      font-semibold
                      ${
                        item.featured
                          ? "text-3xl md:text-4xl"
                          : "text-2xl"
                      }
                    `}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium">
                    {item.organization}
                  </p>

                  <h4 className="mt-6 text-xl font-semibold">
                    {item.headline}
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed md:text-base">
                    {item.description}
                  </p>

                  {/* Project information */}
                  <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">

                    <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                      The Solution
                    </span>

                    <h4 className="mt-2 text-lg font-semibold">
                      {item.project}
                    </h4>

                    {item.highlights?.length > 0 && (
                      <ul className="mt-4 space-y-3">
                        {item.highlights.map((point, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-sm text-slate-600"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />

                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                  </div>

                  {/* Technologies and skills */}
                  {item.technologies?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Personal learning */}
                  {item.takeaway && (
                    <div className="mt-6 border-l-2 border-blue-700 pl-4">
                      <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                        Key Takeaway
                      </span>

                      <p className="mt-2 text-sm leading-relaxed">
                        {item.takeaway}
                      </p>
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
