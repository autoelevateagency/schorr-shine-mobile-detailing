import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";

type ContactProps = {
  dictionary: Dictionary;
};

export const Contact = ({ dictionary }: ContactProps): ReactElement => {
  const { contact } = dictionary;

  return (
    <section className="contact section-pad" id="contact">
      <div className="wrap">
        <h2>{contact.title}</h2>

        <div className="contact-row">
          <p className="eyebrow">{contact.phone}</p>
          <p className="value">
            <a href={contact.phoneHref}>{contact.phoneValue}</a>
          </p>
        </div>
        <div className="contact-row">
          <p className="eyebrow">{contact.address}</p>
          <p className="value">
            <a href={contact.mapHref} target="_blank" rel="noopener noreferrer">
              {contact.addressLine1}
              <small>{contact.addressLine2}</small>
            </a>
          </p>
        </div>
        <div className="contact-row">
          <p className="eyebrow">{contact.hours}</p>
          <p className="value">
            {contact.hoursWeekday}
            <small>{contact.hoursWeekdayTime}</small>
            {contact.hoursSaturday}
            <small>{contact.hoursSaturdayTime}</small>
            {contact.hoursSunday}
            <small>{contact.hoursSundayStatus}</small>
          </p>
        </div>
        <div className="contact-row">
          <p className="eyebrow">{contact.email}</p>
          <p className="value">
            <a href={`mailto:${contact.emailValue}`}>{contact.emailValue}</a>
          </p>
        </div>

        <div className="contact-map">
          <div className="contact-map-header">
            <div>
              <p className="eyebrow">{contact.mapEyebrow}</p>
              <p className="contact-map-label">{contact.mapLabel}</p>
            </div>
            <a
              href={contact.mapHref}
              className="contact-map-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              {contact.mapCta}
            </a>
          </div>
          <div className="contact-map-frame">
            <iframe
              className="contact-map-iframe"
              src={contact.mapEmbedSrc}
              title={contact.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="contact-map-veil" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
};
