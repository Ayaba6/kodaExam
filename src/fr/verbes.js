// Conjugaison et orthographe 3e, d'après le programme officiel (docs/programme-francais-3e.md). À faire relire par un professeur de français.
import { Q, T, autre } from "../matieres/outils.js";

export const VERBES = {
  "fr-composes": {
    cours: {
      idee: "Un temps composé a deux morceaux : un auxiliaire (être ou avoir) et un participe passé. « Elle a chanté. »",
      regles: ["Passé composé : auxiliaire au présent. J'ai fini, je suis parti.", "Plus-que-parfait : auxiliaire à l'imparfait. J'avais fini, j'étais parti.", "Passé antérieur : auxiliaire au passé simple. J'eus fini, je fus parti.", "Futur antérieur : auxiliaire au futur. J'aurai fini, je serai parti.", "Conditionnel passé : auxiliaire au conditionnel présent. J'aurais fini, je serais parti.", "Subjonctif passé : auxiliaire au subjonctif présent. Que j'aie fini, que je sois parti.", "Avec être : aller, venir, partir, arriver, naître, mourir, tomber, rester… et tous les verbes avec « se »."],
      exemple: ["« Choisir » au futur antérieur, avec « ils ».", "Auxiliaire : avoir.", "Avoir au futur, avec ils : auront.", "Ils auront choisi."],
      pieges: ["« avait mangé » : plus-que-parfait. « a mangé » : passé composé. Regarde toujours l'auxiliaire.", "« sortir » : il est sorti (dehors), mais il a sorti le vélo (avec un COD)."],
    },
    questions: [
      T("Mets au plus-que-parfait : « Le train arriva. »", ["Le train était arrivé"], ["« arriver » se conjugue avec être.", "Plus-que-parfait : être à l'imparfait. Avec « il » : était.", "Le train était arrivé."]),
      T("Mets au futur antérieur : « Ils réparent le pont. »", ["Ils auront réparé le pont"], ["« réparer » se conjugue avec avoir.", "Futur antérieur : avoir au futur. Avec « ils » : auront.", "Ils auront réparé le pont."]),
      T("Mets au passé composé : « Le chauffeur ne vit pas le trou. »", ["Le chauffeur n'a pas vu le trou"], ["« voir » se conjugue avec avoir.", "Passé composé : avoir au présent. Avec « il » : a. La négation entoure l'auxiliaire.", "Le chauffeur n'a pas vu le trou."]),
      T("Mets au conditionnel passé : « Nous finissons à temps. »", ["Nous aurions fini à temps"], ["« finir » se conjugue avec avoir.", "Conditionnel passé : avoir au conditionnel présent. Avec « nous » : aurions.", "Nous aurions fini à temps."]),
      T("Mets au passé composé : « Les filles rentrent. »", ["Les filles sont rentrées"], ["« rentrer » se conjugue avec être.", "Passé composé : être au présent. Avec « elles » : sont.", "Les filles sont rentrées. Avec être, on accorde avec le sujet."]),
      autre(Q("À quel temps est le verbe ? « Le vent <b>avait emporté</b> le toit. »", ["Plus-que-parfait de l'indicatif", "Passé composé de l'indicatif", "Passé antérieur de l'indicatif", "Imparfait de l'indicatif"], ["L'auxiliaire est « avait ».", "« avait » est l'imparfait d'avoir.", "Auxiliaire à l'imparfait : plus-que-parfait de l'indicatif."])),
      autre(Q("Quel est l'infinitif et le temps ? « Ce film t'<b>avait plu</b>. »", ["Plaire, au plus-que-parfait", "Pleuvoir, au plus-que-parfait", "Plaire, à l'imparfait", "Pleuvoir, au passé composé"], ["L'auxiliaire est « avait ». Le participe est « plu ».", "« avait » est à l'imparfait. « t' » montre une personne : quelque chose te plaît.", "C'est « plaire », au plus-que-parfait."])),
      autre(Q("À quel temps est le verbe ? « Quand il <b>eut fini</b>, il partit. »", ["Passé antérieur de l'indicatif", "Plus-que-parfait de l'indicatif", "Futur antérieur de l'indicatif", "Subjonctif passé"], ["L'auxiliaire est « eut ».", "« eut » est le passé simple d'avoir.", "Auxiliaire au passé simple : passé antérieur."])),
    ],
  },
  "fr-modes": {
    cours: {
      idee: "Le mode montre comment on voit l'action : sûre (indicatif), imaginée (conditionnel), voulue ou douteuse (subjonctif), ordonnée (impératif).",
      regles: ["Subjonctif après : il faut que, vouloir que, souhaiter que, pour que, avant que, bien que, jusqu'à ce que.", "Indicatif après : dire que, savoir que, croire que, parce que, pendant que, après que.", "Si + présent : la suite est au futur. Si tu viens, je partirai.", "Si + imparfait : la suite est au conditionnel présent. Si tu venais, je partirais.", "Si + plus-que-parfait : la suite est au conditionnel passé. Si tu étais venu, je serais parti.", "Impératif : trois personnes, sans sujet. Parle, parlons, parlez."],
      exemple: ["« Si j'avais un vélo, je (aller) à l'école. »", "« avais » est à l'imparfait.", "La suite est au conditionnel présent.", "Si j'avais un vélo, j'irais à l'école."],
      pieges: ["Jamais de conditionnel juste après « si ». Les « si » n'aiment pas les « -rais ».", "À l'impératif, les verbes en -er n'ont pas de s avec « tu » : mange ! Mais on écrit : manges-en, vas-y."],
    },
    questions: [
      T("Complète avec « venir » : « Si tu venais, je … aussi. »", ["viendrais"], ["Après « si », « venais » est à l'imparfait : la suite est au conditionnel présent.", "Radical du futur « viendr- », terminaison « -ais ».", "Si tu venais, je viendrais aussi."]),
      T("Complète avec « pouvoir » : « Bien qu'il … partir, il reste. »", ["puisse"], ["« bien que » commande le subjonctif.", "« pouvoir » au subjonctif : que je puisse, qu'il puisse.", "Bien qu'il puisse partir, il reste."]),
      T("Complète avec « savoir », à l'indicatif présent : « Je pense qu'elle … la réponse. »", ["sait"], ["« penser que », sans négation, commande l'indicatif.", "« savoir » au présent : je sais, elle sait.", "Je pense qu'elle sait la réponse."]),
      Q("À quel mode est le verbe ? « Il faut que chacun <b>travaille</b>. »", ["Subjonctif", "Indicatif", "Impératif", "Conditionnel"], ["« il faut que » commande le subjonctif.", "On essaie avec « faire » : il faut que chacun fasse. On entend le subjonctif.", "« travaille » est au subjonctif."]),
      Q("À quel temps et quel mode est le verbe ? « Elle parla bas pour que l'enfant ne <b>fût</b> pas réveillé. »", ["Imparfait du subjonctif", "Passé simple de l'indicatif", "Présent du subjonctif", "Conditionnel présent"], ["« pour que » commande le subjonctif.", "« fût » a un accent circonflexe. Le passé simple « il fut » n'en a pas.", "C'est l'imparfait du subjonctif."]),
      T("Mets à l'impératif, 2e personne du singulier : « Tu écoutes tes parents. »", ["Écoute tes parents"], ["La consigne demande l'impératif : pas de sujet.", "« écouter » finit par -er : pas de s avec « tu ».", "Écoute tes parents."]),
      T("Complète avec « réussir » : « Si tu avais travaillé, tu … »", ["aurais réussi"], ["Après « si », « avais travaillé » est au plus-que-parfait : la suite est au conditionnel passé.", "Avoir au conditionnel : tu aurais. Participe passé : réussi.", "Si tu avais travaillé, tu aurais réussi."]),
      T("Complète avec « aller » : « Si tu m'appelles, j'… chez toi. »", ["irai"], ["Après « si », « appelles » est au présent : la suite est au futur.", "Radical « ir- », terminaison « -ai ».", "Si tu m'appelles, j'irai chez toi."]),
    ],
  },
  "fr-valeurs": {
    cours: {
      idee: "Dans un récit, chaque temps a son travail. L'imparfait plante le décor. Le passé simple fait avancer l'histoire.",
      regles: ["Imparfait : décor, description, habitude, action qui dure. « Il pleuvait. »", "Passé simple : action finie, l'une après l'autre. « Il entra et s'assit. »", "Plus-que-parfait : action finie avant une autre action passée. « Il avait plu. »", "Présent : action de maintenant, habitude ou vérité générale. « L'eau bout à 100 degrés. »", "Concordance : si le premier verbe est au passé, le futur devient conditionnel. « Je pense qu'il viendra. Je pensais qu'il viendrait. »"],
      exemple: ["« Il (dormir) quand le tonnerre (gronder). »", "Dormir dure : c'est le décor.", "Le tonnerre arrive d'un coup.", "Il dormait quand le tonnerre gronda."],
      pieges: ["Ne mélange pas les récits : passé simple et imparfait vont ensemble. Le passé composé va avec le présent.", "« soudain, tout à coup » annoncent le passé simple. « chaque jour, souvent » annoncent l'imparfait."],
    },
    questions: [
      Q("Quelle est la valeur du présent ? « Le soleil <b>se lève</b> à l'est. »", ["Une vérité générale", "Une action de maintenant", "Une action passée", "Un ordre"], ["Il n'y a pas de mot comme « maintenant ».", "C'est vrai tous les jours, pour tout le monde.", "C'est le présent de vérité générale."]),
      Q("Quelle est la valeur de l'imparfait ? « La case <b>était</b> petite et sombre. »", ["Une description", "Une action brève", "Une habitude", "Un ordre"], ["« petite et sombre » dit comment est la case.", "L'histoire n'avance pas : on voit le décor.", "C'est l'imparfait de description."]),
      Q("Pourquoi le passé simple ? « Il <b>ouvrit</b> la porte, <b>entra</b> et <b>salua</b>. »", ["Les actions se suivent et font avancer l'histoire", "On décrit la maison", "L'action se répète chaque jour", "On parle d'une vérité générale"], ["Trois verbes d'action, l'un après l'autre.", "Chaque action est finie quand l'autre commence.", "Les actions se suivent et font avancer l'histoire."]),
      T("Complète avec « tomber » : « Elle marchait dans la nuit. Soudain, elle … »", ["tomba"], ["« soudain » annonce une action brève.", "Tomber arrive d'un coup : passé simple.", "Soudain, elle tomba."]),
      T("Complète avec « puiser » : « Chaque matin, autrefois, les femmes … l'eau. »", ["puisaient"], ["« chaque matin » et « autrefois » montrent une habitude passée.", "L'habitude dans le passé se dit à l'imparfait.", "Chaque matin, les femmes puisaient l'eau."]),
      T("Mets le deuxième verbe au bon temps : « Je crois qu'il réussira. » → « Je croyais qu'il … »", ["réussirait"], ["« croyais » est au passé.", "Après un verbe au passé, le futur devient conditionnel présent.", "Je croyais qu'il réussirait."]),
      Q("Quelle action s'est passée la première ? « Il <b>mangea</b> les mangues qu'il <b>avait cueillies</b>. »", ["Il avait cueilli les mangues", "Il mangea les mangues", "Les deux en même temps", "On ne peut pas savoir"], ["« mangea » est au passé simple. « avait cueillies » est au plus-que-parfait.", "Le plus-que-parfait dit ce qui était déjà fini.", "D'abord, il avait cueilli les mangues."]),
    ],
  },
  "fr-pronominaux": {
    cours: {
      idee: "Un verbe pronominal se conjugue avec « se » : se laver, se parler. L'accord du participe passé demande une petite question.",
      regles: ["Remplace « être » par « avoir » et demande : ont … qui ? ou à qui ?", "« se » est COD (ont respecté qui ?) : on accorde. Ils se sont respectés.", "« se » est COI (ont parlé à qui ?) : pas d'accord. Elles se sont parlé.", "S'il y a un COD après le verbe : pas d'accord. Elle s'est lavé les mains.", "Verbes qui n'existent qu'avec « se » (s'enfuir, s'évanouir, se souvenir) : accord avec le sujet. Elles se sont enfuies."],
      exemple: ["« Elles se sont (succéder). »", "Elles ont succédé à qui ? À elles.", "« se » veut dire « à elles » : c'est un COI.", "Elles se sont succédé."],
      pieges: ["Ces verbes ne s'accordent jamais : se succéder, se parler, se plaire, se nuire, se ressembler, se sourire.", "« Elle s'est coupée » (elle-même), mais « Elle s'est coupé le doigt »."],
    },
    questions: [
      T("Accorde « respecter » : « Ils se sont … »", ["respectés"], ["Ils ont respecté qui ? Eux-mêmes.", "La réponse est « se », placé avant : c'est un COD.", "Ils se sont respectés."]),
      T("Accorde « succéder » : « Les saisons se sont … »", ["succédé"], ["Elles ont succédé à qui ? L'une à l'autre.", "Il y a « à » : « se » est COI. Pas d'accord.", "Les saisons se sont succédé."]),
      T("Accorde « laver » : « Fanta s'est … les mains. »", ["lavé"], ["Fanta a lavé quoi ? Les mains.", "Le COD « les mains » est après le verbe. Pas d'accord.", "Fanta s'est lavé les mains."]),
      T("Accorde « laver » : « Fanta s'est … »", ["lavée"], ["Fanta a lavé qui ? Elle-même.", "La réponse est « s' », placé avant : c'est un COD féminin.", "Fanta s'est lavée."]),
      T("Accorde « parler » : « Les deux amis se sont … »", ["parlé"], ["Ils ont parlé à qui ? L'un à l'autre.", "Il y a « à » : « se » est COI. Pas d'accord.", "Les deux amis se sont parlé."]),
      T("Accorde « enfuir » : « Les voleuses se sont … »", ["enfuies"], ["« enfuir » n'existe pas sans « se ». La question ne marche pas.", "Dans ce cas, on accorde avec le sujet : féminin pluriel.", "Les voleuses se sont enfuies."]),
      Q("Pourquoi écrit-on « Elles se sont succédé », sans accord ?", ["« se » est COI : succéder à quelqu'un", "Le sujet est au pluriel", "Le verbe est au présent", "« se » est COD"], ["Elles ont succédé à qui ? L'une à l'autre.", "La préposition « à » montre un COI.", "« se » est COI, donc le participe ne s'accorde pas."]),
      Q("Quelle phrase est juste ?", ["Elles se sont rencontrées au marché.", "Elles se sont rencontré au marché.", "Elles se sont rencontrés au marché.", "Elles se sont rencontrer au marché."], ["Elles ont rencontré qui ? L'une l'autre.", "« se » est COD, placé avant, féminin pluriel.", "Elles se sont rencontrées au marché."]),
    ],
  },
  "fr-accords": {
    cours: {
      idee: "Le verbe obéit à son sujet. L'adjectif obéit à son nom. Trouve le chef, et l'accord vient tout seul.",
      regles: ["Le sujet peut être loin ou après le verbe : « Dans la cour jouent les enfants. »", "Avec « qui », le verbe s'accorde avec le mot remplacé : moi qui suis, toi qui es, nous qui sommes.", "Deux sujets : toi et moi, nous. Toi et lui, vous.", "Adjectifs de couleur : ils s'accordent. Des robes vertes.", "Couleur tirée d'une chose (marron, orange) : pas d'accord. Exceptions : rose et mauve s'accordent.", "Couleur avec deux mots : pas d'accord. Des yeux bleu clair.", "« Quel » s'accorde avec son nom : quelle idée ! Quels que soient tes soucis."],
      exemple: ["« Dans la cour (jouer) les enfants. »", "Qui est-ce qui joue ? Les enfants.", "Le sujet est après le verbe, au pluriel.", "Dans la cour jouent les enfants."],
      pieges: ["Un pronom peut se glisser entre le sujet et le verbe : « Il les regarde », et pas « il les regardes ».", "« quelque soit » n'existe pas. Avec le verbe être, on écrit « quel que » en deux mots."],
    },
    questions: [
      T("Accorde au présent : « Au loin … (gronder) les tambours. »", ["grondent"], ["Qu'est-ce qui gronde ? Les tambours.", "Le sujet est après le verbe. Il est au pluriel : -ent.", "Au loin grondent les tambours."]),
      T("Accorde au présent : « C'est toi qui … (avoir) raison. »", ["as"], ["« qui » remplace « toi ».", "« toi » se conjugue comme « tu » : tu as.", "C'est toi qui as raison."]),
      T("Accorde au présent : « Il les … (regarder) partir. »", ["regarde"], ["Qui regarde ? « Il ».", "« les » n'est pas le sujet : c'est un COD placé avant.", "Il les regarde partir."]),
      Q("Comment écrit-on la couleur de ces pagnes ?", ["Des pagnes marron", "Des pagnes marrons", "Des pagnes marronnes", "Des pagnes marones"], ["Le nom est « pagnes », au pluriel.", "« marron » vient d'un fruit. Il ne s'accorde pas.", "On écrit : des pagnes marron."]),
      Q("Comment écrit-on la couleur de ces chemises ?", ["Des chemises bleu clair", "Des chemises bleues claires", "Des chemises bleues clair", "Des chemises bleu claires"], ["Le nom est « chemises », féminin pluriel.", "La couleur est faite de deux mots : pas d'accord.", "On écrit : des chemises bleu clair."]),
      T("Complète avec « quel », bien accordé : « … que soient tes notes, continue. »", ["Quelles"], ["Le mot qui commande est « notes ».", "« notes » est féminin pluriel. Avec le verbe être : deux mots.", "Quelles que soient tes notes, continue."]),
      T("Complète avec « quel », bien accordé : « … belle journée ! »", ["Quelle"], ["Le mot qui commande est « journée ».", "« journée » est féminin singulier.", "Quelle belle journée !"]),
      T("Accorde au futur : « Toi et moi … (partir) demain. »", ["partirons"], ["Le sujet est « toi et moi ».", "« toi et moi » veut dire « nous ».", "Toi et moi partirons demain."]),
    ],
  },
  "fr-homophones": {
    cours: {
      idee: "Des mots se prononcent pareil mais ne s'écrivent pas pareil. Un petit essai te donne la réponse.",
      regles: ["a / à : si on peut dire « avait », c'est « a ».", "et / est : si on peut dire « était », c'est « est ».", "on / ont : si on peut dire « avaient », c'est « ont ».", "son / sont : si on peut dire « étaient », c'est « sont ».", "mes / mais / met / mets : mes amis ; mais = pourtant ; il met, je mets = mettre ; un mets = un plat.", "ce / se : « se » est devant un verbe pronominal. ces / ses : « ses » veut dire « les siens ».", "ou / où : si on peut dire « ou bien », c'est « ou ».", "leur / leurs : devant un verbe, « leur » ne prend jamais de s."],
      exemple: ["« Il (a / à) mal (a / à) la tête. »", "Il avait mal : « a ».", "Mal avait la tête : impossible, donc « à ».", "Il a mal à la tête."],
      pieges: ["c'est / s'est : « s'est » est suivi d'un participe passé : il s'est levé.", "quel / qu'elle : si on peut dire « qu'il », c'est « qu'elle »."],
    },
    questions: [
      T("Complète avec mes, mais, met ou mets : « Il … la main à la pâte. »", ["met"], ["Devant le blanc : « il ». Il manque un verbe.", "On essaie à l'imparfait : il mettait. C'est « mettre », avec « il ».", "Il met la main à la pâte."]),
      T("Complète avec mes, mais, met ou mets : « Le tô est un … local. »", ["mets"], ["Devant le blanc : « un ». Il manque un nom.", "On essaie : un plat local. Le nom « mets » prend toujours un s.", "Le tô est un mets local."]),
      T("Complète avec mes, mais, met ou mets : « Elle est fatiguée … elle reste gaie. »", ["mais"], ["Le blanc relie deux idées opposées.", "On essaie : fatiguée, pourtant elle reste gaie.", "Elle est fatiguée mais elle reste gaie."]),
      T("Complète avec « a » ou « à » : « Il pense … son examen. »", ["à"], ["Le verbe est déjà là : « pense ».", "On essaie : il pense avait son examen. C'est impossible.", "Il pense à son examen."]),
      T("Complète avec « ses », « ces », « c'est » ou « s'est » : « Il … levé tôt. »", ["s'est"], ["Après le blanc, il y a un participe passé : levé.", "On essaie avec je : je me suis levé. C'est « se lever ».", "Il s'est levé tôt."]),
      T("Complète avec « son » ou « sont » : « Les greniers … pleins. »", ["sont"], ["Le blanc est entre un sujet et un adjectif : il manque un verbe.", "On essaie : les greniers étaient pleins. Ça marche.", "Les greniers sont pleins."]),
      T("Complète avec « leur » ou « leurs » : « Je … donne de l'eau. »", ["leur"], ["Après le blanc, il y a un verbe : donne.", "On essaie : je lui donne. C'est le pluriel de « lui », sans s.", "Je leur donne de l'eau."]),
      T("Complète avec « ou » ou « où » : « Voici le village … je suis né. »", ["où"], ["Le blanc suit un nom de lieu.", "On essaie : le village ou bien je suis né. C'est impossible.", "Voici le village où je suis né."]),
    ],
  },
  "fr-ponctuation": {
    cours: {
      idee: "La ponctuation fait respirer le texte. Un point mal placé peut changer le sens.",
      regles: ["Point : fin de phrase. Virgule : petite pause, liste, ou groupe déplacé en tête.", "Deux points : annoncent des paroles, une liste ou une explication.", "Guillemets « » : entourent les paroles et les citations.", "Tiret : montre qu'une autre personne parle.", "Point-virgule : sépare deux idées proches. Points de suspension : la phrase reste ouverte.", "Majuscule : au début de la phrase et aux noms propres. Les Burkinabè, Ouagadougou.", "Peuple et langue : un Français (la personne), le français (la langue), un livre français (l'adjectif)."],
      exemple: ["Ponctue : awa crie attends-moi paul", "« crie » annonce des paroles : deux points et guillemets.", "« Paul » est la personne à qui on parle : virgule.", "Awa crie : « Attends-moi, Paul ! »"],
      pieges: ["Pas de majuscule aux jours et aux mois : lundi 3 mars.", "« Mangeons, les enfants ! » ou « Mangeons les enfants ! » : la virgule change tout."],
    },
    questions: [
      Q("Quel signe met-on avant des paroles rapportées ? « Le vieux dit … »", ["Deux points, puis des guillemets", "Un point-virgule", "Une virgule, puis un tiret", "Des points de suspension"], ["« dit » annonce des paroles.", "Les deux points annoncent. Les guillemets entourent.", "On met deux points, puis des guillemets."]),
      Q("Peuple et langue : quelle phrase est bien écrite ?", ["Les Burkinabè parlent français.", "Les burkinabè parlent Français.", "Les Burkinabè parlent Français.", "les Burkinabè parlent français."], ["On parle d'un peuple et d'une langue.", "Le peuple prend une majuscule. La langue n'en prend pas.", "Les Burkinabè parlent français."]),
      Q("Jour et ville : quelle phrase est bien écrite ?", ["Lundi, nous irons à Koudougou.", "Lundi, nous irons à koudougou.", "Nous irons à Koudougou Lundi.", "lundi, nous irons à Koudougou."], ["On cherche les noms propres et le début de la phrase.", "Une ville prend une majuscule. Un jour, seulement en début de phrase.", "Lundi, nous irons à Koudougou."]),
      Q("À quoi servent les deux points ? « Il est absent : il est malade. »", ["À annoncer une explication", "À annoncer des paroles", "À annoncer une liste", "À finir la phrase"], ["La deuxième partie dit pourquoi il est absent.", "On peut remplacer les deux points par « car ».", "Ils annoncent une explication."]),
      Q("Dans un dialogue, que montre le tiret au début d'une ligne ?", ["Une autre personne parle", "Le dialogue est fini", "La phrase est une question", "Le mot est coupé"], ["Un dialogue change souvent de voix.", "On va à la ligne et on met un tiret à chaque nouvelle voix.", "Une autre personne parle."]),
      Q("Quelle phrase veut dire qu'on parle aux enfants ?", ["Mangeons, les enfants !", "Mangeons les enfants !", "Mangeons ! Les enfants.", "Les enfants mangeons !"], ["On appelle les enfants pour manger avec eux.", "Le nom de ceux qu'on appelle est séparé par une virgule.", "Mangeons, les enfants !"]),
      Q("Où faut-il une virgule ? « Le soir les vieux se réunissent. »", ["Après « soir »", "Après « vieux »", "Après « les »", "Après « se »"], ["« Le soir » dit quand. Il est placé en tête.", "Un groupe déplacé en tête est suivi d'une virgule.", "Le soir, les vieux se réunissent : après « soir »."]),
    ],
  },
  "fr-dictee": {
    cours: {
      idee: "Une dictée se gagne à la relecture. Relis plusieurs fois, et cherche une seule chose à chaque fois.",
      regles: ["Relecture 1 : les verbes. Où est le sujet ? Quelle est la terminaison ?", "Relecture 2 : les noms et adjectifs. Pluriel ? Féminin ?", "Relecture 3 : les participes passés et les mots qui se prononcent pareil.", "-é ou -er : remplace par « vendre ». Si on dit « vendre », écris -er. Si on dit « vendu », écris -é.", "Adverbes : -ant donne -amment (constamment), -ent donne -emment (violemment).", "Devant m, b, p : on écrit m. Emmener, trembler, camp.", "Accents : vérifie é, è, ê. Dans une dictée du BEPC, un accord oublié coûte 2 points, un mot mal écrit 1 point."],
      exemple: ["« Il veut (chanter / chanté). »", "On dit : il veut vendre.", "« vendre » marche : c'est un infinitif.", "Il veut chanter."],
      pieges: ["Ne laisse pas un mot vide. Écris ce que tu entends, puis pense à sa famille : « camp » comme « camper ».", "Dictée ou pas le jour du BEPC, l'orthographe compte. En 2026, elle avait 6 points dans l'épreuve de langue."],
    },
    questions: [
      T("Complète avec « jouer » : « Les enfants veulent … dehors. »", ["jouer"], ["On entend « é » à la fin : -é ou -er ?", "On dit : ils veulent vendre. C'est un infinitif.", "Les enfants veulent jouer dehors."]),
      T("Complète avec « travailler » : « Il a … toute la nuit. »", ["travaillé"], ["On entend « é » à la fin : -é ou -er ?", "On dit : il a vendu. C'est un participe passé.", "Il a travaillé toute la nuit."]),
      Q("Quel est l'adverbe tiré de « violent » ?", ["Violemment", "Violament", "Violamment", "Violemant"], ["L'adverbe vient de « violent », avec -ent.", "-ent donne -emment. On entend « a », mais on écrit e.", "On écrit : violemment."]),
      Q("Quel est l'adverbe tiré de « constant » ?", ["Constamment", "Constemment", "Constament", "Constamant"], ["L'adverbe vient de « constant », avec -ant.", "-ant donne -amment, avec deux m.", "On écrit : constamment."]),
      Q("Comment écrit-on celui qui fait la classe ?", ["Le professeur", "Le proffeseur", "Le proffesseur", "Le profeseur"], ["Le son « f » et le son « s » : simple ou double ?", "Un seul f, deux s. Pense à « profession ».", "On écrit : le professeur."]),
      T("Écris au présent : « Il faut que je … (voir) ce film. »", ["voie"], ["On entend « voi » : vois ou voie ?", "« il faut que » commande le subjonctif : que je voie, avec un e.", "Il faut que je voie ce film."]),
      T("Accorde « courageux » : « Des femmes … »", ["courageuses"], ["On cherche le nom : « femmes ».", "Féminin pluriel : -eux devient -euses.", "Des femmes courageuses."]),
      Q("Complète : « Mon père cultive un grand … de coton. »", ["champ", "chant", "chan", "chamt"], ["On entend « chan » : quelle lettre muette ?", "On cherche la famille : champêtre. On y entend le p. Un « chant » se chante.", "Mon père cultive un grand champ de coton."]),
    ],
  },
};
