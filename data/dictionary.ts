export type Locale = "EN" | "UR";

export type Dictionary = {
  brandLine1: string;
  brandLine2: string;
  brandAlt: string;
  nav: {
    services: string;
    work: string;
    contact: string;
    bookNow: string;
    ariaLabel: string;
  };
  hero: {
    eyebrowPrimary: string;
    eyebrowSecondary: string;
    line1: string;
    line2: string;
    sub: string;
    bookCta: string;
    seeWork: string;
  };
  services: {
    label: string;
    items: Array<{
      num: string;
      name: string;
      desc: string;
    }>;
  };
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    panels: Array<{
      eyebrow: string;
      title: string;
    }>;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    ariaLabel: string;
    items: Array<{
      text: string;
      name: string;
    }>;
  };
  convenience: {
    eyebrow: string;
    title: string;
    body: string;
    serving: string;
  };
  contact: {
    title: string;
    phone: string;
    phoneValue: string;
    phoneHref: string;
    address: string;
    addressLine1: string;
    addressLine2: string;
    hours: string;
    hoursWeekday: string;
    hoursWeekdayTime: string;
    hoursSaturday: string;
    hoursSaturdayTime: string;
    hoursSunday: string;
    hoursSundayStatus: string;
    email: string;
    emailValue: string;
  };
  cta: {
    title: string;
    subtitle: string;
    button: string;
  };
  footer: {
    line1: string;
    line2: string;
    instagram: string;
    location: string;
    copyright: string;
    tagline: string;
  };
};

const en: Dictionary = {
  brandLine1: "SCHORR",
  brandLine2: "SHINE",
  brandAlt: "Schorr Shine Detailing",
  nav: {
    services: "Services",
    work: "Work",
    contact: "Contact",
    bookNow: "Book Now",
    ariaLabel: "Main navigation",
  },
  hero: {
    eyebrowPrimary: "Premium Mobile Detailing",
    eyebrowSecondary: "Guilderland, New York",
    line1: "SCHORR",
    line2: "SHINE",
    sub: "Showroom-level detailing, delivered to your driveway.",
    bookCta: "Book Your Detail",
    seeWork: "See Our Work",
  },
  services: {
    label: "SERVICES",
    items: [
      {
        num: "01",
        name: "Interior Detailing",
        desc: "Deep extraction, leather conditioning, every panel by hand.",
      },
      {
        num: "02",
        name: "Exterior Detail",
        desc: "Foam wash, clay treatment, and a finish that holds a reflection.",
      },
      {
        num: "03",
        name: "Paint Protection",
        desc: "Ceramic coatings and sealants built for the long term.",
      },
    ],
  },
  showcase: {
    eyebrow: "Selected Work",
    title: "The finish\nspeaks first.",
    subtitle:
      "Scroll to move through the gallery — every detail, before and after.",
    panels: [
      { eyebrow: "01 — Before", title: "Where it starts." },
      { eyebrow: "02 — After", title: "Where it ends up." },
      { eyebrow: "03 — Interior", title: "Every stitch, restored." },
      { eyebrow: "04 — Foam Wash", title: "The first pass." },
      { eyebrow: "05 — Paint Reflection", title: "Mirror-deep gloss." },
      { eyebrow: "06 — Luxury Finish", title: "Showroom, at home." },
    ],
  },
  testimonials: {
    eyebrow: "Testimonials",
    title: "Word on the finish.",
    ariaLabel: "Testimonials",
    items: [
      {
        text: "I was extremely impressed with both the quality of the work and the price.",
        name: "— Verified Customer",
      },
      {
        text: "Braeden was very thorough and super friendly.",
        name: "— Verified Customer",
      },
      {
        text: "My seats look brand new, and the entire car feels fresh and spotless.",
        name: "— Verified Customer",
      },
    ],
  },
  convenience: {
    eyebrow: "Mobile Service",
    title: "We Come\nTo You.",
    body: "Schorr Shine brings professional-grade detailing directly to your home or workplace — no drop-off, no waiting room, no lost afternoon. Just a fully equipped setup that shows up on time and leaves your car better than it's looked in years.",
    serving: "Serving Guilderland & Surrounding Areas",
  },
  contact: {
    title: "Contact",
    phone: "Phone",
    phoneValue: "+1 (518) 543-7564",
    phoneHref: "tel:+15185437564",
    address: "Address",
    addressLine1: "52 Hiawatha Dr",
    addressLine2: "Guilderland, NY 12084",
    hours: "Hours",
    hoursWeekday: "Monday – Friday",
    hoursWeekdayTime: "5 PM – 9 PM",
    hoursSaturday: "Saturday",
    hoursSaturdayTime: "9 AM – 6 PM",
    hoursSunday: "Sunday",
    hoursSundayStatus: "Closed",
    email: "Email",
    emailValue: "hello@schorrshine.com",
  },
  cta: {
    title: "Your Car\nDeserves\nBetter.",
    subtitle: "Book your next detail in under a minute.",
    button: "Schedule Appointment",
  },
  footer: {
    line1: "SCHORR",
    line2: "SHINE",
    instagram: "Instagram",
    location: "Guilderland, NY",
    copyright: "© 2026 Schorr Shine. All rights reserved.",
    tagline: "Mobile Detailing · Guilderland, NY",
  },
};

const ur: Dictionary = { ...en };

export const dictionaries: Record<Locale, Dictionary> = {
  EN: en,
  UR: ur,
};

export const getDictionary = (locale: Locale = "EN"): Dictionary =>
  dictionaries[locale];
