import Image from "next/image";
import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";
import { showcasePanels } from "@/data/showcase";

type ShowcaseProps = {
  dictionary: Dictionary;
};

export const Showcase = ({ dictionary }: ShowcaseProps): ReactElement => {
  const { showcase } = dictionary;

  return (
    <section className="showcase-pin" id="showcase" aria-label={showcase.eyebrow}>
      <div className="showcase-track" id="showcaseTrack">
        <div className="showcase-intro">
          <p className="eyebrow">{showcase.eyebrow}</p>
          <h2>{showcase.title}</h2>
          <p className="showcase-sub">{showcase.subtitle}</p>
        </div>

        {showcasePanels.map((panel, index) => {
          const caption = showcase.panels[index];
          const isLast = index === showcasePanels.length - 1;

          return (
            <div
              className="showcase-panel"
              key={panel.id}
              style={isLast ? { borderRight: "none" } : undefined}
            >
              <div className="panel-art">
                {panel.media.type === "image" ? (
                  <Image
                    src={panel.media.src}
                    alt={panel.media.alt}
                    fill
                    sizes="100vw"
                    style={{ objectFit: "cover" }}
                    priority={index < 2}
                  />
                ) : (
                  <video
                    src={panel.media.src}
                    poster={panel.media.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    aria-label={panel.media.alt}
                  />
                )}
              </div>
              <div className="panel-caption">
                <p className="eyebrow">{caption.eyebrow}</p>
                <h3>{caption.title}</h3>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
