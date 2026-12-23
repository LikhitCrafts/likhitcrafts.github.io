
import { portfolio } from "../data/portfolio";

export default function Footer() {
  const { personal } = portfolio;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-white">

      <div className="container-custom py-8">

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>

            <h3 className="text-base font-semibold">
              {personal.name}
            </h3>

            <p className="mt-1 text-xs">
              © {year} All rights reserved.
            </p>

          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm">

            {personal.github && (
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
              >
                GitHub
              </a>
            )}

            {personal.linkedin && (
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
              >
                LinkedIn
              </a>
            )}

            {personal.email && (
              <a
                href={`mailto:${personal.email}`}
                className="hover:text-[var(--accent)]"
              >
                Email
              </a>
            )}

            <a
              href="#home"
              className="font-medium hover:text-[var(--accent)]"
            >
              Back to Top ↑
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}
