import Image from "next/image";
import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";

type NavProps = {
  dictionary: Dictionary;
};

export const Nav = ({ dictionary }: NavProps): ReactElement => {
  const { brandAlt, nav, contact } = dictionary;

  return (
    <nav className="nav" id="nav" aria-label={nav.ariaLabel}>
      <a href="#" className="nav-logo" aria-label={brandAlt}>
        <Image
          src="/assets/logo/schorr-shine-logo.png"
          alt={brandAlt}
          width={480}
          height={120}
          className="nav-logo-img"
          priority
        />
      </a>
      <div className="nav-links">
        <a href="#services">{nav.services}</a>
        <a href="#showcase">{nav.work}</a>
        <a href="#about">{nav.about}</a>
        <a href="#contact">{nav.contact}</a>
        <a href={contact.phoneHref} className="btn-outline">
          {nav.bookNow}
        </a>
      </div>
    </nav>
  );
};
