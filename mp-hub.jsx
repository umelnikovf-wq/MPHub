import React, { useState, useMemo } from 'react';
import { Sparkles, Palette, Code, Film, Image, Layout, Zap, ArrowUpRight } from 'lucide-react';

const MPHub = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [language, setLanguage] = useState('ru');

  // Переводы
  const translations = {
    ru: {
      title: 'MP Hub',
      subtitle: 'Playground для дизайнеров и креаторов',
      resourcesCount: 'крутых инструментов',
      professions: 'Профессии',
      resourceTypes: 'Типы ресурсов',
      search: 'Поиск по названию или описанию...',
      found: 'Найдено:',
      results: 'результатов',
      footer: 'MP Hub — playground для дизайнеров и креаторов',
      categories: {
        all: 'Все',
        web: 'Веб-дизайн',
        graphic: 'Графический дизайн',
        branding: 'Брендинг',
        smm: 'SMM',
        content: 'Создание контента',
        video: 'Видео и моушн'
      },
      types: {
        all: 'Все типы',
        inspiration: 'Вдохновение',
        fonts: 'Шрифты',
        footage: 'Футажи/шаблоны/анимация',
        mockups: 'Мокапы',
        illustrations: 'Иллюстрации и 3D',
        fx: 'FX плагины',
        aiPlatforms: 'Платформы для нейронок',
        colors: 'Цвета и градиенты',
        textAi: 'Текстовые помощники',
        aiAggregators: 'Агрегаторы нейронок',
        stocks: 'Стоки',
        aiMedia: 'Нейронки видео+фото'
      }
    },
    en: {
      title: 'MP Hub',
      subtitle: 'Playground for designers and creators',
      resourcesCount: 'awesome tools',
      professions: 'Professions',
      resourceTypes: 'Resource Types',
      search: 'Search by name or description...',
      found: 'Found:',
      results: 'results',
      footer: 'MP Hub — playground for designers and creators',
      categories: {
        all: 'All',
        web: 'Web Design',
        graphic: 'Graphic Design',
        branding: 'Branding',
        smm: 'SMM',
        content: 'Content Creation',
        video: 'Video & Motion'
      },
      types: {
        all: 'All Types',
        inspiration: 'Inspiration',
        fonts: 'Fonts',
        footage: 'Footage/Templates/Animation',
        mockups: 'Mockups',
        illustrations: 'Illustrations & 3D',
        fx: 'FX Plugins',
        aiPlatforms: 'AI Platforms',
        colors: 'Colors & Gradients',
        textAi: 'Text AI Assistants',
        aiAggregators: 'AI Aggregators',
        stocks: 'Stock Resources',
        aiMedia: 'AI Video+Photo'
      }
    },
    ua: {
      title: 'MP Hub',
      subtitle: 'Playground для дизайнерів та креаторів',
      resourcesCount: 'крутих інструментів',
      professions: 'Професії',
      resourceTypes: 'Типи ресурсів',
      search: 'Пошук за назвою або описом...',
      found: 'Знайдено:',
      results: 'результатів',
      footer: 'MP Hub — playground для дизайнерів та креаторів',
      categories: {
        all: 'Всі',
        web: 'Веб-дизайн',
        graphic: 'Графічний дизайн',
        branding: 'Брендинг',
        smm: 'SMM',
        content: 'Створення контенту',
        video: 'Відео та моушн'
      },
      types: {
        all: 'Всі типи',
        inspiration: 'Натхнення',
        fonts: 'Шрифти',
        footage: 'Футажі/шаблони/анімація',
        mockups: 'Мокапи',
        illustrations: 'Ілюстрації та 3D',
        fx: 'FX плагіни',
        aiPlatforms: 'Платформи для нейронок',
        colors: 'Кольори та градієнти',
        textAi: 'Текстові помічники',
        aiAggregators: 'Агрегатори нейронок',
        stocks: 'Стоки',
        aiMedia: 'Нейронки відео+фото'
      }
    }
  };

  const t = translations[language];

  // Функция для получения описания на нужном языке
  const getDescription = (resource) => {
    if (language === 'en' && resource.description_en) return resource.description_en;
    if (language === 'ua' && resource.description_ua) return resource.description_ua;
    return resource.description;
  };

  // Темная тема
  const theme = {
    bg: 'bg-gradient-to-br from-slate-900 via-gray-900 to-slate-950',
    text: 'text-amber-100',
    textSecondary: 'text-amber-200/70',
    titleGradient: 'from-cyan-400 via-[#000981] to-blue-500',
    cardBg: 'from-slate-800/60 to-slate-900/60',
    cardBorder: 'border-amber-900/30',
    cardHover: 'hover:border-[#000981]',
    categoryBg: 'bg-slate-800/50',
    categoryBorder: 'border-amber-900/20',
    inputBg: 'bg-slate-800/50',
    inputBorder: 'border-amber-900/30',
    inputFocus: 'focus:border-[#000981]',
    gradient: 'bg-gradient-to-r from-[#000981] to-blue-600',
    accent: 'text-cyan-400',
    accentHover: 'hover:text-[#000981]',
    orbs: [
      'bg-cyan-500',
      'bg-blue-500',
      'bg-indigo-500'
    ]
  };

  // Категории по профессиям
  const categories = [
    { id: 'all', name: t.categories.all, icon: '✨', gradient: 'from-purple-500 to-pink-500' },
    { id: 'web', name: t.categories.web, icon: '🌐', gradient: 'from-blue-500 to-cyan-500' },
    { id: 'graphic', name: t.categories.graphic, icon: '🎨', gradient: 'from-rose-500 to-orange-500' },
    { id: 'branding', name: t.categories.branding, icon: '✨', gradient: 'from-violet-500 to-purple-500' },
    { id: 'smm', name: t.categories.smm, icon: '📱', gradient: 'from-pink-500 to-rose-500' },
    { id: 'content', name: t.categories.content, icon: '📸', gradient: 'from-amber-500 to-yellow-500' },
    { id: 'video', name: t.categories.video, icon: '🎬', gradient: 'from-indigo-500 to-blue-500' },
  ];

  // Типы ресурсов
  const resourceTypes = [
    { id: 'all', name: t.types.all, icon: '🎯' },
    { id: 'inspiration', name: t.types.inspiration, icon: '💡' },
    { id: 'fonts', name: t.types.fonts, icon: '🔤' },
    { id: 'footage', name: t.types.footage, icon: '🎞️' },
    { id: 'mockups', name: t.types.mockups, icon: '📦' },
    { id: 'illustrations', name: t.types.illustrations, icon: '🎭' },
    { id: 'fx', name: t.types.fx, icon: '⚡' },
    { id: 'ai-platforms', name: t.types.aiPlatforms, icon: '🤖' },
    { id: 'colors', name: t.types.colors, icon: '🌈' },
    { id: 'text-ai', name: t.types.textAi, icon: '✍️' },
    { id: 'ai-aggregators', name: t.types.aiAggregators, icon: '🔮' },
    { id: 'stocks', name: t.types.stocks, icon: '📚' },
    { id: 'ai-media', name: t.types.aiMedia, icon: '🎥' },
  ];

  // База данных ресурсов
  const resources = [
    // ВДОХНОВЕНИЕ
    { id: 1, name: 'Recent Work', 
      description: 'Эксклюзивная платформа портфолио премиум-класса для creative professionals. Boundless portfolio с интерактивными элементами',
      description_en: 'Premium exclusive portfolio platform for creative professionals. Boundless portfolio with interactive elements',
      description_ua: 'Ексклюзивна платформа портфоліо преміум-класу для creative professionals. Boundless portfolio з інтерактивними елементами',
      url: 'https://www.recentwork.com/', type: 'inspiration', categories: ['web', 'graphic', 'branding'], featured: true },
    { id: 2, name: 'Gallereee', 
      description: 'Куратированная галерея топ-портфолио с ручным отбором лучших сайтов от дизайнеров и агентств по всему миру',
      description_en: 'Curated gallery of top portfolios with hand-picked best sites from designers and agencies worldwide',
      description_ua: 'Куратована галерея топ-портфоліо з ручним відбором кращих сайтів від дизайнерів та агентств по всьому світу',
      url: 'https://www.gallereee.com/', type: 'inspiration', categories: ['web', 'graphic', 'branding'] },
    { id: 3, name: 'STEEP.design', 
      description: 'Крупнейшая коллекция (1000+) вдохновляющих Instagram Stories от топ-брендов: Prada, Nike, Spotify, Google',
      description_en: 'Largest collection (1000+) of inspiring Instagram Stories from top brands: Prada, Nike, Spotify, Google',
      description_ua: 'Найбільша колекція (1000+) надихаючих Instagram Stories від топ-брендів: Prada, Nike, Spotify, Google',
      url: 'https://steep.design/', type: 'inspiration', categories: ['smm', 'content', 'video'], featured: true },
    { id: 4, name: 'Awwwards', 
      description: 'Глобальная платформа web-дизайн наград с топ-сайтами, курсами Academy и директорией 5882+ профессионалов',
      description_en: 'Global web design awards platform with top sites, Academy courses and directory of 5882+ professionals',
      description_ua: 'Глобальна платформа web-design нагород з топ-сайтами, курсами Academy та директорією 5882+ професіоналів',
      url: 'https://www.awwwards.com/', type: 'inspiration', categories: ['web'], featured: true },
    { id: 5, name: 'Cargo.site', 
      description: 'Конструктор сайтов для креативщиков. Простое портфолио для дизайнеров и художников без кодинга',
      description_en: 'Website builder for creatives. Simple portfolio for designers and artists without coding',
      description_ua: 'Конструктор сайтів для креативників. Просте портфоліо для дизайнерів та художників без кодингу',
      url: 'https://cargo.site/', type: 'inspiration', categories: ['web'] },
    { id: 6, name: 'Navbar.Gallery', 
      description: 'Галерея navbar-дизайнов. Top примеры navigation для сайтов, apps и лендингов',
      description_en: 'Navbar designs gallery. Top navigation examples for websites, apps and landing pages',
      description_ua: 'Галерея navbar-дизайнів. Top приклади navigation для сайтів, apps та лендінгів',
      url: 'https://www.navbar.gallery/', type: 'inspiration', categories: ['web'] },
    { id: 7, name: 'Dark.Design', 
      description: 'Вдохновение dark-themed веб-сайтов. Handpicked коллекция от Cursor, Linear, Retool для immersive dark mode',
      description_en: 'Dark-themed websites inspiration. Handpicked collection from Cursor, Linear, Retool for immersive dark mode',
      description_ua: 'Натхнення dark-themed веб-сайтів. Handpicked колекція від Cursor, Linear, Retool для immersive dark mode',
      url: 'https://www.dark.design/', type: 'inspiration', categories: ['web'] },
    { id: 8, name: 'Seesaw.Website', 
      description: 'Ежедневное вдохновение веб-дизайном. 83 новых сайта сегодня от стартапов до агентств',
      description_en: 'Daily web design inspiration. 83 new websites today from startups to agencies',
      description_ua: 'Щоденне натхнення веб-дизайном. 83 нових сайти сьогодні від стартапів до агентств',
      url: 'https://www.seesaw.website/', type: 'inspiration', categories: ['web'] },
    { id: 9, name: 'BrutalistWebsites', 
      description: 'Каталог бруталистских веб-сайтов. Raw, unpolished эстетика как реакция на легкость трендов',
      description_en: 'Brutalist websites catalog. Raw, unpolished aesthetics as a reaction to lightweight trends',
      description_ua: 'Каталог бруталістських веб-сайтів. Raw, unpolished естетика як реакція на легкість трендів',
      url: 'https://brutalistwebsites.com/', type: 'inspiration', categories: ['web'] },
    { id: 10, name: 'Showcase.Supply', 
      description: 'Вдохновение для портфолио-сайтов. Curated примеры для 2500+ creatives в light/dark modes',
      description_en: 'Portfolio websites inspiration. Curated examples for 2500+ creatives in light/dark modes',
      description_ua: 'Натхнення для портфоліо-сайтів. Curated приклади для 2500+ creatives в light/dark modes',
      url: 'https://showcase.supply/', type: 'inspiration', categories: ['web', 'graphic'] },
    { id: 11, name: 'CommerceCream', 
      description: 'Топ дизайны Shopify магазинов. Curated скриншоты e-commerce в 20+ нишах для high-conversion',
      description_en: 'Top Shopify store designs. Curated e-commerce screenshots in 20+ niches for high-conversion',
      description_ua: 'Топ дизайни Shopify магазинів. Curated скріншоти e-commerce в 20+ нішах для high-conversion',
      url: 'https://commercecream.com/', type: 'inspiration', categories: ['web'] },
    { id: 12, name: 'UXTools.co', 
      description: 'Инсайдерские новости по дизайн-тулсам от 90k+ readers. Strongest signal в design tools от Figma до Miro',
      description_en: 'Insider design tools news from 90k+ readers. Strongest signal in design tools from Figma to Miro',
      description_ua: 'Інсайдерські новини по дизайн-тулзам від 90k+ readers. Strongest signal в design tools від Figma до Miro',
      url: 'https://www.uxtools.co/', type: 'inspiration', categories: ['web'] },
    { id: 13, name: 'LandingFolio', 
      description: 'Лучшие лендинг-пейдж дизайны. Curated примеры от SaaS-лидеров для highest quality',
      description_en: 'Best landing page designs. Curated examples from SaaS leaders for highest quality',
      description_ua: 'Кращі лендінг-пейдж дизайни. Curated приклади від SaaS-лідерів для highest quality',
      url: 'https://www.landingfolio.com/', type: 'inspiration', categories: ['web'], featured: true },
    { id: 14, name: 'Navbar.Design', 
      description: 'Кураторская галерея navbar-дизайнов по типам: Classic, Mega, Mobile, Fullscreen, Bottom, Sticky',
      description_en: 'Curated navbar designs gallery by types: Classic, Mega, Mobile, Fullscreen, Bottom, Sticky',
      description_ua: 'Кураторська галерея navbar-дизайнів за типами: Classic, Mega, Mobile, Fullscreen, Bottom, Sticky',
      url: 'https://navbar.design/', type: 'inspiration', categories: ['web'] },
    { id: 15, name: 'Mobbin', 
      description: 'Крупнейшая библиотека UI/UX референсов. 300k+ скриншотов, flows, animations из top-apps для research',
      description_en: 'Largest UI/UX reference library. 300k+ screenshots, flows, animations from top-apps for research',
      description_ua: 'Найбільша бібліотека UI/UX референсів. 300k+ скріншотів, flows, animations з top-apps для research',
      url: 'https://mobbin.com/', type: 'inspiration', categories: ['web'], featured: true },
    { id: 16, name: 'UIBits.co', 
      description: 'Еженедельный digest дизайн-новостей для 90k+ специалистов. Curated updates по tools от Sketch до Figma',
      description_en: 'Weekly design news digest for 90k+ specialists. Curated tool updates from Sketch to Figma',
      description_ua: 'Щотижневий digest дизайн-новин для 90k+ спеціалістів. Curated updates по tools від Sketch до Figma',
      url: 'https://uibits.co/', type: 'inspiration', categories: ['web'] },
    { id: 17, name: 'OGimage.gallery', 
      description: 'Галерея лучших Open Graph изображений от топ-сайтов: Stripe, Framer, Figma для viral превью',
      description_en: 'Gallery of best Open Graph images from top sites: Stripe, Framer, Figma for viral previews',
      description_ua: 'Галерея кращих Open Graph зображень від топ-сайтів: Stripe, Framer, Figma для viral превью',
      url: 'https://ogimage.gallery/', type: 'inspiration', categories: ['smm', 'web'] },
    { id: 18, name: 'DesignSphere', 
      description: 'Куратор дизайн-подкастов с AI-поиском. Handpicked контент по UX/UI, branding, motion design',
      description_en: 'Design podcasts curator with AI search. Handpicked content on UX/UI, branding, motion design',
      description_ua: 'Куратор дизайн-подкастів з AI-пошуком. Handpicked контент по UX/UI, branding, motion design',
      url: 'https://www.designsphere.xyz/', type: 'inspiration', categories: ['web', 'graphic', 'branding'] },
    { id: 19, name: 'Savee', 
      description: 'Интеллектуальный хаб для дизайн-вдохновения. 1+ млн пользователей, AI-теги, marketplace с 80+ шаблонами',
      description_en: 'Smart hub for design inspiration. 1M+ users, AI tags, marketplace with 80+ templates',
      description_ua: 'Інтелектуальний хаб для дизайн-натхнення. 1+ млн користувачів, AI-теги, marketplace з 80+ шаблонами',
      url: 'https://savee.com/', type: 'inspiration', categories: ['graphic', 'web'], featured: true },
    { id: 20, name: 'Cosmos.so', 
      description: 'Универсальный хаб креативного вдохновения в 20+ категориях от Art до Technology',
      description_en: 'Universal creative inspiration hub in 20+ categories from Art to Technology',
      description_ua: 'Універсальний хаб креативного натхнення в 20+ категоріях від Art до Technology',
      url: 'https://www.cosmos.so/home', type: 'inspiration', categories: ['graphic', 'web'] },
    { id: 21, name: 'DeviantArt', 
      description: 'Крупнейшая глобальная галерея искусства. Миллионы работ, AI Art, Fantasy, Anime для networking',
      description_en: 'Largest global art gallery. Millions of works, AI Art, Fantasy, Anime for networking',
      description_ua: 'Найбільша глобальна галерея мистецтва. Мільйони робіт, AI Art, Fantasy, Anime для networking',
      url: 'https://www.deviantart.com/', type: 'inspiration', categories: ['graphic'] },
    { id: 22, name: 'Designspiration', 
      description: 'Источник дизайн-вдохновения. Бесконечный поток curated контента по искусству, фото, типографике',
      description_en: 'Design inspiration source. Endless stream of curated content on art, photo, typography',
      description_ua: 'Джерело дизайн-натхнення. Нескінченний потік curated контенту по мистецтву, фото, типографіці',
      url: 'https://www.designspiration.com/', type: 'inspiration', categories: ['graphic'] },
    
    // ШРИФТЫ
    { id: 23, name: 'Pangram Pangram', 
      description: 'Премиум типографика foundry. 72 семейства шрифтов (1000+ стилей) от brutalist до японского',
      description_en: 'Premium typography foundry. 72 font families (1000+ styles) from brutalist to Japanese',
      description_ua: 'Преміум типографіка foundry. 72 сімейства шрифтів (1000+ стилів) від brutalist до японського',
      url: 'https://pangrampangram.com/collections/fonts', type: 'fonts', categories: ['web', 'graphic', 'branding'], featured: true },
    { id: 24, name: 'Typotheque', 
      description: 'Экспериментальные авторские шрифты от Peter Biľak. Передовые, multilingual для взыскательных клиентов',
      description_en: 'Experimental custom fonts by Peter Biľak. Cutting-edge, multilingual for demanding clients',
      description_ua: 'Експериментальні авторські шрифти від Peter Biľak. Передові, multilingual для вибагливих клієнтів',
      url: 'https://www.typotheque.com/fonts', type: 'fonts', categories: ['graphic', 'branding'] },
    { id: 25, name: 'Font Squirrel', 
      description: '100% бесплатные коммерческие шрифты. Вручную отобранные с @font-face китами для веб',
      description_en: '100% free commercial fonts. Hand-picked with @font-face kits for web',
      description_ua: '100% безкоштовні комерційні шрифти. Вручну відібрані з @font-face китами для веб',
      url: 'https://www.fontsquirrel.com/', type: 'fonts', categories: ['web', 'graphic'], featured: true },
    { id: 26, name: 'YouWorkForThem', 
      description: 'Premium шрифты + графика в бандлах. Курированные от инди-фабрик для универсальных воркфлоу',
      description_en: 'Premium fonts + graphics in bundles. Curated from indie foundries for universal workflows',
      description_ua: 'Premium шрифти + графіка в бандлах. Куровані від інді-фабрик для універсальних воркфлоу',
      url: 'https://www.youworkforthem.com/', type: 'fonts', categories: ['graphic', 'branding'] },
    { id: 27, name: 'TypeType', 
      description: 'Русскоязычная типографика foundry. 10+ семейств с variables и кириллицей высшего класса',
      description_en: 'Russian-speaking typography foundry. 10+ families with variables and top-class Cyrillic',
      description_ua: 'Російськомовна типографіка foundry. 10+ сімейств з variables та кирилицею вищого класу',
      url: 'https://typetype.org/fonts/', type: 'fonts', categories: ['graphic', 'branding'] },
    { id: 28, name: 'FreeFaces Gallery', 
      description: 'Slab serif шрифты. Галерея бесплатных/премиум для жирной display-типографики',
      description_en: 'Slab serif fonts. Gallery of free/premium for bold display typography',
      description_ua: 'Slab serif шрифти. Галерея безкоштовних/преміум для жирної display-типографіки',
      url: 'https://www.freefaces.gallery/slab', type: 'fonts', categories: ['graphic'] },
    { id: 29, name: 'FontShare Pairs', 
      description: 'Google Font комбинации. Курированные пары с готовыми CSS-китами для неограниченных проектов',
      description_en: 'Google Font combinations. Curated pairs with ready CSS kits for unlimited projects',
      description_ua: 'Google Font комбінації. Куровані пари з готовими CSS-китами для необмежених проектів',
      url: 'https://www.fontshare.com/pairs', type: 'fonts', categories: ['web'] },
    { id: 30, name: 'Bunny Fonts', 
      description: 'CDN Google Fonts. Self-host через глобальный CDN без трекинга для GDPR-соответствия',
      description_en: 'Google Fonts CDN. Self-host via global CDN without tracking for GDPR compliance',
      description_ua: 'CDN Google Fonts. Self-host через глобальний CDN без трекінгу для GDPR-відповідності',
      url: 'https://fonts.bunny.net/', type: 'fonts', categories: ['web'] },
    { id: 31, name: 'Calligraphr', 
      description: 'Создай свой шрифт. Преобразуй почерк в TTF/OTF через шаблон для кастомных рукописных шрифтов',
      description_en: 'Create your own font. Transform handwriting to TTF/OTF via template for custom handwritten fonts',
      description_ua: 'Створи свій шрифт. Перетвори почерк в TTF/OTF через шаблон для кастомних рукописних шрифтів',
      url: 'https://www.calligraphr.com/en/', type: 'fonts', categories: ['graphic', 'branding'] },
    { id: 32, name: 'Fonts.Ninja', 
      description: 'Font identifier. Определяй шрифты по скриншоту с мгновенными матчами + альтернативами',
      description_en: 'Font identifier. Identify fonts from screenshot with instant matches + alternatives',
      description_ua: 'Font identifier. Визначай шрифти по скріншоту з миттєвими матчами + альтернативами',
      url: 'https://fonts.ninja/', type: 'fonts', categories: ['web', 'graphic'] },
    { id: 33, name: 'RightFont', 
      description: 'Менеджер шрифтов Mac. Управление 1000+ шрифтами с превью, синхронизацией в облаке',
      description_en: 'Mac font manager. Manage 1000+ fonts with preview, cloud sync',
      description_ua: 'Менеджер шрифтів Mac. Управління 1000+ шрифтами з превью, синхронізацією в хмарі',
      url: 'https://rightfontapp.com/', type: 'fonts', categories: ['graphic'] },
    
    // ФУТАЖИ/ШАБЛОНЫ/АНИМАЦИЯ
    { id: 34, name: 'Savee Marketplace', 
      description: 'Figma & Motion шаблоны. 50+ редактируемых шаблонов ($19-1499) от команды с 1.2M пользователей',
      description_en: 'Figma & Motion templates. 50+ editable templates ($19-1499) from team with 1.2M users',
      description_ua: 'Figma & Motion шаблони. 50+ редагованих шаблонів ($19-1499) від команди з 1.2M користувачів',
      url: 'https://marketplace.savee.com/', type: 'footage', categories: ['web', 'video'], featured: true },
    { id: 35, name: 'FluidMotion.app', 
      description: 'Настраиваемые видео-фоны. Курированные редактируемые зацикленные анимации для hero-секций',
      description_en: 'Customizable video backgrounds. Curated editable looped animations for hero sections',
      description_ua: 'Налаштовані відео-фони. Куровані редаговані зациклені анімації для hero-секцій',
      url: 'https://fluidmotion.app/', type: 'footage', categories: ['web', 'video'] },
    { id: 36, name: 'Matext.io', 
      description: 'AI 3D материалы и текстуры. Генеративные 102MP текстуры с PBR-картами и метаданными',
      description_en: 'AI 3D materials and textures. Generative 102MP textures with PBR maps and metadata',
      description_ua: 'AI 3D матеріали та текстури. Генеративні 102MP текстури з PBR-картами та метаданими',
      url: 'https://www.matext.io/', type: 'footage', categories: ['graphic', 'video'] },
    { id: 37, name: 'SVGator', 
      description: 'SVG-анимация без кода. Морфинг, маски, пути → экспорт SVG/Lottie с командной работой',
      description_en: 'SVG animation without code. Morphing, masks, paths → SVG/Lottie export with team collaboration',
      description_ua: 'SVG-анімація без коду. Морфінг, маски, шляхи → експорт SVG/Lottie з командною роботою',
      url: 'https://www.svgator.com/', type: 'footage', categories: ['web'] },
    { id: 38, name: 'Modyfi', 
      description: 'AI-редактор изображений + векторы. Ремикс любого дизайна → анимация с командной панелью',
      description_en: 'AI image editor + vectors. Remix any design → animation with command panel',
      description_ua: 'AI-редактор зображень + вектори. Ремікс будь-якого дизайну → анімація з командною панеллю',
      url: 'https://www.modyfi.com/', type: 'footage', categories: ['graphic', 'web'] },
    { id: 39, name: 'Butter.so', 
      description: 'Интерактивные компоненты. Drag-drop для быстрых no-code прототипов с интерактивом',
      description_en: 'Interactive components. Drag-drop for fast no-code prototypes with interactivity',
      description_ua: 'Інтерактивні компоненти. Drag-drop для швидких no-code прототипів з інтерактивом',
      url: 'https://www.usebutter.com/', type: 'footage', categories: ['web'] },
    { id: 40, name: 'Mixkit', 
      description: 'Бесплатные видео и музыка. Всё бесплатно без регистрации для проектов без бюджета',
      description_en: 'Free videos and music. Everything free without registration for zero-budget projects',
      description_ua: 'Безкоштовні відео та музика. Все безкоштовно без реєстрації для проектів без бюджету',
      url: 'https://mixkit.co/', type: 'footage', categories: ['video', 'content'], featured: true },
    
    // МОКАПЫ
    { id: 41, name: 'Mockups.Uprock.ru', 
      description: 'Бесплатные PSD мокапы. 100+ реалистичных устройств/упаковки/афиш с Telegram-каналом обновлений',
      description_en: 'Free PSD mockups. 100+ realistic devices/packaging/posters with Telegram update channel',
      description_ua: 'Безкоштовні PSD мокапи. 100+ реалістичних пристроїв/упаковки/афіш з Telegram-каналом оновлень',
      url: 'https://www.mockups.uprock.ru/', type: 'mockups', categories: ['graphic', 'branding', 'web'] },
    { id: 42, name: 'Mockuuups.Studio', 
      description: 'Генератор мокапов 5000+. Drag&drop скриншотов в реалистичные сцены с Figma-плагином',
      description_en: 'Mockup generator 5000+. Drag&drop screenshots into realistic scenes with Figma plugin',
      description_ua: 'Генератор мокапів 5000+. Drag&drop скріншотів у реалістичні сцени з Figma-плагіном',
      url: 'https://mockuuups.studio/', type: 'mockups', categories: ['web', 'graphic'], featured: true },
    { id: 43, name: 'Mokkap.com', 
      description: 'Онлайн генератор мокапов. Drag&drop устройств — iPhone, MacBook, iPad в браузере бесплатно',
      description_en: 'Online mockup generator. Drag&drop devices — iPhone, MacBook, iPad in browser for free',
      description_ua: 'Онлайн генератор мокапів. Drag&drop пристроїв — iPhone, MacBook, iPad в браузері безкоштовно',
      url: 'https://www.mokkap.com/', type: 'mockups', categories: ['web', 'smm'] },
    { id: 44, name: 'Mockups.Digital', 
      description: 'Цифровые мокапы устройств. Высококачественные ноутбуки, телефоны для демонстрации SaaS/приложений',
      description_en: 'Digital device mockups. High-quality laptops, phones for SaaS/app demos',
      description_ua: 'Цифрові мокапи пристроїв. Високоякісні ноутбуки, телефони для демонстрації SaaS/додатків',
      url: 'https://mockups.digital/', type: 'mockups', categories: ['web'] },
    { id: 45, name: 'MinimalMockups', 
      description: 'Минималистичные мокапы. Простые устройства на белом/изолированные для элегантных портфолио',
      description_en: 'Minimalist mockups. Simple devices on white/isolated for elegant portfolios',
      description_ua: 'Мінімалістичні мокапи. Прості пристрої на білому/ізольовані для елегантних портфоліо',
      url: 'https://www.minimalmockups.com/', type: 'mockups', categories: ['graphic', 'web'] },
    { id: 46, name: 'Mockupanda', 
      description: 'Весёлые тематические мокапы. Симпатичные живые сцены для вовлекающего контента в соцсетях',
      description_en: 'Fun themed mockups. Cute living scenes for engaging social media content',
      description_ua: 'Веселі тематичні мокапи. Симпатичні живі сцени для залучаючого контенту в соцмережах',
      url: 'https://www.mockupanda.com/', type: 'mockups', categories: ['smm'] },
    
    // ИЛЛЮСТРАЦИИ И 3D
    { id: 47, name: 'Humaaans.com', description: 'Сборная иллюстрация людей. Mix&match векторных людей (CC0) — прически, одежда, позы как Lego', url: 'https://www.humaaans.com/', type: 'illustrations', categories: ['web', 'graphic'], featured: true },
    { id: 48, name: 'Coolshap.es', description: '100+ абстрактных шейпов. Open-source (MIT) набор с зернистой градиентной текстурой', url: 'https://coolshap.es/', type: 'illustrations', categories: ['web', 'graphic'] },
    { id: 49, name: 'MagicPattern.design', description: 'Генератор AI паттернов. Бесконечные вариации для сайтов/приложений с Figma-плагином', url: 'https://www.magicpattern.design/', type: 'illustrations', categories: ['web', 'graphic'] },
    { id: 50, name: 'Need3D.ru', description: '3D объекты и сцены. Библиотека моделей — мебель, гаджеты для Blender/Figma', url: 'https://need3d.ru/en/', type: 'illustrations', categories: ['graphic', 'web'] },
    { id: 51, name: 'OpenDoodles', description: 'Милые doodle-иллюстрации. Бесплатные рукописные doodles (CC0) для дружелюбных интерфейсов', url: 'https://www.opendoodles.com/', type: 'illustrations', categories: ['web', 'graphic'] },
    { id: 52, name: 'unDraw', description: 'Редактируемые SVG иллюстрации. Editable SVG — меняй цвета/стили бесплатно для проектов', url: 'https://undraw.co/', type: 'illustrations', categories: ['web', 'graphic'], featured: true },
    { id: 53, name: 'Absurd.design', description: 'Абсурдные сюрреалистические иллюстрации. Странность, которая выделяется и запоминается', url: 'https://absurd.design/', type: 'illustrations', categories: ['graphic'] },
    { id: 54, name: '3DAiStudio.com', description: 'AI генератор 3D моделей. AI создаёт 3D по тексту → экспорт OBJ/GLB без навыков', url: 'https://www.3daistudio.com/', type: 'illustrations', categories: ['graphic'] },
    
    // FX ПЛАГИНЫ
    { id: 55, name: 'Foundry Nuke Plug-ins', description: 'Расширения для Nuke. Официальный маркетплейс — Beauty Box, Deadline, Ocula для VFX/post', url: 'https://www.foundry.com/products/nuke-family/plug-ins', type: 'fx', categories: ['video'], featured: true },
    
    // ПЛАТФОРМЫ ДЛЯ НЕЙРОНОК
    { id: 56, name: 'Kie.ai', description: 'Универсальный AI API хаб. Один API для Veo 3.1, Runway, Suno — видео, музыка, чатботы с 99.9% uptime', url: 'https://kie.ai/', type: 'ai-platforms', categories: ['web', 'video', 'content'], featured: true },
    { id: 57, name: 'IconCraft.app', description: 'AI генератор иконок apps. Premium иконки по описанию для iOS/Android с free credit', url: 'https://www.iconcraft.app/', type: 'ai-platforms', categories: ['web'] },
    { id: 58, name: 'Icoon.co', description: 'AI 3D иконки/иллюстрации. AI-библиотека 3D ассетов для web/mobile/print', url: 'https://www.icoon.co/', type: 'ai-platforms', categories: ['graphic', 'web'] },
    { id: 59, name: 'Nucleoapp.com', description: 'Бандл 35k+ SVG иконок. Premium иконки + app для управления + React пакеты с 2014', url: 'https://nucleoapp.com/', type: 'ai-platforms', categories: ['web', 'graphic'] },
    
    // ЦВЕТА И ГРАДИЕНТЫ
    { id: 60, name: 'Pigment', description: 'Простой генератор палитр. Минималистичный инструмент для экспериментов с оттенками', url: 'https://pigment.shapefactory.co/', type: 'colors', categories: ['web', 'graphic'] },
    { id: 61, name: 'InclusiveColors', description: 'WCAG палитры для Tailwind. Branded палитры с HSLuv picker и контрастом WCAG/APCA', url: 'https://www.inclusivecolors.com/', type: 'colors', categories: ['web'], featured: true },
    { id: 62, name: 'Paletton', description: 'Классический wheel палитр. Color scheme designer с vision sim и экспортом CSS/PNG', url: 'https://paletton.com/', type: 'colors', categories: ['graphic', 'web'] },
    { id: 63, name: 'Gradient.shapefactory', description: 'Хроматический градиент maker. Генератор с chromatic blends и копи CSS', url: 'https://gradient.shapefactory.co/', type: 'colors', categories: ['web', 'graphic'] },
    { id: 64, name: 'Coolors', description: 'Социальный генератор палитр. Генератор + explorer миллионов палитр с extract из фото', url: 'https://coolors.co/', type: 'colors', categories: ['web', 'graphic', 'branding'], featured: true },
    { id: 65, name: 'ColorPalette.pro', description: 'OKLCH аналоговые палитры. Генератор в OKLCH — аналог/square с эффектами', url: 'https://colorpalette.pro/', type: 'colors', categories: ['web', 'graphic'] },
    { id: 66, name: 'Photogradient', description: 'Фото-реалистичные градиенты. Градиенты из фото для премиум hero sections/backgrounds', url: 'https://photogradient.com/', type: 'colors', categories: ['web', 'graphic'] },
    { id: 67, name: 'Krumzi Animated Backgrounds', description: 'Анимированные градиенты. Генератор CSS-анимаций — градиенты с движением без JS', url: 'https://www.krumzi.com/tools/animated-background-generator', type: 'colors', categories: ['web'] },
    
    // ТЕКСТОВЫЕ ПОМОЩНИКИ
    { id: 68, name: 'Claude.ai', description: 'Безопасный умный помощник. Claude 4.5 — честный ИИ для сложных задач, кода и анализа', url: 'https://claude.ai/', type: 'text-ai', categories: ['web', 'content', 'smm'], featured: true },
    { id: 69, name: 'Perplexity.ai', description: 'Поисковик с ИИ. Sonar Pro — умный поиск с цитатами и Deep Research без галлюцинаций', url: 'https://www.perplexity.ai/', type: 'text-ai', categories: ['web', 'content'], featured: true },
    { id: 70, name: 'Grok.com', description: 'Юмористический ИИ. Grok 4.1 — правдивый, забавный с реал-тайм знаниями без цензуры', url: 'https://grok.com/', type: 'text-ai', categories: ['content', 'smm'] },
    { id: 71, name: 'LMArena.ai', description: 'Сравнение моделей. Side-by-side ответы GPT/Claude/Gemini с голосованием и публичным рейтингом', url: 'https://lmarena.ai/', type: 'text-ai', categories: ['web', 'content'] },
    { id: 72, name: 'Chat.qwen.ai', description: 'Китайский open ИИ. Qwen2.5 — open-source модель для текста/кода с мобильным приложением', url: 'https://chat.qwen.ai/', type: 'text-ai', categories: ['web', 'content'] },
    { id: 73, name: 'TypingMind', description: 'Клиент для моделей. Интерфейс для OpenAI/Claude с папками, поиском — one-time покупка', url: 'https://www.typingmind.com/', type: 'text-ai', categories: ['web', 'content'] },
    { id: 74, name: 'Poe.com', description: 'Poe чатботы. Доступ к GPT/Claude/Gemini + custom боты с points системой', url: 'https://poe.com/', type: 'text-ai', categories: ['web', 'content'] },
    { id: 75, name: 'Multiple.chat', description: 'Multiple чаты. Сравнение ответов нескольких ИИ бок-о-бок для команд', url: 'https://multiple.chat/', type: 'text-ai', categories: ['web', 'content'] },
    { id: 76, name: 'ChatHub.gg', description: 'ChatHub платформа. Создание conversational AI для Telegram/Discord интеграций', url: 'https://app.chathub.gg/', type: 'text-ai', categories: ['web', 'content'] },
    { id: 77, name: 'Magai.co', description: 'Magai все модели. Доступ к ChatGPT/Gemini/Claude/Midjourney в одной подписке', url: 'https://magai.co/', type: 'text-ai', categories: ['web', 'content', 'graphic'], featured: true },
    { id: 78, name: 'AnythingLLM', description: 'Anything LLM локальный. Self-hosted чат с документами для приватности-фанов', url: 'https://anythingllm.com/', type: 'text-ai', categories: ['web', 'content'] },
    { id: 79, name: 'TeamAI.com', description: 'Командный ИИ. Платформа для AI в команде с shared промптами и аналитикой', url: 'https://teamai.com/', type: 'text-ai', categories: ['web', 'content'] },
    { id: 80, name: 'Monica.im', description: 'Monica помощник. Всё-в-одном ИИ для суммаризации, перевода, чата — украинский язык', url: 'https://monica.im/', type: 'text-ai', categories: ['web', 'content', 'smm'] },
    { id: 81, name: 'Some1.ai', description: 'Some1 ИИ. Персональный ИИ-помощник для задач, напоминаний и контента', url: 'https://some1.ai/', type: 'text-ai', categories: ['web', 'content'] },
    { id: 82, name: 'OneModel.co', description: 'One AI. ИИ для бизнес-аналитики, анализа и предсказаний данных', url: 'https://www.onemodel.co/products/one-ai', type: 'text-ai', categories: ['web', 'content'] },
    { id: 83, name: 'Mistral.ai', description: 'Французский frontier ИИ. Open модели для enterprise агентов и кода с privacy-first', url: 'https://mistral.ai/', type: 'text-ai', categories: ['web', 'content'], featured: true },
    { id: 84, name: 'Llama.com', description: 'Open модели Meta. Llama 3.1/4 — бесплатные weights для self-hosted больших моделей', url: 'https://www.llama.com/', type: 'text-ai', categories: ['web', 'content'] },
    { id: 85, name: 'Google AI Studio', description: 'Google AI Studio. Gemini 3 Pro/Flash — мультимодал в playground с API export', url: 'https://aistudio.google.com/', type: 'text-ai', categories: ['web', 'content'], featured: true },
    { id: 86, name: 'DeepSeek', description: 'Китайские модели. DeepSeek V3.2 — web/app/API бесплатно для reasoning задач', url: 'https://www.deepseek.com/en/', type: 'text-ai', categories: ['web', 'content'] },
    
    // АГРЕГАТОРЫ НЕЙРОНОК
    { id: 87, name: 'Flowith.io', description: 'Платформа для рабочих процессов. Постройте цепочки задач с умным помощником', url: 'https://flowith.io/blank', type: 'ai-aggregators', categories: ['web', 'content'], featured: true },
    { id: 88, name: 'App.weavy.ai', description: 'Умный видео- и фото-редактор. Генерирует видео, фото, меняет лица одним кликом', url: 'https://app.weavy.ai/', type: 'ai-aggregators', categories: ['video', 'content', 'graphic'] },
    { id: 89, name: 'Lovart.ai', description: 'Генератор искусства. Превращает слова в красивые изображения на русском', url: 'https://www.lovart.ai/ru/home', type: 'ai-aggregators', categories: ['graphic'] },
    { id: 90, name: 'Higgsfield.ai', description: 'Студия смешанных видео. Создаёт видео как в студии — сцены, костюмы, свет', url: 'https://higgsfield.ai/', type: 'ai-aggregators', categories: ['video'] },
    { id: 91, name: 'Decart.ai', description: 'Лаборатория быстрых видео. Самые быстрые модели для живых трансформаций в реальном времени', url: 'https://decart.ai/', type: 'ai-aggregators', categories: ['video'] },
    { id: 92, name: 'WaveSpeedAI', description: 'Лидер для видео. Доступ к 600+ моделям фото и видео — Kling 2.0, Seedance v3', url: 'https://wavespeed.ai/', type: 'ai-aggregators', categories: ['video'], featured: true },
    { id: 93, name: 'MindVideo.ai', description: 'Всё для видео в одном. Агрегирует Kling, Runway, Hailuo — 40+ эффектов бесплатно', url: 'https://mindvideo.ai/', type: 'ai-aggregators', categories: ['video'] },
    
    // СТОКИ
    { id: 94, name: 'Lummi.ai', description: 'Бесплатные стоковые изображения и 3D. Уникальные от людей и AI без скучных стандартных фото', url: 'https://www.lummi.ai/', type: 'stocks', categories: ['graphic', 'web', 'content'], featured: true },
    { id: 95, name: 'Grainient.supply', description: 'Градиентные фоны. Коллекция градиентов в высоком качестве для веба и графики', url: 'https://grainient.supply/', type: 'stocks', categories: ['web', 'graphic'] },
    { id: 96, name: 'Gradients.fm', description: '300+ уникальных фонов. Градиентные и абстрактные фоны в 4K для креативных проектов', url: 'https://www.gradients.fm/', type: 'stocks', categories: ['web', 'graphic'] },
    { id: 97, name: 'Stockimg.ai', description: 'ИИ-сток фото и графики. Генерирует уникальные стоковые фото, иллюстрации на заказ', url: 'https://stockimg.ai/', type: 'stocks', categories: ['graphic', 'content', 'smm'] },
    { id: 98, name: 'Depositphotos', description: 'Сток с ИИ-поиском. 310+ млн фото/видео + ИИ-поиск, редактор для интеграции в приложения', url: 'https://depositphotos.com/', type: 'stocks', categories: ['graphic', 'video', 'content'], featured: true },
    { id: 99, name: 'Unsplash', description: 'Бесплатные фото высокого качества. Свободные для коммерции без атрибуции', url: 'https://unsplash.com/', type: 'stocks', categories: ['web', 'graphic', 'content', 'smm'], featured: true },
    { id: 100, name: 'Pexels', description: 'Бесплатные фото и видео. Миллионы изображений и роликов для любых проектов', url: 'https://pexels.com/', type: 'stocks', categories: ['web', 'graphic', 'content', 'smm', 'video'] },
    
    // НЕЙРОНКИ ВИДЕО+ФОТО
    { id: 101, name: 'Runway ML', description: 'Симулятор мира видео. Gen-4.5 — лучшие видео с движением, модели для роботов и аватаров', url: 'https://runwayml.com/', type: 'ai-media', categories: ['video', 'content'], featured: true },
    { id: 102, name: 'Midjourney', description: 'Генератор изображений. V7 — фотореализм, универсальные стили для художников цифрового искусства', url: 'https://www.midjourney.com/home', type: 'ai-media', categories: ['graphic', 'content', 'branding'], featured: true },
    { id: 103, name: 'Luma Dream Machine', description: 'Креаторы коротких видео. Dream Machine 2 — кинематографичные клипы 5-10 сек с физикой', url: 'https://dream-machine.lumalabs.ai/', type: 'ai-media', categories: ['video', 'content'] },
    { id: 104, name: 'Kling AI', description: 'Kling видео глобал. Kling 2.6 — до 2 мин видео с аудио, motion brush для продюсеров', url: 'https://app.klingai.com/global', type: 'ai-media', categories: ['video'], featured: true },
    { id: 105, name: 'LTX.studio', description: 'Студия видео LTX. AI студия — storyboard, клипы, монтаж для полного производства', url: 'https://ltx.studio/', type: 'ai-media', categories: ['video'] },
    { id: 106, name: 'Meta.ai', description: 'Универсальный ИИ Meta. Llama 4 + Imagine — фото, сторис, чат с интеграцией Instagram', url: 'https://www.meta.ai/', type: 'ai-media', categories: ['graphic', 'content', 'smm'] },
    { id: 107, name: 'Veo 3.1 (Google)', description: 'Видео с аудио. Лучшая модель 2026 — плавное движение, физика, синхронизированный звук', url: 'https://aistudio.google.com/', type: 'ai-media', categories: ['video'], featured: true },
    { id: 108, name: 'Pika Labs', description: 'Эффекты и анимация. Короткие клипы с 26+ эффектами для fun контента в соцсетях', url: 'https://pika.art/', type: 'ai-media', categories: ['video', 'smm'] },
    { id: 109, name: 'Neural Frames', description: 'Аудио-реактивная музыка. Анализирует аудио — создаёт видео с синхронизацией битов', url: 'https://www.neuralframes.com/', type: 'ai-media', categories: ['video'] },
    { id: 110, name: 'DALL-E', description: 'AI генерация от OpenAI. Мощная модель для создания изображений из текста', url: 'https://openai.com/dall-e', type: 'ai-media', categories: ['graphic', 'content', 'branding'] },
    
    // БРЕНДИНГ
    { id: 111, name: 'Logggos.club', description: 'База 1000+ современных логотипов. Сортировка по индустрии, цвету для быстрого бенчмаркинга', url: 'https://www.logggos.club/browse', type: 'inspiration', categories: ['branding'], featured: true },
    { id: 112, name: 'LogoIpsum', description: '185 бесплатных placeholder-логотипов. Free SVG/PNG в 15+ стилях для быстрых mockups', url: 'https://logoipsum.com/', type: 'inspiration', categories: ['branding', 'web'] },
    { id: 113, name: 'BrandingWebsite', description: 'Куратор премиум-брендинга. Ежедневные хайлайты — Project/Agency/Palette of the Day', url: 'https://www.brandingwebsite.com/', type: 'inspiration', categories: ['branding'] },
    { id: 114, name: 'TypographicPosters', description: 'Референс типографических постеров. Curated коллекция с 2008 года для плакатного дизайна', url: 'https://www.typographicposters.com/', type: 'inspiration', categories: ['graphic', 'branding'] },
    { id: 115, name: 'Rebrand.gallery', description: 'Галерея топ-ребрендов. Curated лучшие новые design systems, visual identity и rebrand videos', url: 'https://www.rebrand.gallery/', type: 'inspiration', categories: ['branding'], featured: true },
    { id: 116, name: 'VisualJournal.it', description: 'Кураторский блог брендинга. Finest проекты branding, editorial от Alessandro Scarpellini', url: 'https://visualjournal.it/', type: 'inspiration', categories: ['graphic', 'branding'] },
    { id: 117, name: 'LogoSystem', description: 'Крупнейшая библиотека логотипов. Biggest library (50+ new) sorted по типам и цветам', url: 'https://logosystem.co/', type: 'inspiration', categories: ['branding'] },
    { id: 118, name: 'Same.Energy', description: 'Визуальный поисковик CC-изображений. Visual search engine для royalty-free контента', url: 'https://same.energy/', type: 'stocks', categories: ['graphic', 'branding'] },
  ];

  // Фильтрация ресурсов
  const filteredResources = useMemo(() => {
    return resources.filter(resource => {
      const matchesCategory = selectedCategory === 'all' || resource.categories.includes(selectedCategory);
      const matchesType = selectedType === 'all' || resource.type === selectedType;
      
      return matchesCategory && matchesType;
    });
  }, [selectedCategory, selectedType]);

  return (
    <div className={`min-h-screen ${theme.bg} transition-colors duration-500`}>
      {/* Переключатель языков */}
      <div className="fixed top-4 right-4 md:top-6 md:right-6 z-50 flex gap-0.5 md:gap-1 bg-slate-800/80 backdrop-blur-xl rounded-lg md:rounded-xl p-0.5 md:p-1 border border-amber-900/20">
        <button
          onClick={() => setLanguage('ru')}
          className={`px-2 md:px-3 py-1.5 md:py-2 rounded-md md:rounded-lg font-medium transition-all text-xs md:text-sm ${
            language === 'ru'
              ? 'bg-[#000981] text-white shadow-lg'
              : 'text-amber-200/70 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          🇷🇺
        </button>
        <button
          onClick={() => setLanguage('en')}
          className={`px-2 md:px-3 py-1.5 md:py-2 rounded-md md:rounded-lg font-medium transition-all text-xs md:text-sm ${
            language === 'en'
              ? 'bg-[#000981] text-white shadow-lg'
              : 'text-amber-200/70 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          🇬🇧
        </button>
        <button
          onClick={() => setLanguage('ua')}
          className={`px-2 md:px-3 py-1.5 md:py-2 rounded-md md:rounded-lg font-medium transition-all text-xs md:text-sm ${
            language === 'ua'
              ? 'bg-[#000981] text-white shadow-lg'
              : 'text-amber-200/70 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          🇺🇦
        </button>
      </div>

      {/* Декоративный фон */}
      <div className="fixed inset-0 opacity-20">
        <div className={`absolute top-20 left-10 w-48 h-48 md:w-72 md:h-72 ${theme.orbs[0]} rounded-full mix-blend-multiply filter blur-3xl animate-pulse`}></div>
        <div className={`absolute top-40 right-10 w-48 h-48 md:w-72 md:h-72 ${theme.orbs[1]} rounded-full mix-blend-multiply filter blur-3xl animate-pulse`} style={{ animationDelay: '1s' }}></div>
        <div className={`absolute bottom-20 left-1/2 w-48 h-48 md:w-72 md:h-72 ${theme.orbs[2]} rounded-full mix-blend-multiply filter blur-3xl animate-pulse`} style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Контент */}
      <div className="relative z-10">
        {/* Хедер */}
        <header className="pt-12 md:pt-16 pb-8 md:pb-12 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center space-y-4 md:space-y-6 animate-fade-in">
              <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r ${theme.titleGradient} mb-3 md:mb-4`} style={{ fontFamily: 'system-ui, -apple-system, sans-serif', letterSpacing: '-0.03em' }}>
                {t.title}
              </h1>
              <p className={`text-base sm:text-lg md:text-xl lg:text-2xl ${theme.textSecondary} max-w-3xl mx-auto font-light px-4`}>
                {t.subtitle}
              </p>
              <div className={`flex items-center justify-center gap-2 md:gap-3 text-xs md:text-sm ${theme.textSecondary}`}>
                <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
                <span>{resources.length} {t.resourcesCount}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Категории */}
        <section className="px-4 md:px-6 mb-8 md:mb-12">
          <div className="max-w-7xl mx-auto">
            <h2 className={`text-xl md:text-2xl font-bold ${theme.text} mb-4 md:mb-6 flex items-center gap-2 md:gap-3`}>
              <Layout className="w-5 h-5 md:w-6 md:h-6" />
              {t.professions}
            </h2>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {categories.map((category, index) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`
                    px-3 py-2 md:px-6 md:py-3 rounded-lg md:rounded-xl text-sm md:text-base font-semibold transition-all transform hover:scale-105 flex items-center gap-1.5 md:gap-2
                    ${selectedCategory === category.id
                      ? `${theme.gradient} text-white shadow-lg`
                      : `${theme.categoryBg} backdrop-blur-sm ${theme.text} border ${theme.categoryBorder} hover:bg-slate-700/70 hover:border-[#000981]`
                    }
                  `}
                  style={{ 
                    animationDelay: `${index * 50}ms`,
                    animation: 'slideInUp 0.5s ease-out forwards',
                    opacity: 0
                  }}
                >
                  <span className="text-base md:text-xl">{category.icon}</span>
                  <span>{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Типы ресурсов */}
        <section className="px-4 md:px-6 mb-8 md:mb-12">
          <div className="max-w-7xl mx-auto">
            <h2 className={`text-xl md:text-2xl font-bold ${theme.text} mb-4 md:mb-6 flex items-center gap-2 md:gap-3`}>
              <Zap className="w-5 h-5 md:w-6 md:h-6" />
              {t.resourceTypes}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 md:gap-3">
              {resourceTypes.map((type, index) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`
                    px-2 py-2.5 md:px-4 md:py-3 rounded-lg md:rounded-xl font-medium transition-all hover:scale-105 flex flex-col items-center gap-1.5 md:gap-2 text-center
                    ${selectedType === type.id
                      ? `${theme.gradient} text-white shadow-lg`
                      : `${theme.categoryBg} backdrop-blur-sm ${theme.text} border ${theme.categoryBorder} hover:bg-slate-700/70 hover:border-[#000981]`
                    }
                  `}
                  style={{ 
                    animationDelay: `${index * 30}ms`,
                    animation: 'fadeIn 0.5s ease-out forwards',
                    opacity: 0
                  }}
                >
                  <span className="text-xl md:text-2xl">{type.icon}</span>
                  <span className="text-[10px] md:text-xs leading-tight">{type.name}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Ресурсы */}
        <section className="px-4 md:px-6 pb-12 md:pb-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {filteredResources.map((resource, index) => (
                <a
                  key={resource.id}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative bg-gradient-to-br ${theme.cardBg} backdrop-blur-xl border ${theme.cardBorder} rounded-xl md:rounded-2xl p-4 md:p-6 ${theme.cardHover} transition-all duration-300 hover:shadow-2xl hover:-translate-y-1`}
                  style={{ 
                    animationDelay: `${index * 50}ms`,
                    animation: 'fadeInUp 0.6s ease-out forwards',
                    opacity: 0
                  }}
                >
                  {resource.featured && (
                    <div className="absolute -top-2 -right-2 md:-top-3 md:-right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-[10px] md:text-xs font-bold px-2 py-0.5 md:px-3 md:py-1 rounded-full shadow-lg flex items-center gap-1">
                      <Sparkles className="w-2.5 h-2.5 md:w-3 md:h-3" />
                      <span>TOP</span>
                    </div>
                  )}
                  
                  <div className="flex items-start justify-between mb-3 md:mb-4">
                    <div className="flex-1">
                      <h3 className={`text-base md:text-xl font-bold ${theme.text} group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${theme.titleGradient} transition-all mb-1.5 md:mb-2`}>
                        {resource.name}
                      </h3>
                      <p className={`${theme.textSecondary} text-xs md:text-sm leading-relaxed`}>
                        {getDescription(resource)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">
                    {resource.categories.map(catId => {
                      const cat = categories.find(c => c.id === catId);
                      return cat ? (
                        <span key={catId} className={`text-[10px] md:text-xs px-1.5 md:px-2 py-0.5 md:py-1 rounded-md ${theme.categoryBg} ${theme.textSecondary} border ${theme.categoryBorder}`}>
                          {cat.icon} {cat.name}
                        </span>
                      ) : null;
                    })}
                  </div>

                  <div className="flex items-center justify-between text-xs md:text-sm">
                    <span className={`px-2 py-1 md:px-3 md:py-1 rounded-lg font-medium text-[10px] md:text-xs ${
                      resourceTypes.find(t => t.id === resource.type)?.id === resource.type
                        ? `${theme.gradient} text-white`
                        : `${theme.categoryBg} ${theme.textSecondary}`
                    }`}>
                      {resourceTypes.find(t => t.id === resource.type)?.icon} {resourceTypes.find(t => t.id === resource.type)?.name}
                    </span>
                    <span className={`${theme.accent} ${theme.accentHover} transition-all`}>
                      <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#000981]/10 hover:bg-[#000981] flex items-center justify-center transition-all group-hover:scale-110">
                        <ArrowUpRight className="w-3.5 h-3.5 md:w-4 md:h-4 group-hover:text-white" />
                      </div>
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {filteredResources.length === 0 && (
              <div className="text-center py-12 md:py-20 px-4">
                <div className="text-4xl md:text-6xl mb-3 md:mb-4">🔍</div>
                <h3 className={`text-lg md:text-2xl font-bold ${theme.text} mb-1.5 md:mb-2`}>Ничего не найдено</h3>
                <p className={`${theme.textSecondary} text-sm md:text-base`}>Попробуйте изменить фильтры</p>
              </div>
            )}
          </div>
        </section>

        {/* Футер */}
        <footer className={`border-t ${theme.cardBorder} py-6 md:py-8 px-4 md:px-6`}>
          <div className={`max-w-7xl mx-auto text-center ${theme.textSecondary} text-xs md:text-sm`}>
            <p>{t.footer} ✨</p>
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default MPHub;