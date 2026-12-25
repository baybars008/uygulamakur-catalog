export type Lang = 'en' | 'tr';

export const languages: Record<Lang, string> = {
  en: 'English',
  tr: 'Türkçe',
};

export const defaultLang: Lang = 'en';

export const ui: Record<Lang, Record<string, string>> = {
  en: {
    site_title: 'Demos | Revoria Limited',
    site_description:
      "Browse live, interactive demos of Revoria Limited's ready-made SaaS kits and sector website templates.",
    nav_catalog: 'Catalog',
    nav_about: 'Revoria Limited',
    nav_cta: 'Talk to us',
    hero_eyebrow: 'Revoria Limited · Live Demo Catalog',
    hero_lead:
      'Every project we build starts from a proven foundation. Browse ready-made SaaS starter kits and industry website templates, and open any one of them in a live, interactive demo. No sign-up required.',
    hero_cta_browse: 'Browse the catalog',
    hero_cta_about: 'About Revoria',
    fact_kits: 'Next.js SaaS starter kits',
    fact_sector: 'Sector website demos',
    fact_live: 'Live',
    fact_live_desc: 'Every demo opens with one click, no setup',
    catalog_title: 'The full catalog.',
    catalog_lead:
      'Search by name or category, or filter by type. Every kit and website is live: open a card and try it out.',
    search_placeholder: 'Search demos by name or category…',
    filter_all: 'All',
    filter_kits: 'SaaS Kits',
    filter_sector: 'Sector Demos',
    count_of: 'of',
    count_demos: 'demos',
    empty: 'No demos match your search.',
    cta2_title: 'Want something built on top of one of these?',
    cta2_lead:
      'Every kit and sector demo is a starting point, not a limit. Tell us which one is closest to what you need and we will take it from there.',
    footer_rights: 'Revoria Limited. Registered in England and Wales.',
    footer_privacy: 'Privacy',
    footer_terms: 'Terms',
    tag_kit: 'SaaS Kit',
    tag_sector: 'Sector Demo',
    detail_cta: 'View Live Demo',
    detail_kit_note: 'This kit ships as a ready-to-install package. A live preview is on the way.',
    detail_demo_note: 'This sector demo is in build-out. A live preview is on the way.',
    detail_back: 'Back to catalog',
    detail_overview: 'Overview',
    detail_category_label: 'Category',
    detail_type_label: 'Type',
    detail_not_found: 'Demo not found.',
    // Country code + number, digits only. The same numbers go into the gatekeeper's wrangler.toml.
    // TODO: fill in once the user provides the TR and EN contact numbers.
    whatsapp_number: '',
    after_title: 'Did you like {name}?',
    after_lead: 'If you want it for your business, message us and we will set it up for you.',
    after_message: 'I reviewed the {name} demo and would like to buy it.',
    after_whatsapp: 'Message us on WhatsApp',
    after_email: 'Send us an e-mail',
    trust_label: 'Every card below is a real, working build. Not a mockup.',
    marquee_more: 'more on the way',
    browse_kits_title: 'SaaS Kits',
    browse_kits_desc: 'Ready-made Next.js products for real businesses.',
    browse_kits_cta: 'Browse kit demos',
    browse_sector_title: 'Sector Demos',
    browse_sector_desc: 'Industry website templates, live and ready to launch.',
    browse_sector_cta: 'Browse web demos',
  },
  tr: {
    site_title: 'Demolar | Revoria Limited',
    site_description:
      'Revoria Limited’in hazır SaaS kitlerini ve sektörel web sitesi şablonlarını canlı demolarla inceleyin.',
    nav_catalog: 'Katalog',
    nav_about: 'Revoria Limited',
    nav_cta: 'Bize ulaşın',
    hero_eyebrow: 'REVORIA LIMITED · Canlı Demo Kataloğu',
    hero_lead:
      'Kurduğumuz her proje, kanıtlanmış bir temelden başlar. Hazır SaaS başlangıç kitlerine ve sektörel web sitesi şablonlarına göz atın, istediğinizi üye olmadan canlı olarak deneyin.',
    hero_cta_browse: 'Kataloğa göz at',
    hero_cta_about: 'Revoria hakkında',
    fact_kits: 'Next.js SaaS başlangıç kiti',
    fact_sector: 'Sektörel web sitesi demosu',
    fact_live: 'Canlı',
    fact_live_desc: 'Her demo tek tıkla açılır, kurulum gerekmez',
    catalog_title: 'Tüm katalog.',
    catalog_lead:
      'İsme veya kategoriye göre arayın ya da türe göre filtreleyin. Her kit ve web sitesi canlıdır: bir kartı açıp hemen deneyebilirsiniz.',
    search_placeholder: 'İsme veya kategoriye göre demo ara…',
    filter_all: 'Tümü',
    filter_kits: 'SaaS Kitleri',
    filter_sector: 'Sektörel Demolar',
    count_of: '/',
    count_demos: 'demo',
    empty: 'Aramanızla eşleşen demo bulunamadı.',
    cta2_title: 'Bunlardan biri üzerine bir şey inşa ettirmek ister misiniz?',
    cta2_lead:
      'Her kit ve sektörel demo bir başlangıç noktasıdır, bir sınır değil. İhtiyacınıza en yakın olanı bize söyleyin, gerisini biz hallederiz.',
    footer_rights: 'Revoria Limited. İngiltere ve Galler\'de kayıtlıdır.',
    footer_privacy: 'Gizlilik',
    footer_terms: 'Koşullar',
    tag_kit: 'SaaS Kiti',
    tag_sector: 'Sektörel Demo',
    detail_cta: 'Canlı Demo Görüntüle',
    detail_kit_note: 'Bu kit kuruluma hazır bir paket olarak sunulur. Canlı önizleme yakında eklenecek.',
    detail_demo_note: 'Bu sektörel demo hazırlık aşamasında. Canlı önizleme yakında eklenecek.',
    detail_back: 'Kataloğa dön',
    detail_overview: 'Genel Bakış',
    detail_category_label: 'Kategori',
    detail_type_label: 'Tür',
    detail_not_found: 'Demo bulunamadı.',
    whatsapp_number: '',
    after_title: '{name} hoşunuza gitti mi?',
    after_lead: 'İşletmeniz için almak isterseniz yazın, sizin için kuralım.',
    after_message: '{name} demosunu inceledim, almak istiyorum.',
    after_whatsapp: 'WhatsApp’tan yazın',
    after_email: 'E-posta gönderin',
    trust_label: 'Aşağıdaki her kart gerçek, çalışan bir yapım. Maket değil.',
    marquee_more: 'daha geliyor',
    browse_kits_title: 'SaaS Kitleri',
    browse_kits_desc: 'Gerçek işletmeler için hazır Next.js ürünleri.',
    browse_kits_cta: 'Kit demolarına göz at',
    browse_sector_title: 'Sektörel Demolar',
    browse_sector_desc: 'Canlı ve yayına hazır sektörel web sitesi şablonları.',
    browse_sector_cta: 'Web demolarına göz at',
  },
};

// The kits share a few categories, so their Turkish names are kept here; website demos bring their own.
const kitCategoriesTr: Record<string, string> = {
  'Automotive SaaS': 'Otomotiv Yazılımı',
  'Business SaaS': 'İşletme Yazılımı',
  'Consumer App': 'Kişisel Uygulama',
  'Finance SaaS': 'Finans Yazılımı',
  'Multi-branch Ops SaaS': 'Çok Şubeli İşletme Yazılımı',
  'Productivity SaaS': 'Verimlilik Yazılımı',
  'SaaS Kit': 'SaaS Kiti',
};

export function categoryName(lang: Lang, demo: { category: string; categoryTr?: string }): string {
  return lang === 'tr' ? demo.categoryTr ?? kitCategoriesTr[demo.category] ?? demo.category : demo.category;
}

export function useTranslations(lang: Lang) {
  return function t(key: string): string {
    return ui[lang][key] ?? ui[defaultLang][key] ?? key;
  };
}
