// Anglais 3e. Contenu à faire relire par un professeur.
import { Q, T, banque } from './outils.js';

export default {
  'en-present': {
    cours: {
      idee: 'Le présent simple exprime une habitude ou une vérité générale. Le présent continu exprime une action en train de se faire.',
      regles: ['Présent simple : base verbale, avec -s ou -es à he, she, it.', 'Présent continu : am / is / are + verbe en -ing.', 'Question et négation au présent simple : do / does + base verbale.', 'Mots du présent simple : always, often, every day. Mots du présent continu : now, at the moment, look!'],
      methode: ['Cherche le mot de temps dans la phrase.', 'Choisis le présent simple ou le continu.', 'Regarde le sujet : he, she, it demande -s ou does.', 'Relis la phrase entière.'],
      exemple: ['Mary (go) to school every day.', '« every day » indique une habitude : présent simple.', 'Le sujet Mary = she, donc on ajoute -es.', 'Mary goes to school every day.'],
      pieges: ['Après does, le verbe ne prend pas de -s : Does she go ?', 'Know, like, want, need ne s\'emploient presque jamais au présent continu.'],
    },
    g: banque([
      T('Complete with the correct form: "Mary … (go) to school every day."', ['goes'], ['« every day » indique une habitude : on emploie le présent simple.', 'Mary = she, donc le verbe prend une terminaison.', 'go prend -es : Mary goes to school every day.']),
      T('Complete with the correct form: "Look! The children … (play) football."', ['are playing', '\'re playing'], ['« Look! » montre que l\'action se passe maintenant : présent continu.', 'The children = they, donc l\'auxiliaire est are.', 'The children are playing football.']),
      T('Complete with the correct form: "My father … (not / drink) coffee. He hates it."', ['doesn\'t drink', 'does not drink'], ['C\'est une vérité générale : présent simple.', 'La négation avec he se fait avec does not, ou doesn\'t.', 'Le verbe reste à la base verbale : My father doesn\'t drink coffee.']),
      Q('Choose the correct question.', ['Does she speak English?', 'Does she speaks English?', 'Do she speak English?', 'Is she speak English?'], ['Avec she, on emploie does.', 'Après does, le verbe reste à la base verbale, sans -s.', 'Does she speak English?']),
      Q('Choose the correct sentence.', ['I need some water now.', 'I am needing some water now.', 'I needs some water now.', 'I am need some water now.'], ['need est un verbe d\'état : il ne se met pas au présent continu.', 'Avec I, le verbe ne prend pas de -s.', 'I need some water now.']),
      T('Complete with the correct form: "Be quiet! The baby … (sleep)."', ['is sleeping', '\'s sleeping'], ['On demande le silence parce que l\'action est en cours : présent continu.', 'The baby = it, he ou she, donc l\'auxiliaire est is.', 'The baby is sleeping.']),
      T('Complete with the correct form: "Water … (boil) at 100 degrees."', ['boils'], ['C\'est une vérité scientifique : présent simple.', 'Water = it, donc on ajoute -s.', 'Water boils at 100 degrees.']),
    ]),
  },
  'en-past': {
    cours: {
      idee: 'Le prétérit raconte une action terminée à un moment précis du passé. Le present perfect relie le passé au présent.',
      regles: ['Prétérit : verbe + -ed, ou forme irrégulière (go → went).', 'Négation et question au prétérit : did + base verbale.', 'Present perfect : have / has + participe passé.', 'Prétérit : yesterday, last week, in 2020, ago. Present perfect : ever, never, already, just, since, for.', 'since + point de départ ; for + durée.'],
      methode: ['Cherche le mot de temps.', 'Une date ou ago : prétérit.', 'Since, for, already, never : present perfect.', 'Vérifie la forme dans la liste des verbes irréguliers.'],
      exemple: ['I (see) him two days ago.', '« two days ago » est un moment précis du passé : prétérit.', 'see est irrégulier : saw.', 'I saw him two days ago.'],
      pieges: ['Après did, pas de -ed : Did you play ?', 'On ne met jamais yesterday avec le present perfect.'],
    },
    g: banque([
      T('Complete with the correct form: "I … (see) him two days ago."', ['saw'], ['« two days ago » est un moment précis du passé : prétérit.', 'see est un verbe irrégulier : see, saw, seen.', 'I saw him two days ago.']),
      T('Complete with the correct form: "They … (not / come) yesterday."', ['didn\'t come', 'did not come'], ['« yesterday » demande le prétérit.', 'La négation se fait avec did not, ou didn\'t, suivi de la base verbale.', 'They didn\'t come yesterday.']),
      Q('Complete: "She has lived in Bobo … 2015."', ['since', 'for', 'ago', 'during'], ['Le verbe est au present perfect : l\'action continue.', '2015 est un point de départ, pas une durée.', 'On emploie since : She has lived in Bobo since 2015.']),
      Q('Complete: "We have studied English … four years."', ['for', 'since', 'ago', 'from'], ['Le verbe est au present perfect : l\'action continue.', '« four years » est une durée.', 'On emploie for : We have studied English for four years.']),
      T('Complete with the correct form: "I … (never / eat) snake meat in my life."', ['have never eaten', '\'ve never eaten'], ['« never … in my life » fait un bilan jusqu\'à maintenant : present perfect.', 'never se place entre have et le participe passé ; eat, ate, eaten.', 'I have never eaten snake meat in my life.']),
      Q('Choose the correct question.', ['Did you buy the book?', 'Did you bought the book?', 'Do you bought the book?', 'Have you buy the book?'], ['La question au prétérit commence par did.', 'did porte déjà la marque du passé : le verbe reste à la base verbale.', 'Did you buy the book?']),
      T('Complete with the correct form: "She was cooking when the phone … (ring)."', ['rang'], ['« was cooking » décrit l\'action en cours dans le passé.', 'L\'action brève qui l\'interrompt est au prétérit.', 'ring, rang, rung : She was cooking when the phone rang.']),
    ]),
  },
  'en-passive': {
    cours: {
      idee: 'On emploie le passif quand on s\'intéresse à ce qui subit l\'action, plutôt qu\'à celui qui la fait.',
      regles: ['Passif = be, au temps du verbe actif, + participe passé.', 'Présent : is / are + participe passé. Prétérit : was / were + participe passé.', 'Futur et modaux : will be, can be, must be + participe passé.', 'L\'agent est introduit par by. On ne le dit pas s\'il est inconnu ou sans intérêt.'],
      methode: ['Trouve le complément d\'objet : il devient le sujet.', 'Repère le temps du verbe.', 'Mets be à ce temps et accorde-le avec le nouveau sujet.', 'Ajoute le participe passé, puis by + agent s\'il le faut.'],
      exemple: ['Farmers grow cotton.', 'L\'objet cotton devient le sujet.', 'Présent simple : is + grown.', 'Cotton is grown by farmers.'],
      pieges: ['Ne pas oublier be : « Cotton grown » n\'est pas une phrase.', 'Accorder be avec le nouveau sujet : The books were bought.'],
    },
    g: banque([
      T('Put into the passive: "Farmers grow cotton."', ['Cotton is grown by farmers'], ['L\'objet « cotton » devient le sujet, au singulier.', 'Le verbe est au présent simple : is + participe passé ; grow, grew, grown.', 'Cotton is grown by farmers.']),
      T('Put into the passive: "Paul wrote the letters."', ['The letters were written by Paul'], ['L\'objet « the letters » devient le sujet, au pluriel.', 'Le verbe est au prétérit : were + participe passé ; write, wrote, written.', 'The letters were written by Paul.']),
      T('Put into the passive: "They will build a new school." (without agent)', ['A new school will be built'], ['L\'objet « a new school » devient le sujet.', 'Au futur : will be + participe passé ; build, built, built.', 'A new school will be built.']),
      Q('Choose the correct passive form: "Somebody stole my bike."', ['My bike was stolen.', 'My bike is stolen.', 'My bike was stole.', 'My bike stolen.'], ['« stole » est au prétérit : be devient was.', 'Le participe passé de steal est stolen.', 'My bike was stolen. L\'agent est inconnu, on ne le dit pas.']),
      Q('Which sentence is in the passive?', ['English is spoken in Ghana.', 'He is speaking English.', 'They speak English in Ghana.', 'She has spoken English.'], ['Le passif contient be + participe passé.', '« is speaking » est un présent continu ; « has spoken » est un present perfect.', '« is spoken » est bien un passif.']),
      T('Put into the active: "The house was painted by my uncle."', ['My uncle painted the house'], ['L\'agent « my uncle » redevient le sujet.', '« was painted » est un prétérit passif : à l\'actif, painted.', 'My uncle painted the house.']),
      Q('Complete: "The homework must … today."', ['be done', 'done', 'is done', 'be do'], ['Le devoir ne fait pas l\'action : il la subit, donc passif.', 'Après un modal comme must, on emploie be + participe passé.', 'The homework must be done today.']),
    ]),
  },
  'en-reported': {
    cours: {
      idee: 'Le discours indirect rapporte ce que quelqu\'un a dit, sans guillemets et avec quelques changements.',
      regles: ['Verbe introducteur au passé : présent → prétérit, will → would, can → could, prétérit → past perfect.', 'Question fermée : asked if + sujet + verbe. Question en wh- : asked where, when, why + sujet + verbe.', 'Ordre : told somebody to + verbe. Interdiction : told somebody not to + verbe.', 'now → then, today → that day, tomorrow → the next day, yesterday → the day before.'],
      methode: ['Vois si la phrase est une déclaration, une question ou un ordre.', 'Choisis said, asked ou told.', 'Change les pronoms.', 'Recule le temps du verbe et change les mots de temps.'],
      exemple: ['He said, "I am tired."', '« said » est au passé : am devient was.', '« I » devient « he ».', 'He said that he was tired.'],
      pieges: ['Dans une question indirecte, l\'ordre est sujet + verbe, sans do ni did.', 'On dit « He told me », mais « He said to me ».'],
    },
    g: banque([
      T('Put into reported speech: He said, "I am tired."', ['He said that he was tired', 'He said he was tired'], ['Le verbe « said » est au passé : le présent am devient was.', '« I » désigne celui qui parle : il devient « he ».', 'He said that he was tired.']),
      T('Put into reported speech: The teacher told us, "Close the door."', ['The teacher told us to close the door'], ['La phrase rapportée est un ordre.', 'On emploie told + personne + to + verbe.', 'The teacher told us to close the door.']),
      T('Put into reported speech: Mum told me, "Don\'t run."', ['Mum told me not to run'], ['La phrase rapportée est une interdiction.', 'On emploie told + personne + not to + verbe.', 'Mum told me not to run.']),
      Q('Choose the correct reported question: She asked me, "Do you like rice?"', ['She asked me if I liked rice.', 'She asked me do I like rice.', 'She asked me if did I like rice.', 'She asked me that I liked rice.'], ['On peut répondre par oui ou non : on emploie if.', '« you » devient « I » et le présent « like » devient « liked ».', 'L\'ordre est sujet + verbe : She asked me if I liked rice.']),
      Q('Choose the correct reported question: He asked, "Where is the market?"', ['He asked where the market was.', 'He asked where was the market.', 'He asked where is the market.', 'He asked if where the market was.'], ['On garde le mot interrogatif where.', 'Dans la question indirecte, le sujet se place avant le verbe.', '« is » devient « was » : He asked where the market was.']),
      Q('In reported speech, what does "tomorrow" become?', ['the next day', 'the day before', 'that day', 'yesterday'], ['« tomorrow » désigne le jour après celui des paroles.', '« yesterday » devient the day before et « today » devient that day.', '« tomorrow » devient the next day.']),
      Q('Complete: She said that she … come later.', ['would', 'will', 'can', 'is'], ['Les paroles étaient : "I will come later."', '« said » est au passé : il faut reculer le temps.', 'will devient would : She said that she would come later.']),
    ]),
  },
  'en-conditionals': {
    cours: {
      idee: 'Les phrases avec « if » expriment une condition. Le temps des verbes montre si la condition est probable ou imaginaire.',
      regles: ['Type 1, probable : if + présent simple, will + verbe.', 'Type 2, imaginaire : if + prétérit, would + verbe.', 'Type 3, passé qu\'on ne peut plus changer : if + past perfect, would have + participe passé.', 'Au type 2, on emploie souvent were à toutes les personnes : If I were you…'],
      methode: ['Regarde le verbe déjà conjugué.', 'Retrouve le type de condition.', 'Applique la règle à l\'autre verbe.', 'Vérifie qu\'il n\'y a ni will ni would juste après if.'],
      exemple: ['If it rains, we (stay) at home.', '« rains » est au présent : c\'est le type 1.', 'Dans l\'autre partie : will + verbe.', 'If it rains, we will stay at home.'],
      pieges: ['Ne pas écrire « If it will rain » : après if, on met le présent.', 'Unless signifie « sauf si » : il contient déjà la négation.'],
    },
    g: banque([
      T('Complete with the correct form: "If it rains, we … (stay) at home."', ['will stay', '\'ll stay'], ['« rains » est au présent : la condition est probable, c\'est le type 1.', 'Dans la principale, on emploie will + verbe.', 'If it rains, we will stay at home.']),
      T('Complete with the correct form: "If I had money, I … (buy) a bike."', ['would buy', '\'d buy'], ['« had » est au prétérit : la condition est imaginaire, c\'est le type 2.', 'Dans la principale, on emploie would + verbe.', 'If I had money, I would buy a bike.']),
      T('Complete with the correct form: "You will pass your exam if you … (work) hard."', ['work'], ['« will pass » montre le type 1.', 'Après if, on emploie le présent simple, jamais will.', 'You will pass your exam if you work hard.']),
      Q('Complete: "If I … you, I would see a doctor."', ['were', 'am', 'will be', 'have been'], ['« would see » montre le type 2 : la condition est imaginaire.', 'Après if, on emploie le prétérit ; pour be, on préfère were.', 'If I were you, I would see a doctor. C\'est une façon de donner un conseil.']),
      Q('Complete: "If he had worked, he … the exam."', ['would have passed', 'will pass', 'would pass', 'passes'], ['« had worked » est un past perfect : c\'est le type 3.', 'On parle d\'un passé qu\'on ne peut plus changer.', 'La principale est would have + participe passé : he would have passed.']),
      Q('What does this sentence mean? "I won\'t go unless you come."', ['I will go only if you come.', 'I will go if you don\'t come.', 'I will never go.', 'You will go without me.'], ['unless signifie « sauf si », c\'est-à-dire if … not.', 'La phrase veut dire : si tu ne viens pas, je n\'irai pas.', 'Donc : I will go only if you come.']),
      T('Complete with the correct form: "What would you do if you … (see) a lion?"', ['saw'], ['« would you do » montre le type 2 : la situation est imaginaire.', 'Après if, on emploie le prétérit ; see, saw, seen.', 'What would you do if you saw a lion?']),
    ]),
  },
  'en-comparatives': {
    cours: {
      idee: 'Le comparatif compare deux éléments. Le superlatif place un élément au-dessus ou au-dessous de tous les autres.',
      regles: ['Adjectif court : -er than ; the -est. Tall, taller than, the tallest.', 'Adjectif long : more … than ; the most … Beautiful, more beautiful than, the most beautiful.', 'Égalité : as … as. Infériorité : less … than ou not as … as.', 'Irréguliers : good, better, the best ; bad, worse, the worst ; far, farther ou further.'],
      methode: ['Compte les éléments comparés : deux, c\'est un comparatif ; un groupe entier, c\'est un superlatif.', 'Regarde si l\'adjectif est court ou long.', 'Vérifie s\'il est irrégulier.', 'N\'oublie pas than ou the.'],
      exemple: ['Awa is (tall) Fatou.', 'On compare deux personnes : comparatif.', 'tall est court : taller than.', 'Awa is taller than Fatou.'],
      pieges: ['Ne pas écrire « more taller » : une seule marque suffit.', 'big → bigger, hot → hotter : on double la consonne. easy → easier.'],
    },
    g: banque([
      T('Complete with the comparative: "Awa is … (tall) than Fatou."', ['taller'], ['On compare deux personnes : comparatif.', 'tall est un adjectif court : on ajoute -er.', 'Awa is taller than Fatou.']),
      T('Complete with the comparative: "This exercise is … (difficult) than the first one."', ['more difficult'], ['On compare deux exercices : comparatif.', 'difficult est un adjectif long : on emploie more.', 'This exercise is more difficult than the first one.']),
      T('Complete with the superlative: "She is … (good) pupil in the class."', ['the best'], ['On la compare à toute la classe : superlatif.', 'good est irrégulier : good, better, the best.', 'She is the best pupil in the class.']),
      T('Complete with the comparative: "April is … (hot) than December in Ouagadougou."', ['hotter'], ['On compare deux mois : comparatif.', 'hot est court et finit par une voyelle et une consonne : on double le t.', 'April is hotter than December in Ouagadougou.']),
      Q('Complete: "My bag is as heavy … yours."', ['as', 'than', 'like', 'that'], ['« as heavy » annonce une égalité.', 'La structure est as + adjectif + as.', 'My bag is as heavy as yours.']),
      Q('Choose the correct sentence.', ['Health is more important than money.', 'Health is importanter than money.', 'Health is more important that money.', 'Health is most important than money.'], ['On compare deux éléments : comparatif.', 'important est long : more important, suivi de than.', 'Health is more important than money.']),
      Q('Complete: "The Nile is … river in Africa."', ['the longest', 'longer', 'the most long', 'longest than'], ['On compare le Nil à tous les fleuves d\'Afrique : superlatif.', 'long est court : the + adjectif + -est.', 'The Nile is the longest river in Africa.']),
    ]),
  },
};
