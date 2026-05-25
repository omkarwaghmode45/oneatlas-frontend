import { BookOpen, Boxes, CircleHelp, FileText, Github, Linkedin, MessageCircle, Newspaper, Radio, Users } from "lucide-react";
import type { NavLink } from "@/types/product";

export const primaryNav: NavLink[] = [
  { label: "Product", href: "/#product" },
  { label: "Use Cases", href: "/#roles" },
  { label: "Templates", href: "/templates" },
  { label: "Enterprise", href: "/enterprise" },
  { label: "Security", href: "/security" },
  { label: "Pricing", href: "/pricing" }
];

export const resourcesNav: NavLink[] = [
  { label: "Docs", href: "/docs", description: "Runtime schemas, APIs, and deployment guides.", icon: BookOpen },
  { label: "Blog", href: "/blog", description: "Product notes and AI-native runtime patterns.", icon: Newspaper },
  { label: "Support", href: "/support", description: "Get operational help from the OneAtlas team.", icon: CircleHelp },
  { label: "Updates", href: "/blog#updates", description: "Release notes and platform changes.", icon: Radio }
];

export const communityNav: NavLink[] = [
  { label: "Discord", href: "https://discord.com", icon: MessageCircle },
  { label: "GitHub", href: "https://github.com", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { label: "Twitter", href: "https://twitter.com", icon: Users },
  { label: "Reddit", href: "https://reddit.com", icon: Boxes },
  { label: "Instagram", href: "https://instagram.com", icon: FileText }
];
