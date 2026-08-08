import Image from "next/image";
import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";

type AboutProps = {
  dictionary: Dictionary;
};

export const About = ({ dictionary }: AboutProps): ReactElement => {
  const { about } = dictionary;

  return (
    <section className="about" id="about" aria-label={about.eyebrow}>
      <div className="about-media">
        <Image
          src="/assets/about/founder.jpg"
          alt={about.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, 48vw"
          className="about-photo"
          priority={false}
        />
        <div className="about-media-veil" aria-hidden="true" />
      </div>

      <div className="about-copy">
        <p className="eyebrow">{about.eyebrow}</p>
        <h2 className="about-title">{about.title}</h2>
        <p className="about-intro">{about.intro}</p>

        {about.paragraphs.map((paragraph) => (
          <p className="about-body" key={paragraph.slice(0, 40)}>
            {paragraph}
          </p>
        ))}

        <blockquote className="about-quote">
          <p>{about.quote}</p>
        </blockquote>

        {about.closing.map((paragraph) => (
          <p className="about-body" key={paragraph.slice(0, 40)}>
            {paragraph}
          </p>
        ))}

        <p className="about-signoff">{about.signOff}</p>
      </div>
    </section>
  );
};
