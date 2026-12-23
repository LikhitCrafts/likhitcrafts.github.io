
import SectionHeading from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";

export default function Contact() {
  const { personal } = portfolio;

  const contactItems = [
    {
      label: "Email",
      value: personal.email,
      href: `mailto:${personal.email}`,
      action: "Send Email ↗"
    },
    {
      label: "Phone",
      value: personal.phone,
      href: `tel:${personal.phone?.replace(/\s/g, "")}`,
      action: "Call Me ↗"
    },
    {
      label: "LinkedIn",
      value: personal.linkedin ? "Professional Profile" : "",
      href: personal.linkedin,
      action: "Connect on LinkedIn ↗",
      external: true
    },
    {
      label: "GitHub",
      value: personal.github ? "LikhitCrafts" : "",
      href: personal.github,
      action: "View Profile ↗",
      external: true
    }
  ].filter(item => item.value);

  return (
    <section id="contact" className="section">

      <div className="container-custom">

        <SectionHeading
          label="Get in Touch"
          title="Contact"
          description="I'm open to professional opportunities, collaborations and discussions in AI and software development."
        />

        <div className="grid gap-5 sm:grid-cols-2">

          {contactItems.map(item => (
            <article
              key={item.label}
              className="professional-card"
            >

              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {item.label}
              </span>

              <h3 className="mt-3 break-words text-lg font-semibold">
                {item.value}
              </h3>

              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="mt-4 inline-block text-sm font-medium hover:text-[var(--accent)]"
              >
                {item.action}
              </a>

            </article>
          ))}

        </div>

        <div className="mt-8 flex flex-wrap items-center gap-5">

          {personal.resume && (
            <a
              href={personal.resume}
              download
              className="btn-primary"
            >
              Download Resume ↓
            </a>
          )}

          <span className="text-sm text-[var(--muted)]">
            {personal.location}
          </span>

        </div>

      </div>

    </section>
  );
}
