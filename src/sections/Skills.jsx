
import SectionHeading from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";

export default function Skills() {
  const skills = (portfolio.skills ?? []).filter(
    item => item.visible !== false
  );

  return (
    <section id="skills" className="section">

      <div className="container-custom">

        <SectionHeading
          label="Technical Expertise"
          title="Skills & Technologies"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {skills.map(skill => (
            <article
              key={skill.category}
              className="professional-card"
            >

              <h3 className="text-base font-semibold">
                {skill.category}
              </h3>

              <div className="mt-5 flex flex-wrap gap-2">

                {(skill.items ?? []).map(item => (
                  <span key={item} className="tech-tag">
                    {item}
                  </span>
                ))}

              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}
