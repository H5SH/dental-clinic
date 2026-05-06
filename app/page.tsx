import siteData from "@/data/site.json";
import Hero from "@/components/hero/Hero";
import ServiceCard from "@/components/ui/ServiceCard";
import ReviewCard from "@/components/ui/ReviewCard";
import TimingTable from "@/components/ui/TimingTable";
import CTASection from "@/components/ui/CTASection";
import IconMapper from "@/components/ui/IconMapper";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Hero />
      
      {/* Services Preview Section */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="heading-md">Our Services</h2>
            <p className="text-body max-w-2xl mx-auto">
              Comprehensive dental care tailored to your unique needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteData.services.slice(0, 4).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="btn-secondary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us & Timings */}
      <section className="section-padding bg-surface">
        <div className="container mx-auto flex flex-col lg:flex-row gap-16">
          <div className="flex-1">
            <h2 className="heading-md mb-8">Why Choose Us?</h2>
            <div className="space-y-8">
              {siteData.whyChooseUs.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="bg-primary/10 text-primary p-4 rounded-full h-fit">
                    <IconMapper name={item.icon} size={28} />
                  </div>
                  <div>
                    <h3 className="heading-sm">{item.title}</h3>
                    <p className="text-body">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-[400px]">
            <TimingTable />
          </div>
        </div>
      </section>

      {/* Reviews Preview */}
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="heading-md">Patient Reviews</h2>
            <p className="text-body max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our patients have to say.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteData.reviews.slice(0, 3).map((review, i) => (
              <ReviewCard key={i} review={review} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/reviews" className="btn-secondary">
              Read More Reviews
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
