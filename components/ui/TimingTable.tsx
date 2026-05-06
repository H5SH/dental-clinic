import siteData from "@/data/site.json";
import { Clock } from "lucide-react";

export default function TimingTable() {
  return (
    <div className="card p-8 bg-primary text-white">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/20">
        <Clock size={28} />
        <h3 className="text-2xl font-bold">Clinic Hours</h3>
      </div>
      <ul className="space-y-4">
        {siteData.timings.map((timing, i) => (
          <li key={i} className="flex justify-between items-center text-lg">
            <span className={timing.hours === "Closed" ? "text-white/60" : "font-medium"}>
              {timing.day}
            </span>
            <span className={timing.hours === "Closed" ? "text-white/60 italic" : ""}>
              {timing.hours}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
