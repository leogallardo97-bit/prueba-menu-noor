import type { Lang } from './i18n';

export type MenuId = 'qurtuba' | 'rihla' | 'al-andalus';

export interface TastingMenu {
  id: MenuId;
  name: string;
  tierLabel: Record<Lang, string>;
  tagline: Record<Lang, string>;
  description: Record<Lang, string>;
  centuriesSpan: string;
  courseIds: string[];
}

export const TASTING_MENUS: TastingMenu[] = [
  {
    id: 'qurtuba',
    name: 'Qurtuba',
    tierLabel: {
      es: 'Corto · 9 pases',
      en: 'Short · 9 courses',
      fr: 'Court · 9 services',
    },
    tagline: {
      es: 'Esencia de al-Ándalus al siglo XVII',
      en: 'Essence from al-Andalus to the 17th century',
      fr: 'Essence d’al-Andalus au XVIIe siècle',
    },
    description: {
      es: 'Una lectura depurada de la memoria califal, nazarí y del primer encuentro atlántico en nueve pases esenciales más cinco petits fours.',
      en: 'A distilled reading of Caliphate, Nasrid, and early Atlantic heritage in nine essential courses plus five petits fours.',
      fr: 'Une lecture épurée de la mémoire califale, nasride et du premier contact atlantique en neuf services essentiels et cinq petits fours.',
    },
    centuriesSpan: 'S. X — S. XVII',
    courseIds: [
      'tosta-regaliz',
      'alino-calabaza',
      'crujiente-afrecho',
      'karim-almendra',
      'menestra-verdura',
      'cebada-verde',
      'lubina-asada',
      'pichon-asado',
      'granada-postre',
    ],
  },
  {
    id: 'rihla',
    name: 'Rihla',
    tierLabel: {
      es: 'Medio · 12 pases',
      en: 'Medium · 12 courses',
      fr: 'Intermédiaire · 12 services',
    },
    tagline: {
      es: 'El viaje del Califato al Barroco novohispano',
      en: 'The journey from the Caliphate to New Spain Baroque',
      fr: 'Le voyage du Califat au Baroque de Nouvelle-Espagne',
    },
    description: {
      es: 'Incorpora las rutas del Galeón de Manila, el Sent Soví medieval, los banquetes del Siglo de Oro y la caza real del siglo XVIII en doce pases.',
      en: 'Adds the Manila Galleon routes, medieval Sent Soví traditions, Golden Age banquets, and 18th-century royal game across twelve courses.',
      fr: 'Intègre les routes du Galion de Manille, le Sent Soví médiéval, les banquets du Siècle d’Or et la chasse royale du XVIIIe siècle en douze services.',
    },
    centuriesSpan: 'S. X — S. XVIII',
    courseIds: [
      'tosta-regaliz',
      'alino-calabaza',
      'bollo-curcuma',
      'cuajada-champinon',
      'karim-almendra',
      'menestra-verdura',
      'gamba-roja',
      'cebada-verde',
      'lubina-asada',
      'lomo-ciervo',
      'pichon-asado',
      'granada-postre',
    ],
  },
  {
    id: 'al-andalus',
    name: 'Al-Ándalus',
    tierLabel: {
      es: 'Largo · 16 pases',
      en: 'Long · 16 courses',
      fr: 'Long · 16 services',
    },
    tagline: {
      es: 'Travesía integral · Siglos X al XIX',
      en: 'Complete voyage · 10th to 19th centuries',
      fr: 'Traversée intégrale · Xe au XIXe siècle',
    },
    description: {
      es: 'La gran experiencia didáctica de Noor 2027: dieciséis pases que abarcan diez siglos de intercambio mediterráneo, magrebí, americano y asiático.',
      en: 'Noor’s complete 2027 didactic experience: sixteen courses spanning ten centuries of Mediterranean, Maghrebi, American, and Asian exchange.',
      fr: 'La grande expérience didactique de Noor 2027 : seize services couvrant dix siècles d’échanges méditerranéens, maghrébins, américains et asiatiques.',
    },
    centuriesSpan: 'S. X — S. XIX',
    courseIds: [
      'tosta-regaliz',
      'alino-calabaza',
      'bollo-curcuma',
      'crujiente-afrecho',
      'cuajada-champinon',
      'gelee-mandarina',
      'karim-almendra',
      'menestra-verdura',
      'gamba-roja',
      'cebada-verde',
      'esfera-pimientos',
      'lubina-asada',
      'lomo-ciervo',
      'pichon-asado',
      'granada-postre',
      'moneda-colon',
    ],
  },
];
