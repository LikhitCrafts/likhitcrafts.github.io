
import SectionHeading from "../components/SectionHeading";
import PhotoGallery from "../components/PhotoGallery";
import { portfolio } from "../data/portfolio";

export default function Recognition() {
  const recognition = (portfolio.recognition || [])
    .filter((item) => item.visible !== false);

  if (!recognition.length) return null;

  return (
    <section id="recognition" className="section section-alternate">
      <div className="container-custom">

        <SectionHeading
          label="Acknowledgements"
          title="Recognition & Appreciation"
          description="Recognition received for taking initiative, contributing to technical communities, and supporting collaborative learning."
        />

        <div className="grid gap-8">

          {recognition.map((item) => (
            <article
              key={item.id}
              className="professional-card"
            >
              <div className="grid items-center gap-8 lg:grid-cols-2">

                <PhotoGallery
                  images={item.images || []}
                  title={item.title}
                />

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="tech-tag">
                      {item.category}
                    </span>

                    <span className="text-xs text-slate-500">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold">
                    {item.headline || item.title}
                  </h3>

                  <h4 className="mt-4 text-base font-medium">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-sm text-blue-700">
                    {item.organization}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed md:text-base">
                    {item.description}
                  </p>

                  {item.skills?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span key={skill} className="tech-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {item.takeaway && (
                    <div className="
                      mt-6 rounded-lg
                      bg-slate-50 p-4
                    ">
                      <h4 className="text-sm font-semibold">
                        Reflection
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
                      View Recognition Certificate ↗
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
