"use client";

import type { ReactElement } from "react";
import type { Dictionary } from "@/data/dictionary";
import { Grain } from "@/components/grain/grain";
import { Nav } from "@/components/nav/nav";
import { Hero } from "@/components/sections/hero/hero";
import { Services } from "@/components/sections/services/services";
import { Showcase } from "@/components/sections/showcase/showcase";
import { Testimonials } from "@/components/sections/testimonials/testimonials";
import { Convenience } from "@/components/sections/convenience/convenience";
import { About } from "@/components/sections/about/about";
import { Contact } from "@/components/sections/contact/contact";
import { Cta } from "@/components/sections/cta/cta";
import { Footer } from "@/components/sections/footer/footer";
import { useSchorrAnimations } from "@/lib/use-schorr-animations";

type HomePageProps = {
  dictionary: Dictionary;
};

export const HomePage = ({ dictionary }: HomePageProps): ReactElement => {
  useSchorrAnimations();

  return (
    <>
      <Grain />
      <Nav dictionary={dictionary} />
      <main>
        <Hero dictionary={dictionary} />
        <Services dictionary={dictionary} />
        <Showcase dictionary={dictionary} />
        <Testimonials dictionary={dictionary} />
        <Convenience dictionary={dictionary} />
        <About dictionary={dictionary} />
        <Contact dictionary={dictionary} />
        <Cta dictionary={dictionary} />
      </main>
      <Footer dictionary={dictionary} />
    </>
  );
};
