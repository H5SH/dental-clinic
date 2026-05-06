import siteData from "@/data/site.json";
import ContactForm from "@/components/contact/ContactForm";
import TimingTable from "@/components/ui/TimingTable";
import { MapPin, Phone, Mail } from "lucide-react";

export const metadata = {
  title: `Contact Us | ${siteData.clinicName}`,
};

export default function ContactPage() {
  return (
    <>
      <div className="bg-surface py-20 px-6">
        <div className="container mx-auto text-center">
          <h1 className="heading-lg">Contact Us</h1>
          <p className="text-body max-w-2xl mx-auto text-xl">
            We'd love to hear from you. Get in touch to schedule an appointment or ask any questions.
          </p>
        </div>
      </div>

      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            <div>
              <div className="mb-12">
                <h2 className="heading-md mb-6">Get in Touch</h2>
                <ul className="space-y-6">
                  <li className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Location</h4>
                      <p className="text-text-muted">{siteData.contact.address}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Phone</h4>
                      <p className="text-text-muted">{siteData.contact.phone}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Email</h4>
                      <p className="text-text-muted">{siteData.contact.email}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="w-full">
                <TimingTable />
              </div>
            </div>

            <div>
              <ContactForm />
            </div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[400px] w-full bg-slate-200">
        <iframe 
          src={siteData.contact.mapEmbedUrl} 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Clinic Location"
        ></iframe>
      </section>
    </>
  );
}
