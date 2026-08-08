import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";
import { GoogleReviewsWidget } from "@/components/sections/testimonials/google-reviews-widget";

type TestimonialsProps = {
  dictionary: Dictionary;
};

export const Testimonials = ({
  dictionary,
}: TestimonialsProps): ReactElement => {
  const { testimonials } = dictionary;

  return (
    <section
      className="testimonials"
      id="testimonials"
      aria-label={testimonials.ariaLabel}
    >
      <div className="wrap testimonials-inner">
        <div className="testimonial-heading">
          <p className="eyebrow">{testimonials.eyebrow}</p>
          <h2>{testimonials.title}</h2>
        </div>
        <GoogleReviewsWidget />
      </div>
    </section>
  );
};
