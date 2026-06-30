import fs from "fs";
import path from "path";

const CONTENT_PATH = path.join(process.cwd(), "content", "data.json");

/* ============================ THEME ============================ */
export interface ThemeColors {
  ink: string;      // base background
  ink2: string;     // raised surface
  bone: string;     // text on dark
  boneDim: string;  // muted text on dark
  paper: string;    // light section background
  gold: string;     // accent
}

/* ============================ NAV ============================ */
export interface NavLink {
  index: string; // "01"
  label: string;
  href: string;
}

/* ============================ HERO ============================ */
export interface DisplayLine {
  text: string;
  accent: boolean; // render gold
  italic: boolean; // render Cormorant italic
}

export interface HeroVideo {
  id: string;
  label: string; // switcher label e.g. "GLOBAL CAMPAIGN"
  src: string;   // /assets/video/x.mp4
  poster: string;
}

export interface Stat {
  value: string; // "8+"
  label: string;
}

/* ============================ ABOUT ============================ */
export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  company: string;
  description: string;
  highlight: string;
}

/* ============================ EXPERTISE ============================ */
export interface ExpertiseItem {
  id: string;
  no: string;
  title: string;
  description: string;
}

/* ============================ WORK ============================ */
export interface Project {
  id: string;
  no: string;
  title: string;
  period: string;
  role: string;
  description: string;
  tags: string[];
  image: string;
  gallery: string[];
  videoUrl: string; // external (YouTube/IG) link, optional
  reel: string;     // local looping reel mp4, optional
  featured: boolean;
}

/* ============================ FILMS ============================ */
export interface CampaignFilm {
  id: string;
  title: string;
  client: string;
  year: string;
  youtube: string; // full watch URL
  poster: string;  // optional local poster
}

/* ============================ PARTNERSHIPS ============================ */
export interface Partner {
  name: string;
  note: string;
}
export interface PartnerGroup {
  id: string;
  category: string;
  partners: Partner[];
}

/* ============================ CONTACT ============================ */
export interface ContactPill {
  id: string;
  label: string;
  value: string;
  href: string;
  type: "link" | "mail" | "tel" | "copy";
}

/* ============================ MEDIA + PAGES ============================ */
export interface MediaItem {
  id: string;
  type: "image" | "video";
  url: string;
  name: string;
}

export interface CustomPage {
  id: string;
  name: string;
  slug: string;
  visible: boolean;
  order: number;
  seoTitle: string;
  seoDescription: string;
  html: string; // rendered body for custom pages
}

/* ============================ ROOT ============================ */
export interface SiteData {
  site: {
    title: string;
    tagline: string;
    seoTitle: string;
    seoDescription: string;
    ogImage: string;
    theme: ThemeColors;
    social: {
      email: string;
      whatsapp: string;
      linkedin: string;
      instagram: string;
    };
  };
  nav: {
    wordmark: string;
    links: NavLink[];
    cta: { label: string; href: string };
    clock: { label: string; timezone: string };
  };
  hero: {
    eyebrow: string;
    lines: DisplayLine[];
    description: string;
    tags: string[];
    stats: Stat[];
    availability: { text: string; active: boolean };
    videos: HeroVideo[];
    scrollLabel: string;
  };
  ticker: { items: string[] };
  about: {
    no: string;
    label: string;
    heading: string;
    lead: string;
    quote: string;
    portrait: string;
    timeline: TimelineItem[];
  };
  expertise: {
    no: string;
    label: string;
    heading: string;
    intro: string;
    items: ExpertiseItem[];
  };
  work: {
    no: string;
    label: string;
    heading: string;
    intro: string;
    projects: Project[];
  };
  films: {
    no: string;
    label: string;
    heading: string;
    intro: string;
    items: CampaignFilm[];
  };
  partnerships: {
    no: string;
    label: string;
    heading: string;
    intro: string;
    groups: PartnerGroup[];
  };
  contact: {
    no: string;
    label: string;
    introLines: string[];
    typewriter: string;
    pills: ContactPill[];
    location: string;
    availability: string;
    focus: string[];
    bgVideo: string;
    bgPoster: string;
  };
  footer: {
    copy: string;
    tagline: string;
    note: string;
  };
  media: MediaItem[];
  pages: CustomPage[];
}

export function readContent(): SiteData {
  const raw = fs.readFileSync(CONTENT_PATH, "utf-8");
  return JSON.parse(raw) as SiteData;
}

export function writeContent(data: SiteData): void {
  fs.writeFileSync(CONTENT_PATH, JSON.stringify(data, null, 2), "utf-8");
}
