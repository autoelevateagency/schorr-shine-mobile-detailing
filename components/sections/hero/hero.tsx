import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";

type HeroProps = {
  dictionary: Dictionary;
};

export const Hero = ({ dictionary }: HeroProps): ReactElement => {
  const { hero } = dictionary;

  return (
    <section className="hero" aria-label={hero.eyebrowPrimary}>
      <div className="hero-top">
        <p className="eyebrow">{hero.eyebrowPrimary}</p>
        <p className="eyebrow" style={{ marginTop: 4 }}>
          {hero.eyebrowSecondary}
        </p>
      </div>

      <div className="hero-car" id="heroCar" aria-hidden="true">
        <svg viewBox="0 0 1200 420" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            id="carPath"
            d="M40 300 C40 260 90 250 140 248 C170 210 230 168 320 160 C400 152 470 152 540 160 C620 128 760 118 860 138 C940 154 990 190 1030 236 C1080 240 1130 252 1150 288 L1150 320 L40 320 Z"
            stroke="rgba(248,248,248,0.5)"
            strokeWidth="1.4"
            fill="rgba(255,255,255,0.02)"
          />
          <circle
            cx="270"
            cy="322"
            r="46"
            stroke="rgba(248,248,248,0.5)"
            strokeWidth="1.4"
            fill="none"
          />
          <circle
            cx="270"
            cy="322"
            r="16"
            stroke="rgba(248,248,248,0.3)"
            strokeWidth="1"
            fill="none"
          />
          <circle
            cx="930"
            cy="322"
            r="46"
            stroke="rgba(248,248,248,0.5)"
            strokeWidth="1.4"
            fill="none"
          />
          <circle
            cx="930"
            cy="322"
            r="16"
            stroke="rgba(248,248,248,0.3)"
            strokeWidth="1"
            fill="none"
          />
          <line
            x1="480"
            y1="170"
            x2="500"
            y2="235"
            stroke="rgba(248,248,248,0.25)"
            strokeWidth="1"
          />
          <line
            x1="720"
            y1="155"
            x2="700"
            y2="235"
            stroke="rgba(248,248,248,0.25)"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="hero-content">
        <h1 className="hero-title">
          <span id="heroLine1">{hero.line1}</span>
          <span id="heroLine2">{hero.line2}</span>
        </h1>
        <p className="hero-sub">{hero.sub}</p>
        <div className="hero-actions">
          <a href="#cta" className="btn-outline">
            {hero.bookCta}
          </a>
          <a href="#showcase" className="see-work">
            {hero.seeWork}
          </a>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <div className="scroll-line" />
      </div>
    </section>
  );
};
