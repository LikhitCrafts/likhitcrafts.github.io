
import { useEffect, useRef, useState } from "react";
import { portfolio } from "../data/portfolio";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const dropdownRef = useRef(null);
  const { personal, sections } = portfolio;

  const mainLinks = [
    { label: "About", id: "about" },
    { label: "Experience", id: "experience" },
    { label: "Projects", id: "projects" },
    { label: "Skills", id: "skills" }
  ].filter((item) => sections[item.id]);

  const moreLinks = [
    { label: "Education", id: "education" },
    { label: "Achievements", id: "achievements" },
    { label: "Leadership", id: "leadership" },
    { label: "Technical Events", id: "events" },
    { label: "Recognition", id: "recognition" },
    { label: "Hackathons", id: "hackathons" },
    { label: "Research & Publications", id: "publications" },
    { label: "Certifications", id: "certifications" }
  ].filter((item) => sections[item.id]);

  function closeMenus() {
    setMenuOpen(false);
    setMoreOpen(false);
  }

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setMoreOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setMoreOpen(false);
        setMenuOpen(false);
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  return (
    <header
      className="
        sticky top-0 z-50
        border-b border-slate-200
        bg-white/95 backdrop-blur-md
      "
    >
      <div className="container-custom">

        <div className="flex min-h-[76px] items-center justify-between gap-6">

          {/* Personal brand */}
          <a
            href="#home"
            onClick={closeMenus}
            className="shrink-0 text-base font-semibold tracking-tight"
          >
            {personal.name}
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {mainLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenus}
                className="
                  text-sm font-medium text-slate-600
                  transition-colors hover:text-blue-700
                "
              >
                {item.label}
              </a>
            ))}

            {/* More dropdown */}
            {moreLinks.length > 0 && (
              <div
                ref={dropdownRef}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => setMoreOpen(!moreOpen)}
                  aria-expanded={moreOpen}
                  aria-controls="desktop-more-links"
                  className="
                    flex items-center gap-1
                    text-sm font-medium text-slate-600
                    hover:text-blue-700
                  "
                >
                  More

                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                    className={`transition-transform ${
                      moreOpen ? "rotate-180" : ""
                    }`}
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {moreOpen && (
                  <div
                    id="desktop-more-links"
                    className="
                      absolute right-0 top-full mt-5
                      w-64 rounded-xl border
                      border-slate-200 bg-white
                      p-2 shadow-lg
                    "
                  >
                    {moreLinks.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={closeMenus}
                        className="
                          block rounded-lg px-4 py-3
                          text-sm text-slate-600
                          hover:bg-slate-50
                          hover:text-blue-700
                        "
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            {sections.contact && (
              <a
                href="#contact"
                onClick={closeMenus}
                className="btn-primary"
              >
                Contact
              </a>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={
              menuOpen ? "Close navigation" : "Open navigation"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="
              flex h-10 w-10 items-center
              justify-center rounded-lg
              border border-slate-200 lg:hidden
            "
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="
              max-h-[75dvh] overflow-y-auto
              border-t border-slate-200
              pb-5 pt-3 lg:hidden
            "
          >
            {[...mainLinks, ...moreLinks].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeMenus}
                className="
                  block rounded-lg px-3 py-3
                  text-sm font-medium text-slate-600
                  hover:bg-slate-50
                "
              >
                {item.label}
              </a>
            ))}

            {sections.contact && (
              <a
                href="#contact"
                onClick={closeMenus}
                className="btn-primary mt-3 w-full"
              >
                Contact
              </a>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
