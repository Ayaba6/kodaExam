import { bouge, construit } from '../maths/idees/films.js';
import { fleche, l, r, t } from '../maths/idees/traits.js';

// Les chapitres de français qui se regardent avant de se toucher.
const mot = (x, y, w, texte, c = 'case') => r(x, y, w, 30, c) + t(x + w / 2, y + 21, texte, c === 'case' ? '' : 'gras blanc');

export const FILMS_FR = {
  'fr-fonctions': construit(
    [6, 'Voici une phrase. Je commence toujours par le verbe.', [[0, mot(14, 74, 56, 'Awa') + mot(142, 74, 78, 'du mil') + mot(224, 74, 88, 'aux poules')], [1.6, mot(74, 74, 64, 'donne', 'f1') + t(106, 124, 'verbe', 'petit t1')]]],
    [6, 'Qui est-ce qui donne ? Awa. C\'est le sujet.', [[0.4, fleche(92, 70, 48, 70, 'c1') + t(70, 54, 'qui ?', 'gras rouge')], [2.4, t(42, 124, 'sujet', 'petit t1')]]],
    [6, 'Awa donne quoi ? Du mil. C\'est le COD.', [[0.4, fleche(110, 70, 174, 70, 'c2') + t(146, 54, 'quoi ?', 'gras rouge')], [2.4, t(181, 124, 'COD', 'petit t2')]]],
    [6, 'Awa donne à qui ? Aux poules. C\'est le COI.', [[0.4, l(106, 68, 106, 26, 'c3') + l(106, 26, 268, 26, 'c3') + fleche(268, 26, 268, 70, 'c3') + t(190, 18, 'à qui ?', 'gras rouge')], [2.4, t(268, 124, 'COI', 'petit t3')]]],
    [5.5, 'Une question au verbe, et tu as la fonction.', [[0.6, t(160, 164, 'verbe + question = fonction', 'gras')]]]),
  'fr-voix': construit(
    [5.5, 'À la voix active, le berger fait l\'action.', [[0, t(160, 26, 'Voix active', 'gras')], [0.6, mot(14, 40, 92, 'Le berger', 'f1') + mot(118, 40, 76, 'garde') + mot(206, 40, 104, 'le troupeau', 'f3')]]],
    [6, 'Au passif, le troupeau passe devant. Il devient sujet.', [[0.4, t(160, 164, 'Voix passive', 'gras')], [1.2, mot(6, 116, 104, 'Le troupeau', 'f3') + fleche(236, 74, 70, 112, 'c3')]]],
    [6, 'Le verbe prend « être » au même temps : est gardé.', [[1, mot(116, 116, 88, 'est gardé') + t(160, 83, 'présent', 'petit rouge')]]],
    [6, 'Le berger passe derrière, avec « par ».', [[0.8, mot(210, 116, 106, 'par le berger', 'f1') + fleche(84, 74, 250, 112, 'c1')]]],
    [5.5, 'Les mots changent de place. Le sens reste le même.', [[0.6, t(160, 186, 'même sens', 'gras t3')]]]),
  'fr-propositions': construit(
    [6, 'Je compte les verbes conjugués : pense, viendra. Deux verbes.', [[0, t(160, 56, 'Je pense que la pluie viendra.', 'gros')], [1.6, r(68, 64, 56, 4, 'f1')], [2.6, r(218, 64, 66, 4, 'f3')]]],
    [5, 'Deux verbes, donc deux propositions.', [[0.6, mot(20, 92, 90, 'Je pense', 'f1') + mot(118, 92, 184, 'que la pluie viendra', 'f3')]]],
    [6, 'La première commande : c\'est la principale.', [[1, t(65, 142, 'principale', 'petit t1')]]],
    [6.5, 'La deuxième commence par « que » : c\'est la subordonnée.', [[1, t(210, 142, 'subordonnée', 'petit t3') + fleche(74, 150, 200, 150, 'c1')]]],
    [6, 'Je pense quoi ? Que la pluie viendra. Elle est COD.', [[1.6, t(160, 178, 'complétive, COD de « pense »', 'gras')]]]),
  'fr-discours': bouge({ a: 1, b: 1 },
    [6, 'Issa parle. Entre guillemets, ses mots sont exacts.', { a: 0, b: 0 }],
    [6.5, 'Je rapporte ses mots : les guillemets partent, « que » arrive.', { a: 1, b: 0 }],
    [6, 'Et si le premier verbe est au passé ?', { a: 0, b: 1 }],
    [7, 'Alors le temps recule : « pars » devient « partait ».', { a: 1, b: 1 }]),
  'fr-modes': bouge({ k: 1 },
    [6, '« Si » et le présent : c\'est possible. La suite est au futur.', { k: 0 }],
    [6.5, '« Si » et l\'imparfait : j\'imagine. La suite est au conditionnel.', { k: 1 }],
    [6.5, '« Si » et le plus-que-parfait : trop tard. Conditionnel passé.', { k: 2 }],
    [5.5, '« Il faut que » : on le veut. Subjonctif.', { k: 3 }],
    [4.5, 'Un ordre : impératif, sans sujet.', { k: 4 }]),
  'fr-participe': bouge({ a: 1, b: 1 },
    [6, 'Avec « être », le participe suit le sujet.', { a: 0, b: 0 }],
    [6, 'Sujet féminin pluriel : j\'ajoute -es.', { a: 0, b: 3 }],
    [7, 'Avec « avoir », je cherche le COD. Il est après : pas d\'accord.', { a: 1, b: 3 }],
    [7, 'Le COD est avant : cette fois, j\'accorde avec lui.', { a: 2, b: 3 }]),
};
