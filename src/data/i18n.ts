export type Lang = 'es' | 'en' | 'fr';

export interface UIStrings {
  seasonTag: string;
  seasonTitle: string;
  seasonSubtitle: string;
  selectLanguage: string;
  enterHint: string;
  backToLanguage: string;
  backToMenus: string;
  chooseMenuKicker: string;
  chooseMenuTitle: string;
  chooseMenuSubtitle: string;
  coursesLabel: string;
  petitsIncluded: string;
  exploreMenu: string;
  modeImmersive: string;
  modeIndex: string;
  courseCounter: string;
  previous: string;
  next: string;
  timelineLabel: string;
  historicalContext: string;
  comparativeTitle: string;
  colElement: string;
  colAndalus: string;
  colToday: string;
  sourcesLabel: string;
  petitsSectionTitle: string;
  petitsSectionSubtitle: string;
  themeLight: string;
  themeSala: string;
  categoryLabels: {
    aperitivo: string;
    pase: string;
    postre: string;
    petit: string;
  };
  footerNote: string;
}

export const UI_STRINGS: Record<Lang, UIStrings> = {
  es: {
    seasonTag: 'CÓRDOBA · TEMPORADA 2027',
    seasonTitle: 'Pasados Posibles',
    seasonSubtitle: 'Un recorrido didáctico e inmersivo por diez siglos de cocina andalusí, comercio ultramarino y memoria culinaria.',
    selectLanguage: 'Seleccione su idioma',
    enterHint: 'Experiencia interactiva de sala · Paco Morales',
    backToLanguage: 'Idioma',
    backToMenus: 'Menús',
    chooseMenuKicker: 'MENÚS DEGUSTACIÓN · 2027',
    chooseMenuTitle: 'Elija su travesía',
    chooseMenuSubtitle: 'Cada menú articula un arco distinto de nuestra investigación histórica, acompañado de su respaldo documental.',
    coursesLabel: 'pases',
    petitsIncluded: '+ 5 petits fours históricos',
    exploreMenu: 'Iniciar recorrido',
    modeImmersive: 'Recorrido inmersivo',
    modeIndex: 'Carta completa',
    courseCounter: 'Pase',
    previous: 'Anterior',
    next: 'Siguiente',
    timelineLabel: 'Horizonte cronológico',
    historicalContext: 'Relato histórico y gastronómico',
    comparativeTitle: 'Evolución del trato de los productos',
    colElement: 'Elemento culinario',
    colAndalus: 'En la cocina de al-Ándalus',
    colToday: 'En la menestra actual',
    sourcesLabel: 'Respaldo documental y bibliografía',
    petitsSectionTitle: 'Petits Fours · Epílogo Dulce',
    petitsSectionSubtitle: 'Cinco bocados finales que enlazan Bagdad, al-Ándalus, el Caribe de 1493 y la Andalucía ilustrada.',
    themeLight: 'Luz',
    themeSala: 'Sala',
    categoryLabels: {
      aperitivo: 'Aperitivo',
      pase: 'Pase',
      postre: 'Postre',
      petit: 'Petit Four',
    },
    footerNote: 'Noor Restaurant · Córdoba · Contenido respaldado con bibliografía científica e histórica (Temporada 2027).',
  },
  en: {
    seasonTag: 'CÓRDOBA · 2027 SEASON',
    seasonTitle: 'Possible Pasts',
    seasonSubtitle: 'An immersive, didactic journey across ten centuries of Andalusi cuisine, maritime spice routes, and culinary memory.',
    selectLanguage: 'Select your language',
    enterHint: 'Interactive dining room experience · Paco Morales',
    backToLanguage: 'Language',
    backToMenus: 'Menus',
    chooseMenuKicker: 'TASTING MENUS · 2027',
    chooseMenuTitle: 'Choose your journey',
    chooseMenuSubtitle: 'Each menu traces a distinct arc of our historical research, backed by primary and academic sources.',
    coursesLabel: 'courses',
    petitsIncluded: '+ 5 historical petits fours',
    exploreMenu: 'Begin journey',
    modeImmersive: 'Immersive journey',
    modeIndex: 'Full menu',
    courseCounter: 'Course',
    previous: 'Previous',
    next: 'Next',
    timelineLabel: 'Chronological horizon',
    historicalContext: 'Historical & culinary context',
    comparativeTitle: 'Evolution of culinary ingredients',
    colElement: 'Culinary element',
    colAndalus: 'In al-Andalus cuisine',
    colToday: 'In today’s menestra',
    sourcesLabel: 'Documentary evidence & bibliography',
    petitsSectionTitle: 'Petits Fours · Sweet Epilogue',
    petitsSectionSubtitle: 'Five final bites connecting tenth-century Baghdad, al-Andalus, the 1493 Caribbean, and Enlightenment Andalusia.',
    themeLight: 'Light',
    themeSala: 'Dining Room',
    categoryLabels: {
      aperitivo: 'Appetizer',
      pase: 'Course',
      postre: 'Dessert',
      petit: 'Petit Four',
    },
    footerNote: 'Noor Restaurant · Córdoba · Research-backed historical content (2027 Season).',
  },
  fr: {
    seasonTag: 'CORDOUE · SAISON 2027',
    seasonTitle: 'Passés Possibles',
    seasonSubtitle: 'Un parcours didactique et immersif à travers dix siècles de cuisine andalouse, routes maritimes et mémoire culinaire.',
    selectLanguage: 'Choisissez votre langue',
    enterHint: 'Expérience interactive de table · Paco Morales',
    backToLanguage: 'Langue',
    backToMenus: 'Menus',
    chooseMenuKicker: 'MENUS DÉGUSTATION · 2027',
    chooseMenuTitle: 'Choisissez votre traversée',
    chooseMenuSubtitle: 'Chaque menu dessine un arc distinct de notre recherche historique, appuyé sur des sources documentaires.',
    coursesLabel: 'services',
    petitsIncluded: '+ 5 petits fours historiques',
    exploreMenu: 'Commencer le parcours',
    modeImmersive: 'Parcours immersif',
    modeIndex: 'Carte complète',
    courseCounter: 'Service',
    previous: 'Précédent',
    next: 'Suivant',
    timelineLabel: 'Horizon chronologique',
    historicalContext: 'Récit historique et gastronomique',
    comparativeTitle: 'Évolution du traitement des produits',
    colElement: 'Élément culinaire',
    colAndalus: 'Dans la cuisine d’al-Andalus',
    colToday: 'Dans la menestra actuelle',
    sourcesLabel: 'Sources documentaires et bibliographie',
    petitsSectionTitle: 'Petits Fours · Épilogue Sucré',
    petitsSectionSubtitle: 'Cinq bouchées finales reliant Bagdad, al-Andalus, les Caraïbes de 1493 et l’Andalousie des Lumières.',
    themeLight: 'Lumière',
    themeSala: 'Salle',
    categoryLabels: {
      aperitivo: 'Mise en bouche',
      pase: 'Service',
      postre: 'Dessert',
      petit: 'Petit Four',
    },
    footerNote: 'Noor Restaurant · Cordoue · Contenu étayé par des sources historiques et scientifiques (Saison 2027).',
  },
};
