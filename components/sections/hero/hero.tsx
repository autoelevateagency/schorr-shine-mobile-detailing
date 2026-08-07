import type { ReactElement } from "react";
import { BrandMark } from "@/components/brand-mark/brand-mark";
import type { Dictionary } from "@/data/dictionary";
import { heroBackground } from "@/data/showcase";

type HeroProps = {
  dictionary: Dictionary;
};

export const Hero = ({ dictionary }: HeroProps): ReactElement => {
  const { hero, contact } = dictionary;

  return (
    <section className="hero" aria-label={hero.eyebrowPrimary}>
      <div className="hero-media" id="heroMedia" aria-hidden="true">
        <video
          className="hero-video"
          src={heroBackground.src}
          poster={heroBackground.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>
      <div className="hero-veil" aria-hidden="true" />

      <div className="hero-content">
        <p className="hero-meta">
          <span>{hero.eyebrowPrimary}</span>
          <span className="hero-meta-dot" aria-hidden="true" />
          <span>{hero.eyebrowSecondary}</span>
        </p>
        <h1 className="hero-title">
          <BrandMark
            line1={hero.line1}
            line2={hero.line2}
            line1Id="heroLine1"
            line2Id="heroLine2"
            className="hero-brand"
          />
        </h1>
        <p className="hero-sub">{hero.sub}</p>
        <div className="hero-actions">
          <a href={contact.phoneHref} className="btn-solid">
            {hero.bookCta}
          </a>
          <a href="#showcase" className="see-work">
            {hero.seeWork}
            <span className="see-work-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <div className="scroll-line" />
      </div>
    </section>
  );
};
