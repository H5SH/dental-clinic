import { Sparkles, Shield, Stethoscope, Smile, Award, Zap, Heart, CheckCircle } from "lucide-react";

export default function IconMapper({ name, size = 24, className = "" }: { name: string, size?: number, className?: string }) {
  switch (name) {
    case "sparkles": return <Sparkles size={size} className={className} />;
    case "shield": return <Shield size={size} className={className} />;
    case "stethoscope": return <Stethoscope size={size} className={className} />;
    case "smile": return <Smile size={size} className={className} />;
    case "award": return <Award size={size} className={className} />;
    case "zap": return <Zap size={size} className={className} />;
    case "heart": return <Heart size={size} className={className} />;
    default: return <CheckCircle size={size} className={className} />;
  }
}
