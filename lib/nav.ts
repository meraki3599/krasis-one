import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Globe,
  Home,
  Image as ImageIcon,
  Inbox,
  Megaphone,
  MessageCircle,
  Repeat,
  Settings,
  ShoppingBag,
  Star,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";

export type Section = {
  id: string;
  label: string;
  icon: LucideIcon;
  group: "business" | "growth" | "settings";
  /** Built and interactive in this phase. Others open a placeholder. */
  ready?: boolean;
  blurb: string;
};

export const sections: Section[] = [
  { id: "home", label: "Home", icon: Home, group: "business", ready: true, blurb: "What your team did and earned" },
  { id: "chat", label: "Krasis One", icon: MessageCircle, group: "business", ready: true, blurb: "Your manager conversation" },
  { id: "approvals", label: "Approvals", icon: CheckCircle2, group: "business", ready: true, blurb: "Anything that spends money or messages customers" },
  { id: "inbox", label: "Inbox", icon: Inbox, group: "business", ready: true, blurb: "Customer conversations" },
  { id: "bookings", label: "Bookings", icon: CalendarDays, group: "business", ready: true, blurb: "Tables, today and this week" },
  { id: "orders", label: "Orders", icon: ShoppingBag, group: "business", blurb: "New → Preparing → Ready → Done" },
  { id: "customers", label: "Customers", icon: Users, group: "business", blurb: "Regulars, segments and timelines" },
  { id: "campaigns", label: "Campaigns", icon: Megaphone, group: "growth", blurb: "Offers and messages with results" },
  { id: "creatives", label: "Creatives", icon: ImageIcon, group: "growth", blurb: "Posts and stories in your brand" },
  { id: "ads", label: "Ads", icon: Target, group: "growth", blurb: "Small budgets, hard caps" },
  { id: "reviews", label: "Reviews", icon: Star, group: "growth", blurb: "Replies drafted, low stars wait for you" },
  { id: "website", label: "Website", icon: Globe, group: "growth", blurb: "Edit by chatting, publish in one tap" },
  { id: "reports", label: "Reports", icon: BarChart3, group: "growth", blurb: "Measured vs estimated, every week" },
  { id: "automations", label: "Automations", icon: Repeat, group: "growth", blurb: "Win-back, birthdays, thank-yous" },
  { id: "settings", label: "Settings", icon: Settings, group: "settings", blurb: "Hours, brand, limits, wallpaper" },
];

export const groupLabel: Record<Section["group"], string> = { business: "Business", growth: "Growth", settings: "Workspace" };
export const sectionById = (id: string) => sections.find((s) => s.id === id);
