// Anglais 3e : le vocabulaire. Les thèmes viennent du programme officiel et des sujets du BEPC. À faire relire par un professeur d'anglais.
import { Q, T } from "../matieres/outils.js";

export const MOTS = {
  "en-words": {
    cours: {
      idee: "Avec un petit mot, on en fabrique d'autres : teach, teacher ; happy, unhappy, happiness. Une famille apprise, ce sont quatre mots gagnés.",
      regles: ["Nom de personne : -er, -or, -ist. farmer, actor, journalist.", "Nom de chose ou d'idée : -tion (education), -ment (development), -ness (kindness), -ity (security), -ance (importance), -age (marriage).", "Adjectif : -ful (useful), -less (useless), -ous (dangerous), -y (healthy), -al (cultural), -able (comfortable), -ly (friendly, daily).", "Adverbe : adjectif + -ly. slow, slowly ; happy, happily.", "Contraire : un-, in-, im-, dis-, ir-. unhappy, impossible, disagree, irregular.", "over- : trop. under- : pas assez. re- : de nouveau. overpopulated, underdeveloped, rebuild.", "<b>Noms sans suffixe à connaître</b><br>choose, choice<br>know, knowledge<br>die, death<br>live, life<br>grow, growth<br>lose, loss"],
      exemple: ["Write the noun of the verb “to educate”.", "On demande un nom, et on a un verbe en -ate.", "-ate devient -ation.", "education"],
      pieges: ["good a pour adverbe well. fast et hard ne changent pas : He works hard. hardly veut dire « à peine ».", "Au BEPC, le mot est souvent dans le texte, avec le numéro du paragraphe. Cherche-le là."],
    },
    questions: [
      T("Write the noun of the verb “to develop”.", ["development"], ["On demande un nom, et on a un verbe.", "On ajoute -ment.", "development"]),
      T("Write the noun of the verb “to choose”.", ["choice"], ["On demande un nom, et on a un verbe.", "Celui-ci n'a pas de suffixe : on l'apprend.", "choice"]),
      T("Write the adjective of the noun “danger”.", ["dangerous"], ["On demande un adjectif, et on a un nom.", "On ajoute -ous.", "dangerous"]),
      T("Write the adverb: “He spoke … (polite) to the old man.”", ["politely"], ["Le mot dit comment il parle : c'est un adverbe.", "Adjectif + -ly.", "He spoke politely to the old man."]),
      T("Write the opposite with a prefix: “possible”.", ["impossible"], ["On demande le contraire, avec un préfixe.", "Devant p : im-.", "impossible"]),
      Q("Which word means « la santé »?", ["health", "healthy", "healthily", "unhealthy"], ["On cherche un nom.", "healthy est l'adjectif. healthily est l'adverbe.", "health"]),
      Q("Complete: “My shoes are old and … : they have holes.”", ["useless", "useful", "usefully", "used to"], ["Les chaussures ont des trous : elles ne servent plus.", "-less veut dire « sans ». -ful veut dire « plein de ».", "useless"]),
      Q("What does “overpopulated” mean?", ["There are too many people.", "There are not enough people.", "Nobody lives there.", "People live there again."], ["Le début du mot est « over- ».", "over- veut dire « trop ».", "There are too many people."]),
      T("Write the noun of the verb “to know”.", ["knowledge"], ["On demande un nom, et on a un verbe.", "On l'apprend par cœur : knowledge.", "knowledge"]),
    ],
  },
  "en-synonyms": {
    cours: {
      idee: "Synonyme : même sens. Opposite : sens contraire. Au BEPC, tu dois les retrouver dans le texte.",
      regles: ["<b>Mêmes sens</b><br>big, large<br>begin, start<br>difficult, hard<br>ill, sick<br>quick, fast<br>job, work<br>difficulty, problem<br>help, assist<br>calm, peaceful<br>finish, complete", "<b>Même sens, suite</b><br>famous, well-known<br>clever, intelligent<br>rich, wealthy<br>buy, purchase<br>country, nation<br>also, too<br>however, but", "<b>Contraires</b><br>stay, leave<br>poor, rich<br>useful, useless<br>war, peace<br>love, hate<br>win, lose<br>cheap, expensive<br>dirty, clean", "<b>Contraires, suite</b><br>begin, finish<br>increase, decrease<br>young, old<br>strong, weak<br>early, late<br>remember, forget<br>success, failure", "Le mot trouvé doit avoir la même nature : un verbe pour un verbe, un nom pour un nom."],
      exemple: ["Find the opposite of “to increase”: decrease, grow, rise.", "increase veut dire augmenter.", "grow et rise veulent aussi dire monter. decrease veut dire diminuer.", "decrease"],
      pieges: ["Garde la forme du texte : si le mot est « started », écris « started ».", "sensible veut dire raisonnable, pas « sensible ». actually veut dire en fait, pas « actuellement »."],
    },
    questions: [
      Q("Find the synonym of “to begin”.", ["to start", "to stop", "to stay", "to finish"], ["to begin veut dire commencer.", "stop : arrêter. stay : rester. finish : finir.", "to start"]),
      Q("Find the synonym of “wealthy”.", ["rich", "healthy", "poor", "weak"], ["wealthy vient de wealth : la richesse.", "healthy veut dire en bonne santé. Ce n'est pas pareil.", "rich"]),
      Q("Find the synonym of “ill”.", ["sick", "well", "bad", "tired"], ["ill veut dire malade.", "well est le contraire. tired veut dire fatigué.", "sick"]),
      Q("Find the opposite of “peace”.", ["war", "calm", "freedom", "piece"], ["peace veut dire la paix.", "calm a presque le même sens. piece veut dire morceau.", "war"]),
      Q("Find the opposite of “cheap”.", ["expensive", "small", "free", "poor"], ["cheap veut dire pas cher.", "free veut dire gratuit.", "expensive"]),
      T("Write the opposite of “to remember”.", ["to forget", "forget"], ["to remember veut dire se souvenir.", "Le contraire est oublier.", "to forget"]),
      T("Find in the sentence the opposite of “to arrive”: “Many young people want to leave their village.”", ["to leave", "leave"], ["to arrive veut dire arriver. On cherche un verbe.", "want : vouloir. leave : partir.", "to leave"]),
      T("Find in the sentence the synonym of “difficulties”: “The new road brought money, but also many problems.”", ["problems"], ["On cherche un nom au pluriel.", "road : route. money : argent. problems : difficultés.", "problems"]),
      Q("What does “actually” mean?", ["in fact", "today", "now", "at present"], ["Attention, il ressemble à « actuellement ».", "actually veut dire « en fait ». Actuellement : now, at present.", "in fact"]),
    ],
  },
  "en-health": {
    cours: {
      idee: "Manger, se laver, se soigner : c'est le thème santé du programme. Ces mots servent dans les textes et dans ton « writing ».",
      regles: ["<b>Maladie</b><br>a disease<br>ill, sick<br>fever (fièvre)<br>malaria (paludisme)<br>AIDS (sida)<br>pain (douleur)<br>to cough (tousser)", "<b>Soin</b><br>a hospital<br>a doctor<br>a nurse (infirmier)<br>medicine (médicament)<br>treatment<br>to heal (guérir)<br>to prevent (éviter)", "<b>Hygiène</b><br>soap (savon)<br>clean, dirty<br>waste, rubbish (déchets)<br>latrines<br>mosquito net (moustiquaire)<br>drinking water (eau potable)", "<b>Nourriture</b><br>a balanced diet (alimentation équilibrée)<br>vegetables (légumes)<br>beans (haricots)<br>meat (viande)<br>milk (lait)<br>to feed (nourrir)", "<b>Dangers</b><br>tobacco<br>alcohol<br>drugs<br>an addict<br>to smoke", "Phrase utile : People should wash their hands with soap."],
      exemple: ["“Sleep under a mosquito … to avoid malaria.”", "On parle du paludisme : malaria.", "Les moustiques le donnent. On dort sous une moustiquaire.", "Sleep under a mosquito net to avoid malaria."],
      pieges: ["medicine : le médicament. a doctor : le médecin.", "« drug » peut vouloir dire médicament, mais surtout drogue."],
    },
    questions: [
      Q("What is a “disease”?", ["an illness", "a medicine", "a dish", "a hospital"], ["disease se dit maladie en français.", "medicine : médicament. dish : plat.", "an illness"]),
      Q("Complete: “Mosquitoes give people … .”", ["malaria", "AIDS", "soap", "vegetables"], ["Le mot important est « Mosquitoes ».", "Les moustiques donnent le paludisme. Ils ne donnent pas le sida.", "Mosquitoes give people malaria."]),
      Q("Complete: “Before eating, wash your hands with … .”", ["soap", "soup", "waste", "dust"], ["Le verbe est « wash » : laver.", "soap : savon. soup : soupe. Une seule lettre change !", "Before eating, wash your hands with soap."]),
      Q("Match: “a person who looks after sick people”.", ["a nurse", "a patient", "a farmer", "a driver"], ["On cherche une personne qui soigne.", "patient : le malade.", "a nurse"]),
      Q("What is a “balanced diet”?", ["eating different kinds of food", "eating only meat", "eating nothing", "eating at night"], ["balanced veut dire équilibré.", "On mange un peu de tout : céréales, légumes, viande, fruits.", "eating different kinds of food"]),
      T("Give the English for « moustiquaire »: a mosquito …", ["net"], ["mosquito veut dire moustique.", "C'est un filet : net.", "a mosquito net"]),
      T("Complete with the opposite of “clean”: “… water can make you ill.”", ["dirty"], ["clean veut dire propre.", "Le contraire est sale : dirty.", "Dirty water can make you ill."]),
      Q("Complete: “Vaccines … many diseases.”", ["prevent", "cause", "eat", "sell"], ["Un vaccin protège.", "to prevent : empêcher. to cause : provoquer.", "Vaccines prevent many diseases."]),
    ],
  },
  "en-environment": {
    cours: {
      idee: "Sécheresse, inondation, déforestation : un thème très présent au Burkina, et au BEPC.",
      regles: ["<b>Climat</b><br>rain (pluie)<br>rainy season<br>dry season<br>drought (sécheresse)<br>flood (inondation)<br>heat (chaleur)<br>climate change", "<b>Champs</b><br>a farmer<br>to grow (cultiver)<br>to rear (élever)<br>harvest (récolte)<br>millet (mil)<br>maize (maïs)<br>cattle (bétail)<br>soil (sol)<br>granary (grenier)", "<b>Arbres</b><br>a forest<br>wood, firewood (bois)<br>to cut down (abattre)<br>to plant<br>deforestation<br>desert", "<b>Pollution</b><br>waste (déchets)<br>smoke (fumée)<br>plastic bags<br>to throw away (jeter)<br>to pollute", "<b>Solutions</b><br>to protect<br>to plant trees<br>to save water<br>to recycle<br>to build dams (barrages)", "Phrase utile : We should plant more trees to stop the desert."],
      exemple: ["“There was no rain for two years: it was a terrible … .”", "« no rain » : pas de pluie.", "drought : sécheresse. flood : trop d'eau.", "It was a terrible drought."],
      pieges: ["drought (sécheresse) et flood (inondation) sont des contraires.", "to grow maize : cultiver du maïs. to grow up : grandir."],
    },
    questions: [
      Q("Complete: “After three days of rain, the … destroyed the houses.”", ["flood", "drought", "desert", "dust"], ["Trois jours de pluie : il y a trop d'eau.", "flood : inondation. drought : sécheresse.", "The flood destroyed the houses."]),
      Q("Match: “a long period without rain”.", ["a drought", "a flood", "a harvest", "a storm"], ["« without rain » : sans pluie.", "harvest : récolte. storm : orage.", "a drought"]),
      Q("What does a farmer “rear”?", ["goats", "millet", "maize", "cotton"], ["to rear veut dire élever.", "On élève des animaux. On cultive (grow) des plantes.", "goats"]),
      Q("Match: “to cut down too many trees”.", ["deforestation", "harvest", "pollution", "irrigation"], ["On parle d'arbres abattus.", "de- : enlever. forest : la forêt.", "deforestation"]),
      Q("Complete: “Grandfather keeps his millet in the … .”", ["granary", "well", "river", "kitchen garden"], ["millet : le mil. On le garde après la récolte.", "granary : grenier. well : puits.", "Grandfather keeps his millet in the granary."]),
      T("Give the English for « récolte »: the …", ["harvest"], ["On parle du moment où l'on ramasse le mil.", "to harvest : récolter. the harvest : la récolte.", "the harvest"]),
      T("Complete: “To stop the desert, we must … more trees.”", ["plant", "grow"], ["On veut plus d'arbres.", "to plant : planter.", "To stop the desert, we must plant more trees."]),
      Q("Which action protects the environment?", ["recycling plastic bags", "burning the bush", "throwing waste into the river", "wasting water"], ["On cherche une bonne action.", "burn : brûler. throw : jeter. waste : gaspiller.", "recycling plastic bags"]),
    ],
  },
  "en-population": {
    cours: {
      idee: "Partir ou rester ? Travailler où ? L'émigration, la population et le travail reviennent souvent dans les textes.",
      regles: ["<b>Partir</b><br>to leave<br>to emigrate (quitter son pays)<br>to immigrate (arriver dans un pays)<br>an immigrant<br>a refugee<br>abroad (à l'étranger)", "Pays : home country, motherland (pays d'origine) ; host country (pays d'accueil) ; border (frontière).", "<b>Causes</b><br>poverty (pauvreté)<br>war<br>unemployment (chômage)<br>a better life", "<b>Population</b><br>to increase<br>birth (naissance)<br>crowded (plein de monde)<br>town, city<br>countryside (campagne)", "<b>Travail</b><br>a job<br>to earn money (gagner)<br>a salary<br>skilled (qualifié)<br>to look for a job<br>to apply for a job (postuler)", "Phrase utile : People leave their country because they want a better life."],
      exemple: ["“He has no job. He is … .”", "« no job » : pas de travail.", "un- : sans. employed : qui a un emploi.", "He is unemployed."],
      pieges: ["to win : gagner un match. to earn : gagner de l'argent.", "a job se compte. work ne se compte pas : a job, some work."],
    },
    questions: [
      Q("Complete: “Many people emigrate because of … .”", ["poverty", "comfort", "holidays", "happiness"], ["emigrate : quitter son pays. On cherche une cause.", "poverty : la pauvreté.", "Many people emigrate because of poverty."]),
      Q("What is a “host country”?", ["the country that receives immigrants", "the country where you were born", "a country at war", "a country without borders"], ["a host est celui qui reçoit.", "Le pays où l'on est né : home country, motherland.", "the country that receives immigrants"]),
      Q("Complete: “She works in a bank and … a good salary.”", ["earns", "wins", "loses", "pays"], ["« salary » : le salaire.", "earn : gagner de l'argent en travaillant. win : gagner un match.", "She works in a bank and earns a good salary."]),
      Q("Match: “a person who has left his country because of war”.", ["a refugee", "a tourist", "a neighbour", "a host"], ["« because of war » : à cause de la guerre.", "refugee : réfugié. tourist : il voyage pour le plaisir.", "a refugee"]),
      Q("Find the opposite of “countryside”.", ["city", "village", "field", "farm"], ["countryside veut dire la campagne.", "village, field et farm sont à la campagne.", "city"]),
      T("Give the English for « à l'étranger »: He works …", ["abroad"], ["On cherche un seul mot, sans préposition.", "abroad : à l'étranger.", "He works abroad."]),
      T("Complete with the noun of “to be born”: “What is your date of … ?”", ["birth"], ["On demande un nom.", "to be born : naître. birth : naissance.", "What is your date of birth?"]),
      Q("Complete: “The population is growing: it is … .”", ["increasing", "decreasing", "dying", "leaving"], ["« growing » : en train de grandir.", "increase : augmenter. decrease : diminuer.", "It is increasing."]),
    ],
  },
  "en-society": {
    cours: {
      idee: "École, mariage, tolérance, Internet : les mots pour parler de la vie avec les autres.",
      regles: ["<b>École</b><br>a pupil<br>to attend school (aller à l'école)<br>to succeed (réussir)<br>to fail (échouer)<br>knowledge (savoir)<br>to drop out (abandonner)", "<b>Famille</b><br>to get married<br>a wedding<br>husband, wife<br>early marriage (mariage précoce)<br>forced marriage<br>an orphan<br>relatives (la famille proche ou lointaine)", "<b>Vivre ensemble</b><br>peace<br>tolerance<br>respect<br>belief (croyance)<br>custom (coutume)<br>joking kinship (parenté à plaisanterie)<br>to share (partager)", "<b>Problèmes</b><br>violence<br>prejudice (préjugé)<br>to insult<br>a quarrel (dispute)<br>to forgive (pardonner)", "<b>Internet</b><br>a mobile phone<br>to send a message<br>a website<br>to download<br>a password<br>false information<br>online (en ligne)", "Phrase utile : In my opinion, all girls should finish school."],
      exemple: ["“She lost both parents. She is an … .”", "« lost both parents » : elle a perdu ses deux parents.", "orphan : orphelin.", "She is an orphan."],
      pieges: ["to attend school : aller à l'école. to wait for : attendre.", "parents : le père et la mère. relatives : toute la famille."],
    },
    questions: [
      Q("Match: “to accept that other people are different”.", ["tolerance", "violence", "prejudice", "poverty"], ["« accept » : accepter.", "prejudice : juger avant de connaître.", "tolerance"]),
      Q("What does “to attend school” mean?", ["to go to school", "to wait for school", "to leave school", "to build a school"], ["Attention, il ressemble à « attendre ».", "attendre : to wait for. to attend : être présent.", "to go to school"]),
      Q("Find the opposite of “to succeed”.", ["to fail", "to pass", "to learn", "to share"], ["to succeed veut dire réussir.", "pass an exam : réussir un examen.", "to fail"]),
      Q("Complete: “Never give your … to a person you don't know on the Internet.”", ["password", "keyboard", "website", "screen"], ["On parle d'un secret, sur Internet.", "password : mot de passe. keyboard : clavier.", "Never give your password to a person you don't know."]),
      Q("Complete: “After the quarrel, she … her brother and they laughed.”", ["forgave", "insulted", "forgot", "hit"], ["Ils rient ensemble : la dispute est finie.", "forgive, forgave : pardonner. forget, forgot : oublier.", "She forgave her brother."]),
      T("Give the English for « partager »: to …", ["share"], ["On cherche un verbe : donner une partie aux autres.", "to share food : partager la nourriture.", "to share"]),
      T("Complete: “The man she married is her … .”", ["husband"], ["Elle s'est mariée avec lui.", "wife : l'épouse. husband : le mari.", "He is her husband."]),
      Q("Which is a danger of the Internet?", ["false information", "fast messages", "online lessons", "free books"], ["On cherche quelque chose de mauvais.", "false : faux. fast : rapide. free : gratuit.", "false information"]),
    ],
  },
};
