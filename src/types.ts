export interface LinkItem {
  id: string;
  title: string;
  subtitle?: string;
  url: string;
  iconName: string;
  tag?: string;
  tagColor?: 'lime' | 'forest' | 'emerald' | 'slate' | 'amber';
  isExternal?: boolean;
  highlight?: boolean;
}

export interface HighlightItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  url: string;
  buttonText: string;
  badge?: string;
}

export interface SocialLink {
  name: string;
  icon: string;
  url: string;
  ariaLabel: string;
}

export interface WhatsAppOption {
  id: string;
  label: string;
  description: string;
  message: string;
}
