// Les étapes à suivre pour chaque chapitre d'anglais. Chaque correction a les mêmes étapes, dans le même ordre.
const M = (quand, ...etapes) => [{ quand, etapes }];
const TEMPS = ['Trouve l\'indice de temps', 'Choisis la forme du verbe', 'Écris la réponse'];
const VOCABULAIRE = ['Comprends le mot important', 'Élimine les pièges', 'Donne la réponse'];
const ECRIRE = ['Relis la consigne', 'Pense à la forme du texte', 'Donne la réponse'];

export const METHODES_EN = {
  // Les temps
  'en-past': M('Mettre un verbe au past simple', ...TEMPS),
  'en-continuous': M('Choisir entre action longue et action courte', 'Trouve l\'action longue et l\'action courte', 'Choisis la forme du verbe', 'Écris la réponse'),
  'en-perfect': M('Employer le present perfect', ...TEMPS),
  'en-pluperfect': M('Employer le past perfect', 'Cherche ce qui s\'est passé en premier', 'Choisis la forme du verbe', 'Écris la réponse'),
  'en-future': M('Parler du futur', ...TEMPS),
  'en-modals': M('Choisir ou remplacer un modal', 'Trouve l\'idée ou le modal', 'Choisis la bonne forme', 'Écris la réponse'),
  'en-verbforms': M('Choisir to, -ing ou le verbe tout simple', 'Regarde le mot juste avant', 'Applique la règle de ce mot', 'Écris la réponse'),
  'en-irregular': M('Trouver la forme d\'un verbe irrégulier', 'Cherche quelle forme il faut', 'Récite les trois formes', 'Écris la réponse'),
  // La phrase
  'en-questions': M('Poser une question ou dire non', 'Cherche le petit verbe', 'Place le petit verbe', 'Écris la phrase'),
  'en-tags': M('Trouver le tag', 'Regarde si la phrase est positive ou négative', 'Inverse et prends un pronom', 'Écris le tag'),
  'en-short': M('Répondre en deux ou trois mots', 'Regarde la première phrase', 'Choisis le petit verbe', 'Écris la réponse'),
  'en-relatives': M('Choisir le pronom relatif', 'Regarde les mots avant et après', 'Personne, chose, lieu ou possession ?', 'Écris la réponse'),
  'en-linkers': M('Choisir le mot de liaison', 'Cherche le lien entre les idées', 'Choisis le mot', 'Écris la phrase'),
  'en-exclamations': M('Choisir how ou what', 'Cherche un nom', 'Applique la règle', 'Écris la phrase'),
  // Le nom et ses mots
  'en-nouns': M('Mettre un nom au pluriel', 'Regarde la fin du nom', 'Applique la règle', 'Écris la réponse'),
  'en-articles': M('Choisir l\'article', 'Regarde le nom et son premier son', 'Applique la règle', 'Écris la réponse'),
  'en-quantifiers': M('Choisir le mot de quantité', 'Demande-toi si on peut compter', 'Applique la règle', 'Écris la réponse'),
  'en-pronouns': M('Choisir le pronom', 'Regarde qui, et la place dans la phrase', 'Choisis la famille de pronoms', 'Écris la réponse'),
  'en-prepositions': M('Choisir la préposition', 'Regarde le verbe, l\'adjectif ou le moment', 'Rappelle-toi l\'expression', 'Écris la réponse'),
  'en-makedo': M('Choisir make ou do', 'Regarde le mot qui suit', 'Rappelle-toi l\'expression', 'Écris la réponse'),
  // Vocabulaire
  'en-words': M('Fabriquer un mot', 'Cherche la nature du mot demandé', 'Choisis le début ou la fin du mot', 'Écris la réponse'),
  ...Object.fromEntries(['en-synonyms', 'en-health', 'en-environment', 'en-population', 'en-society'].map((id) => [id, M('Trouver le bon mot', ...VOCABULAIRE)])),
  // Lire et écrire
  'en-reading': M('Comprendre un texte', 'Trouve la phrase du texte', 'Compare le sens', 'Donne la réponse'),
  'en-answers': M('Répondre par une phrase', 'Regarde le mot de la question', 'Cherche l\'information', 'Écris la phrase'),
  ...Object.fromEntries([['en-opinion', 'Donner son avis'], ['en-letter', 'Écrire à un ami'], ['en-situation', 'Répondre à trois consignes']].map(([id, quand]) => [id, M(quand, ...ECRIRE)])),
};
