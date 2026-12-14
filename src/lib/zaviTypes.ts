export interface ZaviUser {
  id: string;
  username?: string;
  email: string;
  passwordHash: string;
  role: 'admin' | 'editor';
  name: string;
  createdAt: string;
  resetToken?: string;
  resetExpiry?: string;
}

export interface ZaviTheme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textMuted: string;
    accent: string;
    dark: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  borderRadius: string;
}

export interface ZaviElementStyles {
  fontFamily?: string;
  fontSize?: string;
  fontWeight?: string;
  fontStyle?: string;
  color?: string;
  textAlign?: string;
  letterSpacing?: string;
  lineHeight?: string;
  marginTop?: string;
  marginBottom?: string;
  paddingTop?: string;
  paddingBottom?: string;
  paddingLeft?: string;
  paddingRight?: string;
  width?: string;
  maxWidth?: string;
  backgroundColor?: string;
  borderRadius?: string;
  border?: string;
  boxShadow?: string;
  opacity?: string;
}

export type ZaviElementType =
  | 'heading'
  | 'paragraph'
  | 'image'
  | 'video'
  | 'button'
  | 'divider'
  | 'spacer'
  | 'list-item'
  | 'stat'
  | 'card'
  | 'form'
  | 'embed'
  | 'raw-html';

export interface ZaviElement {
  id: string;
  type: ZaviElementType;
  content: Record<string, string | number | boolean>;
  styles: ZaviElementStyles;
  mobileStyles?: Partial<ZaviElementStyles>;
}

export type ZaviSectionType =
  | 'hero'
  | 'text-image'
  | 'grid'
  | 'cards'
  | 'list'
  | 'contact'
  | 'ticker'
  | 'cta'
  | 'gallery'
  | 'embed'
  | 'divider'
  | 'custom-html';

export interface ZaviSection {
  id: string;
  type: ZaviSectionType;
  label: string;
  visible: boolean;
  background: {
    type: 'color' | 'image' | 'video' | 'gradient';
    value: string;
    overlay?: string;
  };
  padding: { top: number; bottom: number; left: number; right: number };
  maxWidth: number;
  elements: ZaviElement[];
}

export interface ZaviPage {
  id: string;
  name: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  ogImage?: string;
  visible: boolean;
  sections: ZaviSection[];
}

export interface ZaviSite {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  theme: ZaviTheme;
  pages: ZaviPage[];
}
