import type { Lang } from './i18n';

export type CourseCategory = 'aperitivo' | 'pase' | 'postre' | 'petit';

export interface ReferenceItem {
  citation: string;
  url?: string;
}

export interface ComparativeRow {
  element: Record<Lang, string>;
  andalus: Record<Lang, string>;
  today: Record<Lang, string>;
}

export interface CourseItem {
  id: string;
  category: CourseCategory;
  century: 'X' | 'XI' | 'XII' | 'XIII' | 'XIV' | 'XV' | 'XVI' | 'XVII' | 'XVIII' | 'XIX';
  eraLabel: Record<Lang, string>;
  title: Record<Lang, string>;
  ingredients: Record<Lang, string>;
  narrative: Record<Lang, string[]>;
  quote?: {
    text: Record<Lang, string>;
    author: Record<Lang, string>;
  };
  comparativeTable?: ComparativeRow[];
  references: ReferenceItem[];
}

export const CENTURIES: Array<CourseItem['century']> = [
  'X',
  'XI',
  'XII',
  'XIII',
  'XIV',
  'XV',
  'XVI',
  'XVII',
  'XVIII',
  'XIX',
];

export const COURSES: Record<string, CourseItem> = {
  'tosta-regaliz': {
    id: 'tosta-regaliz',
    category: 'aperitivo',
    century: 'XVI',
    eraLabel: { es: 'Siglo XVI · Carrera de Indias', en: '16th Century · Carrera de Indias', fr: 'XVIe siècle · Carrera de Indias' },
    title: {
      es: 'Tosta de pan negro y gelatina de regaliz',
      en: 'Dark rye toast & liquorice gelée',
      fr: 'Toast au pain noir et gelée de réglisse',
    },
    ingredients: {
      es: 'Pan negro, gelatina de regaliz, pimiento rojo y mayonesa de anchoa',
      en: 'Dark rye bread, liquorice gelée, red pepper & anchovy mayonnaise',
      fr: 'Pain noir, gelée de réglisse, poivron rouge et mayonnaise d’anchois',
    },
    narrative: {
      es: [
        'Los inventarios de las boticas embarcadas en las flotas de la Carrera de Indias registran el jarabe de orozuz (Glycyrrhiza glabra), usado como expectorante, dentro de una farmacopea del siglo XVI que incorporaba nuevas plantas, drogas y remedios del mundo oriental.',
      ],
      en: [
        'Shipboard apothecary inventories from the Carrera de Indias fleets record liquorice syrup (Glycyrrhiza glabra), used as an expectorant within a 16th-century pharmacopoeia enriched by new plants, spices, and remedies from the Eastern world.',
      ],
      fr: [
        'Les inventaires des apothicaireries embarquées sur les flottes de la Carrera de Indias mentionnent le sirop de réglisse (Glycyrrhiza glabra), employé comme expectorant au sein d’une pharmacopée du XVIe siècle enrichie de plantes et remèdes d’Orient.',
      ],
    },
    references: [
      {
        citation: 'Venegas Fito, C. J., Cueli Trelle, R. C., & Ramos Carrillo, A. (2022). The pharmacies of the sea. Inventories of boticas embarked on the race to Indias. Anales de la Real Academia Nacional de Farmacia.',
        url: 'https://doi.org/10.53519/analesranf.2022.88.05.30',
      },
    ],
  },

  'alino-calabaza': {
    id: 'alino-calabaza',
    category: 'aperitivo',
    century: 'XVI',
    eraLabel: { es: 'Siglo XVI · Contacto hispano-mesoamericano', en: '16th Century · Mesoamerican Exchange', fr: 'XVIe siècle · Échange mésoaméricain' },
    title: {
      es: 'Aliño de calabaza y vainilla',
      en: 'Pumpkin & vanilla dressing',
      fr: 'Assaisonnement de courge et vanille',
    },
    ingredients: {
      es: 'Calabaza americana (Cucurbita) y vainilla (Vanilla planifolia)',
      en: 'American squash (Cucurbita) & vanilla (Vanilla planifolia)',
      fr: 'Courge américaine (Cucurbita) et vanille (Vanilla planifolia)',
    },
    narrative: {
      es: [
        'La documentación botánica temprana del tlilxóchitl (Vanilla planifolia) en el contacto hispano-mesoamericano del siglo XVI y su primera ilustración en el Códice de la Cruz-Badiano constituyen un hito de la botánica histórica.',
        'Paralelamente, las calabazas americanas del género Cucurbita llegaron a Europa tras el contacto de 1492, transformando las huertas mediterráneas.',
      ],
      en: [
        'Early botanical records of tlilxóchitl (Vanilla planifolia) during the 16th-century Spanish-Mesoamerican encounter, including its first illustration in the Codex de la Cruz-Badiano, mark a milestone in botanical history.',
        'At the same time, American squashes (Cucurbita) reached Europe after 1492, reshaping Mediterranean gardens.',
      ],
      fr: [
        'La documentation botanique précoce du tlilxóchitl (Vanilla planifolia) lors du contact hispano-mésoaméricain du XVIe siècle et sa première illustration dans le Codex de la Cruz-Badiano marquent l’histoire botanique.',
        'Parallèlement, les courges américaines (Cucurbita) arrivèrent en Europe après 1492, transformant les potagers méditerranéens.',
      ],
    },
    references: [
      {
        citation: 'Gómez, L. D. (2008). Vanilla planifolia, the first Mesoamerican orchid illustrated, and notes on the de la Cruz-Badiano Codex. Lankesteriana.',
        url: 'https://doi.org/10.15517/lank.v8i3.18321',
      },
      {
        citation: 'Paris, H. S., Daunay, M.-C., Pitrat, M., & Janick, J. (2006). First Known Image of Cucurbita in Europe, 1503–1508. Annals of Botany.',
        url: 'https://doi.org/10.1093/aob/mcl082',
      },
    ],
  },

  'bollo-curcuma': {
    id: 'bollo-curcuma',
    category: 'aperitivo',
    century: 'XVI',
    eraLabel: { es: 'Siglo XVI · Galeón de Manila (1571)', en: '16th Century · Manila Galleon (1571)', fr: 'XVIe siècle · Galion de Manille (1571)' },
    title: {
      es: 'Bollo de cúrcuma del Galeón de Manila',
      en: 'Manila Galleon turmeric bun',
      fr: 'Brioche au curcuma du Galion de Manille',
    },
    ingredients: {
      es: 'Bollo de cúrcuma («azafrán de la India»), presa curada y pimentón de La Vera',
      en: 'Turmeric bun (“Indian saffron”), cured Iberian presa & smoked La Vera paprika',
      fr: 'Pain au curcuma (« safran des Indes »), presa ibérique affinée et pimentón de La Vera',
    },
    narrative: {
      es: [
        'Tras la apertura de la ruta del Galeón de Manila en 1571 creció la circulación de bienes asiáticos en el Imperio español: sedas, porcelanas y especias muy valoradas procedentes de las Molucas, Java y Ceilán llegaron a Ciudad de México y a Sevilla. La cúrcuma (Curcuma longa) era conocida como el «azafrán de la India».',
        'En paralelo, la difusión del pimiento en España se atribuye a los monjes jerónimos del Monasterio de Guadalupe; el secado al humo surgió en La Vera debido a la elevada humedad de la comarca.',
      ],
      en: [
        'After the opening of the Manila Galleon route in 1571, Asian goods surged across the Spanish Empire: silks, porcelain, and lucrative spices from the Moluccas, Java, and Ceylon reached Mexico City and Seville. Turmeric (Curcuma longa) became known as “Indian saffron.”',
        'Meanwhile, Hieronymite monks of the Monastery of Guadalupe spread American peppers across Spain; smoke-drying emerged in La Vera as a response to the valley’s humidity.',
      ],
      fr: [
        'Après l’ouverture de la route du Galion de Manille en 1571, les marchandises asiatiques affluèrent dans l’Empire espagnol : soieries, porcelaines et épices des Moluques, de Java et de Ceylan parvinrent à Mexico et Séville. Le curcuma (Curcuma longa) était surnommé le « safran des Indes ».',
        'Parallèlement, les moines hiéronymites de Guadalupe diffusèrent le poivron en Espagne ; le séchage fumé naquit dans la vallée de La Vera face à l’humidité locale.',
      ],
    },
    references: [
      {
        citation: 'Gasch-Tomás, J. L. (2014). Globalisation, market formation and commoditisation in the Spanish Empire. Revista de Historia Económica.',
        url: 'https://doi.org/10.1017/S021261091400010X',
      },
      {
        citation: 'La Follette, C., Deur, D., & González, E. (2018). The Galleon Cargo: Accounts in the Colonial Archives. Oregon Historical Quarterly.',
        url: 'https://doi.org/10.1353/ohq.2018.0046',
      },
      {
        citation: 'Juárez-Marín, M., López-Avilés, F. J., & Tortosa-Díaz, L. (2026). Paprika: Production, Culture and Cuisine. Encyclopedia.',
        url: 'https://doi.org/10.3390/encyclopedia6070145',
      },
      {
        citation: 'Goel, A., et al. (2010). Curcumin, the golden spice from Indian saffron. Nutrition and Cancer.',
        url: 'https://doi.org/10.1080/01635581.2010.509835',
      },
    ],
  },

  'crujiente-afrecho': {
    id: 'crujiente-afrecho',
    category: 'aperitivo',
    century: 'X',
    eraLabel: { es: 'Siglo X · Califato de Córdoba', en: '10th Century · Caliphate of Córdoba', fr: 'Xe siècle · Califat de Cordoue' },
    title: {
      es: 'Crujiente de afrecho, gamba y algarroba',
      en: 'Wheat bran crisp, prawn & carob',
      fr: 'Croustillant de son de blé, crevette et caroube',
    },
    ingredients: {
      es: 'Salvado de trigo, gamba (rubiyān), algarroba y mousse de cebolla caramelizada',
      en: 'Wheat bran, prawn (rubiyān), carob & caramelized onion mousse',
      fr: 'Son de blé, crevette (rubiyān), caroube et mousse d’oignon caramélisé',
    },
    narrative: {
      es: [
        'En al-Ándalus se distinguían dos harinas: el darmak, flor de harina muy blanca y refinada, y otra apenas molida y poco cernida con la que se elaboraba un pan integral considerado menos nutritivo.',
        'La algarroba fue durante décadas un alimento estigmatizado —asociado a épocas de escasez— hoy reivindicado en la alta gastronomía, mientras el término árabe rubiyān (روبيان) recoge en la lexicografía clásica la tradición de la gamba y el camarón.',
      ],
      en: [
        'In al-Andalus, bakers distinguished between two flours: darmak, a refined white flour, and a coarsely milled, lightly sifted flour used for wholemeal bread.',
        'Long stigmatized as famine food, carob has been reclaimed by contemporary fine dining, while the classical Arabic term rubiyān (روبيان) attests to the culinary lineage of prawns and shrimp.',
      ],
      fr: [
        'En al-Andalus, on distinguait deux farines : le darmak, fleur de farine très blanche, et une farine peu blutée destinée au pain complet.',
        'Longtemps stigmatisée comme aliment de disette, la caroube retrouve aujourd’hui ses lettres de noblesse, tandis que le terme arabe rubiyān (روبيان) atteste la présence ancienne de la crevette.',
      ],
    },
    references: [
      {
        citation: 'Salas-Salvadó, J., et al. (2006). Diet and dietetics in al-Andalus. British Journal of Nutrition.',
        url: 'https://doi.org/10.1079/BJN20061710',
      },
      {
        citation: 'López-Lago Ortiz, L., & Pedret Massanet, C. (2023). El cambio de estatus social de la algarroba. AFOCUN-ICAF.',
        url: 'https://doi.org/10.17398/3020-3635.1.95',
      },
      {
        citation: 'Encyclopaedia of Islam, New Edition (1997). Samak [Pescado]. Vol. IX. Leiden: Brill.',
      },
    ],
  },

  'cuajada-champinon': {
    id: 'cuajada-champinon',
    category: 'pase',
    century: 'XV',
    eraLabel: { es: 'Siglo XV · Tradición medieval y sefardí', en: '15th Century · Medieval & Sephardic Tradition', fr: 'XVe siècle · Tradition médiévale et séfarade' },
    title: {
      es: 'Cuajada de champiñón, esparragao y garbanzo tostado',
      en: 'Mushroom curd, esparragao sauce & roasted chickpea',
      fr: 'Caillé de champignon, sauce esparragao et pois chiche grillé',
    },
    ingredients: {
      es: 'Cuajada de champiñón, salsa esparragao, yema de huevo, wagyu, caviar y garbanzo tostado (leblebi)',
      en: 'Mushroom curd, asparagus sauce, egg yolk, wagyu, caviar & roasted chickpea (leblebi)',
      fr: 'Caillé de champignon, sauce aux asperges, jaune d’œuf, wagyu, caviar et pois chiche grillé (leblebi)',
    },
    narrative: {
      es: [
        'El Llibre de Sent Soví (mediados del siglo XIV) abre la serie de los cuatro grandes recetarios medievales de la tradición culinaria catalana y mediterránea.',
        'El leblebi —garbanzo tostado— es un bocado tradicional de Turquía, el Mediterráneo y Oriente Medio cuyo nombre procede del persa; los sefardíes de Salónica lo conservaron en judeoespañol bajo el nombre de bilibiz.',
      ],
      en: [
        'The mid-14th-century Llibre de Sent Soví inaugurates the four foundational medieval cookbooks of the Catalan and Mediterranean culinary canon.',
        'Leblebi —roasted chickpea— is a traditional snack from Turkey, the Mediterranean, and the Middle East with a Persian name, preserved in Judeo-Spanish by the Sephardic community of Salonika as bilibiz.',
      ],
      fr: [
        'Le Llibre de Sent Soví (milieu du XIVe siècle) ouvre la lignée des quatre grands livres de cuisine médiévaux catalans et méditerranéens.',
        'Le leblebi —pois chiche grillé— est un mets traditionnel de Turquie et de Méditerranée orientale d’origine persane, conservé en judéo-espagnol par les Séfarades de Salonique sous le nom de bilibiz.',
      ],
    },
    references: [
      {
        citation: 'Santanach, J. (2023). «Que bon dictat era e verdader»: constants i divergències en els llibres de cuina medievals en llengua catalana. Scripta.',
        url: 'https://doi.org/10.7203/scripta.22.27830',
      },
      {
        citation: 'Coşkuner, Y., & Karababa, E. (2004). Leblebi: a Roasted Chickpea Product as a Traditional Turkish Snack Food. Food Reviews International.',
        url: 'https://doi.org/10.1081/FRI-200029424',
      },
      {
        citation: 'Quintana, A. (2018). Diskusion entre Charlo i Yuse, seis semanas de la actualidad de Salónica (1920-1921). Philologia Hispalensis.',
        url: 'https://doi.org/10.12795/ph.2018.v32.i01.06',
      },
    ],
  },

  'gelee-mandarina': {
    id: 'gelee-mandarina',
    category: 'pase',
    century: 'XIX',
    eraLabel: { es: 'Siglo XIX · Levante citrícola y portuaria', en: '19th Century · Valencian Citrus & Ports', fr: 'XIXe siècle · Agrumes du Levant et ports' },
    title: {
      es: 'Gelée de mandarina, aceituna verde y bacalao',
      en: 'Mandarin gelée, green olive & salt cod',
      fr: 'Gelée de mandarine, olive verte et morue',
    },
    ingredients: {
      es: 'Gelée de mandarina, escabeche de aceituna verde, nieve de naranja, queso manchego, bacalao y AOVE de Baena',
      en: 'Mandarin gelée, pickled green olive, orange snow, Manchego cheese, salt cod & Baena EVOO',
      fr: 'Gelée de mandarine, escabèche d’olive verte, neige d’orange, manchego, morue et huile de Baena',
    },
    narrative: {
      es: [
        'Borriana fue uno de los grandes centros naranjeros del este peninsular, donde José Polo de Bernabé impulsó en el siglo XIX transformaciones agrarias decisivas: en 1835 decidió sustituir sus árboles por mandarinos.',
        'A finales del mismo siglo se consolidó en Alicante la llamada «aristocracia del bacalao», fruto del dinamismo mercantil de los puertos mediterráneos.',
      ],
      en: [
        'Borriana became one of eastern Spain’s premier citrus hubs, where landowner José Polo de Bernabé drove key agrarian shifts in the 19th century, famously replacing his groves with mandarin trees in 1835.',
        'By the late 19th century, Alicante saw the rise of the so-called “cod aristocracy,” forged through thriving Mediterranean port trade.',
      ],
      fr: [
        'Borriana fut l’un des grands foyers agrumicoles de l’est de l’Espagne, où José Polo de Bernabé remplaça ses vergers par des mandariniers dès 1835.',
        'À la fin du XIXe siècle, l’essor portuaire d’Alicante vit naître la célèbre « aristocratie de la morue ».',
      ],
    },
    references: [
      {
        citation: 'Insa-Sánchez, P. (2025). Occupational mobility in the Valencian model of intensive agriculture: A case study of Borriana, 1895-1915. Historia Agraria, 97, 101–132.',
        url: 'https://doi.org/10.26882/histagrar.097e02i',
      },
      {
        citation: 'La Gatera (1994). «Residencia invernal real». Crónicas periodísticas alicantinas. Biblioteca Virtual Miguel de Cervantes.',
      },
    ],
  },

  'karim-almendra': {
    id: 'karim-almendra',
    category: 'pase',
    century: 'XIII',
    eraLabel: { es: 'Siglo XIII · Memoria de Madīnat al-Zahrāʾ', en: '13th Century · Memory of Madīnat al-Zahrāʾ', fr: 'XIIIe siècle · Mémoire de Madīnat al-Zahrāʾ' },
    title: {
      es: 'Karim de almendra, manzana verde y sumak',
      en: 'Almond karim, green apple & sumac',
      fr: 'Karim d’amande, pomme verte et sumac',
    },
    ingredients: {
      es: 'Karim de almendra, manzana verde, sumak y almendra tostada',
      en: 'Almond karim, green apple, sumac & toasted almond',
      fr: 'Karim d’amande, pomme verte, sumac et amande grillée',
    },
    narrative: {
      es: [
        'La nostalgia de Madīnat al-Zahrāʾ —la ciudad palatina edificada a las afueras de Córdoba por Abderramán III en honor de su favorita al-Zahrāʾ— quedó fijada en las crónicas árabes mediante la imagen inolvidable de sus laderas cubiertas de higueras y almendros en flor.',
      ],
      en: [
        'The nostalgia of Madīnat al-Zahrāʾ —the palatine city built outside Córdoba by Abd al-Rahman III for his favorite al-Zahrāʾ— was immortalized in Arabic chronicles through the unforgettable image of its slopes planted with fig and blossoming almond trees.',
      ],
      fr: [
        'La nostalgie de Madīnat al-Zahrāʾ —la cité palatine bâtie près de Cordoue par Abd al-Rahman III en l’honneur d’al-Zahrāʾ— fut gravée dans les chroniques arabes par l’image de ses collines couvertes de figuiers et d’amandiers en fleur.',
      ],
    },
    quote: {
      text: {
        es: '«Entonces ordenó que fuesen cortados sus árboles y se plantasen higueras y almendros. No hubo panorama más bello, sobre todo en el tiempo de la floración. (…) Al-Zahra está situada entre el monte y la llanura».',
        en: '“Then he ordered the trees felled and fig and almond trees planted in their place. Never was there a lovelier sight, above all at blossom time. (…) Al-Zahra lies between the mountain and the plain.”',
        fr: '« Il ordonna alors que l’on plantât des figuiers et des amandiers. Il n’y eut jamais plus beau panorama, surtout au temps de la floraison. (…) Al-Zahra s’étend entre la montagne et la plaine. »',
      },
      author: {
        es: 'al-Maqqarī, Nafḥ al-ṭīb (trad. R. Castejón, 1961–1962)',
        en: 'al-Maqqarī, Nafḥ al-ṭīb (trans. R. Castejón, 1961–1962)',
        fr: 'al-Maqqarī, Nafḥ al-ṭīb (trad. R. Castejón, 1961–1962)',
      },
    },
    references: [
      {
        citation: 'Castejón, R. (1961–1962). Madinat al-Zahra en los autores árabes. II. Traducciones [al-Maqqarī, Nafḥ al-ṭīb]. Al-Mulk, 2, 119–156.',
      },
    ],
  },

  'menestra-verdura': {
    id: 'menestra-verdura',
    category: 'pase',
    century: 'XIV',
    eraLabel: { es: 'Siglo XIV · De la būrāniyya abasí a la huerta', en: '14th Century · From Abbasid Būrāniyya', fr: 'XIVe siècle · De la būrāniyya abbasside' },
    title: {
      es: 'Menestra de verdura y untuoso de cilantro',
      en: 'Vegetable menestra & coriander emulsion',
      fr: 'Menestra de légumes et onctueux de coriandre',
    },
    ingredients: {
      es: 'Verduras de huerta de temporada y untuoso de cilantro fresco',
      en: 'Seasonal garden vegetables & fresh coriander emulsion',
      fr: 'Légumes de saison et onctueux de coriandre fraîche',
    },
    narrative: {
      es: [
        'La būrāniyya, emblemático guiso vegetal de la época dorada de la cocina abasí, dejó una estirpe mediterránea que enlaza la brania marroquí, la borani levantina e iraní, la musaca y la evolución peninsular hacia la menestra.',
      ],
      en: [
        'Būrāniyya, an iconic vegetable stew from the golden age of Abbasid gastronomy, gave rise to a Mediterranean lineage linking Moroccan brania, Levantine and Iranian borani, moussaka, and the Iberian menestra.',
      ],
      fr: [
        'La būrāniyya, ragoût végétal emblématique de l’âge d’or abbasside, a laissé une lignée méditerranéenne reliant la brania marocaine, le borani levantin et iranien, la moussaka et la menestra ibérique.',
      ],
    },
    comparativeTable: [
      {
        element: { es: 'Base vegetal', en: 'Vegetable base', fr: 'Base végétale' },
        andalus: {
          es: 'Alcachofa, berenjena, espinaca y zanahoria, documentadas arqueobotánicamente en al-Ándalus (Treasure, 2020; Gómez et al., 2026).',
          en: 'Artichoke, aubergine, spinach, and carrot, archaeobotanically attested in al-Andalus (Treasure, 2020; Gómez et al., 2026).',
          fr: 'Artichaut, aubergine, épinard et carotte, attestés par l’archéobotanique en al-Andalus (Treasure, 2020 ; Gómez et al., 2026).',
        },
        today: {
          es: 'Uso de estas mismas verduras de temporada como protagonistas absolutas del plato.',
          en: 'These same seasonal vegetables take center stage in the dish.',
          fr: 'Ces mêmes légumes de saison occupent le rôle principal dans l’assiette.',
        },
      },
      {
        element: { es: 'Guarnición proteica', en: 'Protein garnish', fr: 'Garniture protéique' },
        andalus: {
          es: 'Cordero y pollo, las carnes más apreciadas en la mesa de al-Ándalus (Salas-Salvadó et al., 2006).',
          en: 'Lamb and poultry, the most prized meats at the Andalusi table (Salas-Salvadó et al., 2006).',
          fr: 'Agneau et volaille, les viandes les plus prisées à la table d’al-Andalus (Salas-Salvadó et al., 2006).',
        },
        today: {
          es: 'Taquitos de jamón serrano, huevo duro o trozos de carne guisada en la cocina tradicional contemporánea.',
          en: 'Diced cured ham, hard-boiled egg, or braised meat in traditional modern versions.',
          fr: 'Dés de jambon cru, œuf dur ou morceaux de viande mijotée dans la cuisine actuelle.',
        },
      },
    ],
    references: [
      {
        citation: 'Nasrallah, N. (2010). In the Beginning there Was No Musakka: A Curious Case in the History of Culinary Metamorphoses. Food, Culture & Society.',
        url: 'https://doi.org/10.2752/175174410X12777254289466',
      },
      {
        citation: 'Gómez, A., Peña-Chocarro, L., Pérez Jordà, G., et al. (2026). Plant diversity from latrines in Al-Andalus, Iberia. Vegetation History and Archaeobotany.',
        url: 'https://doi.org/10.1007/s00334-026-01143-1',
      },
      {
        citation: 'Treasure, E. R. (2020). The frontier of Islam: an archaeobotanical study of agriculture in the Iberian Peninsula (c.700–1500 CE). Durham University.',
      },
    ],
  },

  'gamba-roja': {
    id: 'gamba-roja',
    category: 'pase',
    century: 'XVII',
    eraLabel: { es: 'Siglo XVII · Banquetes del Siglo de Oro', en: '17th Century · Golden Age Banquets', fr: 'XVIIe siècle · Banquets du Siècle d’Or' },
    title: {
      es: 'Gamba roja, AOVE, tocino ibérico y picada de chocolate',
      en: 'Red prawn, EVOO, Iberian pork fat & chocolate picada',
      fr: 'Crevette rouge, huile d’olive, lard ibérique et picada au chocolat',
    },
    ingredients: {
      es: 'Gamba roja, aceite de oliva virgen extra, tocino ibérico 959 y picada de chocolate',
      en: 'Red prawn, extra virgin olive oil, 959 Iberian pork fat & chocolate picada',
      fr: 'Crevette rouge, huile d’olive vierge extra, lard ibérique 959 et picada au chocolat',
    },
    narrative: {
      es: [
        'En los banquetes festivos catalanes de la Edad Moderna se incluían en ocasiones mariscos de prestigio como la langosta, los langostinos o las ostras como emblema de abundancia y refinamiento.',
        'Al mismo tiempo, la poesía satírica del Siglo de Oro convirtió el tocino en una prueba pública de identidad: sugerir que alguien no comía tocino o jamón equivalía a cuestionar su condición de cristiano viejo, tal como reflejan los versos de Quevedo.',
      ],
      en: [
        'Festive banquets in early modern Catalonia occasionally featured prized shellfish such as lobster, prawns, and oysters as emblems of abundance and refinement.',
        'At the same time, Golden Age satirical poetry turned pork fat into a public marker of identity: implying someone abstained from bacon or ham meant questioning their “Old Christian” lineage, as seen in Quevedo’s verse.',
      ],
      fr: [
        'Les banquets festifs catalans de l’époque moderne incluaient parfois des crustacés prisés —langoustes, crevettes, huîtres— en signe de raffinement.',
        'Parallèlement, la poésie satirique du Siècle d’Or fit du lard un marqueur identitaire public, comme l’illustrent les vers de Quevedo.',
      ],
    },
    references: [
      {
        citation: 'Pérez Samper, M. Á. (1997). Fiesta y alimentación en la España moderna: el banquete como imagen festiva de abundancia y refinamiento. Espacio, Tiempo y Forma.',
        url: 'https://doi.org/10.5944/etfiv.10.1997.3348',
      },
      {
        citation: 'Barrigón, A. E. (2015). Los judíos en la poesía de Quevedo: estudio sociocrítico. Revista Cálamo FASPE, 64, 22–35.',
      },
    ],
  },

  'cebada-verde': {
    id: 'cebada-verde',
    category: 'pase',
    century: 'X',
    eraLabel: { es: 'Siglo X · Cereal cotidiano de al-Ándalus', en: '10th Century · Daily Grain of al-Andalus', fr: 'Xe siècle · Céréale quotidienne d’al-Andalus' },
    title: {
      es: 'Cebada verde (alcacer), fondo de gallina y caracoles',
      en: 'Green barley (alcacer), hen broth & snails',
      fr: 'Orge verte (alcacer), fond de poule et escargots',
    },
    ingredients: {
      es: 'Cebada verde, fondo de gallina, caracoles, menta y mayonesa de espinaca',
      en: 'Green barley, hen jus, snails, mint & spinach mayonnaise',
      fr: 'Orge verte, jus de poule, escargots, menthe et mayonnaise d’épinards',
    },
    narrative: {
      es: [
        'En al-Ándalus la dieta cotidiana se sostenía en los cereales, consumidos en forma de pan, sopas espesas, gachas y sémolas.',
        'La huella lingüística de aquella agricultura pervive aún en el castellano: la voz árabe «alcacer», que designa la cebada verde y en hierba, sigue recogida en el diccionario académico.',
      ],
      en: [
        'Daily sustenance in al-Andalus rested on cereals prepared as bread, thick soups, porridges, and semolina dishes.',
        'The linguistic imprint of that agrarian world still endures in Spanish: the Arabic-derived word “alcacer,” denoting green barley in blade, remains in the Royal Spanish Academy dictionary.',
      ],
      fr: [
        'En al-Andalus, l’alimentation quotidienne reposait sur les céréales préparées en pain, soupes épaisses, bouillies et semoules.',
        'L’empreinte linguistique de cette agriculture subsiste encore en espagnol avec le terme d’origine arabe « alcacer », qui désigne l’orge verte en herbe.',
      ],
    },
    references: [
      {
        citation: 'Salas-Salvadó, J., et al. (2006). Diet and dietetics in al-Andalus. British Journal of Nutrition.',
        url: 'https://doi.org/10.1079/BJN20061710',
      },
      {
        citation: 'Real Academia Española (s. f.). «Alcacer». Diccionario de la lengua española (23.ª ed.).',
        url: 'https://dle.rae.es/alcacer',
      },
    ],
  },

  'esfera-pimientos': {
    id: 'esfera-pimientos',
    category: 'pase',
    century: 'XIX',
    eraLabel: { es: 'Siglo XIX · Magreb y Mediterráneo oriental', en: '19th Century · Maghreb & Eastern Mediterranean', fr: 'XIXe siècle · Maghreb et Méditerranée orientale' },
    title: {
      es: 'Esfera de pimiento rojo, tartar de atún, harissa y za’atar',
      en: 'Red pepper sphere, tuna tartare, harissa & za’atar',
      fr: 'Sphère de poivron rouge, tartare de thon, harissa et zaatar',
    },
    ingredients: {
      es: 'Esfera de pimiento rojo, tartar de atún, calabacín, caviar cítrico, salsa harissa y za’atar',
      en: 'Red pepper sphere, bluefin tuna tartare, courgette, finger lime, harissa & za’atar',
      fr: 'Sphère de poivron rouge, tartare de thon, courgette, citron caviar, harissa et zaatar',
    },
    narrative: {
      es: [
        'Inspirado en la slata mechouia —ensalada de tomate y pimiento asados propia del recetario tradicional de las familias judías tunecinas— y en la difusión del pimiento americano en el norte de África, cultivado en la península tunecina de Cap Bon (Sharīk) desde el siglo XVII para elaborar harissa.',
        'El za’atar completa el diálogo mediterráneo como mezcla aromática de Oriente Medio a base de tomillo libanés (Origanum syriacum), tomillo silvestre, zumaque y sésamo.',
      ],
      en: [
        'Inspired by slata mechouia —the roasted pepper and tomato salad traditional to Tunisian Jewish households— and the Columbian spread of peppers to North Africa, cultivated on Tunisia’s Cap Bon peninsula since the 17th century to craft harissa.',
        'Za’atar completes the Mediterranean dialogue: a Middle Eastern herbal blend of Lebanese thyme (Origanum syriacum), wild thyme, sumac, and sesame.',
      ],
      fr: [
        'Inspiré par la slata mechouia —salade de poivrons et tomates grillés des familles juives tunisiennes— et par la culture du piment américain dans la péninsule tunisienne du Cap Bon dès le XVIIe siècle pour élaborer la harissa.',
        'Le zaatar complète ce dialogue méditerranéen en réunissant thym libanais (Origanum syriacum), thym sauvage, sumac et sésame.',
      ],
    },
    references: [
      {
        citation: 'Khalil, M., et al. (2022). Unraveling the beneficial effects of herbal Lebanese mixture “Za’atar”. Journal of Functional Foods.',
        url: 'https://doi.org/10.1016/j.jff.2022.104993',
      },
      {
        citation: 'Encyclopaedia Britannica (s. f.). Harissa.',
        url: 'https://www.britannica.com/topic/harissa',
      },
      {
        citation: 'Jewish Food Society (s. f.). Slata mechouia (grilled tomato and pepper salad).',
        url: 'https://www.jewishfoodsociety.org/recipes/slata-mechouia-grilled-tomato-and-pepper-salad',
      },
    ],
  },

  'lubina-asada': {
    id: 'lubina-asada',
    category: 'pase',
    century: 'XVII',
    eraLabel: { es: 'Siglo XVII · Cortes europeas y rutas portuguesas', en: '17th Century · European Courts & Spice Routes', fr: 'XVIIe siècle · Cours européennes et routes maritimes' },
    title: {
      es: 'Lubina asada, untuoso de anacardo y miso de café',
      en: 'Roasted sea bass, cashew cream & coffee miso',
      fr: 'Bar rôti, onctueux de noix de cajou et miso de café',
    },
    ingredients: {
      es: 'Lubina asada, untuoso de anacardo, cogollo a la brasa y miso de café',
      en: 'Roasted sea bass, cashew emulsion, grilled baby gem & coffee miso',
      fr: 'Bar rôti, onctueux de cajou, sucrine braisée et miso de café',
    },
    narrative: {
      es: [
        'La cocina cortesana de los Austrias quedó codificada en el Arte de cocina de Francisco Martínez Montiño (1611), con 508 recetas que definen el gusto barroco español.',
        'En ese mismo siglo XVII el café se puso de moda en las cortes europeas a través de un embajador otomano en Francia, mientras que ya en el siglo XVI los portugueses habían llevado el anacardo desde Brasil hasta África y Goa, su principal enclave en las Indias Orientales.',
      ],
      en: [
        'Habsburg court gastronomy was codified in Francisco Martínez Montiño’s 1611 Arte de cocina, a landmark 508-recipe treatise of the Spanish Baroque.',
        'During the same 17th century, coffee became fashionable across European courts via an Ottoman ambassador in France, while Portuguese navigators had already carried the cashew from Brazil to Africa and Goa in the 16th century.',
      ],
      fr: [
        'La cuisine de cour des Habsbourg fut codifiée dans l’Arte de cocina de Francisco Martínez Montiño (1611), fort de 508 recettes baroques.',
        'Au XVIIe siècle, le café conquit les cours européennes via un ambassadeur ottoman en France, tandis que les Portugais avaient déjà diffusé la noix de cajou du Brésil vers l’Afrique et Goa au XVIe siècle.',
      ],
    },
    references: [
      {
        citation: 'Nadeau, C. A. (2020). Food Fit for a King: Exploring Royal Recipes in Francisco Martínez Montiño’s 1611 Cookbook. Bulletin of Spanish Studies.',
        url: 'https://doi.org/10.1080/14753820.2020.1699333',
      },
      {
        citation: 'Pérez Samper, M. Á. (2003). La alimentación en la corte española del siglo XVIII. Cuadernos de Historia Moderna, Anejos, 2.',
      },
      {
        citation: 'Guterres, L., et al. (2023). East Timor as an important source of cashew genetic diversity. PeerJ, 11, e14894.',
        url: 'https://doi.org/10.7717/peerj.14894',
      },
    ],
  },

  'castanuelas': {
    id: 'castanuelas',
    category: 'pase',
    century: 'XI',
    eraLabel: { es: 'Siglo XI · Fronteras e identidad en la Iberia medieval', en: '11th Century · Identity in Medieval Iberia', fr: 'XIe siècle · Identité dans l’Ibérie médiévale' },
    title: {
      es: 'Castañuelas, toffee de azafrán, calamar y caviar',
      en: 'Castañuela, saffron toffee, squid & caviar',
      fr: 'Castañuela, caramel au safran, calamar et caviar',
    },
    ingredients: {
      es: 'Castañuela, toffee de azafrán, calamar, cebolleta frita y caviar',
      en: 'Castañuela, saffron toffee, squid, crispy spring onion & caviar',
      fr: 'Castañuela, toffee de safran, calamar, ciboule frite et caviar',
    },
    narrative: {
      es: [
        'En la Iberia medieval, la arqueozoología demuestra que el consumo de cerdo —o la abstinencia de él— funcionó como uno de los marcadores más claros de identidad etnorreligiosa y política alimentaria entre las distintas comunidades peninsulares.',
      ],
      en: [
        'In medieval Iberia, zooarchaeological research shows that pork consumption —or its abstention— served as one of the sharpest markers of ethnoreligious identity and gastro-politics across Iberian communities.',
      ],
      fr: [
        'Dans l’Ibérie médiévale, l’archéozoologie démontre que la consommation de porc —ou son abstinence— constitua un marqueur majeur d’identité ethno-religieuse entre les communautés péninsulaires.',
      ],
    },
    references: [
      {
        citation: 'García García, M. (2023). Pork consumption, gastro-politics and social Islamisation in early al-Andalus (8th–10th centuries). Journal of Medieval Iberian Studies.',
        url: 'https://doi.org/10.1080/17546559.2023.2204862',
      },
      {
        citation: 'Grau-Sologestoa, I. (2023). Food taboos in medieval Iberia: the zooarchaeology of socio-cultural differences. Anthropozoologica.',
        url: 'https://doi.org/10.5252/anthropozoologica2023v58a3',
      },
    ],
  },

  'ostra-vapor': {
    id: 'ostra-vapor',
    category: 'pase',
    century: 'XII',
    eraLabel: { es: 'Siglo XII · Herencia del garum y murrī', en: '12th Century · Legacy of Garum & Murrī', fr: 'XIIe siècle · Héritage du garum et murrī' },
    title: {
      es: 'Ostra al vapor, pochas, berenjena y garum',
      en: 'Steamed oyster, white beans, aubergine & garum',
      fr: 'Huître vapeur, haricots pochas, aubergine et garum',
    },
    ingredients: {
      es: 'Ostra al vapor, pochas, berenjena, garum (murrī) y piñones',
      en: 'Steamed oyster, tender white beans, aubergine, fish garum (murrī) & pine nuts',
      fr: 'Huître à la vapeur, pochas, aubergine, garum (murrī) et pignons',
    },
    narrative: {
      es: [
        'Ya en época romana las ostras (Ostrea edulis) viajaban tierra adentro hasta asentamientos del interior peninsular como el campamento romano de Cidadela (A Coruña).',
        'En la cocina medieval islámica pervivió el almorí (murrī) de pescado, un fermento marino elaborado con pescado menudo que dialoga con el antiguo garum mediterráneo.',
      ],
      en: [
        'Already in Roman times, oysters (Ostrea edulis) were transported inland to settlements such as the Roman camp of Cidadela in northwestern Iberia.',
        'Medieval Islamic gastronomy preserved fish murrī (almorí), a fermented marine condiment crafted from small fish in dialogue with ancient Mediterranean garum.',
      ],
      fr: [
        'Dès l’époque romaine, les huîtres (Ostrea edulis) voyageaient jusqu’aux campements de l’intérieur de la péninsule, comme à Cidadela (La Corogne).',
        'La cuisine islamique médiévale conserva le murrī de poisson, un condiment fermenté qui prolonge l’héritage du garum antique.',
      ],
    },
    references: [
      {
        citation: 'Fernández Rodríguez, C., et al. (2020). Productos del mar en los asentamientos de interior en el noroeste de la Península Ibérica en época romana. Estudios Humanísticos. Historia.',
        url: 'https://doi.org/10.18002/ehh.i17.7654',
      },
      {
        citation: 'Anagnostakis, I. (2024). Sweet and Salty Recipes: Some Examples from the Muslim and Byzantine Culinary and Medicinal Common Tradition. Studia Ceranea.',
        url: 'https://doi.org/10.18778/2084-140x.14.15',
      },
    ],
  },

  'lomo-ciervo': {
    id: 'lomo-ciervo',
    category: 'pase',
    century: 'XVIII',
    eraLabel: { es: 'Siglo XVIII · Caza real y Nueva España', en: '18th Century · Royal Game & New Spain', fr: 'XVIIIe siècle · Chasse royale et Nouvelle-Espagne' },
    title: {
      es: 'Lomo de ciervo, castaña ahumada y mole negro poblano',
      en: 'Venison loin, smoked chestnut & black mole poblano',
      fr: 'Longe de cerf, châtaigne fumée et mole negro poblano',
    },
    ingredients: {
      es: 'Lomo de ciervo, bombón de castaña ahumada, fondo oscuro con chocolate y mole negro poblano',
      en: 'Venison loin, smoked chestnut bonbon, dark chocolate jus & black mole poblano',
      fr: 'Longe de cerf, bonbon de châtaigne fumée, jus au chocolat et mole negro poblano',
    },
    narrative: {
      es: [
        'La historia social del siglo XVIII confirma que la caza mayor —el ciervo o venado— era una regalía estrictamente reservada a la Corona y a la nobleza territorial, protegida por severas ordenanzas cinegéticas.',
        'Al otro lado del Atlántico, en Nueva España, el mole se elaboraba con guajolote, chiles tostados y granos de cacao, cuyo sabor los españoles adaptaron incorporando especias de Oriente y de España.',
      ],
      en: [
        '18th-century social history confirms that big game —especially venison— remained a royal prerogative strictly reserved for the Crown and landed nobility under severe hunting ordinances.',
        'Across the Atlantic in New Spain, mole combined turkey, toasted chilies, and cacao beans, whose flavor Spaniards adapted by blending spices from the East and Iberia.',
      ],
      fr: [
        'L’histoire sociale du XVIIIe siècle confirme que le grand gibier —le cerf— demeurait un privilège strictement réservé à la Couronne et à la noblesse.',
        'En Nouvelle-Espagne, le mole mariait dinde, piments grillés et fèves de cacao, auxquels les Espagnols associèrent les épices d’Orient et d’Espagne.',
      ],
    },
    references: [
      {
        citation: 'Caro López, C. (2006). La caza en el siglo XVIII: sociedad de clase, mentalidad reglamentista. Hispania.',
        url: 'https://doi.org/10.3989/hispania.2006.v66.i224.27',
      },
      {
        citation: 'Quiróz, E. (2014). Comer en Nueva España. Privilegios y pesares de la sociedad en el siglo XVIII. Historia y Memoria.',
        url: 'https://doi.org/10.19053/20275137.2616',
      },
      {
        citation: 'Norton, M. (2006). Tasting Empire: Chocolate and the European Internalization of Mesoamerican Aesthetics. American Historical Review.',
        url: 'https://doi.org/10.1086/ahr.111.3.660',
      },
    ],
  },

  'pichon-asado': {
    id: 'pichon-asado',
    category: 'pase',
    century: 'X',
    eraLabel: { es: 'Siglo X · Aves de corral y Antiguo Egipto', en: '10th Century · Andalusi Poultry & Ancient Egypt', fr: 'Xe siècle · Volailles d’al-Andalus et Égypte antique' },
    title: {
      es: 'Pichón asado, foie y ganache de algarroba',
      en: 'Roasted squab, foie gras & carob ganache',
      fr: 'Pigeon rôti, foie gras et ganache de caroube',
    },
    ingredients: {
      es: 'Pichón asado, foie de pato, ganache de algarroba y fondo oscuro aromático',
      en: 'Roasted squab, duck foie gras, carob ganache & aromatic dark jus',
      fr: 'Pigeon rôti, foie gras de canard, ganache de caroube et jus corsé aromatique',
    },
    narrative: {
      es: [
        'En las mesas de al-Ándalus ocupaban un lugar central las aves de corral —pollos, gallinas, pato, oca, pichón y perdiz— apreciadas por médicos y cocineros por su delicadeza.',
        'La técnica del engorde forzado de aves, base histórica del foie gras, se documenta por primera vez en el Antiguo Egipto, enlazando el Mediterráneo oriental con la tradición cordobesa.',
      ],
      en: [
        'Poultry —chickens, ducks, geese, squab, and partridge— held a central place at Andalusi tables, prized by both physicians and cooks for its delicacy.',
        'Force-feeding of waterfowl, the historical foundation of foie gras, was first recorded in Ancient Egypt, linking the eastern Mediterranean to Córdoba’s culinary memory.',
      ],
      fr: [
        'Les volailles —poulets, canards, oies, pigeons et perdrix— tenaient une place privilégiée sur les tables d’al-Andalus.',
        'Le gavage des palmipèdes, origine du foie gras, est attesté dès l’Égypte antique, reliant la Méditerranée orientale à l’héritage cordouan.',
      ],
    },
    references: [
      {
        citation: 'Salas-Salvadó, J., et al. (2006). Diet and dietetics in al-Andalus. British Journal of Nutrition.',
        url: 'https://doi.org/10.1079/BJN20061710',
      },
      {
        citation: 'Guémené, D., & Guy, G. (2004). The past, present and future of force-feeding and “foie gras” production. World’s Poultry Science Journal.',
        url: 'https://doi.org/10.1079/wps20040016',
      },
    ],
  },

  'granada-postre': {
    id: 'granada-postre',
    category: 'postre',
    century: 'XVII',
    eraLabel: { es: 'Siglo XVII · Cervantes y la fruta milenaria', en: '17th Century · Cervantes & the Ancient Fruit', fr: 'XVIIe siècle · Cervantès et le fruit millénaire' },
    title: {
      es: 'Granada, bizcocho, sorbete de yogur y helado de vinagre',
      en: 'Pomegranate, sponge cake, yogurt sorbet & vinegar ice cream',
      fr: 'Grenade, biscuit, sorbet au yaourt et glace au vinaigre',
    },
    ingredients: {
      es: 'Granada, bizcocho de granada, sorbete de yogur, helado de vinagre y nieve de granada con romero',
      en: 'Pomegranate, pomegranate sponge, yogurt sorbet, vinegar ice cream & rosemary pomegranate snow',
      fr: 'Grenade, biscuit de grenade, sorbet au yaourt, glace au vinaigre et neige au romarin',
    },
    narrative: {
      es: [
        'Domesticada hace unos cinco mil años entre Irán, Turkmenistán y el norte de la India, la granada fue difundida por marinos y comerciantes a través del Mediterráneo hasta llegar a España y Portugal.',
        'En el siglo XVII, Miguel de Cervantes la convierte en símbolo de refinamiento cortés en la Segunda parte de Don Quijote de la Mancha (1615).',
      ],
      en: [
        'Domesticated some five thousand years ago across Iran, Turkmenistan, and northern India, the pomegranate traveled with sailors and merchants across the Mediterranean to Iberia.',
        'In 1615, Miguel de Cervantes turned it into a playful emblem of courtly table manners in the second part of Don Quixote.',
      ],
      fr: [
        'Domestiquée il y a cinq mille ans entre l’Iran, le Turkménistan et le nord de l’Inde, la grenade gagna l’Espagne et le Portugal par les routes maritimes méditerranéennes.',
        'En 1615, Miguel de Cervantès en fait un symbole de raffinement de table dans la seconde partie de Don Quichotte.',
      ],
    },
    quote: {
      text: {
        es: '«Comía con tenedor las uvas, y aun los granos de la granada».',
        en: '“He ate grapes with a fork, and even the very seeds of the pomegranate.”',
        fr: '« Il mangeait les raisins à la fourchette, et jusqu’aux grains de la grenade. »',
      },
      author: {
        es: 'Miguel de Cervantes, Don Quijote de la Mancha, II, cap. LXII (1615)',
        en: 'Miguel de Cervantes, Don Quixote, Part II, Ch. LXII (1615)',
        fr: 'Miguel de Cervantès, Don Quichotte, II, chap. LXII (1615)',
      },
    },
    references: [
      {
        citation: 'Cervantes, M. de (1615/1998). Don Quijote de la Mancha, II, cap. LXII (F. Rico, dir.). Centro Virtual Cervantes.',
        url: 'https://cvc.cervantes.es/literatura/clasicos/quijote/Edicion/parte2/cap62/default.htm',
      },
      {
        citation: 'Chandra, R., et al. (2010). Origin, History and Domestication of Pomegranate. Zenodo.',
        url: 'https://doi.org/10.5281/zenodo.24428527',
      },
    ],
  },

  'moneda-colon': {
    id: 'moneda-colon',
    category: 'postre',
    century: 'XV',
    eraLabel: { es: 'Siglo XV · Guanahaní, 13 de octubre de 1492', en: '15th Century · Guanahaní, October 13, 1492', fr: 'XVe siècle · Guanahaní, 13 octobre 1492' },
    title: {
      es: 'Moneda de Colón, té negro ahumado y naranja amarga',
      en: 'Columbus’s Coin, smoked black tea & bitter orange',
      fr: 'Pièce de Colomb, thé noir fumé et orange amère',
    },
    ingredients: {
      es: 'Moneda de Colón (ceitil), té negro ahumado y naranja amarga',
      en: 'Columbus’s coin (ceitil), smoked black tea & bitter orange',
      fr: 'Pièce de Colomb (ceitil), thé noir fumé et orange amère',
    },
    narrative: {
      es: [
        'El 13 de octubre de 1492, al día siguiente de tocar tierra en la isla de Guanahaní (San Salvador, Bahamas), Cristóbal Colón describió el primer trueque con sus habitantes.',
        'El ceitil —la moneda portuguesa citada en el diario de a bordo— equivalía en tiempos de Alfonso V a la sexta parte de un real blanco, simbolizando el nacimiento de una nueva economía atlántica.',
      ],
      en: [
        'On October 13, 1492 —the day after landing on the island of Guanahaní (San Salvador, Bahamas)— Christopher Columbus recorded the very first barter with its inhabitants.',
        'The ceitil, the Portuguese coin cited in his ship’s log, was worth one-sixth of a silver real under Afonso V, symbolizing the dawn of a new Atlantic exchange.',
      ],
      fr: [
        'Le 13 octobre 1492, au lendemain du débarquement sur l’île de Guanahaní (San Salvador, Bahamas), Christophe Colomb consigna le premier troc avec ses habitants.',
        'Le ceitil —monnaie portugaise mentionnée dans le journal de bord— valait sous Alphonse V le sixième d’un réal blanc, emblème de la naissance d’un nouveau monde atlantique.',
      ],
    },
    quote: {
      text: {
        es: '«Fasta los pedaços de las escudillas y de las taças de vidro rotas» equivalían a «16 ovillos de algodón».',
        en: '“Even shards of broken bowls and glass cups” were exchanged for “sixteen skeins of cotton.”',
        fr: '« Jusqu’aux tessons d’écuelles et de coupes de verre brisées » s’échangeaient contre « seize pelotes de coton ».',
      },
      author: {
        es: 'Diario de Cristóbal Colón, 13 de octubre de 1492 (Taviani, 1992)',
        en: 'Christopher Columbus’s Logbook, October 13, 1492 (Taviani, 1992)',
        fr: 'Journal de Christophe Colomb, 13 octobre 1492 (Taviani, 1992)',
      },
    },
    references: [
      {
        citation: 'Taviani, P. E. (1992). Fecha inolvidable: 12 de octubre de 1492. Lugar: isla Guanahaní. Atenea.',
        url: 'https://doi.org/10.29393/at465-2fipt10002',
      },
      {
        citation: 'Gil Curado, T. (2019). O Ceitil. Um símbolo da Modernidade portuguesa e a sua evolução estética (1440–1570). Documenta et Instrumenta.',
        url: 'https://doi.org/10.5209/docu.64059',
      },
      {
        citation: 'Varela Marcos, J. (2014). Los recorridos por el Caribe del primer viaje de Colón. Revista de Estudios Colombinos.',
      },
    ],
  },
};

export const PETITS_FOURS: CourseItem[] = [
  {
    id: 'petit-lokum',
    category: 'petit',
    century: 'X',
    eraLabel: { es: 'Siglo X · Bagdad y Anatolia', en: '10th Century · Baghdad & Anatolia', fr: 'Xe siècle · Bagdad et Anatolie' },
    title: { es: 'Lokum', en: 'Lokum (Turkish Delight)', fr: 'Loukoum' },
    ingredients: {
      es: 'Herencia del fālūdhaj abasí y la pelte anatolia',
      en: 'Heritage of Abbasid fālūdhaj & Anatolian pelte',
      fr: 'Héritage du fālūdhaj abbasside et de la pelte anatolienne',
    },
    narrative: {
      es: [
        'El recetario bagdadí del siglo X de Ibn Sayyār al-Warrāq documenta el fālūdhaj, el dulce más emblemático que los bizantinos adoptaron del mundo árabe. La delicia turca moderna deriva de la pelte, una gelatina conocida en Anatolia desde el siglo XV.',
      ],
      en: [
        'Ibn Sayyār al-Warrāq’s 10th-century Baghdad cookbook records fālūdhaj, the iconic confection Byzantium adopted from the Arab world. Modern Turkish delight descends from pelte, a gelled sweet known in Anatolia since the 15th century.',
      ],
      fr: [
        'Le recueil bagdadi du Xe siècle d’Ibn Sayyār al-Warrāq décrit le fālūdhaj, confiserie emblématique adoptée par Byzance. Le loukoum moderne dérive de la pelte anatolienne du XVe siècle.',
      ],
    },
    references: [
      {
        citation: 'Anagnostakis, I. (2024). Sweet and Salty Recipes. Studia Ceranea.',
        url: 'https://doi.org/10.18778/2084-140x.14.15',
      },
      {
        citation: 'Güney, S. K. (2023). Foods spreading from Turkish cuisine to the world. JOMAT.',
        url: 'https://doi.org/10.31822/jomat.2023-8-2-159',
      },
    ],
  },
  {
    id: 'petit-pistacho-jazmin',
    category: 'petit',
    century: 'XIII',
    eraLabel: { es: 'Siglo XIII · Ibn Razīn al-Tujībī', en: '13th Century · Ibn Razīn al-Tujībī', fr: 'XIIIe siècle · Ibn Razīn al-Tujībī' },
    title: { es: 'Delicia de Pistacho y Jazmín', en: 'Pistachio & Jasmine Delight', fr: 'Délice à la Pistache et au Jasmin' },
    ingredients: {
      es: 'Pasta densa de almidón, miel, aromas florales y pistacho',
      en: 'Dense starch confection, honey, floral infusion & pistachio',
      fr: 'Pâte d’amidon, miel, notes florales et pistache',
    },
    narrative: {
      es: [
        'El recetario del siglo XIII del erudito andalusí Ibn Razīn al-Tujībī reúne las mejores elaboraciones de al-Ándalus y el Magreb. Las tradiciones islámica y bizantina compartían dulces de pasta densa hechos con almidón, harina refinada, miel, jarabe de rosas y frutos secos.',
      ],
      en: [
        'Thirteenth-century Andalusi scholar Ibn Razīn al-Tujībī compiled the finest dishes of al-Andalus and the Maghreb. Islamic and Byzantine kitchens shared dense confections made with starch, fine flour, honey, rose syrup, and nuts.',
      ],
      fr: [
        'Le recueil du XIIIe siècle d’Ibn Razīn al-Tujībī rassemble la quintessence culinaire d’al-Andalus et du Maghreb, où les confiseries denses au miel, sirop de rose et fruits secs reliaient traditions islamique et byzantine.',
      ],
    },
    references: [
      {
        citation: 'Brisville, M. (2023). Review of Nasrallah, Best of Delectable Foods and Dishes by Ibn Razīn al-Tujībī. REMMM.',
        url: 'https://doi.org/10.4000/remmm.19150',
      },
    ],
  },
  {
    id: 'petit-bunuelo-maiz',
    category: 'petit',
    century: 'XV',
    eraLabel: { es: 'Siglo XV · 1493 y los buñuelos andalusíes', en: '15th Century · 1493 & Andalusi Fritters', fr: 'XVe siècle · 1493 et beignets d’al-Andalus' },
    title: { es: 'Buñuelo de Maíz', en: 'Maize Fritter (Buñuelo)', fr: 'Beignet de Maïs' },
    ingredients: {
      es: 'Semillas de maíz llegadas en 1493 sobre técnica andalusí de fritura',
      en: 'Maize cultivars brought in 1493 meeting Andalusi fritter craft',
      fr: 'Maïs rapporté en 1493 et art andalou du beignet',
    },
    narrative: {
      es: [
        'Al regresar a España en 1493, Cristóbal Colón llevó consigo semillas de varios cultivares de maíz. Ese grano americano se injertó sobre una técnica ya madura en la península: los recetarios andalusíes del siglo XIII incluían múltiples variedades de buñuelos.',
      ],
      en: [
        'Upon returning to Spain in 1493, Columbus brought seeds of several maize cultivars. This American grain met an established local craft: 13th-century Andalusi cookbooks already featured numerous styles of fritters (buñuelos).',
      ],
      fr: [
        'En 1493, Colomb rapporta en Espagne plusieurs variétés de maïs. Cette céréale américaine rencontra un savoir-faire ancien : les recueils d’al-Andalus du XIIIe siècle décrivaient déjà de nombreux beignets.',
      ],
    },
    references: [
      {
        citation: 'Paliwal, R. L. (2001). Origen, evolución y difusión del maíz. FAO.',
        url: 'https://www.fao.org/4/x7650s/x7650s03.htm',
      },
    ],
  },
  {
    id: 'petit-vino-lactico',
    category: 'petit',
    century: 'XVIII',
    eraLabel: { es: 'Siglo XVIII · Jerez y el Candiel (1783)', en: '18th Century · Jerez & Candiel (1783)', fr: 'XVIIIe siècle · Xérès et Candiel (1783)' },
    title: { es: 'Vino Láctico con Tocino de Cielo', en: 'Lactic Wine & Tocino de Cielo', fr: 'Vin Lactique et Tocino de Cielo' },
    ingredients: {
      es: 'Clarificación jerezana, yema de huevo, azúcar y memoria del Candiel',
      en: 'Sherry fining heritage, egg yolk, sugar & Candiel memory',
      fr: 'Collage du Xérès, jaune d’œuf, sucre et mémoire du Candiel',
    },
    narrative: {
      es: [
        'En Jerez el vino se clarificaba con claras de huevo, dando pie a la célebre tradición conventual de aprovechar las yemas sobrantes en el tocino de cielo.',
        'Su unión con el vino evoca el Candiel, definido ya por el Diccionario de la Real Academia de 1783 como «manjar delicado que se hace con vino blanco, yemas de huevo, azúcar y otras especies».',
      ],
      en: [
        'In Jerez, sherry was fined with egg whites, giving rise to the celebrated convent tradition of turning surplus yolks into tocino de cielo.',
        'Pairing it with wine evokes Candiel, defined by the 1783 Royal Spanish Academy dictionary as a “delicate confection made with white wine, egg yolks, sugar, and spices.”',
      ],
      fr: [
        'À Xérès, le vin était collé au blanc d’œuf, nourrissant la tradition conventuelle du tocino de cielo aux jaunes d’œufs.',
        'Son mariage avec le vin évoque le Candiel, défini dès 1783 par l’Académie royale espagnole comme un mets délicat au vin blanc, jaunes d’œufs, sucre et épices.',
      ],
    },
    references: [
      {
        citation: 'Doncel, C. (2020). Candiel, el combinado alcohólico que daban a niños débiles. El País – El Comidista.',
        url: 'https://elpais.com/gastronomia/el-comidista/2020/06/16/articulo/1592293291_720292.html',
      },
      {
        citation: 'Cosas de Comé (2024). La leyenda jerezana del tocino de cielo.',
        url: 'https://cadiz.cosasdecome.es/la-leyenda-jerezana-del-tocino-de-cielo/',
      },
    ],
  },
  {
    id: 'petit-bombon-platano',
    category: 'petit',
    century: 'X',
    eraLabel: { es: 'Siglo X · Calendario de Córdoba (961)', en: '10th Century · Calendar of Córdoba (961)', fr: 'Xe siècle · Calendrier de Cordoue (961)' },
    title: { es: 'Bombón de Plátano', en: 'Banana Bonbon', fr: 'Bonbon à la Banane' },
    ingredients: {
      es: 'Azúcar de caña andalusí y banano (mawz) aclimatado en la costa de Málaga',
      en: 'Andalusi cane sugar & banana (mawz) acclimated along the Málaga coast',
      fr: 'Sucre de canne d’al-Andalus et bananier (mawz) acclimaté à Malaga',
    },
    narrative: {
      es: [
        'El bombón se apoya en el dominio del azúcar de caña, artículo de lujo de la aristocracia de al-Ándalus. El plátano (mawz) llegó hacia el siglo X —citado en el Calendario de Córdoba de 961— y se aclimató en los jardines andalusíes y la costa de Málaga.',
      ],
      en: [
        'This bonbon draws on the mastery of cane sugar —a luxury of the Andalusi aristocracy— and the banana (mawz), which reached al-Andalus by the 10th century, recorded in the Calendar of Córdoba (961) and acclimated along the Málaga coast.',
      ],
      fr: [
        'Ce bonbon repose sur la maîtrise du sucre de canne, luxe de l’aristocratie d’al-Andalus, et sur la banane (mawz), mentionnée dès le Calendrier de Cordoue (961) et acclimatée sur la côte de Malaga.',
      ],
    },
    references: [
      {
        citation: 'Fábregas García, A. (2014). El azúcar de caña en el mundo mediterráneo medieval. Universidad de Granada.',
        url: 'https://doi.org/10.5281/zenodo.10567134',
      },
      {
        citation: 'Bolens, L. (1992). Jardines de Al-Andalus: naturaleza e historia de un encuentro cultural. Cuadernos de La Alhambra.',
      },
    ],
  },
];
