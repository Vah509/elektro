// src/utils/serviceLinks.ts
// Тип виконаної роботи -> сторінка послуги/продукції (українська версія).
// Типи без власної сторінки (наприклад shafi-keruvannia) тут відсутні:
// їх бейдж у картці лишається звичайним текстом.
export const SERVICE_URL: Record<string, string> = {
  hrshch:            '/posluhy-ta-produktsiia/hrshch/',
  dymovydalennia:    '/posluhy-ta-produktsiia/dymovydalennia/',
  dvyhuny:           '/posluhy-ta-produktsiia/dvyhuny/',
  shuz:              '/posluhy-ta-produktsiia/shuz/',
  krm:               '/posluhy-ta-produktsiia/krm/',
  'zenitni-lihtari': '/posluhy-ta-produktsiia/zenitni-lihtari/',
  ahro:              '/posluhy-ta-produktsiia/ahro/',
  plk:               '/posluhy-ta-produktsiia/plk/',
  elektromontazh:    '/posluhy-ta-produktsiia/elektromontazh/',
};

// Російські версії: URL сторінок послуг і назви напрямів.
export const SERVICE_URL_RU: Record<string, string> = {
  hrshch:            '/ru/uslugi-i-produktsiya/grshch-i-vrshch/',
  dymovydalennia:    '/ru/uslugi-i-produktsiya/shchity-dymoudaleniya/',
  dvyhuny:           '/ru/uslugi-i-produktsiya/shchity-upravleniya-dvigatelyami/',
  shuz:              '/ru/uslugi-i-produktsiya/shuz/',
  krm:               '/ru/uslugi-i-produktsiya/krm/',
  'zenitni-lihtari': '/ru/uslugi-i-produktsiya/zenitnyye-fonari/',
  ahro:              '/ru/uslugi-i-produktsiya/elektroschity-dlya-agro/',
  plk:               '/ru/uslugi-i-produktsiya/programmirovanie-plk/',
  elektromontazh:    '/ru/uslugi-i-produktsiya/elektromontazh/',
};

export const TYPE_LABELS_RU: Record<string, string> = {
  hrshch:            'ГРЩ / ВРЩ',
  dymovydalennia:    'Дымоудаление',
  dvyhuny:           'Двигатели',
  shuz:              'ШУЗ',
  krm:               'КРМ',
  'zenitni-lihtari': 'Зенитные фонари',
  ahro:              'Агро',
  plk:               'ПЛК',
  elektromontazh:    'Электромонтаж',
};

// Напрями (і порядок) для блоку «Виконані роботи за напрямами» на головній.
export const HOME_GROUP_TYPES = [
  'hrshch', 'dymovydalennia', 'dvyhuny', 'shuz', 'krm', 'plk', 'ahro', 'zenitni-lihtari',
];
