import { LinkItem, HighlightItem, SocialLink, WhatsAppOption } from '../types';

export const BRAND_INFO = {
  name: 'Fazenda Ituaú',
  brandTitle: 'Terra de Gigantes',
  fullName: 'Fazenda Ituaú – Terra de Gigantes',
  handle: '@terradegigantes_oficial',
  bio: 'Somos uma fazenda de turismo rural em Salto (SP) que une educação, lazer, gastronomia afetiva e eventos em meio à natureza',
  logoUrl: 'https://raw.githubusercontent.com/easybyzcreator/imagens/872ec8dbf0905182a61a83cc262ce430a7565a65/logo%20terra%20de%20gigantes.png',
  logoLimeUrl: '/logo-lime.png',
  headerImageUrl: 'https://raw.githubusercontent.com/easybyzcreator/imagens/872ec8dbf0905182a61a83cc262ce430a7565a65/capa%20terra%20de%20gigantes.jpg',
  pwaImageUrl: 'https://raw.githubusercontent.com/easybyzcreator/imagens/bd27de82aa4b7739867b58890a8b539428913303/pwa%20terra%20de%20gigantes.png',
  phone: '(11) 99360-8808',
  phoneDisplay: '+55 11 99360-8808',
  phoneRaw: '5511993608808',
  address: 'Estrada Velha Salto Capivari, Km 07, s/n – Chapada, Salto – SP',
  location: 'Salto – SP • Turismo Rural & Pedagógico',
  websiteUrl: 'https://fazendaituau.com.br/',
  agendamentoUrl: 'https://terradegigantes-fazendaituau.vercel.app/',
  instagramUrl: 'https://www.instagram.com/terradegigantes_oficial',
  facebookUrl: 'https://www.facebook.com/people/Fazenda-Itua%C3%BA-Terra-de-Gigantes/100064713575607/',
  youtubeUrl: 'https://www.youtube.com/channel/UCQuOABuegWoHXmaiQx6gm5g',
  tiktokUrl: 'https://www.tiktok.com/@terradegigantes_oficial',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Estrada+Velha+Salto+Capivari+Km+07+Chapada+Salto+SP+Fazenda+Ituau',
  ebcLogoUrl: '/ebc-logo-green.png',
  ebcUrl: 'https://www.easybyzcreator.com',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'Instagram',
    icon: 'Instagram',
    url: BRAND_INFO.instagramUrl,
    ariaLabel: 'Instagram Terra de Gigantes',
  },
  {
    name: 'Facebook',
    icon: 'Facebook',
    url: BRAND_INFO.facebookUrl,
    ariaLabel: 'Facebook Fazenda Ituaú – Terra de Gigantes',
  },
  {
    name: 'WhatsApp',
    icon: 'MessageCircle',
    url: `https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent('Olá! Gostaria de saber mais sobre a Fazenda Ituaú – Terra de Gigantes.')}`,
    ariaLabel: 'WhatsApp Fazenda Ituaú',
  },
  {
    name: 'YouTube',
    icon: 'Youtube',
    url: BRAND_INFO.youtubeUrl,
    ariaLabel: 'YouTube Terra de Gigantes',
  },
  {
    name: 'TikTok',
    icon: 'TikTok',
    url: BRAND_INFO.tiktokUrl,
    ariaLabel: 'TikTok Terra de Gigantes',
  },
  {
    name: 'Site Oficial',
    icon: 'Globe',
    url: BRAND_INFO.websiteUrl,
    ariaLabel: 'Site Oficial Fazenda Ituaú',
  },
];

export const HIGHLIGHT_CARDS: HighlightItem[] = [
  {
    id: 'turismo-pedagogico',
    title: 'Turismo Pedagógico',
    category: 'PROJETO EDUCACIONAL',
    imageUrl: BRAND_INFO.headerImageUrl,
    url: BRAND_INFO.websiteUrl,
    buttonText: 'SAIBA MAIS',
    badge: 'Escolas',
  },
  {
    id: 'pre-agendamento',
    title: 'Agende sua Visita',
    category: 'PRÉ-AGENDAMENTO',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    url: BRAND_INFO.agendamentoUrl,
    buttonText: 'AGENDAR AGORA',
    badge: 'Online',
  },
  {
    id: 'gastronomia',
    title: 'Gastronomia Afetiva',
    category: 'CARDÁPIO & SABORES',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
    url: BRAND_INFO.websiteUrl,
    buttonText: 'CONHECER',
    badge: 'Fazenda',
  },
  {
    id: 'eventos',
    title: 'Eventos na Natureza',
    category: 'LAZER & GRUPOS',
    imageUrl: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&q=80',
    url: BRAND_INFO.agendamentoUrl,
    buttonText: 'SOLICITAR INFO',
    badge: 'Salto – SP',
  },
];

export const MAIN_LINKS: LinkItem[] = [
  {
    id: 'site-oficial',
    title: 'Site Oficial Fazenda Ituaú',
    subtitle: 'Conheça a Terra de Gigantes, estrutura, cardápio e projetos',
    url: BRAND_INFO.websiteUrl,
    iconName: 'Globe',
    tag: 'VENHA VISITAR',
    tagColor: 'lime',
    highlight: true,
  },
  {
    id: 'turismo-pedagogico',
    title: 'Turismo Pedagógico para Escolas',
    subtitle: 'Onde os cinco sentidos despertam com vivências práticas no campo',
    url: BRAND_INFO.websiteUrl,
    iconName: 'Sprout',
    tag: 'Educacional',
    tagColor: 'forest',
    highlight: true,
  },
  {
    id: 'pre-agendamento',
    title: 'Pré-Agendamento de Visitas',
    subtitle: 'Reserve a melhor data para sua escola, família ou grupo',
    url: BRAND_INFO.agendamentoUrl,
    iconName: 'Calendar',
    tag: 'Agendamento',
    tagColor: 'lime',
  },
  {
    id: 'como-chegar',
    title: 'Como Chegar na Fazenda',
    subtitle: BRAND_INFO.address,
    url: BRAND_INFO.mapsUrl,
    iconName: 'MapPin',
    tag: 'Localização',
    tagColor: 'lime',
  },
];

export const WHATSAPP_OPTIONS: WhatsAppOption[] = [
  {
    id: 'instagram',
    label: 'Vim do Instagram',
    description: 'Tirar dúvidas gerais sobre visitas e experiências',
    message: 'Olá! Estava no Instagram da Fazenda Ituaú – Terra de Gigantes e gostaria de tirar algumas dúvidas!',
  },
  {
    id: 'escola',
    label: 'Sou Escola / Educador',
    description: 'Solicitar orçamento de Turismo Pedagógico',
    message: 'Olá! Sou educador(a)/coordenador(a) escolar e gostaria de solicitar informações e agendamento para o Turismo Pedagógico na Fazenda Ituaú.',
  },
  {
    id: 'familia',
    label: 'Visitas & Lazer',
    description: 'Passeios em família e vivências rurais',
    message: 'Olá! Gostaria de saber sobre horários, ingressos e programação de visitas na Fazenda Ituaú – Terra de Gigantes.',
  },
  {
    id: 'gastronomia',
    label: 'Gastronomia Afetiva',
    description: 'Informações sobre cardápio e refeições na fazenda',
    message: 'Olá! Gostaria de conhecer as opções de gastronomia e cardápio da Fazenda Ituaú – Terra de Gigantes.',
  },
  {
    id: 'eventos',
    label: 'Eventos & Grupos',
    description: 'Confraternizações, festas e encontros na natureza',
    message: 'Olá! Gostaria de solicitar uma proposta para realização de evento na Fazenda Ituaú – Terra de Gigantes.',
  },
];

export const PHOTO_GALLERY = [
  {
    title: 'Turismo Pedagógico',
    subtitle: 'Onde os cinco sentidos despertam',
    imageUrl: BRAND_INFO.headerImageUrl,
    url: BRAND_INFO.instagramUrl,
    tag: 'Educação',
  },
  {
    title: 'Cultivo & Hidroponia',
    subtitle: 'Vivência prática no solo e estufas',
    imageUrl: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=600&q=80',
    url: BRAND_INFO.instagramUrl,
    tag: 'Natureza',
  },
  {
    title: 'Gastronomia Afetiva',
    subtitle: 'Sabores autênticos da fazenda',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
    url: BRAND_INFO.instagramUrl,
    tag: 'Sabores',
  },
  {
    title: 'Lazer no Campo',
    subtitle: 'Memórias em meio à natureza em Salto',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    url: BRAND_INFO.instagramUrl,
    tag: 'Experiências',
  },
];
