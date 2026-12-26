// Français 3e. Contenu à faire relire par un professeur.
import { Q, T, banque } from './outils.js';

export default {
  'fr-participe': {
    cours: {
      idee: 'Le participe passé change de forme selon l\'auxiliaire qui l\'accompagne et la place du complément.',
      regles: ['Avec être : il s\'accorde avec le sujet.', 'Avec avoir : il ne s\'accorde jamais avec le sujet.', 'Avec avoir : il s\'accorde avec le COD, si ce COD est placé avant le verbe.', 'Employé seul, comme un adjectif : il s\'accorde avec le nom.'],
      methode: ['Repère l\'auxiliaire : être ou avoir.', 'Avec être, cherche le sujet et accorde.', 'Avec avoir, cherche le COD en posant la question « qui ? » ou « quoi ? » après le verbe.', 'Si le COD est avant, accorde avec lui. Sinon, laisse invariable.'],
      exemple: ['Les mangues que Fatou a (cueillir) sont mûres.', 'Fatou a cueilli quoi ? « que », mis pour « les mangues ».', 'Ce COD est placé avant le verbe, il est au féminin pluriel.', 'Les mangues que Fatou a cueillies sont mûres.'],
      pieges: ['« en » COD n\'entraîne pas d\'accord : des mangues, j\'en ai mangé.', 'Ne pas accorder avec le sujet quand l\'auxiliaire est avoir.'],
    },
    g: banque([
      T('Complète avec le participe passé de « cueillir » : « Les mangues que Fatou a … sont mûres. »', ['cueillies'], ['L\'auxiliaire est avoir : on cherche le COD.', 'Fatou a cueilli quoi ? « que », mis pour « les mangues », placé avant le verbe.', 'On accorde au féminin pluriel : cueillies.']),
      T('Complète avec le participe passé de « partir » : « Les filles sont … au marché. »', ['parties'], ['L\'auxiliaire est être : on accorde avec le sujet.', 'Le sujet est « les filles », au féminin pluriel.', 'On écrit : Les filles sont parties au marché.']),
      T('Complète avec le participe passé de « acheter » : « Mes sœurs ont … des cahiers. »', ['acheté'], ['L\'auxiliaire est avoir : pas d\'accord avec « mes sœurs ».', 'Elles ont acheté quoi ? « des cahiers », placé après le verbe.', 'Le COD est après, donc le participe reste invariable : acheté.']),
      T('Complète avec le participe passé de « écrire » : « La lettre, je l\'ai … hier. »', ['écrite'], ['L\'auxiliaire est avoir : on cherche le COD.', 'J\'ai écrit quoi ? « l\' », mis pour « la lettre », placé avant le verbe.', 'On accorde au féminin singulier : écrite.']),
      T('Complète avec le participe passé de « manger » : « Des bananes, nous en avons … beaucoup. »', ['mangé'], ['L\'auxiliaire est avoir et le complément placé avant est « en ».', 'Le pronom « en » n\'entraîne pas l\'accord.', 'Le participe reste invariable : mangé.']),
      Q('Quelle phrase est correctement écrite ?', ['Les élèves que j\'ai vus étaient contents.', 'Les élèves que j\'ai vu étaient contents.', 'Les élèves que j\'ai vues étaient content.', 'Les élèves que j\'ai vu étaient content.'], ['J\'ai vu qui ? « que », mis pour « les élèves », placé avant le verbe.', 'Le participe s\'accorde donc avec « les élèves », masculin pluriel : vus.', 'L\'attribut « contents » s\'accorde aussi avec « les élèves ».']),
      T('Complète avec le participe passé de « fermer » : « La porte … , le voleur ne put entrer. »', ['fermée'], ['Il n\'y a pas d\'auxiliaire : le participe est employé comme un adjectif.', 'Il s\'accorde avec le nom « porte », féminin singulier.', 'On écrit : La porte fermée, le voleur ne put entrer.']),
    ]),
  },
  'fr-voix': {
    cours: {
      idee: 'À la voix active, le sujet fait l\'action. À la voix passive, le sujet la subit.',
      regles: ['Passif = être, conjugué au temps du verbe actif, + participe passé.', 'Le COD de la phrase active devient le sujet de la phrase passive.', 'Le sujet actif devient le complément d\'agent, introduit par « par » ou « de ».', 'Seuls les verbes qui ont un COD peuvent se mettre au passif.', 'Si le sujet actif est « on », il n\'y a pas de complément d\'agent.'],
      methode: ['Trouve le sujet, le verbe et le COD.', 'Place le COD en début de phrase.', 'Mets être au même temps que le verbe actif, puis ajoute le participe passé.', 'Accorde le participe avec le nouveau sujet, puis ajoute l\'agent.'],
      exemple: ['Le maçon construira la maison.', 'Le verbe est au futur, donc être aussi : sera.', '« construit » s\'accorde avec « la maison » : construite.', 'La maison sera construite par le maçon.'],
      pieges: ['« Il est venu » n\'est pas au passif : c\'est le passé composé de venir.', 'Garder le même temps : l\'imparfait actif donne « était » + participe.'],
    },
    g: banque([
      T('Mets au passif : « Le maçon construira la maison. »', ['La maison sera construite par le maçon'], ['Le COD « la maison » devient le sujet.', 'Le verbe est au futur : être devient « sera », suivi du participe passé.', 'Le participe s\'accorde : La maison sera construite par le maçon.']),
      T('Mets au passif : « Le berger garde les moutons. »', ['Les moutons sont gardés par le berger'], ['Le COD « les moutons » devient le sujet.', 'Le verbe est au présent : être devient « sont ».', 'Accord au masculin pluriel : Les moutons sont gardés par le berger.']),
      T('Mets à la voix active : « La récolte a été détruite par les criquets. »', ['Les criquets ont détruit la récolte'], ['Le complément d\'agent « les criquets » redevient le sujet.', '« a été détruite » est un passé composé passif : à l\'actif, « ont détruit ».', 'Les criquets ont détruit la récolte.']),
      Q('Quelle phrase est à la voix passive ?', ['Le bandit fut arrêté par les gendarmes.', 'Le bandit est parti en courant.', 'Les gendarmes arrêtent le bandit.', 'Le bandit s\'est caché.'], ['Au passif, le sujet subit l\'action et le verbe se construit avec être.', '« est parti » et « s\'est caché » sont des passés composés actifs : le sujet agit.', '« fut arrêté par les gendarmes » : le bandit subit l\'action. C\'est le passif.']),
      Q('Dans « Le roi était aimé de son peuple », quelle est la fonction de « de son peuple » ?', ['Complément d\'agent', 'COD', 'COI', 'Complément du nom'], ['« était aimé » est au passif : le sujet « le roi » subit l\'action.', 'Qui aimait le roi ? Son peuple.', '« de son peuple » désigne celui qui fait l\'action : c\'est le complément d\'agent.']),
      T('Mets au passif : « On a réparé la pompe. »', ['La pompe a été réparée'], ['Le COD « la pompe » devient le sujet.', 'Le verbe est au passé composé : être devient « a été ».', 'Le sujet « on » disparaît : La pompe a été réparée.']),
      Q('Quelle phrase ne peut pas être mise au passif ?', ['Le train arrive à la gare.', 'Le chat mange la souris.', 'Le maire inaugure l\'école.', 'La pluie inonde les champs.'], ['Pour passer au passif, il faut un COD.', '« la souris », « l\'école » et « les champs » sont des COD.', '« à la gare » est un complément de lieu : « arriver » n\'a pas de COD.']),
    ]),
  },
  'fr-discours': {
    cours: {
      idee: 'Le discours direct répète les paroles telles quelles, entre guillemets. Le discours indirect les rapporte dans une proposition subordonnée.',
      regles: ['Au discours indirect, les guillemets et les deux points disparaissent.', 'Si le verbe principal est au passé : présent → imparfait, futur → conditionnel présent, passé composé → plus-que-parfait.', 'Les personnes changent selon celui qui parle.', 'Si le verbe principal est au passé : aujourd\'hui → ce jour-là, demain → le lendemain, hier → la veille.', 'Ordre : impératif → de + infinitif. Question sans mot interrogatif → si.'],
      methode: ['Regarde le temps du verbe principal.', 'Choisis le mot de liaison : que, si, de, ou le mot interrogatif.', 'Change les personnes.', 'Change les temps et les mots de temps ou de lieu.'],
      exemple: ['Il a dit : « Je viendrai demain. »', '« a dit » est au passé : le futur devient un conditionnel.', '« Je » devient « il » ; « demain » devient « le lendemain ».', 'Il a dit qu\'il viendrait le lendemain.'],
      pieges: ['Ne pas garder le point d\'interrogation dans une question indirecte.', 'Si le verbe principal est au présent, les temps ne changent pas.'],
    },
    g: banque([
      T('Mets au discours indirect : Il a dit : « Je viendrai demain. »', ['Il a dit qu\'il viendrait le lendemain'], ['Le verbe principal « a dit » est au passé : le futur « viendrai » devient « viendrait ».', '« Je » désigne celui qui parle : il devient « il ». « demain » devient « le lendemain ».', 'Il a dit qu\'il viendrait le lendemain.']),
      T('Mets au discours indirect : Awa dit : « Je suis malade. »', ['Awa dit qu\'elle est malade'], ['Le verbe principal « dit » est au présent : le temps ne change pas.', '« Je » désigne Awa : il devient « elle ».', 'Awa dit qu\'elle est malade.']),
      T('Mets au discours indirect : Le maître ordonna aux élèves : « Sortez ! »', ['Le maître ordonna aux élèves de sortir'], ['La phrase rapportée est un ordre, à l\'impératif.', 'Au discours indirect, l\'impératif devient « de » + infinitif.', 'Le maître ordonna aux élèves de sortir.']),
      Q('Quelle est la bonne forme indirecte de : Elle me demanda : « As-tu mangé ? »', ['Elle me demanda si j\'avais mangé.', 'Elle me demanda si tu as mangé.', 'Elle me demanda que j\'avais mangé.', 'Elle me demanda est-ce que j\'ai mangé.'], ['La question appelle la réponse oui ou non : on emploie « si ».', '« demanda » est au passé : le passé composé devient un plus-que-parfait.', '« tu » devient « je » : Elle me demanda si j\'avais mangé.']),
      Q('Au discours indirect, avec un verbe principal au passé, que devient « hier » ?', ['La veille', 'Le lendemain', 'Ce jour-là', 'Aujourd\'hui'], ['« hier » se comprend par rapport au moment où l\'on parle.', 'Dans un récit au passé, on prend pour repère le jour des paroles.', 'Le jour d\'avant s\'appelle alors « la veille ».']),
      T('Mets au discours direct la partie entre guillemets : Moussa affirma qu\'il connaissait la route. → Moussa affirma : « … »', ['Je connais la route'], ['On retrouve les paroles exactes : Moussa parle de lui, donc « je ».', '« affirma » est au passé : l\'imparfait « connaissait » vient d\'un présent.', 'Moussa affirma : « Je connais la route. »'], '« {0} »'),
      Q('Dans quelle phrase le discours est-il indirect ?', ['Il annonça que la réunion était finie.', 'Il annonça : « La réunion est finie. »', '« La réunion est finie », annonça-t-il.', 'La réunion est finie !'], ['Les guillemets signalent le discours direct.', 'Au discours indirect, les paroles sont dans une subordonnée.', '« que la réunion était finie » est une subordonnée introduite par « que ».']),
    ]),
  },
  'fr-propositions': {
    cours: {
      idee: 'Une phrase complexe contient plusieurs verbes conjugués, donc plusieurs propositions. La subordonnée dépend de la principale.',
      regles: ['Subordonnée relative : introduite par qui, que, dont, où, lequel… Elle complète un nom, l\'antécédent.', 'Subordonnée conjonctive complétive : introduite par « que », elle complète un verbe.', 'Circonstancielle : temps (quand, lorsque), cause (parce que), but (pour que), conséquence (si bien que), concession (bien que), condition (si).', 'Bien que, pour que, avant que et jusqu\'à ce que sont suivis du subjonctif.'],
      methode: ['Souligne les verbes conjugués : il y a autant de propositions.', 'Repère le mot qui relie les propositions.', 'Cherche ce que complète la subordonnée : un nom ou un verbe ?', 'Donne sa nature, puis sa fonction.'],
      exemple: ['Le livre que tu lis est passionnant.', '« que » a pour antécédent le nom « livre ».', '« que tu lis » est une subordonnée relative.', 'Elle est complément de l\'antécédent « livre ».'],
      pieges: ['« que » peut être pronom relatif (après un nom) ou conjonction (après un verbe).', 'Avec « si » de condition, pas de conditionnel juste après : si j\'avais, et non si j\'aurais.'],
    },
    g: banque([
      Q('Quelle est la nature de la subordonnée dans : « Le livre <b>que tu lis</b> est passionnant » ?', ['Subordonnée relative', 'Subordonnée complétive', 'Subordonnée circonstancielle de cause', 'Subordonnée circonstancielle de but'], ['La subordonnée est introduite par « que ».', '« que » remplace le nom « livre », son antécédent.', 'C\'est donc une subordonnée relative.']),
      Q('Quelle est la nature de la subordonnée dans : « Je crois <b>qu\'il pleuvra</b> » ?', ['Subordonnée complétive', 'Subordonnée relative', 'Subordonnée circonstancielle de temps', 'Subordonnée circonstancielle de condition'], ['« qu\' » suit un verbe, « crois », et n\'a pas d\'antécédent.', 'Je crois quoi ? « qu\'il pleuvra » : la subordonnée est COD du verbe.', 'C\'est une subordonnée conjonctive complétive.']),
      Q('Quelle circonstance exprime la subordonnée : « Il est absent <b>parce qu\'il est malade</b> » ?', ['La cause', 'Le but', 'La conséquence', 'La concession'], ['On pose la question : pourquoi est-il absent ?', 'La maladie est la raison de l\'absence.', '« parce que » introduit donc une cause.']),
      Q('Quelle circonstance exprime la subordonnée : « <b>Bien qu\'il soit fatigué</b>, il travaille » ?', ['La concession', 'La cause', 'Le temps', 'Le but'], ['La fatigue devrait l\'empêcher de travailler, mais il travaille quand même.', 'On oppose un fait à un résultat inattendu.', '« Bien que », suivi du subjonctif, exprime la concession.']),
      T('Conjugue « entendre » au mode qui convient : « Il faut parler fort pour que tout le monde … bien. »', ['entende'], ['« pour que » exprime le but et demande le subjonctif.', '« tout le monde » est à la troisième personne du singulier.', 'Pour que tout le monde entende bien.']),
      T('Complète avec « avoir » : « Si j\'… de l\'argent, j\'achèterais un vélo. »', ['avais'], ['La principale est au conditionnel présent : « achèterais ».', 'Après « si », on emploie alors l\'imparfait, jamais le conditionnel.', 'Si j\'avais de l\'argent, j\'achèterais un vélo.']),
      Q('Combien de propositions y a-t-il dans : « Quand la pluie tombe, les paysans sèment le mil qui les nourrira » ?', ['3', '2', '4', '1'], ['On compte les verbes conjugués : tombe, sèment, nourrira.', 'Il y en a trois, donc trois propositions.', 'Une circonstancielle de temps, une principale et une relative.']),
      T('Complète avec le pronom relatif qui convient : « Voici l\'élève … je t\'ai parlé. »', ['dont'], ['On dit « parler de quelqu\'un » : le verbe se construit avec « de ».', 'Le pronom relatif qui remplace « de + nom » est « dont ».', 'Voici l\'élève dont je t\'ai parlé.']),
    ]),
  },
  'fr-figures': {
    cours: {
      idee: 'Une figure de style est une façon de s\'exprimer qui rend le texte plus fort, plus beau ou plus frappant.',
      regles: ['Comparaison : deux éléments rapprochés avec un outil (comme, tel, pareil à).', 'Métaphore : un rapprochement sans outil de comparaison.', 'Personnification : on prête à une chose ou à un animal des actions humaines.', 'Hyperbole : exagération. Litote : dire moins pour suggérer plus.', 'Antithèse : deux idées opposées dans la même phrase. Anaphore : répétition en début de phrase ou de vers.'],
      methode: ['Cherche un mot-outil : comme, tel que…', 'S\'il n\'y en a pas mais qu\'il y a une image, pense à la métaphore ou à la personnification.', 'Nomme la figure et cite les mots du texte.', 'Explique l\'effet produit.'],
      exemple: ['« Le vent hurlait dans la plaine. »', 'Hurler est une action d\'être humain ou d\'animal.', 'On prête cette action au vent.', 'C\'est une personnification : elle rend le vent menaçant.'],
      pieges: ['Une comparaison a toujours un outil ; une métaphore n\'en a pas.', 'Nommer la figure ne suffit pas : il faut expliquer son effet.'],
    },
    g: banque([
      Q('Quelle figure de style : « Il est rusé comme un lièvre » ?', ['Une comparaison', 'Une métaphore', 'Une hyperbole', 'Une antithèse'], ['On rapproche « il » et « un lièvre ».', 'Le rapprochement est fait avec l\'outil « comme ».', 'C\'est donc une comparaison, qui souligne sa ruse.']),
      Q('Quelle figure de style : « Cet homme est un lion au combat » ?', ['Une métaphore', 'Une comparaison', 'Une litote', 'Une anaphore'], ['On rapproche un homme et un lion.', 'Il n\'y a pas d\'outil de comparaison.', 'C\'est une métaphore : elle montre son courage.']),
      Q('Quelle figure de style : « Le soleil sourit aux paysans » ?', ['Une personnification', 'Une litote', 'Une antithèse', 'Une comparaison'], ['Sourire est une action humaine.', 'Le texte la prête au soleil, qui est une chose.', 'C\'est une personnification : le soleil paraît amical.']),
      Q('Quelle figure de style : « Je meurs de faim » ?', ['Une hyperbole', 'Une litote', 'Une personnification', 'Une anaphore'], ['Celui qui parle a très faim, mais il ne meurt pas vraiment.', 'Il exagère pour insister.', 'C\'est une hyperbole.']),
      Q('Quelle figure de style : « Ce devoir n\'est pas mauvais », pour dire qu\'il est très bon ?', ['Une litote', 'Une hyperbole', 'Une métaphore', 'Une antithèse'], ['La phrase dit moins que ce que l\'on pense.', 'Le lecteur comprend que le devoir est très bon.', 'Dire moins pour suggérer plus, c\'est une litote.']),
      Q('Quelle figure de style : « Les uns rient, les autres pleurent » ?', ['Une antithèse', 'Une comparaison', 'Une hyperbole', 'Une personnification'], ['La phrase met face à face « rient » et « pleurent ».', 'Ces deux verbes ont des sens opposés.', 'C\'est une antithèse, qui fait ressortir le contraste.']),
      Q('Quelle figure de style : « Mon pays a soif, mon pays a faim, mon pays espère » ?', ['Une anaphore', 'Une litote', 'Une comparaison', 'Une antithèse'], ['Les mots « mon pays » reviennent au début de chaque partie.', 'Cette répétition donne du rythme et de la force.', 'La répétition en début de phrase ou de vers est une anaphore.']),
    ]),
  },
  'fr-conjugaison': {
    cours: {
      idee: 'Le mode et le temps d\'un verbe disent si l\'action est réelle, souhaitée ou imaginée, et quand elle se passe.',
      regles: ['Indicatif : le fait est présenté comme réel.', 'Subjonctif : souhait, ordre, doute, après « que » : il faut que tu fasses.', 'Conditionnel présent : radical du futur + -ais, -ais, -ait, -ions, -iez, -aient.', 'Passé simple : action brève et achevée du récit. Imparfait : description, habitude, action qui dure.'],
      methode: ['Cherche le sujet pour connaître la personne.', 'Cherche le mot qui commande le mode : il faut que, si, pour que…', 'Trouve le radical, puis ajoute la terminaison.', 'Relis la phrase à voix basse.'],
      exemple: ['Il faut que nous (finir) le travail.', '« Il faut que » demande le subjonctif.', 'Radical « finiss- » et terminaison « -ions ».', 'Il faut que nous finissions le travail.'],
      pieges: ['Futur « je viendrai » et conditionnel « je viendrais » : essaie avec « nous » pour entendre la différence.', 'Au passé simple, « il prit » ; à l\'imparfait du subjonctif, « qu\'il prît ».'],
    },
    g: banque([
      T('Conjugue au subjonctif présent : « Il faut que tu … (faire) tes devoirs. »', ['fasses'], ['« Il faut que » demande le subjonctif.', 'Le radical de « faire » au subjonctif est « fass- ».', 'Avec « tu », la terminaison est -es : que tu fasses.']),
      T('Conjugue au conditionnel présent : « Nous … (vouloir) partir tôt. »', ['voudrions'], ['Le conditionnel se forme sur le radical du futur : « voudr- ».', 'Avec « nous », la terminaison est -ions.', 'Nous voudrions partir tôt.']),
      T('Conjugue au passé simple : « Soudain, les enfants … (courir) vers la rivière. »', ['coururent'], ['« Soudain » annonce une action brève du récit : passé simple.', '« courir » a un passé simple en -us : je courus.', 'À la troisième personne du pluriel : ils coururent.']),
      T('Conjugue au futur simple : « Demain, vous … (envoyer) la lettre. »', ['enverrez'], ['Le futur de « envoyer » est irrégulier : radical « enverr- ».', 'Avec « vous », la terminaison est -ez.', 'Demain, vous enverrez la lettre.']),
      T('Conjugue au plus-que-parfait : « Quand je suis arrivé, il … (finir) son repas. »', ['avait fini'], ['Le plus-que-parfait marque une action terminée avant une autre action passée.', 'Il se forme avec l\'auxiliaire à l\'imparfait et le participe passé.', 'Il avait fini son repas.']),
      Q('À quel mode est le verbe dans « Que la paix <b>règne</b> dans notre pays ! » ?', ['Subjonctif', 'Indicatif', 'Conditionnel', 'Impératif'], ['La phrase exprime un souhait et commence par « que ».', 'On peut comparer : « Qu\'il vienne ! », où la forme du subjonctif s\'entend.', '« règne » est donc au subjonctif présent.']),
      Q('Quelle est la valeur de l\'imparfait dans « Chaque matin, elle <b>puisait</b> de l\'eau » ?', ['L\'habitude', 'L\'action brève', 'L\'ordre', 'L\'action future'], ['Les mots « chaque matin » montrent que l\'action se répète.', 'L\'imparfait peut décrire, durer ou exprimer une habitude.', 'Ici, il exprime l\'habitude dans le passé.']),
    ]),
  },
};
