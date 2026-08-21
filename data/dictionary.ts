export type Locale = "EN" | "UR";

export type Dictionary = {
  brandLine1: string;
  brandLine2: string;
  brandAlt: string;
  nav: {
    services: string;
    work: string;
    about: string;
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
    priceLabel: string;
    items: Array<{
      num: string;
      name: string;
      price: string;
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
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    paragraphs: string[];
    quote: string;
    closing: string[];
    signOff: string;
    imageAlt: string;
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
    mapEyebrow: string;
    mapLabel: string;
    mapCta: string;
    mapHref: string;
    mapEmbedSrc: string;
    mapTitle: string;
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
    instagramHref: string;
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
    about: "About",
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
    priceLabel: "Starting at",
    items: [
      {
        num: "01",
        name: "Interior Detail",
        price: "$249.99+",
        desc: "Deep extraction, leather conditioning, every panel by hand.",
      },
      {
        num: "02",
        name: "Exterior Detail",
        price: "$189.99+",
        desc: "Foam wash, clay treatment, and a finish that holds a reflection.",
      },
      {
        num: "03",
        name: "Full Detail",
        price: "$324.99+",
        desc: "Interior and exterior, finished as one complete package.",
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
  about: {
    eyebrow: "About Schorr Shine",
    title: "Hi, I'm Braeden.\nThis is my story.",
    intro:
      "I'm a 20 year old business owner and college student here in the Capital Region.",
    paragraphs: [
      "Detailing didn't start as a business for me, it started as something I did for myself. I've always loved taking care of my own vehicle, and there was something about putting in the hours and then stepping back to see the finished result that never got old. That feeling was always worth the work.",
      'Eventually, other people started noticing. Friends and family kept asking me the same question: "Why don\'t you make a business out of this?" For a while I brushed it off. Then one day I stopped wondering and just did it. That\'s how Schorr Shine was born.',
    ],
    quote:
      "Every car I detail carries my name on it. So I don't consider the job done until it's something I'd be proud to show off.",
    closing: [
      "When you book with Schorr Shine, you're not dealing with a big chain or a call center. You're working directly with me. Someone who genuinely cares how your car turns out, because I wouldn't want my car left dirty. I treat every vehicle like it's my own, and I bring the same obsessive attention to every detail.",
      "Thanks for taking the time to learn a little about me, and for supporting a young, local business. I hope to see you (and your car) soon.",
    ],
    signOff: "— Braeden",
    imageAlt: "Braeden, founder of Schorr Shine",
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
    emailValue: "Schorrshine@gmail.com",
    mapEyebrow: "Location",
    mapLabel: "Guilderland, New York",
    mapCta: "Open in Google Maps",
    mapHref: "https://share.google/peep99wVBZmLdbCgs",
    mapEmbedSrc:
      "https://www.google.com/maps?q=52+Hiawatha+Dr,+Guilderland,+NY+12084&z=15&output=embed",
    mapTitle: "Schorr Shine location map",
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
    instagramHref: "https://www.instagram.com/schorrshine/",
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
