// Les étapes à suivre pour chaque chapitre de français. Chaque correction a les mêmes étapes, dans le même ordre.
const M = (quand, ...etapes) => ({ quand, etapes });
const ECRIRE = ['Relis la consigne', 'Pense à la règle du texte', 'Donne la réponse'];

export const METHODES_FR = {
  // Grammaire
  'fr-nature': [M('Trouver la nature d\'un mot', 'Regarde ce que fait le mot', 'Fais un essai', 'Donne la nature')],
  'fr-fonctions': [M('Trouver la fonction d\'un mot', 'Pose la question', 'Vérifie', 'Donne la fonction')],
  'fr-expansions': [M('Développer un groupe nominal', 'Trouve le nom principal', 'Choisis l\'outil', 'Écris la réponse'), M('Reconnaître un complément du nom, un adjectif, une relative', 'Trouve le nom complété', 'Regarde le premier mot du groupe', 'Donne la réponse')],
  'fr-phrases': [M('Reconnaître le type ou la forme', 'Regarde le verbe et le point final', 'Cherche ce que veut celui qui parle', 'Donne la réponse'), M('Transformer une phrase', 'Repère ce qui doit changer', 'Change les mots', 'Écris la phrase')],
  'fr-registres': [M('Reconnaître un registre', 'Regarde les mots', 'Regarde la construction', 'Donne le registre'), M('Changer de registre', 'Trouve ce qui est familier ou soutenu', 'Remplace', 'Écris la phrase')],
  'fr-relief': [M('Nommer le procédé', 'Trouve le groupe mis en valeur', 'Regarde comment il est mis en valeur', 'Nomme le procédé'), M('Mettre un groupe en relief, ou enlever le relief', 'Trouve le groupe', 'Choisis ou enlève l\'outil', 'Écris la phrase')],
  'fr-degres': [M('Reconnaître le degré', 'Regarde les mots devant l\'adjectif', 'Cherche une comparaison', 'Nomme le degré'), M('Changer le degré', 'Note le degré demandé', 'Choisis les mots', 'Écris la phrase')],
  'fr-pronoms': [M('Remplacer un groupe par un pronom', 'Trouve la fonction du groupe', 'Regarde la préposition ou l\'article', 'Écris la réponse')],
  'fr-circonstances': [M('Trouver le lien entre deux faits', 'Sépare les deux faits', 'Cherche ce que le deuxième dit du premier', 'Donne la réponse'), M('Compléter avec le bon mot', 'Cherche le lien à exprimer', 'Regarde le mode du verbe', 'Écris la réponse')],
  'fr-transformer': [M('Passer du groupe à la subordonnée, ou l\'inverse', 'Trouve le sens du groupe', 'Cherche le verbe ou le nom de la même famille', 'Écris la phrase')],
  // Conjugaison
  'fr-composes': [M('Former un temps composé', 'Choisis l\'auxiliaire', 'Mets-le au bon temps', 'Ajoute le participe passé'), M('Reconnaître un temps composé', 'Trouve l\'auxiliaire', 'Donne le temps de l\'auxiliaire', 'Nomme le temps')],
  'fr-modes': [M('Choisir le bon mode', 'Cherche ce qui commande le mode', 'Trouve la forme', 'Écris la réponse')],
  'fr-valeurs': [M('Trouver la valeur ou le bon temps', 'Repère les indices', 'Demande-toi ce que fait l\'action', 'Donne la réponse')],
  // Orthographe
  'fr-pronominaux': [M('Accorder un verbe pronominal', 'Pose la question avec « avoir »', 'Cherche où est la réponse', 'Accorde et écris')],
  'fr-accords': [M('Accorder un verbe ou un adjectif', 'Trouve le mot qui commande', 'Pense à la règle', 'Accorde et écris')],
  'fr-homophones': [M('Choisir entre des mots qui se prononcent pareil', 'Regarde le mot d\'à côté', 'Fais l\'essai', 'Écris le bon mot')],
  'fr-ponctuation': [M('Choisir le signe ou la lettre', 'Cherche ce que dit la phrase', 'Pense à la règle', 'Donne la réponse')],
  'fr-dictee': [M('Écrire un mot sans faute', 'Trouve la difficulté', 'Applique la règle', 'Écris la réponse')],
  // Vocabulaire
  'fr-derives': [M('Former un mot de la même famille', 'Trouve le radical', 'Ajoute ou enlève un morceau', 'Écris la réponse')],
  'fr-sens': [M('Comparer deux mots', 'Cherche le sens du mot', 'Compare avec l\'autre mot', 'Donne la réponse')],
  'fr-champs': [M('Trouver un champ lexical ou un sens', 'Cherche le thème de la phrase', 'Compare les mots', 'Donne la réponse')],
  // Lire
  'fr-comprendre': [M('Répondre à une question sur un texte', 'Souligne le mot important de la question', 'Retourne au texte', 'Réponds')],
  'fr-types': [M('Trouver le type d\'un texte', 'Cherche le but du texte', 'Relève les indices', 'Donne le type')],
  // Écrire
  'fr-lettre': [M('Écrire une lettre à un proche', ...ECRIRE)],
  'fr-lettre-officielle': [M('Écrire une lettre officielle', ...ECRIRE)],
  'fr-portrait': [M('Écrire un récit avec un portrait', ...ECRIRE)],
  'fr-dialogue': [M('Écrire un récit avec un dialogue', ...ECRIRE)],
  'fr-suite': [M('Écrire la suite ou le début d\'un texte', ...ECRIRE)],
  'fr-argumenter': [M('Écrire un texte argumentatif', ...ECRIRE)],
  'fr-debat': [M('Écrire un dialogue pour convaincre', ...ECRIRE)],
};
