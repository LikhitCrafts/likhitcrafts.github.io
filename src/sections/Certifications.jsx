
import SectionHeading from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";

export default function Certifications() {
  const certifications = portfolio.certifications
    .filter((item) => item.visible !== false)
    .map((item) => ({
      ...item,
      issuer:
        item.title === "Java"
          ? "Simplilearn SkillUp"
          : item.issuer,
      certificateUrl:
        item.certificate || item.image || ""
    }));

  if (certifications.length === 0) return null;

  return (
    <section
      id="certifications"
      className="section section-alternate"
    >
      <div className="container-custom">
        <SectionHeading
          label="Continuous Learning"
          title="Certifications & Credentials"
          description="Strengthening my technical foundation through continuous learning, structured certifications, and professional development."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((item) => (
            <article
              key={item.id}
              className="professional-card flex h-full flex-col"
            >
              {/* Certificate category and icon */}
              <div className="mb-6 flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="14"
                      rx="2"
                    />
                    <path d="M7 7h10M7 10h6" />
                    <circle cx="16" cy="15" r="3" />
                    <path d="m14 17-1 4 3-1 3 1-1-4" />
                  </svg>
                </div>

                {item.category && (
                  <span className="tech-tag">
                    {item.category}
                  </span>
                )}
              </div>

              {/* Issuer */}
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest">
                {item.issuer}
              </p>

              {/* Certificate title */}
              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              {item.date && (
                <p className="mt-2 text-sm">
                  {item.date}
                </p>
              )}

              {/* Special distinction */}
              {item.distinction && (
                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                  <span className="text-sm font-medium">
                    {item.distinction}
                  </span>
                </div>
              )}

              {/* Certificate links */}
              <div className="mt-auto pt-6">
                <div className="flex flex-wrap gap-3 border-t border-slate-200 pt-4">
                  {item.certificateUrl && (
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      View Certificate
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}

                  {item.credential && (
                    <a
                      href={item.credential}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      Verify Credential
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
