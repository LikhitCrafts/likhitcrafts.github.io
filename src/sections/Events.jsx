
import SectionHeading from "../components/SectionHeading";
import PhotoGallery from "../components/PhotoGallery";
import { portfolio } from "../data/portfolio";

export default function Events() {
  const events = (portfolio.events || [])
    .filter((item) => item.visible !== false);

  if (events.length === 0) return null;

  return (
    <section id="events" className="section">
      <div className="container-custom">

        <SectionHeading
          label="Learning Beyond the Classroom"
          title="Technical Events & Exposure"
          description="A journey from exploring new ideas to presenting solutions and creating opportunities for others."
        />

        {/* Journey progression */}
        <div className="mb-10 grid grid-cols-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
          {events.map((item, index) => (
            <div
              key={item.id}
              className={`
                px-2 text-center
                ${
                  index !== events.length - 1
                    ? "border-r border-slate-200"
                    : ""
                }
              `}
            >
              <span className="text-xs font-medium text-slate-400">
                STAGE 0{index + 1}
              </span>

              <h3 className="mt-2 text-sm font-semibold sm:text-lg">
                {item.category}
              </h3>

              <p className="mt-1 text-xs sm:text-sm">
                {item.date}
              </p>
            </div>
          ))}
        </div>

        {/* Event stories */}
        <div className="flex flex-col gap-8">

          {events.map((item, index) => (
            <article
              key={item.id}
              className="professional-card"
            >
              <div className="grid items-center gap-8 lg:grid-cols-2">

                {/* Story content */}
                <div
                  className={
                    index % 2 !== 0
                      ? "lg:order-2"
                      : ""
                  }
                >
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className="tech-tag">
                      {item.category}
                    </span>

                    <span className="text-xs text-slate-500">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold md:text-3xl">
                    {item.headline}
                  </h3>

                  <h4 className="mt-4 text-base font-medium">
                    {item.title}
                  </h4>

                  {item.organization && (
                    <p className="mt-1 text-sm">
                      {item.organization}
                    </p>
                  )}

                  <div className="my-5 h-0.5 w-10 bg-blue-700" />

                  <p className="text-sm leading-relaxed md:text-base">
                    {item.description}
                  </p>
                </div>

                {/* Interactive photographs */}
                <div>
                  <PhotoGallery
                    images={item.images || []}
                    title={item.title}
                    fit="cover"
                  />
                </div>

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}
