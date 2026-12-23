
import SectionHeading from "../components/SectionHeading";
import PhotoGallery from "../components/PhotoGallery";
import { portfolio } from "../data/portfolio";

export default function Leadership() {
  const leadership = (portfolio.leadership || [])
    .filter((item) => item.visible !== false);

  if (!leadership.length) return null;

  return (
    <section id="leadership" className="section section-alternate">
      <div className="container-custom">

        <SectionHeading
          label="Beyond Technical Development"
          title="Leadership & Community Engagement"
          description="Taking responsibility, supporting communities, and creating meaningful experiences through collaboration."
        />

        <div className="flex flex-col gap-8">

          {leadership.map((item, index) => (
            <article
              key={item.id}
              className="professional-card"
            >
              <div className="grid items-center gap-8 lg:grid-cols-2">

                <div className={index % 2 ? "lg:order-2" : ""}>

                  <span className="tech-tag">
                    {item.duration}
                  </span>

                  <h3 className="mt-4 text-2xl font-semibold md:text-3xl">
                    {item.headline || item.role}
                  </h3>

                  <h4 className="mt-4 text-base font-semibold">
                    {item.role}
                  </h4>

                  <p className="mt-2 text-sm font-medium text-blue-700">
                    {item.organization}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed">
                    {item.description}
                  </p>

                  {item.responsibilities?.length > 0 && (
                    <div className="mt-5">

                      <h4 className="text-sm font-semibold">
                        Key Contributions
                      </h4>

                      <ul className="
                        mt-3 list-disc space-y-2
                        pl-5 text-sm text-slate-600
                      ">
                        {item.responsibilities.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}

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
                      mt-6 border-l-2
                      border-blue-700 pl-4
                    ">
                      <h4 className="text-sm font-semibold">
                        What I Learned
                      </h4>

                      <p className="mt-2 text-sm">
                        {item.takeaway}
                      </p>
                    </div>
                  )}

                </div>

                <PhotoGallery
                  images={item.images || []}
                  title={item.role}
                />

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
