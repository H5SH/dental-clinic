import siteData from "@/data/site.json";
import CarouselMode from "./CarouselMode";
import IntroMode from "./IntroMode";

export default function Hero() {
  const mode = siteData.hero.mode;
  if (mode === "carousel") {
    return <CarouselMode slides={siteData.hero.slides} />;
  }
  return <IntroMode intro={siteData.hero.intro} />;
}
