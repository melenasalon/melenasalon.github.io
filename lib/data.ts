export const studio = {
  name: "Студия красоты МЕлена",
  tagline: "Студия красоты",
  description:
    "Косметология, перманентный макияж и пирсинг в камерной студии Елены. Бережный уход, сертифицированные препараты и личное сопровождение мастера с 10-летним опытом.",
  footerDescription:
    "Косметология, перманентный макияж и пирсинг в Омске и Калачинске. Бережный уход от мастера с десятилетним опытом.",
  phone: "+7 950 217-79-71",
  phoneHref: "tel:+79502177971",
};

export const locations = [
  {
    city: "Омск",
    address: "г. Омск, улица Молодова, 12/1, второй этаж, кабинет 23",
    short: "Молодова, 12/1",
    mapUrl:
      "https://yandex.ru/maps/?text=%D0%B3.%20%D0%9E%D0%BC%D1%81%D0%BA%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%9C%D0%BE%D0%BB%D0%BE%D0%B4%D0%BE%D0%B2%D0%B0%2C%2012%2F1%2C%20%D0%B2%D1%82%D0%BE%D1%80%D0%BE%D0%B9%20%D1%8D%D1%82%D0%B0%D0%B6%2C%20%D0%BA%D0%B0%D0%B1%D0%B8%D0%BD%D0%B5%D1%82%2023",
  },
  {
    city: "Калачинск",
    address: "г. Калачинск, улица Калачинская, 33, цокольный этаж",
    short: "Калачинская, 33",
    mapUrl:
      "https://yandex.ru/maps/?text=%D0%B3.%20%D0%9A%D0%B0%D0%BB%D0%B0%D1%87%D0%B8%D0%BD%D1%81%D0%BA%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%9A%D0%B0%D0%BB%D0%B0%D1%87%D0%B8%D0%BD%D1%81%D0%BA%D0%B0%D1%8F%2C%2033%2C%20%D1%86%D0%BE%D0%BA%D0%BE%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D1%8D%D1%82%D0%B0%D0%B6",
  },
] as const;

export const navItems = [
  { label: "О мастере", href: "#master" },
  { label: "Награды", href: "#awards" },
  { label: "Направления и услуги", href: "#services" },
  { label: "Работы", href: "#gallery" },
  { label: "Отзывы", href: "#reviews" },
  { label: "Контакты", href: "#contacts" },
];


export const master = {
  name: "Елена Миненкова",
  role: "Мастер студии · косметолог, специалист по перманентному макияжу",
  experience: "более 10 лет",
  intro:
    "Меня зовут Елена, и в своей студии я принимаю гостей лично — от первой консультации до финального результата. За 10+ лет работы я поняла, что лучший эффект даёт искреннее внимание к человеку, поэтому каждую процедуру провожу сама.",
  quote:
    "Мне важно, чтобы вы уходили с ощущением заботы, а не просто с процедурой. Поэтому я всегда начинаю с разговора о ваших желаниях и особенностях.",
  approach: [
    {
      icon: "sparkles",
      title: "Индивидуальный подход",
      description:
        "Я подбираю процедуру и уход с учётом особенностей кожи, образа и ваших пожеланий.",
    },
    {
      icon: "leaf",
      title: "Премиальные проверенные материалы",
      description:
        "Я использую только профессиональные препараты премиального класса с проверенным качеством.",
    },
    {
      icon: "shield",
      title: "Соблюдение медицинских норм",
      description:
        "Стерильность, безопасность и аккуратность — основа каждой процедуры в студии.",
    },
  ],
} as const;

export const advantages = [
  {
    icon: "leaf",
    title: "Премиальные проверенные материалы",
    description:
      "Работаю только на профессиональных препаратах премиального класса.",
  },
  {
    icon: "heart",
    title: "Индивидуальный подход",
    description: "Подбираю процедуру под ваши особенности, образ и пожелания.",
  },
  {
    icon: "award",
    title: "Стаж мастера более 10 лет",
    description: "Опыт, точность и аккуратность в каждой детали.",
  },
] as const;

export const directions = [
  {
    icon: "syringe",
    name: "Косметология",
    services: [
      { name: "Увеличение губ", price: "от 12 000 ₽" },
      { name: "Увлажнение", price: "от 5 000 ₽" },
      { name: "Ботулинотерапия", price: "от 200 ₽ за единицу" },
      { name: "Мезотерапия", price: "от 1 000 ₽" },
      { name: "Липолитики", price: "от 2 500 ₽" },
      { name: "Биоревитализация", price: "от 4 000 ₽" },
      { name: "Чистка лица", price: "от 3 000 ₽" },
      { name: "Пилинг", price: "от 1 500 ₽" },
      { name: "Удаление папиллом", price: "от 100 ₽" },
    ],
  },
  {
    icon: "palette",
    name: "Перманентный макияж",
    services: [
      { name: "Брови пудра", price: "7 000 ₽" },
      { name: "Губы акварель", price: "7 000 ₽" },
      { name: "Межресничка", price: "4 000 ₽" },
      { name: "Стрелка растушёвкой", price: "6 500 ₽" },
      { name: "Классическая стрелка", price: "6 000 ₽" },
      { name: "Удаление бровей лазер-ремувером", price: "2 000 ₽" },
      { name: "Удаление тату", price: "от 2 000 ₽" },
    ],
  },
  {
    icon: "gem",
    name: "Пирсинг",
    services: [{ name: "Пирсинг", price: "от 1 500 ₽" }],
  },
  {
    icon: "ear",
    name: "Прокол ушей",
    services: [{ name: "Прокол ушей", price: "2 000 ₽" }],
  },
] as const;

export const awards = {
  eyebrow: "Награды и достижения",
  title: "Награды и сертификаты",
  description:
    "Мой опыт и качество работы отмечены на профессиональном чемпионате, а квалификация подтверждена дипломами и сертификатами о повышении квалификации.",
  items: [
    {
      icon: "medal",
      year: "2025",
      title: "II место — чемпионат Light Touch",
      category: "Перманентный макияж",
      description:
        "Призёр профессионального чемпионата в номинации «Веки. Мастер» (Омск, 13–14 сентября 2025).",
    },
    {
      icon: "badge",
      year: "2025",
      title: "Квалификация «Косметолог-инъекционист» (256 ч.)",
      category: "Косметология",
      description:
        "Сертификат об окончании полного курса «Косметолог от А до Я» в Школе Оксаны Давыдовой.",
    },
    {
      icon: "syringe",
      year: "2025",
      title: "Контурная пластика и мезотерапия",
      category: "Косметология",
      description:
        "Интенсивный курс Международной школы эстетической косметологии «Kseniya Dav».",
    },
    {
      icon: "award",
      year: "2023",
      title: "Мастер-класс «Невесомая тень» (Bodrenkova Academy PMU)",
      category: "Перманентный макияж",
      description:
        "Повышение квалификации у спикера международных конференций и судьи чемпионатов Татьяны Бодренковой.",
    },
  ],
  certificates: [
    {
      src: "assets/certificates/cosmetologist-diploma-256h.jpg",
      title:
        "Сертификат «Косметолог от А до Я» (косметолог-инъекционист, 256 часов)",
      alt: "Сертификат «Косметолог от А до Я», 256 часов — Школа Оксаны Давыдовой",
      issuer: "Школа Оксаны Давыдовой",
      year: "2025",
      category: "Косметология",
      width: 1280,
      height: 927,
    },
    {
      src: "assets/certificates/botulinum-toxin-anatomy.jpg",
      title: "Сертификат «Анатомия и инъекции ботулинического токсина»",
      alt: "Сертификат «Анатомия и инъекции ботулинического токсина» — Международная школа эстетической косметологии «Kseniya Dav»",
      issuer: "Международная школа эстетической косметологии «Kseniya Dav»",
      year: "2025",
      category: "Косметология",
      width: 1280,
      height: 906,
    },
    {
      src: "assets/certificates/contour-plasty-mesotherapy.jpg",
      title:
        "Сертификат «Контурная пластика. Мезотерапия в терапевтической косметологии и эстетической медицине»",
      alt: "Сертификат «Контурная пластика. Мезотерапия» — Международная школа эстетической косметологии «Kseniya Dav»",
      issuer: "Международная школа эстетической косметологии «Kseniya Dav»",
      year: "2025",
      category: "Косметология",
      width: 1280,
      height: 913,
    },
    {
      src: "assets/certificates/fractional-mesotherapy.jpg",
      title:
        "Сертификат «Фракционная мезотерапия лица. Безынъекционная мезороллерная терапия»",
      alt: "Сертификат «Фракционная и безынъекционная мезотерапия» — Школа Оксаны Давыдовой",
      issuer: "Школа Оксаны Давыдовой",
      year: "2024",
      category: "Косметология",
      width: 956,
      height: 1280,
    },
    {
      src: "assets/certificates/peel-correction-course.jpg",
      title:
        "Диплом «Применение пилингов для коррекции инволюционных изменений кожи»",
      alt: "Диплом «Применение пилингов для коррекции инволюционных изменений кожи» — Школа Оксаны Давыдовой",
      issuer: "Школа Оксаны Давыдовой",
      year: "2024",
      category: "Косметология",
      width: 960,
      height: 1280,
    },
    {
      src: "assets/certificates/cosmetologist-esthetist-56h.jpg",
      title: "Сертификат «Косметолог-эстетист», 56 часов",
      alt: "Сертификат «Косметолог-эстетист», 56 часов — Школа Оксаны Давыдовой",
      issuer: "Школа Оксаны Давыдовой",
      year: "2024",
      category: "Косметология",
      width: 1280,
      height: 916,
    },
    {
      src: "assets/certificates/carbon-peeling-tattoo-removal.jpg",
      title: "Карбоновый пилинг и лазерное удаление тату",
      issuer: "Учебный центр МЕДИС",
      year: "2025",
      category: "Косметология",
      width: 1280,
      height: 960,
    },
    {
      src: "assets/certificates/brash-pdrn-seminar.jpg",
      title: "BRASH PDRN и синергия нитевых методик",
      issuer: "BRASH SYSTEM",
      year: "2026",
      category: "Косметология",
      width: 904,
      height: 1280,
    },
    {
      src: "assets/certificates/brow-arrow-shadow-masterclass.jpg",
      title: "Стрелка с растушёвкой «Невесомая тень»",
      issuer: "Bodrenkova Academy PMU",
      year: "2023",
      category: "Перманентный макияж",
      width: 960,
      height: 1280,
    },
    {
      src: "assets/certificates/lips-watercolor-technique.jpg",
      title: "Сертификат «Акварельная техника зоны губ» (базовый курс)",
      alt: "Сертификат «Акварельная техника зоны губ», базовый курс студии перманентного макияжа — Bodrenkova Academy PMU",
      issuer: "Bodrenkova Academy PMU",
      year: "2023",
      category: "Перманентный макияж",
      width: 960,
      height: 1280,
    },
    {
      src: "assets/certificates/interlash-space-technique.jpg",
      title:
        "Сертификат «Заполнение межресничного пространства зоны век» (базовый курс)",
      alt: "Сертификат «Заполнение межресничного пространства зоны век», базовый курс студии перманентного макияжа — Bodrenkova Academy PMU",
      issuer: "Bodrenkova Academy PMU",
      year: "2023",
      category: "Перманентный макияж",
      width: 960,
      height: 1280,
    },
    {
      src: "assets/certificates/brow-powder-technique.jpg",
      title: "Пудровое напыление бровей",
      issuer: "Bodrenkova Academy PMU",
      year: "2023",
      category: "Перманентный макияж",
      width: 960,
      height: 1280,
    },
    {
      src: "assets/certificates/mini-tattoo-course.jpg",
      title: "Сертификат «Mini tattoo»",
      alt: "Сертификат «Mini tattoo» — Gryaznova Oksana PMU • Tattoo • Studio • School, 18 октября 2024",
      issuer: "Gryaznova Oksana PMU • Tattoo • Studio • School",
      year: "2024",
      category: "Перманентный макияж",
      width: 960,
      height: 1280,
    },
    {
      src: "assets/certificates/face-company-masterclass.jpg",
      title: "Мастер-класс FACE COMPANY",
      issuer: "FACE COMPANY, Новосибирск",
      year: "2024",
      category: "Перманентный макияж",
      width: 960,
      height: 1280,
    },
    {
      src: "assets/certificates/light-touch-brows-1st-place.jpg",
      title: "I место — «Брови мастер»",
      issuer: "Championship Light Touch, Омск",
      year: "2025",
      category: "Награды",
      width: 1280,
      height: 970,
    },
    {
      src: "assets/certificates/light-touch-eyelids-2nd-place.jpg",
      title: "Диплом II места — «Веки мастер»",
      alt: "Диплом II места в номинации «Веки мастер» — Championship Light Touch, Омск, 13–14 сентября 2025",
      issuer: "Championship Light Touch, Омск",
      year: "2025",
      category: "Награды",
      width: 960,
      height: 1280,
    },
    {
      src: "assets/certificates/crystallook-lips-3rd-place.jpg",
      title: "III место — «ПМ Губ», юниор",
      alt: "Диплом победителя III места в номинации «ПМ Губ», категория «Юниор» — VI ежегодный международный чемпионат Crystallook, Омск, 2023",
      issuer: "VI ежегодный международный чемпионат Crystallook, Омск",
      year: "2023",
      category: "Награды",
      width: 960,
      height: 1280,
    },
    {
      src: "assets/certificates/siberia-cup-participant.jpg",
      title: "Диплом участника — «Кубок Сибири»",
      alt: "Диплом участника онлайн-чемпионата по перманентному макияжу «Кубок Сибири» — Championship Light Touch, 1–10 апреля 2025",
      issuer: "Championship Light Touch",
      year: "2025",
      category: "Награды",
      width: 1280,
      height: 945,
    },
    {
      src: "assets/certificates/light-touch-conference-2025.jpg",
      title: "Участник конференции Light Touch",
      issuer: "Championship Light Touch, Омск",
      year: "2025",
      category: "Награды",
      width: 1280,
      height: 938,
    },
  ],
  note: "Оригиналы наград и сертификатов можно посмотреть в студии.",
} as const;

export const giftCertificates = {
  eyebrow: "Подарочные сертификаты",
  title: "Подарите заботу и красоту",
  description:
    "Подарочные сертификаты студии уже в наличии — тёплый способ порадовать близкого человека уходом от мастера с более чем десятилетним опытом.",
  availability: "Сертификаты есть в наличии",
  note: "Номинал и процедуру подберу вместе с вами — просто свяжитесь со мной удобным способом.",
  points: [
    "В наличии прямо сейчас",
    "На любую процедуру или сумму",
    "Праздничная упаковка",
  ],
} as const;

export const galleryCategories = [
  { id: "all", name: "Все работы", icon: "layout-grid" },
  { id: "cosmetology", name: "Косметология", icon: "syringe" },
  { id: "permanent-makeup", name: "Перманентный макияж", icon: "palette" },
  { id: "piercing", name: "Пирсинг", icon: "gem" },
  { id: "ear-piercing", name: "Прокол ушей", icon: "ear" },
] as const;

export const galleryWorks = [
  {
    id: "brows-correction",
    title: "Ботулинотерапия межбровка",
    category: "cosmetology",
    image: "assets/gallery/works/brows-correction.jpg",
    alt: "Результат ботулинотерапии области между бровями до и после",
  },
  {
    id: "lips-botox",
    title: "Ботулинотерапия губ",
    category: "cosmetology",
    image: "assets/gallery/works/lips-botox.jpg",
    alt: "Результат ботулинотерапии области губ до и после",
  },
  {
    id: "lips-augmentation",
    title: "Увеличение губ",
    category: "cosmetology",
    image: "assets/gallery/works/lips-augmentation.jpg",
    alt: "Результат увеличения губ до и после",
  },
  {
    id: "lips-augmentation-result",
    title: "Естественный объём губ",
    category: "cosmetology",
    image: "assets/gallery/works/lips-augmentation-result.jpg",
    alt: "Естественный объём губ после процедуры до и после",
  },
  {
    id: "eyelids-permanent-makeup",
    title: "Перманентный макияж век",
    category: "permanent-makeup",
    image: "assets/gallery/works/eyelids-permanent-makeup.jpg",
    alt: "Крупный план глаз после перманентного макияжа век",
  },
  {
    id: "lashes-lamination",
    title: "Перманентный макияж век",
    category: "permanent-makeup",
    image: "assets/gallery/works/lashes-lamination.jpg",
    alt: "Результат перманентного макияжа век с эффектом выразительного взгляда",
  },
  {
    id: "lips-permanent-makeup",
    title: "Перманентный макияж губ",
    category: "permanent-makeup",
    image: "assets/gallery/works/lips-permanent-makeup.jpg",
    alt: "Результат перманентного макияжа губ до и после",
  },
  {
    id: "brows-permanent-makeup",
    title: "Перманентный макияж бровей",
    category: "permanent-makeup",
    image: "assets/gallery/works/brows-permanent-makeup.jpg",
    alt: "Крупный план брови после перманентного макияжа",
  },
  {
    id: "brows-permanent-result",
    title: "Брови после перманентного макияжа",
    category: "permanent-makeup",
    image: "assets/gallery/works/brows-permanent-result.jpg",
    alt: "Крупный план лица с аккуратно оформленными бровями",
  },
  {
    id: "brows-shape-correction",
    title: "Брови пудра",
    category: "permanent-makeup",
    image: "assets/gallery/works/brows-shape-correction.jpg",
    alt: "Крупный план брови после перманентного макияжа в технике пудра",
  },
  {
    id: "scalp-mesotherapy",
    title: "Мезотерапия кожи головы",
    category: "cosmetology",
    image: "assets/gallery/works/scalp-mesotherapy.jpg",
    alt: "Кожа головы до и после курса мезотерапии",
  },
  {
    id: "lashes-extensions",
    title: "Межресничка",
    category: "permanent-makeup",
    image: "assets/gallery/works/lashes-extensions.jpg",
    alt: "Выразительный взгляд после перманентного макияжа межреснички",
  },
  {
    id: "lips-augmentation-before-after",
    title: "Увеличение губ до и после",
    category: "cosmetology",
    image: "assets/gallery/works/lips-augmentation-before-after.jpg",
    alt: "Губы до и после увеличения филлером",
  },
  {
    id: "lips-augmentation-natural",
    title: "Естественный объём губ",
    category: "cosmetology",
    image: "assets/gallery/works/lips-augmentation-natural.jpg",
    alt: "Губы до и после процедуры с естественным результатом",
  },
  {
    id: "lips-contour-correction",
    title: "Контурная коррекция губ",
    category: "cosmetology",
    image: "assets/gallery/works/lips-contour-correction.jpg",
    alt: "Область губ и подбородка до и после контурной коррекции",
  },
  {
    id: "lips-watercolor",
    title: "Перманентный макияж губ акварель",
    category: "permanent-makeup",
    image: "assets/gallery/works/lips-watercolor.jpg",
    alt: "Губы до и после перманентного макияжа в технике акварель",
  },
  {
    id: "lips-permanent-result",
    title: "Перманентный макияж губ",
    category: "permanent-makeup",
    image: "assets/gallery/works/lips-permanent-result.jpg",
    alt: "Губы до и после перманентного макияжа",
  },
  {
    id: "lips-permanent-three-steps",
    title: "Насыщенный цвет губ",
    category: "permanent-makeup",
    image: "assets/gallery/works/lips-permanent-three-steps.jpg",
    alt: "Этапы перманентного макияжа губ с насыщенным оттенком",
  },
  {
    id: "eyelids-permanent-before-after",
    title: "Перманентный макияж век",
    category: "permanent-makeup",
    image: "assets/gallery/works/eyelids-permanent-before-after.jpg",
    alt: "Веки до и после перманентного макияжа межреснички",
  },
  {
    id: "eyeliner-smudged",
    title: "Стрелка растушёвкой",
    category: "permanent-makeup",
    image: "assets/gallery/works/eyeliner-smudged.jpg",
    alt: "Крупный план глаза после перманентной стрелки растушёвкой",
  },
  {
    id: "eyeliner-classic",
    title: "Классическая стрелка",
    category: "permanent-makeup",
    image: "assets/gallery/works/eyeliner-classic.jpg",
    alt: "Крупный план глаза после классической перманентной стрелки",
  },
  {
    id: "forehead-botox",
    title: "Ботулинотерапия лба",
    category: "cosmetology",
    image: "assets/gallery/works/forehead-botox.jpg",
    alt: "Лоб до и после ботулинотерапии",
  },
  {
    id: "papilloma-removal",
    title: "Удаление папиллом",
    category: "cosmetology",
    image: "assets/gallery/works/papilloma-removal.jpg",
    alt: "Шея до и после удаления папиллом",
  },
  {
    id: "pigmentation-removal",
    title: "Биоревитализация",
    category: "cosmetology",
    image: "assets/gallery/works/pigmentation-removal.jpg",
    alt: "Область шеи и декольте до и после биоревитализации",
  },
  {
    id: "hands-rejuvenation",
    title: "Омоложение кожи рук",
    category: "cosmetology",
    image: "assets/gallery/works/hands-rejuvenation.jpg",
    alt: "Кожа рук до и после омолаживающей процедуры",
  },
  {
    id: "neck-venus-rings",
    title: "Коррекция колец Венеры",
    category: "cosmetology",
    image: "assets/gallery/works/neck-venus-rings.jpg",
    alt: "Шея до и после коррекции возрастных изменений",
  },
  {
    id: "tongue-piercing",
    title: "Пирсинг языка",
    category: "piercing",
    image: "assets/gallery/works/tongue-piercing.jpg",
    alt: "Пирсинг языка с металлическим украшением",
  },
  {
    id: "ear-piercing-industrial",
    title: "Пирсинг уха индастриал",
    category: "ear-piercing",
    image: "assets/gallery/works/ear-piercing-industrial.jpg",
    alt: "Пирсинг уха в стиле индастриал",
  },
] as const;

export const reviews = [
  {
    id: "review-1",
    name: "Анна",
    rating: 5,
    service: "Увеличение губ",
    date: "Ноябрь 2026",
    text: "Делала губы первый раз, очень боялась «утиного» эффекта. Елена сразу успокоила, показала, сколько препарата лучше взять под мою форму. Отёк сошёл буквально за пару дней, губы получились мягкие и свои, даже муж не сразу понял, что именно изменилось, просто сказал, что я посвежела)) Спасибо огромное!",
  },
  {
    id: "review-2",
    name: "Мария",
    rating: 5,
    service: "Ботулинотерапия",
    date: "Ноябрь 2026",
    text: "Приходила убирать межбровку и лоб. Переживала, что лицо станет как маска, но мимика осталась живой, просто ушла эта вечная хмурость. Всё прошло быстро, рука у мастера лёгкая, синячков не осталось.",
  },
  {
    id: "review-3",
    name: "Екатерина",
    rating: 5,
    service: "Биоревитализация",
    date: "Октябрь 2026",
    text: "После курса биоревитализации кожа прям ожила, ушла сухость и стянутость. Очень понравилось, что Елена не навязывает лишнего — сразу честно сказала, сколько процедур понадобится именно мне. Обязательно приду ещё.",
  },
  {
    id: "review-4",
    name: "Ольга",
    rating: 5,
    service: "Пилинг и чистка лица",
    date: "Сентябрь 2026",
    text: "Очень деликатная чистка, без боли и красного лица на три дня. Елена каждое своё действие комментировала и расписала домашний уход. Поры заметно чище, кожа гладкая и светится.",
  },
  {
    id: "review-5",
    name: "Дарья",
    rating: 5,
    service: "Перманентный макияж бровей",
    date: "Сентябрь 2026",
    text: "Долго решалась на пудровые брови, но зря тянула. Сначала долго отрисовывали эскиз, пока обе не остались довольны формой. Зажило всё аккуратно, без корочек, утром теперь экономия 15 минут на сборах!",
  },
  {
    id: "review-6",
    name: "Ирина",
    rating: 5,
    service: "Перманентный макияж губ",
    date: "Август 2026",
    text: "Делала акварельные губы, хотелось просто вернуть свой природный розовый цвет. Оттенок подобрали идеально — смотрится как лёгкий тинт, очень нежно. Спасибо за терпение и подробные рекомендации по уходу.",
  },
  {
    id: "review-7",
    name: "Наталья",
    rating: 5,
    service: "Перманентный макияж век (межресничка)",
    date: "Июль 2026",
    text: "Делала межресничку — глаз сразу стал выразительнее, а ресницы кажутся гуще, при этом никакого лишнего макияжа не видно. Было совсем не больно, я даже чуть не уснула на кушетке)",
  },
  {
    id: "review-8",
    name: "Виктория",
    rating: 5,
    service: "Удаление татуажа",
    date: "Июль 2026",
    text: "Пришла исправлять старый неудачный татуаж, который ушёл в серый цвет. Елена сразу предупредила, что за один раз такое не уходит, расписали план. После двух сеансов пигмент уже заметно посветлел, кожа восстанавливается спокойно.",
  },
  {
    id: "review-9",
    name: "Алина",
    rating: 5,
    service: "Пирсинг",
    date: "Июнь 2026",
    text: "Прокалывала хрящ уха. Всё максимально стерильно, инструменты вскрывали при мне. Было больше страшно, чем больно — сам прокол занял секунду. Заживает отлично, спасибо!",
  },
  {
    id: "review-10",
    name: "Светлана",
    rating: 5,
    service: "Прокол ушей",
    date: "Май 2026",
    text: "Приводила дочку прокалывать ушки. Очень переживали, но Елена так спокойно с ней поговорила и всё сделала настолько быстро и аккуратно, что ребёнок даже не успел испугаться. Вышли довольные с серёжками)",
  },
] as const;

export const workingHours = [
  { days: "Будни", time: "10:00–19:00" },
  { days: "Суббота", time: "10:00–15:00" },
  { days: "Воскресенье", time: "Выходной" },
] as const;

export const socialLinks = [
  {
    label: "Telegram",
    href: "https://t.me/+79502177971",
    handle: "Написать в Telegram",
  },
  {
    label: "MAX",
    href: "https://max.ru/+79502177971",
    handle: "Написать в MAX",
  },
] as const;

export const serviceCategories = [
  {
    id: "hair",
    icon: "scissors",
    name: "Парикмахерские услуги",
    services: [
      { name: "Женская стрижка", price: 3500, duration: "60 мин" },
      { name: "Мужская стрижка", price: 2800, duration: "45 мин" },
      { name: "Укладка и уход", price: 3200, duration: "45 мин" },
      { name: "Детская стрижка", price: 2000, duration: "30 мин" },
      { name: "Вечерняя причёска", price: 4500, duration: "90 мин" },
    ],
  },
  {
    id: "coloring",
    icon: "palette",
    name: "Окрашивание",
    services: [
      { name: "Окрашивание в один тон", price: 5500, duration: "90 мин" },
      { name: "Балаяж", price: 8900, duration: "180 мин" },
      { name: "Мелирование", price: 7500, duration: "150 мин" },
      { name: "Тонирование", price: 3800, duration: "60 мин" },
      { name: "Уход после окрашивания", price: 2500, duration: "30 мин" },
    ],
  },
  {
    id: "nails",
    icon: "hand",
    name: "Маникюр и педикюр",
    services: [
      { name: "Маникюр с покрытием", price: 2900, duration: "90 мин" },
      { name: "Аппаратный маникюр", price: 2200, duration: "60 мин" },
      { name: "Педикюр с покрытием", price: 3500, duration: "90 мин" },
      { name: "Снятие покрытия", price: 700, duration: "30 мин" },
      { name: "Укрепление ногтей", price: 1500, duration: "45 мин" },
    ],
  },
  {
    id: "face",
    icon: "flower",
    name: "Уход за лицом",
    services: [
      { name: "Экспресс-уход «Сияние»", price: 3500, duration: "45 мин" },
      { name: "Чистка лица", price: 5200, duration: "90 мин" },
      { name: "Массаж лица", price: 3800, duration: "60 мин" },
      { name: "Пилинг", price: 4200, duration: "60 мин" },
      { name: "Увлажняющая маска", price: 2000, duration: "30 мин" },
    ],
  },
  {
    id: "brows",
    icon: "eye",
    name: "Брови и ресницы",
    services: [
      { name: "Коррекция бровей", price: 1400, duration: "30 мин" },
      { name: "Окрашивание бровей", price: 1800, duration: "45 мин" },
      { name: "Ламинирование бровей", price: 2600, duration: "60 мин" },
    ],
  },
] as const;

export function formatPrice(price: number) {
  return `${new Intl.NumberFormat("ru-RU").format(price)} ₽`;
}
