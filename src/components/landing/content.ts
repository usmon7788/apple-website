export type LanguageCode = 'uz' | 'en' | 'tr' | 'ru' | 'es'
export type ThemeMode = 'light' | 'dark'

type LandingCopy = {
  languageName: string
  nav: {
    about: string
    gallery: string
    features: string
    faq: string
    products: string
    buyNow: string
    language: string
    theme: string
    themeLight: string
    themeDark: string
    cart: string
  }
  hero: {
    badge: string
    title: string
    subtitle: string
    description: string
    primaryAction: string
    secondaryAction: string
  }
  about: {
    kicker: string
    title: string
    cards: Array<{ title: string; desc: string }>
  }
  gallery: {
    kicker: string
    title: string
  }
  features: {
    kicker: string
    title: string
    description: string
    items: Array<{ title: string; desc: string }>
  }
  stats: Array<{ value: string; label: string }>
  products: {
    kicker: string
    title: string
    description: string
    showProducts: string
    hideProducts: string
    view: string
    add: string
    selected: string
  }
  faq: {
    kicker: string
    title: string
    items: Array<{ q: string; a: string }>
  }
  cta: {
    kicker: string
    title: string
    description: string
    primaryAction: string
    secondaryAction: string
  }
  footer: {
    rights: string
    tagline: string
  }
}

export const copyByLanguage: Record<LanguageCode, LandingCopy> = {
  uz: {
    languageName: "O'zbek",
    nav: {
      about: 'About',
      gallery: 'Gallery',
      features: 'Features',
      faq: 'FAQ',
      products: 'Products',
      buyNow: 'Buy Now',
      language: 'Til',
      theme: 'Theme',
      themeLight: 'Light',
      themeDark: 'Dark',
      cart: 'Savat',
    },
    hero: {
      badge: 'Premium Apple Store',
      title: 'Qora va oq uslubdagi',
      subtitle: 'iPhone dizaynli website',
      description:
        'Uzun, zamonaviy, tez ishlaydigan va toliq responsive landing page. Rasmlar toliq yuklanadi va barcha tugmalar ishlaydi.',
      primaryAction: 'Mahsulotlarni ochish',
      secondaryAction: 'Galereyani korish',
    },
    about: {
      kicker: 'Nega Biz',
      title: 'Apple uchun professional platforma',
      cards: [
        { title: 'Original', desc: 'Faqat original Apple qurilmalari va aksessuarlar.' },
        { title: 'Tez Yetkazish', desc: 'Buyurtmalarni qisqa vaqt ichida yetkazamiz.' },
        { title: 'Kuchli Support', desc: '24/7 mijozlarga yordam xizmati mavjud.' },
      ],
    },
    gallery: {
      kicker: 'Galereya',
      title: 'Hamma rasm toliq va chiroyli ko rinishda',
    },
    features: {
      kicker: 'Funksiyalar',
      title: "Website ga qoshilgan kuchli imkoniyatlar",
      description: '5 ta til, dark/light mode, buy-now dan products ochilishi va ishlaydigan tugmalar.',
      items: [
        { title: '5 ta Til', desc: 'Bir klik bilan tilni almashtirish mumkin.' },
        { title: 'Dark va Light', desc: 'Qora-oq premium iPhone uslubida mavzu almashadi.' },
        { title: 'Smart Product List', desc: 'Buy Now bosilganda barcha product lar chiqadi.' },
        { title: 'Interactive Buttons', desc: 'Asosiy tugmalar sectionlarga olib boradi va ishlaydi.' },
      ],
    },
    stats: [
      { value: '15K+', label: 'Mamnun mijozlar' },
      { value: '120+', label: 'Apple modellari' },
      { value: '4.9/5', label: 'Orta reyting' },
      { value: '24/7', label: 'Support markazi' },
    ],
    products: {
      kicker: 'Products',
      title: 'Barcha mahsulotlar',
      description: 'Buy Now bosilganda shu section ochiladi. Har bir kartadagi tugmalar ham ishlaydi.',
      showProducts: 'Barcha productlarni korsatish',
      hideProducts: 'Productlarni yopish',
      view: 'Korish',
      add: 'Savatga qoshish',
      selected: 'Tanlangan model',
    },
    faq: {
      kicker: 'FAQ',
      title: 'Kop soraladigan savollar',
      items: [
        {
          q: 'Rasmlar toliq chiqadimi?',
          a: 'Ha. Rasm bloklari responsive va object-cover bilan sozlangan.',
        },
        {
          q: 'Dark mode ishlaydimi?',
          a: 'Ha. Navbar dagi toggle bilan dark/light mode almashadi.',
        },
        {
          q: 'Buy Now nima qiladi?',
          a: 'Buy Now bosilganda Products section ochiladi va sahifa osha joyga scroll qiladi.',
        },
      ],
    },
    cta: {
      kicker: 'Boshlash',
      title: 'Bugun Apple website ni ishga tushiring',
      description: 'Start tugmasi productlarni ochadi, Contact esa pastki qismga olib boradi.',
      primaryAction: 'Start',
      secondaryAction: 'Contact',
    },
    footer: {
      rights: '2026 APPLAURA. Barcha huquqlar himoyalangan.',
      tagline: 'Qora-oq premium uslub, tezlik va conversion uchun.',
    },
  },
  en: {
    languageName: 'English',
    nav: {
      about: 'About',
      gallery: 'Gallery',
      features: 'Features',
      faq: 'FAQ',
      products: 'Products',
      buyNow: 'Buy Now',
      language: 'Language',
      theme: 'Theme',
      themeLight: 'Light',
      themeDark: 'Dark',
      cart: 'Cart',
    },
    hero: {
      badge: 'Premium Apple Store',
      title: 'Black and white',
      subtitle: 'iPhone inspired website',
      description:
        'A long, modern, fully responsive landing page. Images load cleanly and every important button is functional.',
      primaryAction: 'Open products',
      secondaryAction: 'View gallery',
    },
    about: {
      kicker: 'Why Us',
      title: 'A professional Apple platform',
      cards: [
        { title: 'Original Devices', desc: 'Only original Apple devices and accessories.' },
        { title: 'Fast Shipping', desc: 'Quick delivery with reliable logistics.' },
        { title: '24/7 Support', desc: 'Always-on support team for customer help.' },
      ],
    },
    gallery: {
      kicker: 'Gallery',
      title: 'All visuals are sharp and responsive',
    },
    features: {
      kicker: 'Features',
      title: 'Powerful upgrades added to the website',
      description: '5 languages, dark/light mode, buy-now product reveal, and working buttons.',
      items: [
        { title: '5 Languages', desc: 'Switch the full page language in one click.' },
        { title: 'Dark and Light', desc: 'Premium iPhone-like monochrome mode switching.' },
        { title: 'Smart Product List', desc: 'All product cards appear after clicking Buy Now.' },
        { title: 'Interactive Buttons', desc: 'Main CTAs now scroll and trigger clear actions.' },
      ],
    },
    stats: [
      { value: '15K+', label: 'Happy clients' },
      { value: '120+', label: 'Apple models' },
      { value: '4.9/5', label: 'Average rating' },
      { value: '24/7', label: 'Support center' },
    ],
    products: {
      kicker: 'Products',
      title: 'All products',
      description: 'This section opens from Buy Now. Product card buttons are also active.',
      showProducts: 'Show all products',
      hideProducts: 'Hide products',
      view: 'View',
      add: 'Add to cart',
      selected: 'Selected model',
    },
    faq: {
      kicker: 'FAQ',
      title: 'Frequently asked questions',
      items: [
        { q: 'Do all images render fully?', a: 'Yes. Cards use responsive layouts and object-cover.' },
        { q: 'Is dark mode functional?', a: 'Yes. Use the navbar toggle to switch dark and light mode.' },
        { q: 'What does Buy Now do?', a: 'It opens the Products section and scrolls to it.' },
      ],
    },
    cta: {
      kicker: 'Start',
      title: 'Launch your Apple website today',
      description: 'Start opens products. Contact scrolls to the page footer.',
      primaryAction: 'Start now',
      secondaryAction: 'Contact',
    },
    footer: {
      rights: '2026 APPLAURA. All rights reserved.',
      tagline: 'Built for monochrome premium style, speed, and conversion.',
    },
  },
  tr: {
    languageName: 'Turkce',
    nav: {
      about: 'Hakkinda',
      gallery: 'Galeri',
      features: 'Ozellikler',
      faq: 'SSS',
      products: 'Urunler',
      buyNow: 'Simdi Al',
      language: 'Dil',
      theme: 'Tema',
      themeLight: 'Acik',
      themeDark: 'Koyu',
      cart: 'Sepet',
    },
    hero: {
      badge: 'Premium Apple Store',
      title: 'Siyah beyaz',
      subtitle: 'iPhone tarzinda website',
      description: 'Uzun, modern ve responsive landing page. Tum gorseller net, tum onemli butonlar aktif.',
      primaryAction: 'Urunleri ac',
      secondaryAction: 'Galeriyi gor',
    },
    about: {
      kicker: 'Neden Biz',
      title: 'Apple icin profesyonel platform',
      cards: [
        { title: 'Orijinal', desc: 'Sadece orijinal Apple urunleri ve aksesuarlar.' },
        { title: 'Hizli Teslimat', desc: 'Guvenilir ve hizli teslimat hizmeti.' },
        { title: '7/24 Destek', desc: 'Musteri ekibi her zaman yardima hazir.' },
      ],
    },
    gallery: { kicker: 'Galeri', title: 'Tum gorseller responsive ve temiz gorunur' },
    features: {
      kicker: 'Ozellikler',
      title: 'Website icin guclu yenilikler',
      description: '5 dil, dark/light mode, buy-now ile urun acma ve calisan butonlar.',
      items: [
        { title: '5 Dil', desc: 'Tek tikla tum metinleri farkli dillere cevirir.' },
        { title: 'Dark ve Light', desc: 'iPhone ilhamli monokrom tema gecisi.' },
        { title: 'Akilli Urun Listesi', desc: 'Buy Now tiklandiginda tum urun kartlari acilir.' },
        { title: 'Etkilesimli Butonlar', desc: 'CTA butonlari sectionlara scroll yapar.' },
      ],
    },
    stats: [
      { value: '15K+', label: 'Mutlu musteri' },
      { value: '120+', label: 'Apple modeli' },
      { value: '4.9/5', label: 'Ortalama puan' },
      { value: '24/7', label: 'Destek merkezi' },
    ],
    products: {
      kicker: 'Urunler',
      title: 'Tum urunler',
      description: 'Bu bolum Buy Now ile acilir. Kart butonlari da aktif.',
      showProducts: 'Tum urunleri goster',
      hideProducts: 'Urunleri gizle',
      view: 'Incele',
      add: 'Sepete ekle',
      selected: 'Secilen model',
    },
    faq: {
      kicker: 'SSS',
      title: 'Sik sorulan sorular',
      items: [
        { q: 'Gorseller tam gorunuyor mu?', a: 'Evet. Kartlar responsive ve object-cover kullanir.' },
        { q: 'Dark mode calisiyor mu?', a: 'Evet. Navbar toggle ile tema degisir.' },
        { q: 'Buy Now ne yapiyor?', a: 'Urunler bolumunu acar ve o bolume kaydirir.' },
      ],
    },
    cta: {
      kicker: 'Basla',
      title: 'Apple website projeni bugun baslat',
      description: 'Start urunleri acar. Contact sayfa sonuna kaydirir.',
      primaryAction: 'Hemen basla',
      secondaryAction: 'Iletisim',
    },
    footer: {
      rights: '2026 APPLAURA. Tum haklari saklidir.',
      tagline: 'Monokrom premium stil, hiz ve donusum icin tasarlandi.',
    },
  },
  ru: {
    languageName: 'Russkiy',
    nav: {
      about: 'O nas',
      gallery: 'Galereya',
      features: 'Funktsii',
      faq: 'FAQ',
      products: 'Tovary',
      buyNow: 'Kupit',
      language: 'Yazyk',
      theme: 'Tema',
      themeLight: 'Svetlaya',
      themeDark: 'Temnaya',
      cart: 'Korzina',
    },
    hero: {
      badge: 'Premium Apple Store',
      title: 'Chernobelyy',
      subtitle: 'sait v stile iPhone',
      description: 'Dlinnyy sovremennyy responsive landing. Kartinki polnostyu vidny, knopki rabotayut.',
      primaryAction: 'Otkryt tovary',
      secondaryAction: 'Smotret galereyu',
    },
    about: {
      kicker: 'Pochemu my',
      title: 'Professionalnaya platforma dlya Apple',
      cards: [
        { title: 'Original', desc: 'Tolko originalnye ustroystva i aksessuary Apple.' },
        { title: 'Bystraya dostavka', desc: 'Nadezhnaya i bystraya logistika.' },
        { title: 'Podderzhka 24/7', desc: 'Komanda podderzhki na svyazi postoyanno.' },
      ],
    },
    gallery: { kicker: 'Galereya', title: 'Vse izobrazheniya adaptyvny i chistye' },
    features: {
      kicker: 'Funktsii',
      title: 'Klyuchevye obnovleniya na saite',
      description: '5 yazykov, dark/light mode, otkrytie tovarov po Buy Now i rabochie knopki.',
      items: [
        { title: '5 yazykov', desc: 'Pereklyuchenie teksta po odnomu kliku.' },
        { title: 'Dark i Light', desc: 'Monokhromnyy premium stil v dukhe iPhone.' },
        { title: 'Smart spisok tovarov', desc: 'Posle Buy Now pokazhutsya vse kartochki.' },
        { title: 'Interaktivnye knopki', desc: 'CTA knopki vedut po sektsiyam i vypolnyayut deystviya.' },
      ],
    },
    stats: [
      { value: '15K+', label: 'Dovolnykh klientov' },
      { value: '120+', label: 'Modeley Apple' },
      { value: '4.9/5', label: 'Sredniy reyting' },
      { value: '24/7', label: 'Tsentr podderzhki' },
    ],
    products: {
      kicker: 'Tovary',
      title: 'Vse tovary',
      description: 'Sektsiya otkryvaetsya po Buy Now. Knopki v kartochkakh aktivny.',
      showProducts: 'Pokazat vse tovary',
      hideProducts: 'Skryt tovary',
      view: 'Smotret',
      add: 'V korzinu',
      selected: 'Vybrannaya model',
    },
    faq: {
      kicker: 'FAQ',
      title: 'Chasto zadavaemye voprosy',
      items: [
        { q: 'Kartinki pokazyvayutsya polnostyu?', a: 'Da. Layout adaptyvnyy, ispolzuetsya object-cover.' },
        { q: 'Dark mode rabotaet?', a: 'Da. Toggle v navbar menyaet temu.' },
        { q: 'Chto delaet Buy Now?', a: 'Otkryvaet sektsiyu tovarov i skrollit k ney.' },
      ],
    },
    cta: {
      kicker: 'Start',
      title: 'Zapustite Apple website uzhe segodnya',
      description: 'Knopka Start otkryvaet tovary. Contact vedet k nizhnemu bloku.',
      primaryAction: 'Nachat',
      secondaryAction: 'Kontakt',
    },
    footer: {
      rights: '2026 APPLAURA. Vse prava zashchishcheny.',
      tagline: 'Monokhromnyy premium stil, skorost i konversiya.',
    },
  },
  es: {
    languageName: 'Espanol',
    nav: {
      about: 'Nosotros',
      gallery: 'Galeria',
      features: 'Funciones',
      faq: 'FAQ',
      products: 'Productos',
      buyNow: 'Comprar',
      language: 'Idioma',
      theme: 'Tema',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      cart: 'Carrito',
    },
    hero: {
      badge: 'Premium Apple Store',
      title: 'Diseno blanco y negro',
      subtitle: 'inspirado en iPhone',
      description: 'Landing page larga, moderna y responsive. Imagenes nitidas y botones importantes activos.',
      primaryAction: 'Abrir productos',
      secondaryAction: 'Ver galeria',
    },
    about: {
      kicker: 'Por que nosotros',
      title: 'Plataforma profesional para Apple',
      cards: [
        { title: 'Original', desc: 'Solo productos y accesorios Apple originales.' },
        { title: 'Entrega rapida', desc: 'Logistica confiable y tiempos cortos.' },
        { title: 'Soporte 24/7', desc: 'Equipo de ayuda disponible todo el tiempo.' },
      ],
    },
    gallery: { kicker: 'Galeria', title: 'Todas las imagenes se ven bien en cualquier pantalla' },
    features: {
      kicker: 'Funciones',
      title: 'Mejoras clave agregadas al sitio',
      description: '5 idiomas, modo dark/light, Buy Now abre productos y botones funcionando.',
      items: [
        { title: '5 idiomas', desc: 'Cambio de idioma completo con un clic.' },
        { title: 'Dark y Light', desc: 'Tema monocromo premium estilo iPhone.' },
        { title: 'Lista inteligente', desc: 'Buy Now muestra todas las tarjetas de producto.' },
        { title: 'Botones activos', desc: 'Los CTA hacen scroll y acciones reales.' },
      ],
    },
    stats: [
      { value: '15K+', label: 'Clientes felices' },
      { value: '120+', label: 'Modelos Apple' },
      { value: '4.9/5', label: 'Calificacion media' },
      { value: '24/7', label: 'Centro de soporte' },
    ],
    products: {
      kicker: 'Productos',
      title: 'Todos los productos',
      description: 'La seccion se abre con Buy Now. Los botones de cada tarjeta tambien funcionan.',
      showProducts: 'Mostrar productos',
      hideProducts: 'Ocultar productos',
      view: 'Ver',
      add: 'Agregar al carrito',
      selected: 'Modelo seleccionado',
    },
    faq: {
      kicker: 'FAQ',
      title: 'Preguntas frecuentes',
      items: [
        { q: 'Las imagenes salen completas?', a: 'Si. El layout es responsive y usa object-cover.' },
        { q: 'Dark mode funciona?', a: 'Si. El toggle del navbar cambia entre dark y light.' },
        { q: 'Que hace Buy Now?', a: 'Abre la seccion de productos y hace scroll hasta ella.' },
      ],
    },
    cta: {
      kicker: 'Inicio',
      title: 'Lanza hoy tu website de Apple',
      description: 'Start abre productos. Contact baja al footer.',
      primaryAction: 'Comenzar',
      secondaryAction: 'Contacto',
    },
    footer: {
      rights: '2026 APPLAURA. Todos los derechos reservados.',
      tagline: 'Disenado para estilo premium monocromo, velocidad y conversion.',
    },
  },
}
