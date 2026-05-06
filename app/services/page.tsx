import siteData from "@/data/site.json";
import ServiceCard from "@/components/ui/ServiceCard";
import CTASection from "@/components/ui/CTASection";

export const metadata = {
  title: `Services | ${siteData.clinicName}`,
};

export default function ServicesPage() {
  return (
    <>
      <div className="bg-surface py-20 px-6">
        <div className="container mx-auto text-center">
          <h1 className="heading-lg">Our Dental Services</h1>
          <p className="text-body max-w-2xl mx-auto text-xl">
            We provide a wide range of dental treatments using the latest technology to ensure you have a healthy, beautiful smile.
          </p>
        </div>
      </div>

      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteData.services.map((service) => (
              <div key={service.id} id={service.id}>
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
