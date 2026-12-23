
import { portfolio } from "../data/portfolio";

export default function Hero() {
  const { personal } = portfolio;

  const socialLinks = [
    {
      label: "GitHub",
      url: personal.github,
      external: true
    },
    {
      label: "LinkedIn",
      url: personal.linkedin,
      external: true
    },
    {
      label: "Email",
      url: personal.email
        ? `mailto:${personal.email}`
        : "",
      external: false
    }
  ].filter((item) => item.url);

  return (
    <section
      id="home"
      className="border-b border-slate-200 bg-white"
    >
      <div className="
        container-custom
        py-16 md:py-24 lg:py-28
      ">
        <div className="
          grid items-center gap-12
          lg:grid-cols-[1.5fr_1fr]
          lg:gap-20
        ">

          {/* Profile introduction */}
          <div>

            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-8 bg-blue-700" />

              <span className="
                text-[11px] font-semibold
                uppercase tracking-[0.18em]
                text-blue-700
              ">
                Portfolio · Software Engineering
              </span>
            </div>

            <h1 className="
              text-4xl font-semibold
              tracking-tight sm:text-5xl
              lg:text-6xl
            ">
              {personal.name}
            </h1>

            <h2 className="
              mt-5 max-w-xl text-xl
              font-medium leading-relaxed
              text-slate-600 md:text-2xl
            ">
              {personal.title}
            </h2>

            <p className="
              mt-6 max-w-xl text-base
              leading-relaxed text-slate-600
            ">
              {personal.summary}
            </p>

            {personal.location && (
              <div className="
                mt-5 flex items-center
                gap-2 text-sm text-slate-500
              ">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>

                {personal.location}
              </div>
            )}

            {/* Primary actions */}
            <div className="mt-8 flex flex-wrap gap-3">

              {portfolio.sections.projects && (
                <a
                  href="#projects"
                  className="btn-primary"
                >
                  View Projects
                </a>
              )}

              {personal.resume && (
                <a
                  href={personal.resume}
                  download
                  className="btn-secondary"
                >
                  Download Resume
                </a>
              )}

            </div>

            {/* Professional links */}
            <div className="
              mt-8 flex flex-wrap items-center
              gap-5 border-t border-slate-200 pt-6
            ">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target={
                    item.external ? "_blank" : undefined
                  }
                  rel={
                    item.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="
                    text-sm font-medium text-slate-600
                    hover:text-blue-700
                  "
                >
                  {item.label}
                  {item.external && (
                    <span className="ml-1" aria-hidden="true">
                      ↗
                    </span>
                  )}
                </a>
              ))}
            </div>

          </div>

          {/* Profile photograph */}
          {personal.profileImage && (
            <div className="
              mx-auto w-full max-w-[340px]
              lg:max-w-[380px]
            ">
              <div className="
                rounded-2xl border
                border-slate-200 bg-slate-50 p-3
              ">
                <img
                  src={personal.profileImage}
                  alt={personal.name}
                  className="
                    aspect-[4/5] w-full
                    rounded-xl object-cover object-top
                  "
                  fetchPriority="high"
                />
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
