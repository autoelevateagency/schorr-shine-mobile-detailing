import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";

type NavProps = {
  dictionary: Dictionary;
};

export const Nav = ({ dictionary }: NavProps): ReactElement => {
  const { brand, nav } = dictionary;

  return (
    <nav className="nav" id="nav" aria-label={nav.ariaLabel}>
      <div className="nav-logo">{brand}</div>
      <div className="nav-links">
        <a href="#services">{nav.services}</a>
        <a href="#showcase">{nav.work}</a>
        <a href="#contact">{nav.contact}</a>
        <a href="#cta" className="btn-outline">
          {nav.bookNow}
        </a>
      </div>
    </nav>
  );
};
