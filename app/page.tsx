import type { ReactElement } from "react";
import { HomePage } from "@/components/home-page";
import { getDictionary } from "@/data/dictionary";

export default function Home(): ReactElement {
  const dictionary = getDictionary("EN");

  return <HomePage dictionary={dictionary} />;
}
