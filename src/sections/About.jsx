
import SectionHeading from "../components/SectionHeading";
import { portfolio } from "../data/portfolio";

export default function About() {

  const about = portfolio.about ?? [
    "I am an Information Technology undergraduate with an interest in artificial intelligence, machine learning and software development.",

    "My experience includes developing AI prototypes, exploring retrieval-augmented generation and building machine learning applications. I am continuously improving my technical and problem-solving skills."
  ];

  return (
    <section id="about" className="section section-alternate">

      <div className="container-custom">

        <SectionHeading
          label="Introduction"
          title="About Me"
        />

        <div className="max-w-4xl space-y-4">

          {about.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-relaxed"
            >
              {paragraph}
            </p>
          ))}

        </div>

      </div>

    </section>
  );
}
