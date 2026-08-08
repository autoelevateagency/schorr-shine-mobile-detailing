import Image from "next/image";
import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";

type FooterProps = {
  dictionary: Dictionary;
};

export const Footer = ({ dictionary }: FooterProps): ReactElement => {
  const { brandAlt, footer, contact } = dictionary;

  return (
    <footer>
      <div className="wrap">
        <a href="#" className="footer-logo" aria-label={brandAlt}>
          <Image
            src="/assets/logo/schorr-shine-logo.png"
            alt={brandAlt}
            width={560}
            height={140}
            className="footer-logo-img"
          />
        </a>
        <div className="footer-links">
          <a
            href={footer.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {footer.instagram}
          </a>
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
