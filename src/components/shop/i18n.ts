export type Language = 'uz' | 'en' | 'tr' | 'ru' | 'es'

type UiText = {
  home: string
  products: string
  cart: string
  about: string
  heroTitle: string
  heroDesc: string
  shopNow: string
  viewAll: string
  allProductsTitle: string
  cartTitle: string
  add: string
  remove: string
  increase: string
  decrease: string
  clearCart: string
  emptyCart: string
  subtotal: string
  language: string
  theme: string
  search: string
  promos: string
  discover: string
  quickFilter: string
  goShopping: string
  checkout: string
  checkoutSuccess: string
  paymentTitle: string
  paymentDesc: string
  payByCard: string
  payByCash: string
  close: string
  done: string
  courier: string
  pickupNote: string
  promoOneTitle: string
  promoOneDesc: string
  promoTwoTitle: string
  promoTwoDesc: string
  promoThreeTitle: string
  promoThreeDesc: string
  categoryAll: string
  categoryPhone: string
  categoryMac: string
  categoryTablet: string
  categoryWatch: string
  categoryAudio: string
  mapPhone: string
  mapNotebook: string
  mapHeadphones: string
  homeExtraTitle: string
  homeExtraDesc: string
}

export const uiText: Record<Language, UiText> = {
  uz: {
    home: 'Bosh sahifa',
    products: 'Mahsulotlar',
    cart: 'Savat',
    about: 'Biz haqimizda',
    heroTitle: 'Apple uchun zamonaviy premium store',
    heroDesc:
      "Ko'p sahifali, premium dizaynli website. Home'da mahsulotlar turadi, View All bosilganda 50 ta Apple product chiqadi.",
    shopNow: 'Hozir olish',
    viewAll: 'Hamma productlarni ko‘rish',
    allProductsTitle: 'Barcha Apple Productlar (50 ta)',
    cartTitle: 'Savat',
    add: 'Savatga qo‘shish',
    remove: 'O‘chirish',
    increase: 'Ko‘paytirish',
    decrease: 'Kamaytirish',
    clearCart: 'Savatni tozalash',
    emptyCart: 'Savat hozircha bo‘sh',
    subtotal: 'Jami',
    language: 'Til',
    theme: 'Mavzu',
    search: 'Product qidirish...',
    promos: 'Reklama bloklari',
    discover: 'Yangi kolleksiyani ko‘rish',
    quickFilter: 'Tez filter',
    goShopping: 'Sotib olish',
    checkout: 'Zakaz qilish',
    checkoutSuccess: 'To‘lov muvaffaqiyatli to‘landi.',
    paymentTitle: 'To‘lov turini tanlang',
    paymentDesc: 'Iltimos, qulay to‘lov usulini tanlang.',
    payByCard: 'Karta',
    payByCash: 'Naqd',
    close: 'Yopish',
    done: 'Tushunarli',
    courier: 'Dastavkachi: Usmon Nurmuhamedov',
    pickupNote: 'Zakazchi borib tanlagan mahsulotini yechib oladi.',
    promoOneTitle: 'iPhone Week',
    promoOneDesc: 'iPhone modellari uchun maxsus chegirma va bonuslar.',
    promoTwoTitle: 'Mac Performance',
    promoTwoDesc: 'MacBook seriyasida tezlik va samaradorlik birga.',
    promoThreeTitle: 'Apple Audio',
    promoThreeDesc: 'AirPods va Beats bilan premium audio tajriba.',
    categoryAll: 'Barchasi',
    categoryPhone: 'Telefon',
    categoryMac: 'Notebook',
    categoryTablet: 'Planshet',
    categoryWatch: 'Soat',
    categoryAudio: 'Naushnik',
    mapPhone: 'Telefon',
    mapNotebook: 'Notebook',
    mapHeadphones: 'Naushnik',
    homeExtraTitle: 'Nega bizning store boshqacha?',
    homeExtraDesc: 'Tez qidiruv, qulay savat va modern dizayn bitta joyda.',
  },
  en: {
    home: 'Home',
    products: 'Products',
    cart: 'Cart',
    about: 'About',
    heroTitle: 'Modern premium Apple store',
    heroDesc:
      'A multi-page premium website. Products stay on Home, and View All opens 50 Apple products.',
    shopNow: 'Buy now',
    viewAll: 'View all products',
    allProductsTitle: 'All Apple Products (50)',
    cartTitle: 'Cart',
    add: 'Add to cart',
    remove: 'Remove',
    increase: 'Increase',
    decrease: 'Decrease',
    clearCart: 'Clear cart',
    emptyCart: 'Your cart is empty',
    subtotal: 'Subtotal',
    language: 'Language',
    theme: 'Theme',
    search: 'Search products...',
    promos: 'Promo blocks',
    discover: 'Discover new collection',
    quickFilter: 'Quick filter',
    goShopping: 'Start shopping',
    checkout: 'Place order',
    checkoutSuccess: 'Payment successful.',
    paymentTitle: 'Select payment method',
    paymentDesc: 'Please choose how you want to pay.',
    payByCard: 'Card',
    payByCash: 'Cash',
    close: 'Close',
    done: 'Done',
    courier: 'Courier: Usmon Nurmuhamedov',
    pickupNote: 'Customer can collect the selected product after order.',
    promoOneTitle: 'iPhone Week',
    promoOneDesc: 'Special discounts and bonuses for iPhone lineup.',
    promoTwoTitle: 'Mac Performance',
    promoTwoDesc: 'High speed and battery efficiency for Mac users.',
    promoThreeTitle: 'Apple Audio',
    promoThreeDesc: 'Premium sound with AirPods and Beats devices.',
    categoryAll: 'All',
    categoryPhone: 'Phone',
    categoryMac: 'Notebook',
    categoryTablet: 'Tablet',
    categoryWatch: 'Watch',
    categoryAudio: 'Headphones',
    mapPhone: 'Phone',
    mapNotebook: 'Notebook',
    mapHeadphones: 'Headphones',
    homeExtraTitle: 'Why this store is better?',
    homeExtraDesc: 'Fast search, smart cart, and modern layout in one flow.',
  },
  tr: {
    home: 'Ana Sayfa',
    products: 'Ürünler',
    cart: 'Sepet',
    about: 'Hakkında',
    heroTitle: 'Modern premium Apple mağazası',
    heroDesc: 'Çok sayfalı premium website. Home ürünleri gösterir, View All 50 Apple ürünü açar.',
    shopNow: 'Hemen al',
    viewAll: 'Tüm ürünleri gör',
    allProductsTitle: 'Tüm Apple Ürünleri (50)',
    cartTitle: 'Sepet',
    add: 'Sepete ekle',
    remove: 'Sil',
    increase: 'Arttır',
    decrease: 'Azalt',
    clearCart: 'Sepeti temizle',
    emptyCart: 'Sepet boş',
    subtotal: 'Toplam',
    language: 'Dil',
    theme: 'Tema',
    search: 'Ürün ara...',
    promos: 'Reklam blokları',
    discover: 'Yeni koleksiyonu gör',
    quickFilter: 'Hızlı filtre',
    goShopping: 'Alışverişe başla',
    checkout: 'Sipariş ver',
    checkoutSuccess: 'Ödeme başarıyla tamamlandı.',
    paymentTitle: 'Ödeme türünü seçin',
    paymentDesc: 'Lütfen ödeme yöntemini seçin.',
    payByCard: 'Kart',
    payByCash: 'Nakit',
    close: 'Kapat',
    done: 'Tamam',
    courier: 'Kurye: Usmon Nurmuhamedov',
    pickupNote: 'Müşteri siparişten sonra ürünü teslim alır.',
    promoOneTitle: 'iPhone Haftası',
    promoOneDesc: 'iPhone serisi için özel indirimler ve bonuslar.',
    promoTwoTitle: 'Mac Performans',
    promoTwoDesc: 'MacBook serisinde yüksek hız ve verim.',
    promoThreeTitle: 'Apple Audio',
    promoThreeDesc: 'AirPods ve Beats ile premium ses deneyimi.',
    categoryAll: 'Hepsi',
    categoryPhone: 'Telefon',
    categoryMac: 'Notebook',
    categoryTablet: 'Tablet',
    categoryWatch: 'Saat',
    categoryAudio: 'Kulaklık',
    mapPhone: 'Telefon',
    mapNotebook: 'Notebook',
    mapHeadphones: 'Kulaklık',
    homeExtraTitle: 'Neden bu mağaza farklı?',
    homeExtraDesc: 'Hızlı arama, akıllı sepet ve modern tasarım tek yerde.',
  },
  ru: {
    home: 'Главная',
    products: 'Товары',
    cart: 'Корзина',
    about: 'О нас',
    heroTitle: 'Современный премиум Apple store',
    heroDesc: 'Многостраничный сайт. На главной есть товары, а View All открывает 50 Apple товаров.',
    shopNow: 'Купить сейчас',
    viewAll: 'Смотреть все товары',
    allProductsTitle: 'Все Apple товары (50)',
    cartTitle: 'Корзина',
    add: 'Добавить в корзину',
    remove: 'Удалить',
    increase: 'Увеличить',
    decrease: 'Уменьшить',
    clearCart: 'Очистить корзину',
    emptyCart: 'Корзина пока пуста',
    subtotal: 'Итого',
    language: 'Язык',
    theme: 'Тема',
    search: 'Поиск товара...',
    promos: 'Рекламные блоки',
    discover: 'Смотреть коллекцию',
    quickFilter: 'Быстрый фильтр',
    goShopping: 'Перейти к покупкам',
    checkout: 'Оформить заказ',
    checkoutSuccess: 'Оплата успешно проведена.',
    paymentTitle: 'Выберите способ оплаты',
    paymentDesc: 'Пожалуйста, выберите удобный способ оплаты.',
    payByCard: 'Карта',
    payByCash: 'Наличные',
    close: 'Закрыть',
    done: 'Готово',
    courier: 'Доставщик: Usmon Nurmuhamedov',
    pickupNote: 'Заказчик забирает выбранный товар после оформления.',
    promoOneTitle: 'Неделя iPhone',
    promoOneDesc: 'Специальные скидки и бонусы для линейки iPhone.',
    promoTwoTitle: 'Mac Производительность',
    promoTwoDesc: 'Высокая скорость и автономность для Mac.',
    promoThreeTitle: 'Apple Audio',
    promoThreeDesc: 'Премиальный звук с AirPods и Beats.',
    categoryAll: 'Все',
    categoryPhone: 'Телефон',
    categoryMac: 'Ноутбук',
    categoryTablet: 'Планшет',
    categoryWatch: 'Часы',
    categoryAudio: 'Наушники',
    mapPhone: 'Телефон',
    mapNotebook: 'Ноутбук',
    mapHeadphones: 'Наушники',
    homeExtraTitle: 'Почему этот store лучше?',
    homeExtraDesc: 'Быстрый поиск, удобная корзина и современный дизайн.',
  },
  es: {
    home: 'Inicio',
    products: 'Productos',
    cart: 'Carrito',
    about: 'Sobre nosotros',
    heroTitle: 'Apple store premium moderno',
    heroDesc: 'Sitio premium de varias páginas. Home muestra productos y View All abre 50 productos Apple.',
    shopNow: 'Comprar',
    viewAll: 'Ver todos',
    allProductsTitle: 'Todos los productos Apple (50)',
    cartTitle: 'Carrito',
    add: 'Agregar',
    remove: 'Eliminar',
    increase: 'Aumentar',
    decrease: 'Disminuir',
    clearCart: 'Vaciar carrito',
    emptyCart: 'El carrito está vacío',
    subtotal: 'Subtotal',
    language: 'Idioma',
    theme: 'Tema',
    search: 'Buscar productos...',
    promos: 'Bloques promocionales',
    discover: 'Descubrir colección',
    quickFilter: 'Filtro rápido',
    goShopping: 'Ir a comprar',
    checkout: 'Hacer pedido',
    checkoutSuccess: 'Pago completado con éxito.',
    paymentTitle: 'Selecciona método de pago',
    paymentDesc: 'Elige cómo deseas pagar.',
    payByCard: 'Tarjeta',
    payByCash: 'Efectivo',
    close: 'Cerrar',
    done: 'Listo',
    courier: 'Repartidor: Usmon Nurmuhamedov',
    pickupNote: 'El cliente recoge el producto elegido después del pedido.',
    promoOneTitle: 'Semana iPhone',
    promoOneDesc: 'Descuentos y bonos especiales para la línea iPhone.',
    promoTwoTitle: 'Mac Rendimiento',
    promoTwoDesc: 'Alta velocidad y gran batería para usuarios Mac.',
    promoThreeTitle: 'Apple Audio',
    promoThreeDesc: 'Sonido premium con AirPods y Beats.',
    categoryAll: 'Todos',
    categoryPhone: 'Teléfono',
    categoryMac: 'Notebook',
    categoryTablet: 'Tablet',
    categoryWatch: 'Reloj',
    categoryAudio: 'Auriculares',
    mapPhone: 'Teléfono',
    mapNotebook: 'Notebook',
    mapHeadphones: 'Auriculares',
    homeExtraTitle: '¿Por qué esta tienda es mejor?',
    homeExtraDesc: 'Búsqueda rápida, carrito inteligente y diseño moderno.',
  },
}
