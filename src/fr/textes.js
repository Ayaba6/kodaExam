// Vocabulaire, lecture et rédaction 3e, d'après le programme officiel (docs/programme-francais-3e.md).
// Les textes sont écrits par KodaExam. À faire relire par un professeur de français.
import { Q, T } from "../matieres/outils.js";

const PUITS = "<i>Le puits du village était à sec depuis des semaines. Chaque matin, Mariam marchait deux heures pour trouver de l'eau. Elle arrivait en retard à l'école, les pieds couverts de poussière. Un jour, le maître ne la gronda pas. Il réunit les parents sous le grand arbre. « Creusons ensemble », dit-il. Les vieux hochèrent la tête. Un mois plus tard, l'eau jaillit, et Mariam arriva la première en classe.</i><br><br>";
const MOTO = "<i>Issa ne parlait que de la moto. Pour l'avoir, il voulait quitter l'école et partir à la mine d'or. « L'or brille, mais il ne nourrit pas longtemps », lui répétait sa grand-mère. Il haussait les épaules. Un soir, son cousin revint de la mine, maigre et sans un franc. Issa regarda ses cahiers. Le lendemain, il était assis au premier rang.</i><br><br>";

export const TEXTES_FR = {
  "fr-derives": {
    cours: {
      idee: "Un mot peut en fabriquer d'autres. Avec « porter », on fait : porteur, transporter, portable. C'est une famille.",
      regles: ["Radical : la partie commune à toute la famille.", "Préfixe : morceau ajouté devant. <b>im</b>possible, <b>re</b>faire, <b>dés</b>espoir.", "Suffixe : morceau ajouté derrière. joueur, facile<b>ment</b>.", "Pour faire un nom : -tion, -ment, -age, -eur, -té, -ance. Décider : décision. Laver : lavage.", "Pour faire un adjectif : -able, -eux, -al, -if, -el. Honte : honteux.", "Pour faire un adverbe : adjectif au féminin + -ment. Douce : doucement.", "Le radical peut changer : mer, marin. Œil, oculaire. Voir, visible."],
      exemple: ["Comment est formé « régulièrement » ?", "Le radical est l'adjectif au féminin : « régulière ».", "On ajoute derrière : -ment.", "Radical « régulière » + suffixe « -ment »."],
      pieges: ["Dérivé et synonyme sont différents. Dérivé de « seul » : solitude. Synonyme de « seul » : isolé.", "Lis bien la consigne : on te demande un nom, un verbe, un adjectif ou un adverbe ?"],
    },
    questions: [
      T("Trouve un nom dérivé du verbe « décider ».", ["décision", "la décision", "une décision", "décideur"], ["Le radical est « déci- ».", "On ajoute un suffixe de nom. Ici, le d devient s : -sion.", "Le nom est « décision »."]),
      T("Trouve un nom dérivé du verbe « signer ».", ["signature", "la signature", "une signature", "signataire"], ["Le radical est « sign- ».", "On ajoute le suffixe de nom -ature.", "Le nom est « signature »."]),
      T("À l'aide du suffixe « -al », forme un adjectif dérivé de « musique ».", ["musical"], ["Le radical est « musi- ».", "On ajoute -al. Le « qu » devient « c ».", "L'adjectif est « musical »."]),
      T("Trouve un verbe dérivé de « faible ».", ["affaiblir", "faiblir"], ["Le radical est « faibl- ».", "On ajoute « af- » devant et « -ir » derrière. « faiblir » est juste aussi.", "Le verbe est « affaiblir »."]),
      Q("Comment est formé le mot « autrement » ?", ["Radical « autre » + suffixe « -ment »", "Préfixe « au- » + radical « trement »", "Radical « autre » + nom « ment »", "Préfixe « autre » + suffixe « -ment »"], ["Le radical est un mot connu : « autre ».", "Derrière, on lit « -ment », comme dans « doucement ».", "Radical « autre » + suffixe « -ment »."]),
      Q("Quel mot n'est pas de la famille de « tard » ?", ["Bâtard", "Retard", "Attarder", "Tardif"], ["Le radical « tard » veut dire : après l'heure.", "Retard, attarder, tardif parlent tous du temps.", "« bâtard » contient les mêmes lettres, mais pas le même sens. C'est l'intrus."]),
      Q("Décompose « dépigmentation ».", ["dé- + pigment + -ation", "dépi- + gment + -ation", "dé- + pigmentation, sans suffixe", "dépigment + -a- + -tion"], ["Le radical est « pigment », la couleur de la peau.", "Devant : « dé- », qui veut dire enlever. Derrière : « -ation », qui fait un nom.", "dé- + pigment + -ation."]),
      T("Trouve un adjectif dérivé de « ancêtre ».", ["ancestral"], ["Le radical est « ancêtre ». Il change : « ancestr- ».", "On ajoute le suffixe -al.", "L'adjectif est « ancestral »."]),
      T("Trouve un nom dérivé de l'adjectif « seul ».", ["solitude", "la solitude"], ["Le radical « seul » change : « sol- ».", "On ajoute un suffixe de nom : -itude.", "Le nom est « solitude »."]),
    ],
  },
  "fr-sens": {
    cours: {
      idee: "Les mots ont des voisins : ceux qui disent pareil, le contraire, ou qui se ressemblent à l'oreille.",
      regles: ["Synonymes : presque le même sens. Métier, profession.", "Antonymes : sens contraires. Vaste, étroit.", "Homonymes : même prononciation, sens différents. Sans, sang, cent.", "Paronymes : ils se ressemblent beaucoup, sans être pareils. Poisson, boisson. Emmener, amener.", "On peut faire un antonyme avec un préfixe : in-, im-, il-, ir-, dé-, mal-. Légal, illégal."],
      exemple: ["« Réparti » et « reparti » : synonymes ou paronymes ?", "Réparti veut dire partagé. Reparti veut dire parti de nouveau.", "Une seule lettre change à l'oreille.", "Ce sont des paronymes."],
      pieges: ["Homonymes : on entend exactement la même chose. Paronymes : on entend presque la même chose.", "Garde la même nature. L'antonyme d'un adjectif est un adjectif : courageux, peureux (et pas « peur »)."],
    },
    questions: [
      Q("Que sont « poisson » et « boisson » ?", ["Des paronymes", "Des homonymes", "Des synonymes", "Des antonymes"], ["Un poisson nage. Une boisson se boit. Les sens sont différents.", "On entend presque la même chose : p et b changent.", "Ce sont des paronymes."]),
      Q("Que sont « davantage » et « plus » ?", ["Des synonymes", "Des antonymes", "Des paronymes", "Des homonymes"], ["J'en veux davantage. J'en veux plus.", "Les deux phrases disent la même chose.", "Ce sont des synonymes."]),
      Q("Quel est l'antonyme de « persister » ?", ["Cesser", "Continuer", "Insister", "Commencer"], ["« persister » veut dire continuer sans s'arrêter.", "Le contraire est : s'arrêter.", "L'antonyme est « cesser »."]),
      Q("Quel est l'antonyme de « clandestin » ?", ["Officiel", "Secret", "Caché", "Étranger"], ["« clandestin » veut dire fait en cachette, contre la loi.", "Le contraire est connu de tous et permis.", "L'antonyme est « officiel »."]),
      Q("Quel est le synonyme de « permanent » ?", ["Constant", "Rare", "Passager", "Présent"], ["« permanent » veut dire qui dure tout le temps.", "« passager » est le contraire. « constant » veut dire qui ne s'arrête pas.", "Le synonyme est « constant »."]),
      T("Avec un préfixe, forme l'antonyme de « discret ».", ["indiscret"], ["« discret » veut dire qui garde les secrets.", "On ajoute « in- », qui veut dire « pas ».", "L'antonyme est « indiscret »."]),
      T("Trouve l'homonyme de « sans » : « Le … est un liquide rouge. »", ["sang"], ["Dans le corps, un liquide rouge circule.", "Il se prononce comme « sans » et « cent ».", "Le sang est un liquide rouge."]),
      Q("Quelle paire est faite d'homonymes ?", ["Cour et court", "Soie et choix", "Amener et emmener", "Neveu et vœu"], ["On lit chaque paire à voix haute.", "Seuls « cour » et « court » se prononcent exactement pareil.", "Cour et court sont des homonymes."]),
    ],
  },
  "fr-champs": {
    cours: {
      idee: "Un champ lexical, c'est un sac de mots qui parlent du même sujet : champ, semence, récolte, daba… l'agriculture.",
      regles: ["Champ lexical : des mots d'un même thème. Toutes les natures sont permises : noms, verbes, adjectifs.", "Mot polysémique : il a plusieurs sens. « Porte », « suivre », « clair ».", "Sens propre : le premier sens, le plus concret. Une étoile brille.", "Sens figuré : une image. Un élève brille en classe.", "Expression : des mots qui ont un sens ensemble. « Mordre la poussière » : perdre, tomber."],
      exemple: ["« Armé de courage » : sens propre ou figuré ?", "Le thème est le courage.", "On ne tient pas le courage dans la main comme un fusil.", "C'est le sens figuré."],
      pieges: ["Champ lexical et famille sont différents. École, élève, craie : même champ. École, écolier, scolaire : même famille.", "Relève exactement le nombre de mots demandé, tels qu'ils sont écrits dans le texte."],
    },
    questions: [
      Q("Quel est le champ lexical ? « Combat, fusil, bravoure, ennemi, blessé. »", ["La guerre", "La famille", "L'école", "La cuisine"], ["Un combat, un fusil, un ennemi : on se bat.", "« blessé » et « bravoure » vont bien avec ces mots.", "C'est le champ lexical de la guerre."]),
      Q("Quel est l'intrus ? « Marmite, bouillon, épices, cahier, cuire. »", ["Cahier", "Épices", "Marmite", "Cuire"], ["Le thème est la cuisine.", "La marmite, le bouillon, les épices servent à cuire. Le cahier, non.", "L'intrus est « cahier »."]),
      Q("Quel groupe est le champ lexical de la maladie ?", ["Fièvre, soigner, dispensaire, douleur", "Fièvre, fiévreux, enfiévré, fiévreusement", "Fièvre, tiédeur, soleil, midi", "Lièvre, chèvre, fièvre, orfèvre"], ["Il faut des mots du même thème : être malade.", "« fiévreux, enfiévré » sont une famille. « lièvre, chèvre » riment seulement.", "Fièvre, soigner, dispensaire, douleur."]),
      Q("Dans quelle phrase « briller » est-il au sens figuré ?", ["Elle brille en mathématiques.", "La lampe brille dans la nuit.", "Les étoiles brillent.", "La bague brille au soleil."], ["Au sens propre, « briller » veut dire donner de la lumière.", "Une lampe, une étoile, une bague peuvent luire. Une élève réussit très bien.", "Elle brille en mathématiques."]),
      Q("Que veut dire « mordre la poussière » ?", ["Être vaincu", "Manger salement", "Courir vite", "Travailler au champ"], ["On le dit d'un lutteur, dans un combat.", "Il tombe, le visage au sol. C'est une image.", "Il est vaincu."]),
      Q("Que veut dire « mettre quelqu'un à la porte » ?", ["Le chasser", "Le faire asseoir près de la porte", "L'accueillir", "Lui demander d'ouvrir"], ["On parle de parents en colère.", "Ce n'est pas la porte qui compte : la personne doit partir.", "C'est le chasser."]),
      Q("Dans « il a sa propre maison », « propre » veut dire « à lui ». Quel autre sens a-t-il ?", ["Qui n'est pas sale", "Qui est grand", "Qui est seul", "Qui est prudent"], ["« propre » est polysémique : il a plusieurs sens.", "On compare : la salle de classe est propre.", "Il veut aussi dire : qui n'est pas sale."]),
      T("Dans « De l'eau claire », remplace « claire » par un synonyme de 7 lettres qui finit par -ide.", ["limpide"], ["On parle de l'eau : on voit à travers.", "« claire » a un autre sens dans « une explication claire ». Ici, c'est pur, transparent.", "Le synonyme est « limpide »."]),
    ],
  },
  "fr-comprendre": {
    cours: {
      idee: "La réponse est presque toujours dans le texte. Ton travail : la retrouver, puis la dire avec tes mots.",
      regles: ["Lis d'abord le texte en entier, deux fois.", "Demande-toi : qui ? où ? quand ? quoi ? pourquoi ?", "« Relève » : recopie les mots du texte, entre guillemets.", "« Sans recopier le texte » : réponds avec tes propres mots.", "Un bon titre : court, sans verbe conjugué, et il dit l'idée principale.", "« Justifie » : donne la preuve. « On le voit quand le texte dit : … »", "Fais toujours une phrase complète."],
      exemple: ["Question : « Issa aime-t-il l'école au début ? Justifie. »", "Le mot important est « au début ».", "Le texte dit : il voulait quitter l'école.", "Non, il ne l'aime pas : « il voulait quitter l'école »."],
      pieges: ["Vrai ou faux : réponds selon le texte, et non selon ce que tu penses.", "Le narrateur raconte. L'auteur a écrit le livre. Ce n'est pas toujours la même personne."],
    },
    questions: [
      Q(PUITS + "Pourquoi Mariam arrivait-elle en retard ?", ["Elle cherchait de l'eau très loin", "Elle n'aimait pas l'école", "Elle aidait le maître", "Elle dormait trop"], ["Le mot important est « pourquoi » : on cherche une cause.", "Le texte dit : « Mariam marchait deux heures pour trouver de l'eau. »", "Elle cherchait de l'eau très loin."]),
      Q(PUITS + "Quel titre convient le mieux ?", ["Le puits de Mariam", "Une élève paresseuse", "La colère du maître", "Mariam quitte le village"], ["Un titre dit l'idée principale.", "Tout le texte parle de l'eau qui manque et du puits que l'on creuse.", "« Le puits de Mariam » convient."]),
      Q(PUITS + "Comment est le maître ?", ["Compréhensif", "Sévère", "Indifférent", "Peureux"], ["On cherche le caractère du maître.", "Il ne gronde pas Mariam. Il réunit les parents pour l'aider.", "Il est compréhensif."]),
      Q(PUITS + "Quelle phrase montre que les vieux sont d'accord ?", ["« Les vieux hochèrent la tête. »", "« Creusons ensemble. »", "« Un jour, le maître ne la gronda pas. »", "« L'eau jaillit. »"], ["Le mot important est « les vieux ».", "Hocher la tête veut dire « oui ».", "« Les vieux hochèrent la tête. »"]),
      Q(MOTO + "Que veut dire la grand-mère ?", ["L'argent facile ne dure pas", "L'or se mange mal", "La moto est trop chère", "Il faut partir à la mine"], ["Le mot important est « grand-mère » : on cherche ses paroles.", "« L'or brille, mais il ne nourrit pas longtemps. » C'est une image.", "L'argent facile ne dure pas."]),
      Q(MOTO + "Qu'est-ce qui fait changer Issa ?", ["Le retour de son cousin, pauvre et maigre", "Les coups de sa grand-mère", "L'achat de la moto", "Un cadeau du maître"], ["Le mot important est « changer ».", "Juste avant le changement, le cousin revient « maigre et sans un franc ».", "C'est le retour de son cousin."]),
      Q(MOTO + "Vrai ou faux : à la fin, Issa retourne à l'école.", ["Vrai", "Faux", "Le texte ne permet pas de le savoir"], ["Le mot important est « à la fin ».", "La dernière phrase dit : « il était assis au premier rang ». C'est en classe.", "Vrai."]),
      Q(MOTO + "Quelle leçon tires-tu de ce texte ?", ["L'école vaut mieux que l'argent facile", "Il faut une moto pour réussir", "Les grands-mères ont peur de tout", "Il faut suivre son cousin"], ["Une leçon, c'est un conseil pour la vie.", "Issa voulait l'or. Il voit la misère de son cousin et reprend ses cahiers.", "L'école vaut mieux que l'argent facile."]),
    ],
  },
  "fr-types": {
    cours: {
      idee: "Chaque texte a un but : raconter, décrire, convaincre, expliquer, faire parler des gens… Le but donne le type.",
      regles: ["Narratif : il raconte une histoire. Passé simple, imparfait, personnages.", "Descriptif : il montre un lieu, un objet. S'il montre une personne, c'est un portrait.", "Argumentatif : il veut convaincre. D'abord, ensuite, enfin, donc.", "Explicatif : il fait comprendre. Informations, chiffres.", "Dialogué : des personnes se parlent. Tirets, guillemets.", "Poétique : des vers, des strophes, des rimes, des images.", "Injonctif : il dit quoi faire. Impératif ou infinitif. Une recette, un mode d'emploi."],
      exemple: ["« D'abord, l'arbre donne de l'ombre. Ensuite, il retient la terre. Plantons donc ! »", "Le but : convaincre de planter.", "Indices : d'abord, ensuite, donc.", "C'est un texte argumentatif."],
      pieges: ["Un récit peut contenir une description ou un dialogue. Cherche le but de tout le texte.", "« Justifie » : cite deux indices, par exemple les vers et les rimes."],
    },
    questions: [
      Q("« Je t'ai vu, ô baobab, / Debout dans l'orage, / Géant du combat, / Maître du courage. » Quel est le type du texte ?", ["Poétique", "Argumentatif", "Explicatif", "Injonctif"], ["Le texte veut faire sentir et admirer.", "On va à la ligne à chaque vers. Il y a des rimes : baobab, combat ; orage, courage.", "C'est un texte poétique."]),
      Q("« Lavez les feuilles. Pilez-les. Faites cuire dix minutes. » Quel est le type du texte ?", ["Injonctif", "Narratif", "Descriptif", "Poétique"], ["Le texte dit ce qu'il faut faire.", "Les verbes sont à l'impératif : lavez, pilez, faites.", "C'est un texte injonctif."]),
      Q("« Un soir, le vieux chasseur entra dans la forêt. Un cri l'arrêta. » Quel est le type du texte ?", ["Narratif", "Explicatif", "Argumentatif", "Descriptif"], ["Le texte raconte une histoire.", "Il y a un personnage, et des verbes au passé simple : entra, arrêta.", "C'est un texte narratif."]),
      Q("« Sa barbe était blanche, son dos courbé. Ses yeux brillaient de bonté. » Quel est le type du texte ?", ["Descriptif : c'est un portrait", "Narratif", "Argumentatif", "Injonctif"], ["Le texte montre comment est une personne.", "Barbe, dos, yeux ; verbes à l'imparfait : était, brillaient.", "Descriptif : c'est un portrait."]),
      Q("« D'une part, le téléphone distrait. D'autre part, il coûte cher. Il faut donc le laisser à la maison. » Quel est le type du texte ?", ["Argumentatif", "Narratif", "Poétique", "Descriptif"], ["Le texte veut convaincre.", "Mots de liaison : d'une part, d'autre part, donc.", "C'est un texte argumentatif."]),
      Q("« Le paludisme est transmis par un moustique, l'anophèle femelle. Elle pique surtout la nuit. » Quel est le type du texte ?", ["Explicatif", "Narratif", "Injonctif", "Poétique"], ["Le texte fait comprendre quelque chose.", "Il donne des informations, au présent, sans personnage.", "C'est un texte explicatif."]),
      Q("Quel indice montre un texte dialogué ?", ["Des tirets et des guillemets", "Des rimes", "Des chiffres et des dates", "Des verbes à l'infinitif"], ["Dans un dialogue, des personnes se parlent.", "Un tiret montre que la voix change. Les guillemets entourent les paroles.", "Ce sont des tirets et des guillemets."]),
    ],
  },
  "fr-lettre": {
    cours: {
      idee: "La lettre privée est pour un proche : parent, ami, cousin. Tu lui parles avec ton cœur, mais avec une forme à respecter.",
      regles: ["En haut à droite : le lieu et la date. « Kaya, le 12 mars 2026 »", "Formule d'appel : « Chère maman, » « Mon cher Ali, »", "Début : demande des nouvelles et dis pourquoi tu écris.", "Milieu : une idée par paragraphe.", "Fin : une formule gentille. « Je t'embrasse. » « À bientôt. »", "Signature : ton prénom, en bas à droite."],
      exemple: ["Tu écris à ton cousin pour l'inviter. Début ?", "La consigne : un proche, une invitation.", "On prend des nouvelles, puis on dit l'objet.", "« J'espère que tu vas bien. Je t'écris pour t'inviter à la fête. »"],
      pieges: ["Pas d'en-tête, pas d'objet, pas de « Monsieur » : c'est la lettre officielle.", "Garde « tu » du début à la fin."],
    },
    questions: [
      Q("Où met-on le lieu et la date ?", ["En haut à droite", "En bas à gauche", "Après la signature", "Au milieu de la lettre"], ["On demande la place du lieu et de la date.", "Le lecteur doit savoir tout de suite d'où et quand on écrit.", "En haut à droite."]),
      Q("Tu écris à ta mère. Quelle formule d'appel choisis-tu ?", ["Chère maman,", "Madame la Directrice,", "Salut toi,", "À qui de droit,"], ["Le destinataire est ta mère : une personne proche et respectée.", "La formule d'appel montre l'affection.", "Chère maman,"]),
      Q("Quelle formule de fin convient pour un ami ?", ["À bientôt, mon ami.", "Veuillez agréer mes salutations distinguées.", "Fait pour servir et valoir ce que de droit.", "Fin de la lettre."], ["Le destinataire est un ami.", "La fin d'une lettre privée est simple et chaleureuse.", "À bientôt, mon ami."]),
      Q("Que mets-tu dans le premier paragraphe ?", ["Des nouvelles, et pourquoi tu écris", "Tes trois arguments", "Ta signature", "L'adresse du directeur"], ["On demande le début de la lettre.", "On salue, on prend des nouvelles, puis on annonce le sujet.", "Des nouvelles, et pourquoi tu écris."]),
      Q("Quel élément n'est pas dans une lettre privée ?", ["« Objet : demande d'emploi »", "Le lieu et la date", "La formule d'appel", "La signature"], ["On cherche l'intrus.", "L'objet se met seulement dans une lettre officielle.", "« Objet : demande d'emploi »"]),
      Q("Dans une lettre à ton frère, quelle phrase explique le mieux ton choix ?", ["J'ai choisi ce lycée parce qu'il est près de la maison.", "J'ai choisi ce lycée, voilà.", "Ce lycée a trois bâtiments.", "Le lycée, tu connais."], ["La consigne demande d'expliquer un choix.", "Une explication donne une cause : parce que, car, en effet.", "J'ai choisi ce lycée parce qu'il est près de la maison."]),
      Q("Quel ordre est juste ?", ["Date, appel, corps, formule de fin, signature", "Appel, signature, corps, date", "Corps, date, appel, signature", "Signature, date, corps, appel"], ["On demande le plan de la lettre.", "On commence par la date. On finit par la signature.", "Date, appel, corps, formule de fin, signature."]),
    ],
  },
  "fr-lettre-officielle": {
    cours: {
      idee: "La lettre officielle s'adresse à une autorité : maire, proviseur, directeur. Elle est courte, polie et précise.",
      regles: ["En haut à gauche : ton nom, ton adresse, ton téléphone.", "En haut à droite : le lieu et la date. Dessous : « À Monsieur le Maire de Saaba ».", "Objet : le sujet en quelques mots. « Objet : demande de table-bancs »", "Formule d'appel : « Monsieur le Maire, » sans « cher ».", "Corps : j'ai l'honneur de…, puis les raisons, puis la demande.", "Formule de politesse : elle reprend l'appel. « Veuillez agréer, Monsieur le Maire, l'expression de mon profond respect. »", "Signature, avec le nom complet."],
      exemple: ["Tu demandes un terrain au maire. Première phrase ?", "La consigne : une autorité, une demande.", "Style soutenu, sans sentiment.", "« J'ai l'honneur de solliciter auprès de vous un terrain. »"],
      pieges: ["Pas de prénom seul, pas de « tu », pas de « bisous ».", "Lettre administrative d'un service : on y ajoute le ministère et la devise du pays. Un élève n'écrit pas avec cet en-tête."],
    },
    questions: [
      Q("Quelle formule d'appel convient pour le proviseur ?", ["Monsieur le Proviseur,", "Cher proviseur Paul,", "Salut Monsieur,", "Mon cher ami,"], ["Le destinataire est une autorité.", "On emploie « Monsieur » ou « Madame » avec le titre, sans « cher ».", "Monsieur le Proviseur,"]),
      Q("Où est la bonne ligne « objet » ?", ["Objet : demande d'autorisation d'absence", "Objet : bonjour, je vous écris car hier j'étais malade et…", "Objet : moi", "Objet : lettre"], ["On demande l'objet de la lettre.", "L'objet dit le sujet en quelques mots, sans phrase.", "Objet : demande d'autorisation d'absence"]),
      Q("Quelle première phrase convient ?", ["J'ai l'honneur de solliciter votre aide.", "Je veux que vous m'aidiez.", "Faut m'aider, s'il vous plaît.", "Aide-moi, je t'en prie."], ["Le destinataire est une autorité : registre soutenu.", "« Je veux » est un ordre. « Aide-moi » tutoie.", "J'ai l'honneur de solliciter votre aide."]),
      Q("La lettre commence par « Madame la Directrice, ». Comment finit-elle ?", ["Veuillez agréer, Madame la Directrice, mes salutations respectueuses.", "Veuillez agréer, chère amie, mes salutations.", "À plus tard, Madame.", "Je t'embrasse bien fort."], ["On cherche la formule de politesse.", "Elle reprend exactement la formule d'appel.", "Veuillez agréer, Madame la Directrice, mes salutations respectueuses."]),
      Q("Qu'écris-tu en haut à gauche ?", ["Ton nom et ton adresse", "Le nom du maire", "La formule de politesse", "Ta signature"], ["On demande la place des éléments.", "À gauche : celui qui écrit. À droite : la date, puis celui qui reçoit.", "Ton nom et ton adresse."]),
      Q("Quelle phrase a le bon style ?", ["Notre école manque de douze table-bancs.", "Notre pauvre école me fait pleurer !", "On n'a même pas de bancs, quoi.", "Notre école est moche."], ["Style administratif : clair, précis, sans sentiment.", "Un chiffre exact vaut mieux qu'une plainte.", "Notre école manque de douze table-bancs."]),
      Q("Quel mot prend une majuscule dans la formule d'appel ?", ["Proviseur, dans « Monsieur le Proviseur, »", "Le, dans « Monsieur Le proviseur, »", "Aucun mot", "Tous les mots"], ["On parle de la formule d'appel.", "On met une majuscule à « Monsieur » et au titre de la personne.", "Proviseur, dans « Monsieur le Proviseur, »"]),
    ],
  },
  "fr-portrait": {
    cours: {
      idee: "Un portrait fait voir quelqu'un : son corps (portrait physique) et son caractère (portrait moral). Dans un récit, il fait une pause dans l'histoire.",
      regles: ["Introduction : qui est-ce ? où et quand l'as-tu connu ?", "Physique : taille, visage, yeux, démarche, vêtements. Suis un ordre : de haut en bas.", "Moral : qualités et défauts. Prouve chaque qualité par une action.", "Temps : imparfait ou présent pour le portrait, passé simple pour les actions.", "Remplace « être » et « avoir » par des verbes précis : porter, briller, marcher, ressembler à.", "Conclusion : ce que tu penses de lui, ou ce que tu as appris."],
      exemple: ["Montre que Salif est généreux.", "La consigne : le moral.", "Une qualité se prouve par une action.", "« Généreux, Salif partageait toujours son repas avec les nouveaux. »"],
      pieges: ["Une liste n'est pas un portrait : « Il est grand, il est noir, il est gentil. » Varie les verbes.", "Le physique et le moral doivent aller ensemble."],
    },
    questions: [
      Q("Quelle phrase est un portrait moral ?", ["Patiente, elle écoutait chacun jusqu'au bout.", "Grande et mince, elle portait un pagne bleu.", "Une cicatrice barrait sa joue.", "Elle entra et s'assit."], ["La consigne demande le caractère.", "Pagne, cicatrice : c'est le physique. « Entra » : c'est une action.", "Patiente, elle écoutait chacun jusqu'au bout."]),
      Q("Quelle phrase est la plus vivante ?", ["Ses yeux brillaient sous son vieux chapeau.", "Il avait des yeux et un chapeau.", "Il était avec un chapeau.", "Il y avait ses yeux."], ["On veut faire voir la personne.", "On remplace « avoir » et « être » par des verbes précis.", "Ses yeux brillaient sous son vieux chapeau."]),
      Q("Quel temps choisis-tu pour décrire dans un récit au passé ?", ["L'imparfait", "Le passé simple", "Le futur", "L'impératif"], ["La consigne : décrire, au passé.", "Le passé simple sert aux actions. Le décor et le portrait sont à l'imparfait.", "L'imparfait."]),
      Q("Quel est le meilleur ordre pour un portrait physique ?", ["De la tête aux pieds", "Au hasard", "Le nom, puis la fin", "Le caractère, puis encore le caractère"], ["Le lecteur doit pouvoir imaginer.", "Un ordre simple l'aide : du haut vers le bas, ou de loin vers près.", "De la tête aux pieds."]),
      Q("Quelle phrase prouve le courage ?", ["Il traversa la rivière en crue pour sauver l'enfant.", "Il était très, très courageux.", "Son courage était courageux.", "Il avait de grands bras."], ["On veut prouver une qualité.", "Une action convainc plus qu'un adjectif.", "Il traversa la rivière en crue pour sauver l'enfant."]),
      Q("Le sujet : « Fais le portrait d'une femme pompier. » Que mets-tu dans l'introduction ?", ["Qui elle est et comment tu la connais", "Sa taille et son uniforme en détail", "Tes trois arguments", "Ce que tu as appris d'elle"], ["On demande l'introduction.", "Elle présente la personne. Le détail vient dans le développement.", "Qui elle est et comment tu la connais."]),
      Q("Quelle phrase fait bien passer du récit au portrait ?", ["Il poussa la porte. C'était un homme immense, au visage doux.", "Il poussa la porte. Fin.", "Il poussa la porte et le portrait commence.", "Il poussa la porte. Je vais décrire."], ["Le portrait doit entrer dans l'histoire sans bruit.", "Le personnage apparaît : on le regarde. « C'était… » ouvre le portrait.", "Il poussa la porte. C'était un homme immense, au visage doux."]),
    ],
  },
  "fr-dialogue": {
    cours: {
      idee: "Un dialogue fait entendre les voix. Dans un récit, il rend la scène vivante.",
      regles: ["Avant le dialogue : qui parle, où, quand.", "On ouvre les guillemets au début. On les ferme à la fin.", "À chaque changement de voix : à la ligne et un tiret.", "Verbes de parole : demander, répondre, crier, murmurer, répliquer. Évite de répéter « dire ».", "Proposition incise : « Viens », murmura-t-il. Le sujet passe après le verbe.", "Dans les paroles : le présent, je et tu. Dans le récit : le passé, il et elle.", "Au BEPC, on demande souvent au moins trois répliques par personne, avec une introduction et une conclusion."],
      exemple: ["Rends plus vivant : « Viens », dit-il tout bas.", "Il parle tout bas.", "Il existe un verbe précis : murmurer.", "« Viens », murmura-t-il."],
      pieges: ["Une réplique, c'est ce que dit une personne avant que l'autre parle. Compte-les !", "Pas de majuscule après une incise : « Viens ! » cria-t-il."],
    },
    questions: [
      Q("Quel verbe convient ? « Silence ! » … le gardien.", ["cria", "murmura", "demanda", "chuchota"], ["Le point d'exclamation montre une voix forte.", "Murmurer et chuchoter : voix basse. Demander : une question.", "« Silence ! » cria le gardien."]),
      Q("Quelle phrase est bien écrite ?", ["« Je pars », répondit-elle.", "« Je pars », elle répondit.", "« Je pars », répondit elle.", "Je pars, « répondit-elle »."], ["La partie « répondit-elle » est une incise.", "Le sujet passe après le verbe, avec un trait d'union.", "« Je pars », répondit-elle."]),
      Q("Quand vas-tu à la ligne avec un tiret ?", ["Quand une autre personne parle", "À chaque virgule", "Quand la phrase est longue", "Seulement à la fin"], ["On demande la présentation du dialogue.", "Chaque nouvelle voix a sa ligne et son tiret.", "Quand une autre personne parle."]),
      Q("La consigne : « au moins trois répliques pour chaque personne ». Combien de répliques au total ?", ["Six au moins", "Trois au moins", "Deux au moins", "Neuf au moins"], ["Il y a deux personnes, et trois répliques pour chacune.", "3 × 2 = 6.", "Six au moins."]),
      Q("Que mets-tu avant la première réplique ?", ["Qui parle, où et quand", "La conclusion", "Rien : on commence par « Bonjour »", "La morale"], ["Le lecteur ne connaît pas encore la scène.", "Une petite introduction présente les personnes et le lieu.", "Qui parle, où et quand."]),
      Q("Quel temps est naturel dans les paroles d'un personnage ?", ["Le présent", "Le passé simple", "Le passé antérieur", "L'imparfait du subjonctif"], ["On parle de ce qui est entre les guillemets.", "Quand on parle, on dit : « Je suis fatigué. »", "Le présent."]),
      Q("Quelle phrase évite de répéter « dit » ?", ["« Tu as raison », admit Paul.", "« Tu as raison », dit Paul.", "« Tu as raison », dit encore Paul.", "Paul dit et dit : « Tu as raison. »"], ["On cherche un verbe de parole précis.", "Paul est d'accord à la fin : il admet.", "« Tu as raison », admit Paul."]),
    ],
  },
  "fr-suite": {
    cours: {
      idee: "Écrire la suite, c'est continuer l'histoire. Écrire la scène d'avant, c'est inventer ce qui s'est passé plus tôt. Dans les deux cas, tout doit coller.",
      regles: ["Garde les personnages, le lieu et l'époque du texte.", "Garde le narrateur : si le texte dit « je », continue avec « je ».", "Garde les temps : passé simple et imparfait, le plus souvent.", "Suite : pars de la dernière phrase du texte.", "Scène d'avant : ta dernière phrase doit conduire à la première phrase du texte.", "Plan du récit : début, problème, actions, solution, fin.", "Mots de temps : d'abord, soudain, alors, enfin."],
      exemple: ["Le texte finit par : « Il attrapa son sac et sortit. » Écris la suite.", "Même personnage, même époque.", "Passé simple pour l'action.", "« Il marcha longtemps dans la nuit. »"],
      pieges: ["Ne fais pas mourir le héros à la première ligne, et ne finis pas par « c'était un rêve ».", "Ne recopie pas le texte : continue-le."],
    },
    questions: [
      Q("Le texte finit par : « Salimata quitta la gare sous la pluie. » Quelle suite convient ?", ["Elle marcha jusqu'au soir, sans parler.", "Je marche jusqu'au soir.", "Paul prendra l'avion.", "Salimata est un prénom de fille."], ["On garde le personnage et les temps du texte.", "Le texte est au passé simple, avec « elle ».", "Elle marcha jusqu'au soir, sans parler."]),
      Q("Le texte dit « je ». Quelle personne gardes-tu dans la suite ?", ["Je", "Il", "Vous", "On ne garde rien"], ["La consigne : une suite du même texte.", "Le narrateur ne change pas.", "Je."]),
      Q("Tu écris la scène d'avant. Où doit-elle s'arrêter ?", ["Juste avant la première phrase du texte", "Après la fin du texte", "Au milieu du texte", "Où tu veux"], ["« Avant » : cela se passe plus tôt que le texte.", "Le lecteur doit pouvoir lire ta scène, puis le texte, sans trou.", "Juste avant la première phrase du texte."]),
      Q("Quel mot annonce un problème dans le récit ?", ["Soudain", "Chaque jour", "Autrefois", "En général"], ["On cherche un mot qui coupe le calme.", "« Chaque jour » et « autrefois » vont avec l'habitude.", "Soudain."]),
      Q("L'histoire se passe dans un village, autrefois. Quelle phrase ne va pas ?", ["Il envoya un message sur WhatsApp.", "Il alluma un feu de bois.", "Il appela les anciens.", "Il monta sur son cheval."], ["On garde l'époque du texte.", "Un téléphone n'existait pas autrefois.", "Il envoya un message sur WhatsApp."]),
      Q("Quel plan convient pour un récit ?", ["Début, problème, actions, solution, fin", "Fin, début, milieu", "Trois arguments, puis une conclusion", "Appel, corps, signature"], ["La consigne demande un récit.", "Les arguments sont pour convaincre. L'appel et la signature, pour une lettre.", "Début, problème, actions, solution, fin."]),
      Q("Quelle fin convient à un récit ?", ["Le village retrouva la paix, et l'on chanta.", "Voilà, j'ai fini mon devoir.", "Fin, merci monsieur.", "Je ne sais pas la suite."], ["La fin montre ce que le problème est devenu.", "On ne parle pas au correcteur.", "Le village retrouva la paix, et l'on chanta."]),
    ],
  },
  "fr-argumenter": {
    cours: {
      idee: "Argumenter, c'est donner ton avis et le prouver. C'est le sujet qui tombe le plus au BEPC.",
      regles: ["Introduction : le sujet, puis ton avis (on dit : l'idée défendue).", "Développement : un argument par paragraphe. Souvent, on en demande trois.", "Chaque argument a un exemple : « Par exemple, … »", "Mots de liaison : tout d'abord, ensuite, enfin, en effet, donc.", "Conclusion : redis ton avis, puis donne un conseil ou un souhait.", "Longueur : environ 200 mots, 20 lignes. En 2026 : 20 à 25 lignes."],
      exemple: ["Montre qu'il faut respecter ses parents. Un argument ?", "Un argument est une raison.", "Une raison répond à « pourquoi ? ».", "« Tout d'abord, ils nous ont nourris et soignés. »"],
      pieges: ["Argument et exemple sont différents. L'argument est l'idée. L'exemple est le cas réel qui la montre.", "Compte les arguments demandés : causes, solutions ou raisons ? Lis bien le sujet."],
    },
    questions: [
      Q("Quel est un argument pour l'école ?", ["L'école prépare à un métier.", "L'école est au bout de la rue.", "Ma sœur Awa va à l'école.", "J'aime le bleu de l'uniforme."], ["La consigne demande une raison.", "Un argument vaut pour tout le monde. Un lieu ou un prénom ne prouve rien.", "L'école prépare à un métier."]),
      Q("Argument : « Le téléphone distrait les élèves. » Quel exemple va avec ?", ["Pendant le cours, Ali lit ses messages et n'écoute plus.", "Le téléphone coûte cher.", "Il faut donc l'interdire.", "Le téléphone est noir."], ["Un exemple montre l'argument dans un cas réel.", "L'idée est la distraction. On cherche quelqu'un de distrait.", "Pendant le cours, Ali lit ses messages et n'écoute plus."]),
      Q("Quel mot introduit le dernier argument ?", ["Enfin", "Tout d'abord", "Par exemple", "Pourtant"], ["On demande l'ordre des arguments.", "Tout d'abord : le premier. Ensuite : le deuxième.", "Enfin."]),
      Q("Que contient l'introduction ?", ["Le sujet et ton avis", "Tes trois exemples", "Un conseil au lecteur", "Ta signature"], ["On demande l'introduction.", "Le lecteur doit savoir de quoi tu parles et ce que tu penses.", "Le sujet et ton avis."]),
      Q("Quelle phrase convient pour la conclusion ?", ["En somme, respectons nos parents, car ils sont notre force.", "Tout d'abord, nos parents nous nourrissent.", "Par exemple, mon père cultive.", "De nos jours, on parle des parents."], ["La conclusion redit l'avis et ouvre sur un conseil.", "« Tout d'abord » et « par exemple » vont dans le développement. « De nos jours » ouvre l'introduction.", "En somme, respectons nos parents, car ils sont notre force."]),
      Q("Le sujet demande « deux causes et deux solutions ». Que dois-tu écrire ?", ["Deux causes, puis deux solutions", "Quatre causes", "Une cause et trois solutions", "Trois arguments au choix"], ["On compte ce que le sujet demande.", "Une cause explique le problème. Une solution le règle.", "Deux causes, puis deux solutions."]),
      Q("Quel mot annonce une conséquence ?", ["C'est pourquoi", "Parce que", "Cependant", "Par exemple"], ["On cherche un mot qui annonce un résultat.", "« parce que » : cause. « cependant » : opposition.", "C'est pourquoi."]),
      Q("Quelle phrase donne un avis clair ?", ["Je pense que les filles peuvent faire tous les métiers.", "Il y a des filles et des métiers.", "Les métiers, c'est une question.", "Peut-être oui, peut-être non."], ["L'idée défendue doit être nette.", "« Je pense que », « à mon avis », « selon moi » annoncent un avis.", "Je pense que les filles peuvent faire tous les métiers."]),
    ],
  },
  "fr-debat": {
    cours: {
      idee: "Dans un dialogue argumenté, deux personnes ne sont pas d'accord. Chacune donne ses raisons, et l'une finit par convaincre l'autre.",
      regles: ["Introduction : qui sont-ils, où, et de quoi parlent-ils ?", "Chaque réplique donne une raison, et pas seulement « oui » ou « non ».", "Réponds à l'argument de l'autre avant de donner le tien : « Tu as raison, mais… »", "Pour s'opposer : pourtant, cependant, au contraire, je ne suis pas d'accord.", "Petits mots de la voix : « Voyons ! » « Hélas ! » « Eh bien… » Un ou deux suffisent.", "Le registre dépend de la personne : respect avec un parent, plus libre avec un ami.", "Conclusion : l'un change d'avis, ou ils trouvent un accord."],
      exemple: ["Ta mère : « La lutte est un sport dangereux. » Que réponds-tu ?", "On répond à l'argument : le danger.", "On l'accepte, puis on donne une raison.", "« C'est vrai, maman, mais je m'entraîne avec un bon maître. »"],
      pieges: ["Si l'autre change d'avis à la première phrase, il n'y a pas de débat.", "N'oublie pas la forme : tirets, guillemets, verbes de parole."],
    },
    questions: [
      Q("Ton ami dit : « Étudier, c'est perdre son temps. » Quelle réplique argumente ?", ["Pourtant, sans diplôme, on trouve moins de travail.", "Non.", "Tu es bête.", "Bon, d'accord."], ["Il faut une raison, avec politesse.", "« Non » n'explique rien. Une insulte ne convainc pas.", "Pourtant, sans diplôme, on trouve moins de travail."]),
      Q("Quelle réplique répond vraiment à : « La route est trop dangereuse la nuit » ?", ["C'est vrai, alors nous partirons à l'aube.", "J'ai acheté un nouveau sac.", "La nuit est noire.", "Ma cousine s'appelle Rose."], ["On répond à l'argument : le danger de la nuit.", "On l'accepte et on propose une solution.", "C'est vrai, alors nous partirons à l'aube."]),
      Q("Tu parles à ton oncle. Quelle réplique est respectueuse ?", ["Mon oncle, permettez-moi de ne pas être d'accord.", "Arrête ton blabla.", "T'as rien compris.", "N'importe quoi, vieux !"], ["Le registre dépend de la personne : un aîné.", "On peut dire non, mais avec respect.", "Mon oncle, permettez-moi de ne pas être d'accord."]),
      Q("Quel mot sert à s'opposer ?", ["Cependant", "Donc", "En effet", "De plus"], ["On cherche un mot qui dit le contraire.", "« donc » : conséquence. « en effet » : explication. « de plus » : ajout.", "Cependant."]),
      Q("Quelle conclusion convient si le sujet dit : « tu réussis à le convaincre » ?", ["Il sourit et reprit son cartable : il irait en classe.", "Il partit en colère, sans un mot.", "Il n'écoutait plus.", "Ils parlèrent de football."], ["Le sujet demande que l'autre change d'avis.", "On cherche un signe d'accord.", "Il sourit et reprit son cartable : il irait en classe."]),
      Q("Combien d'arguments donnes-tu dans une réplique ?", ["Un seul, bien expliqué", "Tous d'un coup", "Aucun", "Dix"], ["Le lecteur doit suivre le débat.", "Une réplique, une raison. Les autres raisons viennent après.", "Un seul, bien expliqué."]),
      Q("Pourquoi écrire « Tu as raison, mais… » ?", ["Pour montrer qu'on a écouté, puis donner son avis", "Pour finir le dialogue", "Pour changer de sujet", "Pour ne pas répondre"], ["La phrase a deux parties : un accord, puis « mais ».", "On accepte un point, puis on s'oppose. L'autre écoute mieux.", "Pour montrer qu'on a écouté, puis donner son avis."]),
    ],
  },
};
