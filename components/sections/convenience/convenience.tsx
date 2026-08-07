import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";

type ConvenienceProps = {
  dictionary: Dictionary;
};

export const Convenience = ({
  dictionary,
}: ConvenienceProps): ReactElement => {
  const { convenience } = dictionary;

  return (
    <section className="convenience" aria-label={convenience.eyebrow}>
      <div className="conv-visual" aria-hidden="true">
        <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid meet">
          <circle cx="300" cy="300" r="4" fill="#0360db" />
          <circle
            className="ring"
            cx="300"
            cy="300"
            r="60"
            stroke="rgba(3,96,219,.45)"
            fill="none"
            strokeWidth="1"
          />
          <circle
            className="ring"
            cx="300"
            cy="300"
            r="130"
            stroke="rgba(3,96,219,.28)"
            fill="none"
            strokeWidth="1"
          />
          <circle
            className="ring"
            cx="300"
            cy="300"
            r="200"
            stroke="rgba(3,96,219,.18)"
            fill="none"
            strokeWidth="1"
          />
          <circle
            className="ring"
            cx="300"
            cy="300"
            r="270"
            stroke="rgba(3,96,219,.1)"
            fill="none"
            strokeWidth="1"
          />
        </svg>
      </div>
      <div className="conv-copy">
        <p className="eyebrow">{convenience.eyebrow}</p>
        <h2>{convenience.title}</h2>
        <p>{convenience.body}</p>
        <div className="conv-label">
          <span className="dot" />
          <span className="eyebrow">{convenience.serving}</span>
        </div>
      </div>
    </section>
  );
};
