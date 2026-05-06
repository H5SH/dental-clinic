import { Star } from "lucide-react";

export default function ReviewCard({ review }: { review: any }) {
  return (
    <div className="card p-8 flex flex-col h-full bg-white">
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={20} 
            className={i < review.rating ? "text-amber-400 fill-amber-400" : "text-slate-200"} 
          />
        ))}
      </div>
      <p className="text-body italic mb-6 flex-1">"{review.comment}"</p>
      <div className="flex items-center gap-4 mt-auto">
        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
          {review.name.charAt(0)}
        </div>
        <div>
          <h4 className="font-semibold text-foreground">{review.name}</h4>
          <p className="text-sm text-text-muted">Verified Patient</p>
        </div>
      </div>
    </div>
  );
}
