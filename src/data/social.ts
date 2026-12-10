import { Github, Linkedin, Mail, MapPin, type LucideIcon } from "lucide-react";

export interface SocialLink {
  icon: LucideIcon;
  label: string;
  href: string;
}

/**
 * Icon links shown in the Hero and Footer.
 * Values preserved exactly from the original components
 * (placeholder URLs are tracked for correction in T1.2).
 */
export const socialLinks: SocialLink[] = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com"
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:zaynabshaltout718@gmail.com"
  }
];

export interface ContactInfoItem {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string | null;
}

/** Contact details shown in the Contact section. */
export const contactInfo: ContactInfoItem[] = [
  {
    icon: Mail,
    label: "Email",
    value: "zaynabshaltout718@gmail.com",
    href: "mailto:zaynabshaltout718@gmail.com"
  },
  {
    icon: Github,
    label: "GitHub",
    value: "zaynab-abdallah",
    href: "https://github.com/zaynab-abdallah"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Zaynab Abdallah Shaltout",
    href: "https://www.linkedin.com/in/zaynab-abdallah-shaltout-327235353/"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Egypt, Damietta",
    href: null
  }
];
