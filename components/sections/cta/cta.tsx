import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";
import { ctaBackground } from "@/data/showcase";

type CtaProps = {
  dictionary: Dictionary;
};

export const Cta = ({ dictionary }: CtaProps): ReactElement => {
  const { cta, contact } = dictionary;

  return (
    <section className="cta" id="cta">
      <div className="cta-media" aria-hidden="true">
        <video
          src={ctaBackground.src}
          poster={ctaBackground.poster}
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
      <div className="cta-overlay" aria-hidden="true" />
      <div className="wrap cta-content">
        <h2>{cta.title}</h2>
        <p>{cta.subtitle}</p>
        <a href={`mailto:${contact.emailValue}`} className="btn-outline">
          {cta.button}
        </a>
      </div>
    </section>
  );
};
