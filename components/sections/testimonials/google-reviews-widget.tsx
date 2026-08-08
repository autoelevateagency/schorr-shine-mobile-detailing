"use client";

import Script from "next/script";
import type { ReactElement } from "react";

export const ELF_SIGHT_GOOGLE_REVIEWS_ID =
  "932d8de0-d606-4ea4-8cc5-21142c746812";

export const GoogleReviewsWidget = (): ReactElement => (
  <div className="google-reviews">
    <Script
      src="https://static.elfsight.com/platform/platform.js"
      strategy="lazyOnload"
    />
    <div
      className={`elfsight-app-${ELF_SIGHT_GOOGLE_REVIEWS_ID}`}
      data-elfsight-app-lazy
    />
  </div>
);
