import Image from "next/image";
import Link from "next/link";
import IconMapper from "./IconMapper";

export default function ServiceCard({ service }: { service: any }) {
  return (
    <Link href={`/services#${service.id}`} className="card group block">
      <div className="relative h-48 w-full overflow-hidden">
        <Image 
          src={service.image} 
          alt={service.title} 
          fill 
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-[var(--radius-md)] text-primary shadow-sm">
          <IconMapper name={service.icon} size={28} />
        </div>
      </div>
      <div className="p-6">
        <h3 className="heading-sm group-hover:text-primary transition-colors">{service.title}</h3>
        <p className="text-text-muted">{service.description}</p>
      </div>
    </Link>
  );
}
