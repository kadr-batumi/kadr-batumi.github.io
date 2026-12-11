const products=[
  {
    "id": "NYFRAME",
    "cat": "photo",
    "name": "Праздничное фото в рамке А4",
    "desc": "Дизайн, печать и рамка",
    "unit": "шт.",
    "tiers": [
      [
        1,
        2000
      ]
    ]
  },
  {
    "id": "PH10",
    "cat": "photo",
    "name": "Фото 10×15",
    "desc": "Печать фотографий",
    "unit": "шт.",
    "tiers": [
      [
        1,
        50
      ],
      [
        50,
        45
      ]
    ],
    "progressive": true
  },
  {
    "id": "PHA4",
    "cat": "photo",
    "name": "Фото А4",
    "desc": "Большой формат",
    "unit": "шт.",
    "tiers": [
      [
        1,
        300
      ],
      [
        10,
        270
      ]
    ],
    "progressive": true
  },
  {
    "id": "POL",
    "cat": "photo",
    "name": "Полароид",
    "desc": "Фото в ретроформате",
    "unit": "шт.",
    "tiers": [
      [
        1,
        200
      ],
      [
        2,
        150
      ]
    ]
  },
  {
    "id": "MINI6",
    "cat": "photo",
    "name": "Мини-фото",
    "desc": "6 снимков 50×50 мм",
    "unit": "комплект",
    "tiers": [
      [
        1,
        250
      ]
    ]
  },
  {
    "id": "STR-CLASSIC",
    "cat": "strips",
    "name": "Classic",
    "desc": "2 полоски по 4 кадра",
    "unit": "комплект",
    "tiers": [
      [
        1,
        200
      ]
    ]
  },
  {
    "id": "STR-MINI",
    "cat": "strips",
    "name": "Mini",
    "desc": "3 полоски по 3 кадра",
    "unit": "комплект",
    "tiers": [
      [
        1,
        250
      ]
    ]
  },
  {
    "id": "DOC-BW1",
    "cat": "docs",
    "name": "Ч/б печать А4",
    "desc": "Односторонняя",
    "unit": "лист",
    "tiers": [
      [
        1,
        30
      ],
      [
        100,
        25
      ]
    ],
    "progressive": true
  },
  {
    "id": "DOC-BW2",
    "cat": "docs",
    "name": "Ч/б печать А4",
    "desc": "Двусторонняя",
    "unit": "лист",
    "tiers": [
      [
        1,
        50
      ],
      [
        100,
        40
      ]
    ],
    "progressive": true
  },
  {
    "id": "DOC-C1",
    "cat": "docs",
    "name": "Цветная печать А4",
    "desc": "Односторонняя",
    "unit": "лист",
    "tiers": [
      [
        1,
        100
      ],
      [
        100,
        80
      ]
    ],
    "progressive": true
  },
  {
    "id": "DOC-C2",
    "cat": "docs",
    "name": "Цветная печать А4",
    "desc": "Двусторонняя",
    "unit": "лист",
    "tiers": [
      [
        1,
        180
      ],
      [
        100,
        140
      ]
    ],
    "progressive": true
  },
  {
    "id": "ST-A4",
    "cat": "stickers",
    "name": "Стикер-лист А4",
    "desc": "Без резки",
    "unit": "лист",
    "tiers": [
      [
        1,
        300
      ],
      [
        5,
        250
      ]
    ]
  },
  {
    "id": "ST-S",
    "cat": "stickers",
    "name": "Стикерпак",
    "desc": "Простая резка",
    "unit": "лист",
    "tiers": [
      [
        1,
        500
      ]
    ]
  },
  {
    "id": "ST-C",
    "cat": "stickers",
    "name": "Стикерпак",
    "desc": "Фигурная резка · простой внешний контур",
    "unit": "лист",
    "tiers": [
      [
        1,
        750
      ]
    ]
  },
  {
    "id": "BUS",
    "cat": "cards",
    "name": "Визитки 90×50 мм",
    "desc": "Матовый картон 300 г/м² · Односторонняя печать",
    "unit": "шт.",
    "businessCard": true,
    "material": "CARD-300",
    "sides": 1,
    "tiers": [
      [
        10,
        1800
      ],
      [
        20,
        2500
      ],
      [
        50,
        3000
      ],
      [
        100,
        3500
      ],
      [
        200,
        6500
      ],
      [
        500,
        14000
      ],
      [
        1000,
        27000
      ]
    ]
  },
  {
    "id": "BUS-MAT-300-2S",
    "cat": "cards",
    "name": "Визитки 90×50 мм",
    "desc": "Матовый картон 300 г/м² · Двусторонняя печать",
    "unit": "шт.",
    "businessCard": true,
    "material": "CARD-300",
    "sides": 2,
    "tiers": [
      [
        10,
        2160
      ],
      [
        20,
        3000
      ],
      [
        50,
        3600
      ],
      [
        100,
        4200
      ],
      [
        200,
        7800
      ],
      [
        500,
        16800
      ],
      [
        1000,
        32400
      ]
    ]
  },
  {
    "id": "BUS-GLS-240-1S",
    "cat": "cards",
    "name": "Визитки 90×50 мм",
    "desc": "Глянцевая фотобумага NARSURN 240 г/м² · Односторонняя печать",
    "unit": "шт.",
    "businessCard": true,
    "material": "A4HEAVY",
    "sides": 1,
    "tiers": [
      [
        10,
        1620
      ],
      [
        20,
        2250
      ],
      [
        50,
        2700
      ],
      [
        100,
        3150
      ],
      [
        200,
        5850
      ],
      [
        500,
        12600
      ],
      [
        1000,
        24300
      ]
    ]
  },
  {
    "id": "BUS-GLS-240-2S",
    "cat": "cards",
    "name": "Визитки 90×50 мм",
    "desc": "Глянцевая фотобумага NARSURN 240 г/м² · Двусторонняя печать",
    "unit": "шт.",
    "businessCard": true,
    "material": "A4HEAVY",
    "sides": 2,
    "tiers": [
      [
        10,
        1944
      ],
      [
        20,
        2700
      ],
      [
        50,
        3240
      ],
      [
        100,
        3780
      ],
      [
        200,
        7020
      ],
      [
        500,
        15120
      ],
      [
        1000,
        29160
      ]
    ]
  },
  {
    "id": "CERT6",
    "cat": "poly",
    "name": "Сертификат / флаер А6",
    "desc": "Печать по макету",
    "unit": "шт.",
    "tiers": [
      [
        1,
        150
      ],
      [
        10,
        100
      ],
      [
        50,
        80
      ]
    ]
  },
  {
    "id": "CERT5",
    "cat": "poly",
    "name": "Сертификат / флаер А5",
    "desc": "Печать по макету",
    "unit": "шт.",
    "tiers": [
      [
        1,
        200
      ],
      [
        10,
        150
      ],
      [
        50,
        130
      ]
    ]
  },
  {
    "id": "CERT4",
    "cat": "poly",
    "name": "Сертификат / флаер А4",
    "desc": "Печать по макету",
    "unit": "шт.",
    "tiers": [
      [
        1,
        250
      ],
      [
        10,
        200
      ],
      [
        50,
        170
      ]
    ]
  },
  {
    "id": "POST6",
    "cat": "poly",
    "name": "Открытка А6",
    "desc": "Индивидуальная печать",
    "unit": "шт.",
    "tiers": [
      [
        1,
        300
      ],
      [
        5,
        200
      ],
      [
        10,
        150
      ]
    ]
  },
  {
    "id": "S0",
    "cat": "DP",
    "name": "Дизайн визитки",
    "desc": "Макет для печати",
    "unit": "проект",
    "tiers": [
      [
        1,
        3000
      ]
    ],
    "request": true
  },
  {
    "id": "S1",
    "cat": "DP",
    "name": "Листовка",
    "desc": "Рекламный макет",
    "unit": "проект",
    "tiers": [
      [
        1,
        5000
      ]
    ],
    "request": true
  },
  {
    "id": "S2",
    "cat": "DP",
    "name": "Меню / прайс-лист",
    "desc": "Оформление ассортимента",
    "unit": "проект",
    "tiers": [
      [
        1,
        10000
      ]
    ],
    "request": true
  },
  {
    "id": "S3",
    "cat": "DP",
    "name": "Подарочный сертификат",
    "desc": "Индивидуальный макет",
    "unit": "проект",
    "tiers": [
      [
        1,
        4000
      ]
    ],
    "request": true
  },
  {
    "id": "S4",
    "cat": "DP",
    "name": "Афиша",
    "desc": "Дизайн для события",
    "unit": "проект",
    "tiers": [
      [
        1,
        8000
      ]
    ],
    "request": true
  },
  {
    "id": "S5",
    "cat": "DP",
    "name": "Стикер / наклейка",
    "desc": "Макет для печати",
    "unit": "проект",
    "tiers": [
      [
        1,
        3000
      ]
    ],
    "request": true
  },
  {
    "id": "S6",
    "cat": "DP",
    "name": "Этикетка",
    "desc": "Дизайн упаковки",
    "unit": "проект",
    "tiers": [
      [
        1,
        8000
      ]
    ],
    "request": true
  },
  {
    "id": "S7",
    "cat": "brand",
    "name": "Логотип",
    "desc": "Знак вашего бренда",
    "unit": "проект",
    "tiers": [
      [
        1,
        20000
      ]
    ],
    "request": true
  },
  {
    "id": "S8",
    "cat": "brand",
    "name": "Мини-айдентика",
    "desc": "Основы фирменного стиля",
    "unit": "проект",
    "tiers": [
      [
        1,
        20000
      ]
    ],
    "request": true
  },
  {
    "id": "S9",
    "cat": "digital",
    "name": "Презентация",
    "desc": "Слайды в едином стиле",
    "unit": "проект",
    "tiers": [
      [
        1,
        15000
      ]
    ],
    "request": true
  },
  {
    "id": "S10",
    "cat": "digital",
    "name": "AI-фотосессия товаров",
    "desc": "Визуализация товаров",
    "unit": "проект",
    "tiers": [
      [
        1,
        12000
      ]
    ],
    "request": true
  },
  {
    "id": "S11",
    "cat": "digital",
    "name": "Баннер / пост",
    "desc": "Макет для рекламы",
    "unit": "проект",
    "tiers": [
      [
        1,
        5000
      ]
    ],
    "request": true
  },
  {
    "id": "S12",
    "cat": "web",
    "name": "Сайт-визитка",
    "desc": "Бизнес на одной странице",
    "unit": "проект",
    "tiers": [
      [
        1,
        25000
      ]
    ],
    "request": true
  },
  {
    "id": "S13",
    "cat": "web",
    "name": "Индивидуальный лендинг",
    "desc": "Страница для продвижения",
    "unit": "проект",
    "tiers": [
      [
        1,
        65000
      ]
    ],
    "request": true
  },
  {
    "id": "S14",
    "cat": "web",
    "name": "Многостраничный сайт",
    "desc": "Сайт с несколькими страницами",
    "unit": "проект",
    "tiers": [
      [
        1,
        120000
      ]
    ],
    "request": true
  },
  {
    "id": "S15",
    "cat": "apps",
    "name": "Веб-сервис / PWA",
    "desc": "Инструмент для ваших задач",
    "unit": "проект",
    "tiers": [
      [
        1,
        150000
      ]
    ],
    "request": true
  },
  {
    "id": "S16",
    "cat": "apps",
    "name": "CRM / система учёта",
    "desc": "Управление бизнесом",
    "unit": "проект",
    "tiers": [
      [
        1,
        240000
      ]
    ],
    "request": true
  },
  {
    "id": "S17",
    "cat": "apps",
    "name": "Прототип и оценка системы",
    "desc": "Проектирование до разработки",
    "unit": "проект",
    "tiers": [
      [
        1,
        25000
      ]
    ],
    "request": true
  },
  {
    "id": "S18",
    "cat": "qr",
    "name": "QR-меню простое",
    "desc": "Меню с редактированием",
    "unit": "проект",
    "tiers": [
      [
        1,
        30000
      ]
    ],
    "request": true
  },
  {
    "id": "S19",
    "cat": "qr",
    "name": "QR-меню расширенное",
    "desc": "Меню с заказами",
    "unit": "проект",
    "tiers": [
      [
        1,
        90000
      ]
    ],
    "request": true
  },
  {
    "id": "S20",
    "cat": "qr",
    "name": "QR-меню PRO",
    "desc": "Заказы и бонусы",
    "unit": "проект",
    "tiers": [
      [
        1,
        200000
      ]
    ],
    "request": true
  },
  {
    "id": "S21",
    "cat": "support",
    "name": "Доработка сайта",
    "desc": "Исправления и улучшения",
    "unit": "проект",
    "tiers": [
      [
        1,
        10000
      ]
    ],
    "request": true
  },
  {
    "id": "S22",
    "cat": "support",
    "name": "Поддержка сайта",
    "desc": "Регулярное обслуживание",
    "unit": "мес.",
    "tiers": [
      [
        1,
        12000
      ]
    ],
    "request": true
  }
];
const groups=[["Печать",[["photo","Фотопечать"],["strips","Фотополоски"],["docs","Документы"],["stickers","Стикеры"],["cards","Визитки"],["poly","Полиграфия"]]],["Дизайн",[["DP","Дизайн для печати"],["brand","Брендинг"],["digital","Цифровой дизайн"]]],["Разработка",[["web","Сайты"],["apps","Приложения и системы"],["qr","QR-меню"],["support","Поддержка"]]]];

const kadrWebOfferActive=(()=>{const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tbilisi',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const get=t=>parts.find(p=>p.type===t).value;const d=get('year')+'-'+get('month')+'-'+get('day');return d>='2026-12-04'&&d<='2026-12-31'})();
if(kadrWebOfferActive)for(const p of products){if(["S12","S13","S14","S18","S19","S20"].includes(p.id)){p.originalTiers=p.tiers.map(t=>t.slice());p.tiers=p.tiers.map(([q,c])=>[q,Math.round(c*.8)]);}}

const kadrLocale=document.documentElement.lang;const kadrProductTranslations={"en":{"Цены на печать, дизайн и сайты в Батуми | КАДР":"Printing, design and website prices in Batumi | KADR","Фотопечать, документы, стикеры, полиграфия, графический дизайн и разработка сайтов в Батуми. Цены и заказ через WhatsApp.":"Photo printing, documents, stickers, business printing, graphic design and websites in Batumi. Prices and orders via WhatsApp.","КАДР":"KADR","Батуми":"Batumi","Каталог услуг КАДР":"KADR service catalog","Основная навигация":"Main navigation","Главная":"Home","Каталог":"Catalog","Социальные сети":"Social media","Корзина":"Cart","Меню":"Menu","Мобильная навигация":"Mobile navigation","Обсудить заказ":"Discuss your order","Фотопечать":"Photo printing","Фото 10×15 и A4, мини-фото и фотополоски.":"10×15 and A4 prints, mini photos and photo strips.","Фото 10×15":"10×15 photo","Печать фотографий":"Photo printing","/ шт.":"/ item","от 50 шт. · 0,45 ₾":"from 50 items · 0.45 ₾","+ В корзину":"+ Add to cart","Фото А4":"A4 photo","Большой формат":"Large format","от 10 шт. · 1,80 ₾":"from 10 items · 1.80 ₾","Полароид":"Polaroid-style photo","Фото в ретроформате":"Retro-style photo","от 2 шт. · 1,50 ₾":"from 2 items · 1.50 ₾","Мини-фото":"Mini photos","6 снимков 50×50 мм":"6 photos, 50×50 mm","/ комплект":"/ set","за комплект":"per set","Праздничное фото в рамке А4":"Festive A4 framed photo","Дизайн, печать и рамка":"Design, print and frame","Готовый подарок":"Ready-made gift","Фотополоски":"Photo strips","Снимки в стиле фотобудки.":"Photo booth-style pictures.","2 полоски по 4 кадра":"2 strips of 4 photos","3 полоски по 3 кадра":"3 strips of 3 photos","Документы":"Documents","От одного листа до большого тиража.":"From one sheet to large print runs.","Ч/б печать А4":"A4 black-and-white printing","Односторонняя":"Single-sided","/ лист":"/ sheet","от 100 лист · 0,25 ₾":"from 100 sheets · 0.25 ₾","Двусторонняя":"Double-sided","от 100 лист · 0,40 ₾":"from 100 sheets · 0.40 ₾","Цветная печать А4":"A4 color printing","от 100 лист · 0,80 ₾":"from 100 sheets · 0.80 ₾","от 100 лист · 1,40 ₾":"from 100 sheets · 1.40 ₾","Стикеры":"Stickers","Наклейки для личных проектов и бизнеса.":"Stickers for personal projects and businesses.","Стикер-лист А4":"A4 sticker sheet","Без резки":"Uncut","от 5 лист · 2,00 ₾":"from 5 sheets · 2.00 ₾","Стикерпак":"Sticker pack","Простая резка":"Simple cutting","за лист":"per sheet","Фигурная резка · простой внешний контур":"Custom cut · simple outer contour","Визитки":"Business cards","Визитки 90×50 мм на глянцевой или матовой бумаге.":"90×50 mm business cards on glossy or matte paper.","Печать по макету":"Printing from supplied artwork","от 100 шт. · 0,40 ₾":"from 100 items · 0.40 ₾","Полиграфия":"Printed materials","Печатные материалы для событий и бизнеса.":"Printed materials for events and businesses.","Сертификат / флаер А6":"A6 certificate / flyer","от 10 шт. · 1,00 ₾":"from 10 items · 1.00 ₾","от 50 шт. · 0,80 ₾":"from 50 items · 0.80 ₾","Сертификат / флаер А5":"A5 certificate / flyer","от 10 шт. · 1,50 ₾":"from 10 items · 1.50 ₾","от 50 шт. · 1,30 ₾":"from 50 items · 1.30 ₾","Сертификат / флаер А4":"A4 certificate / flyer","от 10 шт. · 2,00 ₾":"from 10 items · 2.00 ₾","от 50 шт. · 1,70 ₾":"from 50 items · 1.70 ₾","Открытка А6":"A6 postcard","Индивидуальная печать":"Custom printing","от 5 шт. · 2,00 ₾":"from 5 items · 2.00 ₾","Дизайн для печати":"Print design","Макеты, готовые к печати.":"Print-ready artwork.","Дизайн визитки":"Business card design","Макет для печати":"Print-ready artwork","от 30 ₾":"from 30 ₾","Добавить в заявку":"Add to request","Листовка":"Flyer","Рекламный макет":"Advertising artwork","от 50 ₾":"from 50 ₾","Меню / прайс-лист":"Menu / price list","Оформление ассортимента":"Product range layout","от 100 ₾":"from 100 ₾","Подарочный сертификат":"Gift certificate","Индивидуальный макет":"Custom artwork","от 40 ₾":"from 40 ₾","Афиша":"Poster","Дизайн для события":"Event design","от 80 ₾":"from 80 ₾","Стикер / наклейка":"Sticker design","Этикетка":"Label","Дизайн упаковки":"Packaging design","Брендинг":"Branding","Узнаваемый визуальный стиль.":"A recognizable visual identity.","Логотип":"Logo","Знак вашего бренда":"Your brand mark","от 200 ₾":"from 200 ₾","Мини-айдентика":"Mini brand identity","Основы фирменного стиля":"Brand style essentials","Цифровой дизайн":"Digital design","Визуальные материалы для цифровых каналов.":"Visual materials for digital channels.","Презентация":"Presentation","Слайды в едином стиле":"Consistent slide design","от 150 ₾":"from 150 ₾","AI-фотосессия товаров":"AI product photography","Визуализация товаров":"Product visualization","от 120 ₾":"from 120 ₾","Баннер / пост":"Banner / post","Макет для рекламы":"Advertising design","Сайты":"Websites","Индивидуальная разработка для вашего бизнеса.":"Custom development for your business.","Сайт-визитка":"Business website","Бизнес на одной странице":"Your business on one page","от 250 ₾":"from 250 ₾","Индивидуальный лендинг":"Custom landing page","Страница для продвижения":"Promotional page","от 650 ₾":"from 650 ₾","Многостраничный сайт":"Multi-page website","Сайт с несколькими страницами":"Website with multiple pages","от 1200 ₾":"from 1200 ₾","Приложения и системы":"Apps and systems","Веб-приложения, PWA, CRM и системы учёта.":"Web apps, PWAs, CRM and management systems.","Веб-сервис / PWA":"Web service / PWA","Инструмент для ваших задач":"Tools for your needs","от 1500 ₾":"from 1500 ₾","CRM / система учёта":"CRM / management system","Управление бизнесом":"Business management","от 2400 ₾":"from 2400 ₾","Прототип и оценка системы":"System prototype and estimate","Проектирование до разработки":"Planning before development","QR-меню":"QR menu","Удобное цифровое меню для заведений.":"Convenient digital menus for venues.","QR-меню простое":"Basic QR menu","Меню с редактированием":"Editable menu","от 300 ₾":"from 300 ₾","QR-меню расширенное":"Advanced QR menu","Меню с заказами":"Menu with ordering","от 900 ₾":"from 900 ₾","QR-меню PRO":"QR menu PRO","Заказы и бонусы":"Orders and rewards","от 2000 ₾":"from 2000 ₾","Поддержка":"Support","Обновления и развитие вашего сайта.":"Updates and improvements for your website.","Доработка сайта":"Website improvements","Исправления и улучшения":"Fixes and improvements","Поддержка сайта":"Website maintenance","Регулярное обслуживание":"Regular maintenance","от 120 ₾ / мес.":"from 120 ₾ / month","Для работы каталога и корзины включите JavaScript или ":"Enable JavaScript to use the catalog and cart, or ","напишите нам в WhatsApp":"message us on WhatsApp","Добавлено в корзину":"Added to cart","Посмотреть":"View","С вниманием к деталям.":"With attention to detail.","Услуги":"Services","Печать документов в Батуми":"Document printing in Batumi","Условия оформления и выполнения заказов":"Order terms","Политика конфиденциальности":"Privacy policy","Политика обработки персональных данных":"Personal data policy","Настройки cookies":"Cookie settings","Наверх":"Back to top","✓ В заявке":"✓ Requested","Уменьшить":"Decrease","Увеличить":"Increase","от ":"from ","мес.":"month"," / мес.":" / month","позиция":"item","позиции":"items","позиций":"items","Снег":"Snow","Снег ":"Snow ","Печать":"Printing","Дизайн":"Design","Разработка":"Development","шт.":"item","лист":"sheet","комплект":"set","проект":"project"},"ka":{"Цены на печать, дизайн и сайты в Батуми | КАДР":"ბეჭდვის, დიზაინისა და ვებგვერდების ფასები ბათუმში | KADR","Фотопечать, документы, стикеры, полиграфия, графический дизайн и разработка сайтов в Батуми. Цены и заказ через WhatsApp.":"ფოტოების, დოკუმენტების, სტიკერების ბეჭდვა, პოლიგრაფია, გრაფიკული დიზაინი და ვებგვერდები ბათუმში. ფასები და შეკვეთა WhatsApp-ით.","КАДР":"KADR","Батуми":"ბათუმი","Каталог услуг КАДР":"KADR-ის მომსახურების კატალოგი","Основная навигация":"მთავარი ნავიგაცია","Главная":"მთავარი","Каталог":"კატალოგი","Социальные сети":"სოციალური ქსელები","Корзина":"კალათა","Меню":"მენიუ","Мобильная навигация":"მობილური ნავიგაცია","Обсудить заказ":"შეკვეთის განხილვა","Фотопечать":"ფოტოების ბეჭდვა","Фото 10×15 и A4, мини-фото и фотополоски.":"10×15 და A4 ფოტოები, მინი ფოტოები და ფოტოზოლები.","Фото 10×15":"ფოტო 10×15","Печать фотографий":"ფოტოების ბეჭდვა","/ шт.":"/ ცალი","от 50 шт. · 0,45 ₾":"50 ცალიდან · 0,45 ₾","+ В корзину":"+ კალათაში","Фото А4":"ფოტო A4","Большой формат":"დიდი ფორმატი","от 10 шт. · 1,80 ₾":"10 ცალიდან · 1,80 ₾","Полароид":"პოლაროიდის სტილის ფოტო","Фото в ретроформате":"რეტრო სტილის ფოტო","от 2 шт. · 1,50 ₾":"2 ცალიდან · 1,50 ₾","Мини-фото":"მინი ფოტოები","6 снимков 50×50 мм":"6 ფოტო 50×50 მმ","/ комплект":"/ კომპლექტი","за комплект":"კომპლექტის ფასი","Праздничное фото в рамке А4":"სადღესასწაულო ფოტო A4 ჩარჩოში","Дизайн, печать и рамка":"დიზაინი, ბეჭდვა და ჩარჩო","Готовый подарок":"მზა საჩუქარი","Фотополоски":"ფოტოზოლები","Снимки в стиле фотобудки.":"ფოტოკაბინის სტილის ფოტოები.","2 полоски по 4 кадра":"2 ზოლი 4 კადრით","3 полоски по 3 кадра":"3 ზოლი 3 კადრით","Документы":"დოკუმენტები","От одного листа до большого тиража.":"ერთი ფურცლიდან დიდ ტირაჟამდე.","Ч/б печать А4":"A4 შავ-თეთრი ბეჭდვა","Односторонняя":"ცალმხრივი","/ лист":"/ ფურცელი","от 100 лист · 0,25 ₾":"100 ფურცლიდან · 0,25 ₾","Двусторонняя":"ორმხრივი","от 100 лист · 0,40 ₾":"100 ფურცლიდან · 0,40 ₾","Цветная печать А4":"A4 ფერადი ბეჭდვა","от 100 лист · 0,80 ₾":"100 ფურცლიდან · 0,80 ₾","от 100 лист · 1,40 ₾":"100 ფურცლიდან · 1,40 ₾","Стикеры":"სტიკერები","Наклейки для личных проектов и бизнеса.":"სტიკერები პირადი პროექტებისა და ბიზნესისთვის.","Стикер-лист А4":"A4 სტიკერების ფურცელი","Без резки":"ჭრის გარეშე","от 5 лист · 2,00 ₾":"5 ფურცლიდან · 2,00 ₾","Стикерпак":"სტიკერების ნაკრები","Простая резка":"მარტივი ჭრა","за лист":"ფურცლის ფასი","Фигурная резка · простой внешний контур":"ფიგურული ჭრა · მარტივი გარე კონტური","Визитки":"სავიზიტო ბარათები","Визитки 90×50 мм на глянцевой или матовой бумаге.":"90×50 მმ სავიზიტო ბარათები პრიალა ან მქრქალ ქაღალდზე.","Печать по макету":"ბეჭდვა მზა მაკეტით","от 100 шт. · 0,40 ₾":"100 ცალიდან · 0,40 ₾","Полиграфия":"პოლიგრაფია","Печатные материалы для событий и бизнеса.":"ბეჭდური მასალები ღონისძიებებისა და ბიზნესისთვის.","Сертификат / флаер А6":"A6 სერტიფიკატი / ფლაერი","от 10 шт. · 1,00 ₾":"10 ცალიდან · 1,00 ₾","от 50 шт. · 0,80 ₾":"50 ცალიდან · 0,80 ₾","Сертификат / флаер А5":"A5 სერტიფიკატი / ფლაერი","от 10 шт. · 1,50 ₾":"10 ცალიდან · 1,50 ₾","от 50 шт. · 1,30 ₾":"50 ცალიდან · 1,30 ₾","Сертификат / флаер А4":"A4 სერტიფიკატი / ფლაერი","от 10 шт. · 2,00 ₾":"10 ცალიდან · 2,00 ₾","от 50 шт. · 1,70 ₾":"50 ცალიდან · 1,70 ₾","Открытка А6":"A6 მისალოცი ბარათი","Индивидуальная печать":"ინდივიდუალური ბეჭდვა","от 5 шт. · 2,00 ₾":"5 ცალიდან · 2,00 ₾","Дизайн для печати":"დიზაინი ბეჭდვისთვის","Макеты, готовые к печати.":"ბეჭდვისთვის მზა მაკეტები.","Дизайн визитки":"სავიზიტო ბარათის დიზაინი","Макет для печати":"ბეჭდვის მაკეტი","от 30 ₾":"30 ₾-დან","Добавить в заявку":"განაცხადში დამატება","Листовка":"ფლაერი","Рекламный макет":"სარეკლამო მაკეტი","от 50 ₾":"50 ₾-დან","Меню / прайс-лист":"მენიუ / ფასების სია","Оформление ассортимента":"ასორტიმენტის გაფორმება","от 100 ₾":"100 ₾-დან","Подарочный сертификат":"სასაჩუქრე სერტიფიკატი","Индивидуальный макет":"ინდივიდუალური მაკეტი","от 40 ₾":"40 ₾-დან","Афиша":"აფიშა","Дизайн для события":"ღონისძიების დიზაინი","от 80 ₾":"80 ₾-დან","Стикер / наклейка":"სტიკერის დიზაინი","Этикетка":"ეტიკეტი","Дизайн упаковки":"შეფუთვის დიზაინი","Брендинг":"ბრენდინგი","Узнаваемый визуальный стиль.":"გამორჩეული ვიზუალური სტილი.","Логотип":"ლოგო","Знак вашего бренда":"თქვენი ბრენდის ნიშანი","от 200 ₾":"200 ₾-დან","Мини-айдентика":"მინი ბრენდული იდენტობა","Основы фирменного стиля":"ბრენდის სტილის საფუძვლები","Цифровой дизайн":"ციფრული დიზაინი","Визуальные материалы для цифровых каналов.":"ვიზუალური მასალები ციფრული არხებისთვის.","Презентация":"პრეზენტაცია","Слайды в едином стиле":"სლაიდები ერთიან სტილში","от 150 ₾":"150 ₾-დან","AI-фотосессия товаров":"პროდუქტების AI ფოტოსესია","Визуализация товаров":"პროდუქტების ვიზუალიზაცია","от 120 ₾":"120 ₾-დან","Баннер / пост":"ბანერი / პოსტი","Макет для рекламы":"სარეკლამო დიზაინი","Сайты":"ვებგვერდები","Индивидуальная разработка для вашего бизнеса.":"ინდივიდუალური შექმნა თქვენი ბიზნესისთვის.","Сайт-визитка":"სავიზიტო ვებგვერდი","Бизнес на одной странице":"ბიზნესი ერთ გვერდზე","от 250 ₾":"250 ₾-დან","Индивидуальный лендинг":"ინდივიდუალური ლენდინგი","Страница для продвижения":"სარეკლამო გვერდი","от 650 ₾":"650 ₾-დან","Многостраничный сайт":"მრავალგვერდიანი ვებგვერდი","Сайт с несколькими страницами":"ვებგვერდი რამდენიმე გვერდით","от 1200 ₾":"1200 ₾-დან","Приложения и системы":"აპლიკაციები და სისტემები","Веб-приложения, PWA, CRM и системы учёта.":"ვებაპლიკაციები, PWA, CRM და აღრიცხვის სისტემები.","Веб-сервис / PWA":"ვებსერვისი / PWA","Инструмент для ваших задач":"ხელსაწყო თქვენი ამოცანებისთვის","от 1500 ₾":"1500 ₾-დან","CRM / система учёта":"CRM / აღრიცხვის სისტემა","Управление бизнесом":"ბიზნესის მართვა","от 2400 ₾":"2400 ₾-დან","Прототип и оценка системы":"სისტემის პროტოტიპი და შეფასება","Проектирование до разработки":"დაგეგმვა შექმნამდე","QR-меню":"QR-მენიუ","Удобное цифровое меню для заведений.":"მოსახერხებელი ციფრული მენიუ ობიექტებისთვის.","QR-меню простое":"საბაზისო QR-მენიუ","Меню с редактированием":"რედაქტირებადი მენიუ","от 300 ₾":"300 ₾-დან","QR-меню расширенное":"გაფართოებული QR-მენიუ","Меню с заказами":"მენიუ შეკვეთებით","от 900 ₾":"900 ₾-დან","QR-меню PRO":"QR-მენიუ PRO","Заказы и бонусы":"შეკვეთები და ბონუსები","от 2000 ₾":"2000 ₾-დან","Поддержка":"მხარდაჭერა","Обновления и развитие вашего сайта.":"ვებგვერდის განახლება და განვითარება.","Доработка сайта":"ვებგვერდის გაუმჯობესება","Исправления и улучшения":"შესწორებები და გაუმჯობესება","Поддержка сайта":"ვებგვერდის მხარდაჭერა","Регулярное обслуживание":"რეგულარული მომსახურება","от 120 ₾ / мес.":"120 ₾-დან / თვე","Для работы каталога и корзины включите JavaScript или ":"კატალოგისა და კალათისთვის ჩართეთ JavaScript ან ","напишите нам в WhatsApp":"მოგვწერეთ WhatsApp-ში","Добавлено в корзину":"დაემატა კალათაში","Посмотреть":"ნახვა","С вниманием к деталям.":"დეტალებზე ზრუნვით.","Услуги":"მომსახურება","Печать документов в Батуми":"დოკუმენტების ბეჭდვა ბათუმში","Условия оформления и выполнения заказов":"შეკვეთის პირობები","Политика конфиденциальности":"კონფიდენციალურობის პოლიტიკა","Политика обработки персональных данных":"პერსონალური მონაცემების პოლიტიკა","Настройки cookies":"Cookie-ის პარამეტრები","Наверх":"ზემოთ","✓ В заявке":"✓ განაცხადშია","Уменьшить":"შემცირება","Увеличить":"გაზრდა","от ":"ფასი: ","мес.":"თვე"," / мес.":" / თვე","позиция":"პოზიცია","позиции":"პოზიცია","позиций":"პოზიცია","Снег":"თოვლი","Снег ":"თოვლი ","Печать":"ბეჭდვა","Дизайн":"დიზაინი","Разработка":"ვებდეველოპმენტი","шт.":"ცალი","лист":"ფურცელი","комплект":"კომპლექტი","проект":"პროექტი"}};const kadrProductT=s=>kadrProductTranslations[kadrLocale]?.[s]||s;if(kadrProductTranslations[kadrLocale]){for(const p of products){p.name=kadrProductT(p.name);p.desc=kadrProductT(p.desc);p.unit=kadrProductT(p.unit)}for(const g of groups){g[0]=kadrProductT(g[0]);for(const c of g[1])c[1]=kadrProductT(c[1])}}

// Canonical print SKU aliases from the price reconciliation sheet. Unmapped services retain their stable website ID, not an invented master SKU.
const kadrOrderSkuAliases=Object.freeze({"NYFRAME":"NYFRAME","ST-S":"ST-PACK-S","ST-C":"ST-PACK-C","BC":"BUS","BUS-GLS-200-1S":"BUS-GLS-240-1S","BUS-GLS-200-2S":"BUS-GLS-240-2S","CERT6":"CERT-A6","CERT5":"CERT-A5","CERT4":"CERT-A4","POST6":"CARD-A6"});
const kadrOrderSku=id=>Object.prototype.hasOwnProperty.call(kadrOrderSkuAliases,id)?kadrOrderSkuAliases[id]:id;

/* D-022 / D-023: business-card tiers store complete run prices in tetri, not unit prices. */
const kadrBusinessIds=Object.freeze(["BUS","BUS-MAT-300-2S","BUS-GLS-240-1S","BUS-GLS-240-2S"]);
const kadrBusinessAliases=Object.freeze({"BC":"BUS","BUS-GLS-200-1S":"BUS-GLS-240-1S","BUS-GLS-200-2S":"BUS-GLS-240-2S"});
const kadrBusinessSku=id=>Object.prototype.hasOwnProperty.call(kadrBusinessAliases,id)?kadrBusinessAliases[id]:id;
const kadrIsBusinessSku=id=>kadrBusinessIds.includes(kadrBusinessSku(id));
const kadrBusinessTexts=({
 ru:{name:"Визитки 90×50 мм",matte:"Матовый картон 300 г/м²",gloss:"Глянцевая фотобумага NARSURN 240 г/м²",one:"Односторонняя печать",two:"Двусторонняя печать",unit:"шт.",min:"Минимальный тираж — 10 шт.",invalid:"Укажи целое количество от 10 шт.",quote:"Индивидуальный расчёт",quoteAction:"Добавить запрос",add:"Добавить в корзину",update:"Обновить в корзине",added:"Конфигурация в корзине",run:"За весь тираж",legacy:"В корзине сохранён старый черновик визиток. Проверь актуальные материал, тираж и цену: BC теперь соответствует матовому картону, а глянец 200 г/м² заменён NARSURN 240 г/м². Ранее согласованные заказы не меняются.",decrease:"Уменьшить тираж",increase:"Увеличить тираж",qty:"Тираж",remove:"Удалить позицию",design:"Дизайн оплачивается отдельно"},
 en:{name:"Business cards 90×50 mm",matte:"Matte cardstock 300 g/m²",gloss:"NARSURN glossy photo paper 240 g/m²",one:"Single-sided printing",two:"Double-sided printing",unit:"pcs",min:"Minimum run: 10 pcs.",invalid:"Enter a whole number of at least 10.",quote:"Custom quote",quoteAction:"Add quote request",add:"Add to cart",update:"Update in cart",added:"Configuration in cart",run:"Total for the run",legacy:"Your cart contains an older business-card draft. Review the current material, quantity and price: BC now means matte cardstock, and 200 g/m² gloss has been replaced by NARSURN 240 g/m². Previously agreed orders are unchanged.",decrease:"Decrease quantity",increase:"Increase quantity",qty:"Quantity",remove:"Remove item",design:"Design is priced separately"},
 ka:{name:"სავიზიტო ბარათები 90×50 მმ",matte:"მქრქალი მუყაო 300 გ/მ²",gloss:"NARSURN პრიალა ფოტოქაღალდი 240 გ/მ²",one:"ცალმხრივი ბეჭდვა",two:"ორმხრივი ბეჭდვა",unit:"ცალი",min:"მინიმალური ტირაჟი: 10 ცალი.",invalid:"მიუთითეთ მთელი რაოდენობა, მინიმუმ 10.",quote:"ინდივიდუალური გაანგარიშება",quoteAction:"მოთხოვნის დამატება",add:"კალათაში დამატება",update:"კალათაში განახლება",added:"კონფიგურაცია კალათაშია",run:"მთლიანი ტირაჟის ფასი",legacy:"კალათაში სავიზიტო ბარათების ძველი მონახაზია. გადაამოწმეთ მასალა, რაოდენობა და მიმდინარე ფასი: BC ახლა მქრქალი მუყაოს ნიშნავს, ხოლო 200 გ/მ² პრიალა ქაღალდი NARSURN 240 გ/მ²-ით შეიცვალა. ადრე შეთანხმებული შეკვეთები უცვლელია.",decrease:"რაოდენობის შემცირება",increase:"რაოდენობის გაზრდა",qty:"ტირაჟი",remove:"პოზიციის წაშლა",design:"დიზაინის ფასი ცალკე ითვლება"}
});
const kadrBusinessText=kadrBusinessTexts[kadrLocale]||kadrBusinessTexts.ru;
for(const p of products){if(!p.businessCard)continue;p.name=kadrBusinessText.name||p.name;p.desc=(p.material==="CARD-300"?kadrBusinessText.matte:kadrBusinessText.gloss)+" · "+(p.sides===2?kadrBusinessText.two:kadrBusinessText.one);p.unit=kadrBusinessText.unit||p.unit;}
function kadrBusinessTotal(p,q){
 if(!p?.businessCard||!Number.isSafeInteger(q)||q<10||q>1000)return null;
 const points=p.tiers;for(let i=0;i<points.length;i++){const [hi,high]=points[i];if(q===hi)return high;if(q<hi&&i){const [lo,low]=points[i-1];const span=hi-lo;return Math.floor((low*span+(q-lo)*(high-low)+span/2)/span);}}return null;
}
function kadrReadCart(saved){
 const clean={};let legacy=false;
 if(!saved||typeof saved!=="object"||Array.isArray(saved))return {cart:clean,legacy};
 const valid=(q,p)=>Number.isSafeInteger(q)&&q>0&&(p.businessCard||q<=9999);
 for(const p of products){
  let q=Number(saved[p.id]);
  if(p.businessCard){for(const [old,id] of Object.entries(kadrBusinessAliases)){if(id!==p.id||!valid(Number(saved[old]),p))continue;legacy=true;if(!valid(q,p))q=Number(saved[old]);}}
  if(valid(q,p))clean[p.id]=p.request?1:q;
 }
 return {cart:clean,legacy};
}

/* D-028: marginal tiers only for explicitly marked products; integer tetri. */
function kadrLineTotal(p,q){if(!Number.isSafeInteger(q)||q<0)return null;if(q===0)return 0;if(p.businessCard)return kadrBusinessTotal(p,q);if(p.progressive)return p.tiers.reduce((sum,[from,rate],i)=>sum+Math.max(0,Math.min(q,(p.tiers[i+1]?.[0]??(q+1))-1)-from+1)*rate,0);return q*p.tiers.reduce((v,t)=>q>=t[0]?t[1]:v,p.tiers[0][1]);}
const kadrPhotoNote=({ru:{PH10:"С 50-го снимка — 0,45 ₾",PHA4:"С 10-го снимка — 2,70 ₾"},en:{PH10:"50th photo onward: 0.45 ₾ each",PHA4:"10th photo onward: 2.70 ₾ each"},ka:{PH10:"50-ე ფოტოდან თითო 0,45 ₾",PHA4:"10-ე ფოტოდან თითო 2,70 ₾"}})[kadrLocale]||{};

Object.assign(kadrPhotoNote, ({"ru":{"DOC-BW1":"С 100-го листа — 0,25 ₾","DOC-BW2":"С 100-го листа — 0,40 ₾","DOC-C1":"С 100-го листа — 0,80 ₾","DOC-C2":"С 100-го листа — 1,40 ₾"},"en":{"DOC-BW1":"100th sheet onward: 0.25 ₾ each","DOC-BW2":"100th sheet onward: 0.40 ₾ each","DOC-C1":"100th sheet onward: 0.80 ₾ each","DOC-C2":"100th sheet onward: 1.40 ₾ each"},"ka":{"DOC-BW1":"100-ე ფურცლიდან თითო 0,25 ₾","DOC-BW2":"100-ე ფურცლიდან თითო 0,40 ₾","DOC-C1":"100-ე ფურცლიდან თითო 0,80 ₾","DOC-C2":"100-ე ფურცლიდან თითო 1,40 ₾"}})[kadrLocale]||{});
