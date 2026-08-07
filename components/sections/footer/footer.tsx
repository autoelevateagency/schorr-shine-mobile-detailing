import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";

type FooterProps = {
  dictionary: Dictionary;
};

export const Footer = ({ dictionary }: FooterProps): ReactElement => {
  const { footer, contact } = dictionary;

  return (
    <footer>
      <div className="wrap">
        <div className="footer-logo">{footer.logo}</div>
        <div className="footer-links">
          <a href="#">{footer.instagram}</a>
          <a href={contact.phoneHref}>{contact.phoneValue}</a>
          <a href={`mailto:${contact.emailValue}`}>{contact.emailValue}</a>
          <a href="#">{footer.location}</a>
        </div>
        <div className="footer-bottom">
          <span>{footer.copyright}</span>
          <span>{footer.tagline}</span>
        </div>
      </div>
    </footer>
  );
};
