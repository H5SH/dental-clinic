import Image from "next/image";
import Link from "next/link";

export default function IntroMode({ intro }: { intro: any }) {
  const isLeft = intro.layout === "intro-left";

  return (
    <div className="bg-surface relative overflow-hidden">
      <div className="container mx-auto px-6 py-20 md:py-32 flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        <div className={`flex-1 z-10 ${isLeft ? "md:order-1" : "md:order-2"}`}>
          <h1 className="heading-lg">{intro.title}</h1>
          <p className="text-body mb-8 text-xl max-w-2xl">{intro.subtitle}</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary text-lg px-8 py-4">
              {intro.ctaText}
            </Link>
            <Link href="/services" className="btn-secondary text-lg px-8 py-4">
              Our Services
            </Link>
          </div>
        </div>
        <div className={`flex-1 relative w-full aspect-square md:aspect-[4/3] rounded-[var(--radius-xl)] overflow-hidden shadow-2xl ${isLeft ? "md:order-2" : "md:order-1"}`}>
          <Image
            src={intro.image}
            alt={intro.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </div>
  );
}
