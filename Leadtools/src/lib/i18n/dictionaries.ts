import type { Locale } from './config';

/**
 * UI strings for the site chrome. Tool names, tool copy and tool pages are
 * intentionally not included: they are published in English until a reviewed
 * translation exists (see the multilingual guide).
 *
 * Adding a language means adding a complete `Dictionary` — TypeScript rejects a
 * partial one, which keeps the selector from ever showing an empty label.
 */
export interface Dictionary {
  nav: {
    aiTools: string;
    allTools: string;
    categories: string;
    resources: string;
    more: string;
    searchTools: string;
    theme: string;
    menu: string;
    home: string;
  };
  common: {
    language: string;
    languageNote: string;
    close: string;
  };
  footer: {
    categoriesAtoI: string;
    categoriesMtoZ: string;
    trendingUtilities: string;
    crawlHub: string;
    allTools: string;
    browseCategories: string;
    aiDirectory: string;
    htmlSitemap: string;
    badges: string;
    resources: string;
    about: string;
    contact: string;
    privacy: string;
    terms: string;
    requestTool: string;
    allRights: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      aiTools: 'AI Tools',
      allTools: 'All Tools',
      categories: 'Categories',
      resources: 'Resources',
      more: 'More',
      searchTools: 'Search tools',
      theme: 'Toggle color theme',
      menu: 'Toggle navigation menu',
      home: 'Home',
    },
    common: {
      language: 'Interface language',
      languageNote: 'Changes menu and footer labels. Tool pages stay in English.',
      close: 'Close',
    },
    footer: {
      categoriesAtoI: 'Tool Categories (A–I)',
      categoriesMtoZ: 'Tool Categories (M–Z)',
      trendingUtilities: 'Trending Utilities',
      crawlHub: 'Crawl & Backlinks Hub',
      allTools: 'All tools',
      browseCategories: 'Browse categories',
      aiDirectory: 'AI directory',
      htmlSitemap: 'HTML sitemap',
      badges: 'Badges',
      resources: 'Resources',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy',
      terms: 'Terms',
      requestTool: 'Request a tool',
      allRights: 'All rights reserved.',
    },
  },
  ur: {
    nav: {
      aiTools: 'اے آئی ٹولز',
      allTools: 'تمام ٹولز',
      categories: 'زمرے',
      resources: 'وسائل',
      more: 'مزید',
      searchTools: 'ٹولز تلاش کریں',
      theme: 'رنگ تبدیل کریں',
      menu: 'مینو کھولیں یا بند کریں',
      home: 'ہوم',
    },
    common: {
      language: 'انٹرفیس کی زبان',
      languageNote: 'مینو اور فوٹر کے لیبل بدلتا ہے۔ ٹول کے صفحات انگریزی میں رہتے ہیں۔',
      close: 'بند کریں',
    },
    footer: {
      categoriesAtoI: 'ٹول کے زمرے (A–I)',
      categoriesMtoZ: 'ٹول کے زمرے (M–Z)',
      trendingUtilities: 'مقبول ٹولز',
      crawlHub: 'کرال اور بیک لنکس',
      allTools: 'تمام ٹولز',
      browseCategories: 'زمرے دیکھیں',
      aiDirectory: 'اے آئی ڈائریکٹری',
      htmlSitemap: 'ایچ ٹی ایم ایل سائٹ میپ',
      badges: 'بیجز',
      resources: 'وسائل',
      about: 'تعارف',
      contact: 'رابطہ',
      privacy: 'رازداری',
      terms: 'شرائط',
      requestTool: 'ٹول کی درخواست کریں',
      allRights: 'جملہ حقوق محفوظ ہیں۔',
    },
  },
  ar: {
    nav: {
      aiTools: 'أدوات الذكاء الاصطناعي',
      allTools: 'جميع الأدوات',
      categories: 'الفئات',
      resources: 'الموارد',
      more: 'المزيد',
      searchTools: 'ابحث عن الأدوات',
      theme: 'تبديل المظهر',
      menu: 'فتح أو إغلاق القائمة',
      home: 'الرئيسية',
    },
    common: {
      language: 'لغة الواجهة',
      languageNote: 'يغيّر تسميات القائمة والتذييل. تبقى صفحات الأدوات بالإنجليزية.',
      close: 'إغلاق',
    },
    footer: {
      categoriesAtoI: 'فئات الأدوات (A–I)',
      categoriesMtoZ: 'فئات الأدوات (M–Z)',
      trendingUtilities: 'أدوات شائعة',
      crawlHub: 'الزحف والروابط الخلفية',
      allTools: 'جميع الأدوات',
      browseCategories: 'تصفح الفئات',
      aiDirectory: 'دليل الذكاء الاصطناعي',
      htmlSitemap: 'خريطة الموقع HTML',
      badges: 'الشارات',
      resources: 'الموارد',
      about: 'حول',
      contact: 'اتصل بنا',
      privacy: 'الخصوصية',
      terms: 'الشروط',
      requestTool: 'اطلب أداة',
      allRights: 'جميع الحقوق محفوظة.',
    },
  },
  es: {
    nav: {
      aiTools: 'Herramientas de IA',
      allTools: 'Todas las herramientas',
      categories: 'Categorías',
      resources: 'Recursos',
      more: 'Más',
      searchTools: 'Buscar herramientas',
      theme: 'Cambiar tema',
      menu: 'Abrir o cerrar el menú',
      home: 'Inicio',
    },
    common: {
      language: 'Idioma de la interfaz',
      languageNote: 'Cambia las etiquetas del menú y del pie de página. Las herramientas siguen en inglés.',
      close: 'Cerrar',
    },
    footer: {
      categoriesAtoI: 'Categorías (A–I)',
      categoriesMtoZ: 'Categorías (M–Z)',
      trendingUtilities: 'Herramientas populares',
      crawlHub: 'Rastreo y enlaces',
      allTools: 'Todas las herramientas',
      browseCategories: 'Ver categorías',
      aiDirectory: 'Directorio de IA',
      htmlSitemap: 'Mapa del sitio HTML',
      badges: 'Insignias',
      resources: 'Recursos',
      about: 'Acerca de',
      contact: 'Contacto',
      privacy: 'Privacidad',
      terms: 'Términos',
      requestTool: 'Solicitar una herramienta',
      allRights: 'Todos los derechos reservados.',
    },
  },
  fr: {
    nav: {
      aiTools: 'Outils IA',
      allTools: 'Tous les outils',
      categories: 'Catégories',
      resources: 'Ressources',
      more: 'Plus',
      searchTools: 'Rechercher des outils',
      theme: 'Changer de thème',
      menu: 'Ouvrir ou fermer le menu',
      home: 'Accueil',
    },
    common: {
      language: "Langue de l'interface",
      languageNote: 'Modifie les libellés du menu et du pied de page. Les outils restent en anglais.',
      close: 'Fermer',
    },
    footer: {
      categoriesAtoI: 'Catégories (A–I)',
      categoriesMtoZ: 'Catégories (M–Z)',
      trendingUtilities: 'Outils populaires',
      crawlHub: 'Exploration et liens',
      allTools: 'Tous les outils',
      browseCategories: 'Voir les catégories',
      aiDirectory: "Annuaire de l'IA",
      htmlSitemap: 'Plan du site HTML',
      badges: 'Badges',
      resources: 'Ressources',
      about: 'À propos',
      contact: 'Contact',
      privacy: 'Confidentialité',
      terms: 'Conditions',
      requestTool: 'Demander un outil',
      allRights: 'Tous droits réservés.',
    },
  },
  de: {
    nav: {
      aiTools: 'KI-Tools',
      allTools: 'Alle Tools',
      categories: 'Kategorien',
      resources: 'Ressourcen',
      more: 'Mehr',
      searchTools: 'Tools suchen',
      theme: 'Farbschema wechseln',
      menu: 'Menü öffnen oder schließen',
      home: 'Startseite',
    },
    common: {
      language: 'Sprache der Oberfläche',
      languageNote: 'Ändert Menü- und Fußzeilenbeschriftungen. Tool-Seiten bleiben auf Englisch.',
      close: 'Schließen',
    },
    footer: {
      categoriesAtoI: 'Tool-Kategorien (A–I)',
      categoriesMtoZ: 'Tool-Kategorien (M–Z)',
      trendingUtilities: 'Beliebte Tools',
      crawlHub: 'Crawling und Backlinks',
      allTools: 'Alle Tools',
      browseCategories: 'Kategorien ansehen',
      aiDirectory: 'KI-Verzeichnis',
      htmlSitemap: 'HTML-Sitemap',
      badges: 'Badges',
      resources: 'Ressourcen',
      about: 'Über uns',
      contact: 'Kontakt',
      privacy: 'Datenschutz',
      terms: 'Bedingungen',
      requestTool: 'Tool vorschlagen',
      allRights: 'Alle Rechte vorbehalten.',
    },
  },
  pt: {
    nav: {
      aiTools: 'Ferramentas de IA',
      allTools: 'Todas as ferramentas',
      categories: 'Categorias',
      resources: 'Recursos',
      more: 'Mais',
      searchTools: 'Pesquisar ferramentas',
      theme: 'Alternar tema',
      menu: 'Abrir ou fechar o menu',
      home: 'Início',
    },
    common: {
      language: 'Idioma da interface',
      languageNote: 'Altera os rótulos do menu e do rodapé. As ferramentas continuam em inglês.',
      close: 'Fechar',
    },
    footer: {
      categoriesAtoI: 'Categorias (A–I)',
      categoriesMtoZ: 'Categorias (M–Z)',
      trendingUtilities: 'Ferramentas populares',
      crawlHub: 'Rastreamento e links',
      allTools: 'Todas as ferramentas',
      browseCategories: 'Ver categorias',
      aiDirectory: 'Diretório de IA',
      htmlSitemap: 'Mapa do site HTML',
      badges: 'Selos',
      resources: 'Recursos',
      about: 'Sobre',
      contact: 'Contato',
      privacy: 'Privacidade',
      terms: 'Termos',
      requestTool: 'Solicitar uma ferramenta',
      allRights: 'Todos os direitos reservados.',
    },
  },
  hi: {
    nav: {
      aiTools: 'AI टूल्स',
      allTools: 'सभी टूल्स',
      categories: 'श्रेणियाँ',
      resources: 'संसाधन',
      more: 'अधिक',
      searchTools: 'टूल खोजें',
      theme: 'थीम बदलें',
      menu: 'मेन्यू खोलें या बंद करें',
      home: 'होम',
    },
    common: {
      language: 'इंटरफ़ेस भाषा',
      languageNote: 'मेन्यू और फुटर के लेबल बदलता है। टूल पेज अंग्रेज़ी में रहते हैं।',
      close: 'बंद करें',
    },
    footer: {
      categoriesAtoI: 'टूल श्रेणियाँ (A–I)',
      categoriesMtoZ: 'टूल श्रेणियाँ (M–Z)',
      trendingUtilities: 'लोकप्रिय टूल्स',
      crawlHub: 'क्रॉल और बैकलिंक',
      allTools: 'सभी टूल्स',
      browseCategories: 'श्रेणियाँ देखें',
      aiDirectory: 'AI निर्देशिका',
      htmlSitemap: 'HTML साइटमैप',
      badges: 'बैज',
      resources: 'संसाधन',
      about: 'परिचय',
      contact: 'संपर्क',
      privacy: 'गोपनीयता',
      terms: 'शर्तें',
      requestTool: 'टूल का अनुरोध करें',
      allRights: 'सर्वाधिकार सुरक्षित।',
    },
  },
  zh: {
    nav: {
      aiTools: 'AI 工具',
      allTools: '所有工具',
      categories: '分类',
      resources: '资源',
      more: '更多',
      searchTools: '搜索工具',
      theme: '切换主题',
      menu: '打开或关闭菜单',
      home: '首页',
    },
    common: {
      language: '界面语言',
      languageNote: '仅更改菜单和页脚标签，工具页面仍为英文。',
      close: '关闭',
    },
    footer: {
      categoriesAtoI: '工具分类（A–I）',
      categoriesMtoZ: '工具分类（M–Z）',
      trendingUtilities: '热门工具',
      crawlHub: '抓取与外链',
      allTools: '所有工具',
      browseCategories: '浏览分类',
      aiDirectory: 'AI 目录',
      htmlSitemap: 'HTML 站点地图',
      badges: '徽章',
      resources: '资源',
      about: '关于',
      contact: '联系',
      privacy: '隐私',
      terms: '条款',
      requestTool: '申请工具',
      allRights: '版权所有。',
    },
  },
  ja: {
    nav: {
      aiTools: 'AIツール',
      allTools: 'すべてのツール',
      categories: 'カテゴリ',
      resources: 'リソース',
      more: 'その他',
      searchTools: 'ツールを検索',
      theme: 'テーマ切替',
      menu: 'メニューを開閉',
      home: 'ホーム',
    },
    common: {
      language: '表示言語',
      languageNote: 'メニューとフッターのラベルのみ変更されます。ツールページは英語のままです。',
      close: '閉じる',
    },
    footer: {
      categoriesAtoI: 'ツールカテゴリ（A–I）',
      categoriesMtoZ: 'ツールカテゴリ（M–Z）',
      trendingUtilities: '人気のツール',
      crawlHub: 'クロールとバックリンク',
      allTools: 'すべてのツール',
      browseCategories: 'カテゴリを見る',
      aiDirectory: 'AIディレクトリ',
      htmlSitemap: 'HTMLサイトマップ',
      badges: 'バッジ',
      resources: 'リソース',
      about: '概要',
      contact: 'お問い合わせ',
      privacy: 'プライバシー',
      terms: '利用規約',
      requestTool: 'ツールをリクエスト',
      allRights: 'All rights reserved.',
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
