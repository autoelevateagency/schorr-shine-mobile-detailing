import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";

type ServicesProps = {
  dictionary: Dictionary;
};

export const Services = ({ dictionary }: ServicesProps): ReactElement => {
  const { services } = dictionary;

  return (
    <section className="services section-pad" id="services">
      <div className="wrap services-grid">
        <div className="services-label">{services.label}</div>
        <div className="services-list">
          {services.items.map((item) => (
            <div className="service-row" key={item.num}>
              <span className="service-num">{item.num}</span>
              <div className="service-copy">
                <h3 className="service-name">{item.name}</h3>
                <p className="service-desc">{item.desc}</p>
              </div>
              <div className="service-price">
                <span className="service-price-label">{services.priceLabel}</span>
                <span className="service-price-value">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
