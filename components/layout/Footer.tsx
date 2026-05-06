import Link from "next/link";
import siteData from "@/data/site.json";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border py-12 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Link href="/" className="text-2xl font-bold text-primary mb-4 block">
            {siteData.clinicName}
          </Link>
          <p className="text-text-muted mb-6">{siteData.tagline}</p>
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-4 text-foreground">Contact</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-text-muted">
              <MapPin className="text-primary mt-1 shrink-0" size={20} />
              <span>{siteData.contact.address}</span>
            </li>
            <li className="flex items-center gap-3 text-text-muted">
              <Phone className="text-primary shrink-0" size={20} />
              <span>{siteData.contact.phone}</span>
            </li>
            <li className="flex items-center gap-3 text-text-muted">
              <Mail className="text-primary shrink-0" size={20} />
              <span>{siteData.contact.email}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-foreground">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link href="/" className="text-text-muted hover:text-primary transition-colors">Home</Link></li>
            <li><Link href="/services" className="text-text-muted hover:text-primary transition-colors">Services</Link></li>
            <li><Link href="/reviews" className="text-text-muted hover:text-primary transition-colors">Reviews</Link></li>
            <li><Link href="/contact" className="text-text-muted hover:text-primary transition-colors">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto mt-12 pt-8 border-t border-border text-center text-text-muted text-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <span>&copy; {new Date().getFullYear()} {siteData.clinicName}. All rights reserved.</span>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
