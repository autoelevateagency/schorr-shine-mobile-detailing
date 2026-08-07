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
            {contact.addressLine1}
            <small>{contact.addressLine2}</small>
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
      </div>
    </section>
  );
};
