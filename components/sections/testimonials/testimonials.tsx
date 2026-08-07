import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";

type TestimonialsProps = {
  dictionary: Dictionary;
};

export const Testimonials = ({
  dictionary,
}: TestimonialsProps): ReactElement => {
  const { testimonials } = dictionary;

  return (
    <section
      className="testimonial-pin"
      id="testimonialPin"
      aria-label={testimonials.ariaLabel}
    >
      <div className="testimonial-heading">
        <p className="eyebrow">{testimonials.eyebrow}</p>
        <h2>{testimonials.title}</h2>
      </div>
      <div className="quote-mark" aria-hidden="true">
        &quot;
      </div>
      <div className="quote-stack" id="quoteStack">
        {testimonials.items.map((item, index) => (
          <div
            className={`quote-item${index === 0 ? " active" : ""}`}
            key={item.text}
          >
            <p className="quote-text">{item.text}</p>
            <p className="quote-name">{item.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
