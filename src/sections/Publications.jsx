
import SectionHeading from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";

export default function Publications() {
  const publications = (portfolio.publications || [])
    .filter((item) => item.visible !== false);

  if (!publications.length) return null;

  return (
    <section id="publications" className="section">
      <div className="container-custom">

        <SectionHeading
          label="Research & Innovation"
          title="Research & Publications"
          description="Exploring real-world challenges through research, technical development, and collaborative innovation."
        />

        <div className="grid gap-8">

          {publications.map((item) => (
            <article
              key={item.id}
              className="professional-card"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="tech-tag">
                  {item.category}
                </span>

                <span className="text-xs text-slate-500">
                  {item.date}
                </span>
              </div>

              <h3 className="mt-5 max-w-3xl text-2xl font-semibold md:text-3xl">
                {item.headline || item.title}
              </h3>

              <h4 className="mt-5 text-lg font-medium">
                {item.title}
              </h4>

              <p className="mt-3 text-sm text-blue-700">
                {item.conference}
              </p>

              {item.isbn && (
                <p className="mt-2 text-xs text-slate-500">
                  ISBN: {item.isbn}
                </p>
              )}

              <p className="mt-6 max-w-3xl text-sm leading-relaxed md:text-base">
                {item.description}
              </p>

              {/* Research journey */}
              <div className="mt-8 grid gap-4 md:grid-cols-3">

                {[
                  {
                    title: "The Inspiration",
                    content: item.inspiration
                  },
                  {
                    title: "The Innovation",
                    content: item.innovation
                  },
                  {
                    title: "The Milestone",
                    content: item.milestone
                  }
                ]
                  .filter((step) => step.content)
                  .map((step, index) => (
                    <div
                      key={step.title}
                      className="
                        rounded-xl border
                        border-slate-200 bg-slate-50 p-5
                      "
                    >
                      <span className="
                        text-sm font-semibold text-blue-700
                      ">
                        0{index + 1}
                      </span>

                      <h4 className="mt-3 text-base font-semibold">
                        {step.title}
                      </h4>

                      <p className="mt-3 text-sm leading-relaxed">
                        {step.content}
                      </p>
                    </div>
                  ))}
              </div>

              {/* Research topics */}
              {item.topics?.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.topics.map((topic) => (
                    <span key={topic} className="tech-tag">
                      {topic}
                    </span>
                  ))}
                </div>
              )}

              {/* Portrait application screenshots */}
              {item.images?.length > 0 && (
                <div className="mt-8 border-t border-slate-200 pt-8">

                  <h4 className="text-lg font-semibold">
                    Application Screenshots
                  </h4>

                  <p className="mt-2 text-sm">
                    A closer look at the application interface.
                    Select a screenshot to view it in full size.
                  </p>

                  <div className="
                    mx-auto mt-6 grid max-w-3xl
                    grid-cols-3 gap-2 sm:gap-5
                  ">
                    {item.images.map((src, index) => (
                      <a
                        key={src}
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          overflow-hidden rounded-xl
                          border border-slate-200
                          bg-slate-50 p-1 sm:p-3
                          transition-shadow hover:shadow-md
                        "
                      >
                        <img
                          src={src}
                          alt={`Application screenshot ${index + 1}`}
                          loading="lazy"
                          className="
                            aspect-[9/19] w-full
                            rounded-lg object-contain
                          "
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Publication and certificate links */}
              <div className="
                mt-8 flex flex-wrap gap-3
                border-t border-slate-200 pt-6
              ">

                {item.certificate && (
                  <a
                    href={item.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    View Conference Certificate ↗
                  </a>
                )}

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    Read Publication ↗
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
