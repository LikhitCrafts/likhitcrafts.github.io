
import SectionHeading from "../components/SectionHeading";
import PhotoGallery from "../components/PhotoGallery";
import { portfolio } from "../data/portfolio";

export default function Achievements() {
  const achievements = (portfolio.achievements || [])
    .filter((item) => item.visible !== false);

  if (!achievements.length) return null;

  return (
    <section id="achievements" className="section">
      <div className="container-custom">

        <SectionHeading
          label="Milestones & Recognition"
          title="Achievements & Awards"
          description="Meaningful milestones that reflect my commitment to innovation, learning, and personal growth."
        />

        <div className="grid gap-8">
          {achievements.map((item) => (
            <article
              key={item.id}
              className="professional-card"
            >
              <div className="mb-6 flex flex-wrap items-center gap-4">

                {item.result && (
                  <div className="
                    rounded-xl border border-blue-100
                    bg-blue-50 px-5 py-3
                  ">
                    <span className="
                      text-2xl font-semibold text-blue-800
                    ">
                      {item.result}
                    </span>
                  </div>
                )}

                <div>
                  <p className="
                    text-xs font-semibold uppercase
                    tracking-wider text-slate-500
                  ">
                    {item.category}
                  </p>

                  <h3 className="mt-2 text-lg font-semibold">
                    {item.title}
                  </h3>
                </div>
              </div>

              <div className="grid items-start gap-8 lg:grid-cols-2">

                <PhotoGallery
                  images={item.images || []}
                  title={item.title}
                />

                <div>
                  <span className="text-xs text-slate-500">
                    {item.date}
                  </span>

                  <h3 className="mt-3 text-2xl font-semibold">
                    {item.headline || item.title}
                  </h3>

                  <p className="mt-3 text-sm font-medium text-blue-700">
                    {item.organization}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed md:text-base">
                    {item.description}
                  </p>

                  {item.takeaway && (
                    <div className="
                      mt-6 rounded-lg border
                      border-slate-200 bg-slate-50 p-4
                    ">
                      <h4 className="text-sm font-semibold">
                        Key Takeaway
                      </h4>

                      <p className="mt-2 text-sm">
                        {item.takeaway}
                      </p>
                    </div>
                  )}

                  {item.certificate && (
                    <a
                      href={item.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary mt-5"
                    >
                      View Certificate ↗
                    </a>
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
