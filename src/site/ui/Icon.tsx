import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Award,
  Baby,
  BarChart3,
  Brain,
  Briefcase,
  Building2,
  Calendar,
  Camera,
  Car,
  Check,
  ChefHat,
  Clock,
  Coffee,
  CreditCard,
  Dumbbell,
  Eye,
  Flame,
  Gift,
  Globe,
  Hammer,
  Handshake,
  HeartPulse,
  Home,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  Music,
  Package,
  Paintbrush,
  Phone,
  Pizza,
  Quote,
  Rocket,
  Scissors,
  Settings,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Store,
  Syringe,
  Tag,
  Target,
  ThumbsUp,
  TrendingUp,
  Truck,
  Users,
  Utensils,
  Wine,
  Wrench,
  Zap,
} from 'lucide-react';

/**
 * Conjunto curado de icones disponíveis para o conteúdo do cliente.
 * Importados explicitamente (não dinamicamente) para manter o bundle previsível.
 */
export const SITE_ICONS = {
  activity: Activity,
  arrowRight: ArrowRight,
  arrowUpRight: ArrowUpRight,
  award: Award,
  baby: Baby,
  chart: BarChart3,
  brain: Brain,
  briefcase: Briefcase,
  building: Building2,
  calendar: Calendar,
  camera: Camera,
  car: Car,
  check: Check,
  chefHat: ChefHat,
  clock: Clock,
  coffee: Coffee,
  creditCard: CreditCard,
  dumbbell: Dumbbell,
  eye: Eye,
  flame: Flame,
  gift: Gift,
  globe: Globe,
  hammer: Hammer,
  handshake: Handshake,
  heartPulse: HeartPulse,
  home: Home,
  leaf: Leaf,
  lightbulb: Lightbulb,
  mail: Mail,
  mapPin: MapPin,
  message: MessageCircle,
  music: Music,
  package: Package,
  paintbrush: Paintbrush,
  phone: Phone,
  pizza: Pizza,
  quote: Quote,
  rocket: Rocket,
  scissors: Scissors,
  settings: Settings,
  shield: Shield,
  shieldCheck: ShieldCheck,
  shoppingBag: ShoppingBag,
  smile: Smile,
  sparkles: Sparkles,
  star: Star,
  stethoscope: Stethoscope,
  store: Store,
  syringe: Syringe,
  tag: Tag,
  target: Target,
  thumbsUp: ThumbsUp,
  trendingUp: TrendingUp,
  truck: Truck,
  users: Users,
  utensils: Utensils,
  wine: Wine,
  wrench: Wrench,
  zap: Zap,
} as const;

export type SiteIconName = keyof typeof SITE_ICONS;

export const SITE_ICON_NAMES = Object.keys(SITE_ICONS) as SiteIconName[];

interface IconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
}

export function Icon({ name, className, strokeWidth = 1.75 }: IconProps) {
  const Cmp = SITE_ICONS[name as SiteIconName] ?? Sparkles;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}

/* Icones de marca — removidos do lucide, mantidos inline. */

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14.5 8.5V6.9c0-.8.2-1.2 1.3-1.2h1.4V2.9c-.5-.07-1.3-.14-2.2-.14-2.3 0-3.8 1.3-3.8 3.8v1.94H8.5v3h2.7V21h3.3v-9.5h2.6l.4-3h-3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WhatsappIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.5 20.5l1.3-4.4A8.2 8.2 0 1 1 8 19.3l-4.5 1.2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 8.4c.2-.5.4-.5.6-.5h.5c.2 0 .4 0 .6.5l.7 1.6c.1.2.1.4 0 .6l-.4.5c-.1.2-.2.3-.1.5.4.8 1.3 1.7 2.1 2.1.2.1.4 0 .5-.1l.5-.5c.2-.2.4-.2.6-.1l1.6.8c.4.2.5.4.5.6v.5c0 .3-.2.5-.6.7-.4.2-1 .3-1.6.1-1.5-.4-3-1.4-4.1-2.5-1.1-1.1-2-2.5-2.3-3.8-.2-.6 0-1.2.2-1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
