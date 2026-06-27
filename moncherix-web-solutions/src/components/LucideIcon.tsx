import { 
  Briefcase, 
  Zap, 
  User, 
  Target, 
  Camera, 
  Sparkles, 
  Flame, 
  Dumbbell, 
  Coffee, 
  MessageSquare, 
  Palette, 
  Code2, 
  CheckSquare, 
  Rocket, 
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Phone,
  Menu,
  X,
  Check,
  ArrowRight,
  ArrowUp,
  Award,
  Users,
  Clock,
  Star,
  Send
} from "lucide-react";

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = "", size = 24 }: LucideIconProps) {
  switch (name) {
    case "Briefcase":
      return <Briefcase className={className} size={size} />;
    case "Zap":
      return <Zap className={className} size={size} />;
    case "User":
      return <User className={className} size={size} />;
    case "Target":
      return <Target className={className} size={size} />;
    case "Camera":
      return <Camera className={className} size={size} />;
    case "Sparkles":
      return <Sparkles className={className} size={size} />;
    case "Flame":
      return <Flame className={className} size={size} />;
    case "Dumbbell":
      return <Dumbbell className={className} size={size} />;
    case "Coffee":
      return <Coffee className={className} size={size} />;
    case "MessageSquare":
      return <MessageSquare className={className} size={size} />;
    case "Palette":
      return <Palette className={className} size={size} />;
    case "Code2":
      return <Code2 className={className} size={size} />;
    case "CheckSquare":
      return <CheckSquare className={className} size={size} />;
    case "Rocket":
      return <Rocket className={className} size={size} />;
    case "ShieldAlert":
      return <ShieldAlert className={className} size={size} />;
    case "ChevronDown":
      return <ChevronDown className={className} size={size} />;
    case "ChevronUp":
      return <ChevronUp className={className} size={size} />;
    case "ExternalLink":
      return <ExternalLink className={className} size={size} />;
    case "Github":
      return <Github className={className} size={size} />;
    case "Mail":
      return <Mail className={className} size={size} />;
    case "MapPin":
      return <MapPin className={className} size={size} />;
    case "Phone":
      return <Phone className={className} size={size} />;
    case "Menu":
      return <Menu className={className} size={size} />;
    case "X":
      return <X className={className} size={size} />;
    case "Check":
      return <Check className={className} size={size} />;
    case "ArrowRight":
      return <ArrowRight className={className} size={size} />;
    case "ArrowUp":
      return <ArrowUp className={className} size={size} />;
    case "Award":
      return <Award className={className} size={size} />;
    case "Users":
      return <Users className={className} size={size} />;
    case "Clock":
      return <Clock className={className} size={size} />;
    case "Star":
      return <Star className={className} size={size} />;
    case "Send":
      return <Send className={className} size={size} />;
    default:
      return <Zap className={className} size={size} />;
  }
}
