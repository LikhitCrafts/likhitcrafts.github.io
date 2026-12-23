
import { GraduationCap } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";

export default function Education() {

  const education = portfolio.education.filter(
    item => item.visible
  );

  return (
    <section id="education" className="section section-alternate">
      <div className="container-custom">

        <SectionHeading
          label="Academic Background"
          title="Education"
        />

        <div className="divide-y divide-[var(--border)]">

          {education.map(item => (
            <article
              key={item.id}
              className="flex items-start gap-4 py-7 first:pt-0 last:pb-0"
            >

              <div className="hidden shrink-0 rounded-lg bg-slate-100 p-3 sm:block">
                <GraduationCap
                  size={23}
                  className="text-[var(--secondary)]"
                />
              </div>

              <div className="flex-1">

                <div className="flex flex-col gap-2 md:flex-row md:justify-between">

                  <h3 className="text-lg font-semibold">
                    {item.institution}
                  </h3>

                  <span className="shrink-0 text-sm text-[var(--muted)]">
                    {item.duration}
                  </span>

                </div>

                <p className="mt-2 text-base">
                  {item.degree}
                </p>

                {item.location && (
                  <p className="mt-1 text-sm">
                    {item.location}
                  </p>
                )}

                {item.score && (
                  <p className="mt-3 text-sm font-medium text-[var(--primary)]">
                    {item.score}
                  </p>
                )}

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}
