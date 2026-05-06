import siteData from "@/data/site.json";
import ReviewCard from "@/components/ui/ReviewCard";
import CTASection from "@/components/ui/CTASection";

export const metadata = {
  title: `Reviews | ${siteData.clinicName}`,
};

export default function ReviewsPage() {
  return (
    <>
      <div className="bg-surface py-20 px-6">
        <div className="container mx-auto text-center">
          <h1 className="heading-lg">Patient Testimonials</h1>
          <p className="text-body max-w-2xl mx-auto text-xl">
            Read what our wonderful patients have to say about their experiences at {siteData.clinicName}.
          </p>
        </div>
      </div>

      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteData.reviews.map((review, i) => (
              <ReviewCard key={i} review={review} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
