import Link from "next/link";
import siteData from "@/data/site.json";

export default function CTASection() {
  return (
    <section className="bg-primary py-20 px-6 text-center">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Ready to Improve Your Smile?
        </h2>
        <p className="text-xl text-white/90 mb-10">
          Book your appointment today at {siteData.clinicName} and experience world-class dental care.
        </p>
        <Link href="/contact" className="bg-white text-primary hover:bg-slate-100 font-bold py-4 px-8 rounded-[var(--radius-lg)] text-lg transition-colors inline-block shadow-lg hover:shadow-xl">
          Book an Appointment Now
        </Link>
      </div>
    </section>
  );
}
