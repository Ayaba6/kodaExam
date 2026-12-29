// Anglais 3e : 5 chapitres. Les 31 autres sont dans src/en/. Contenu à faire relire par un professeur.
import { Q, T, autre, banque } from './outils.js';

export default {
  'en-present': {
    cours: {
      idee: 'Le présent simple exprime une habitude ou une vérité générale. Le présent continu exprime une action en train de se faire.',
      regles: ['Présent simple : base verbale, avec -s ou -es à he, she, it.', 'Présent continu : am / is / are + verbe en -ing.', 'Question et négation au présent simple : do / does + base verbale.', 'Mots du présent simple : always, often, every day. Mots du présent continu : now, at the moment, look!', 'Terminaison -s : go, goes ; watch, watches ; study, studies ; play, plays.', 'Verbes sans -ing : know, like, love, want, need, believe, understand.'],
      exemple: ['Mary (go) to school every day.', '« every day » indique une habitude : présent simple.', 'Le sujet Mary = she, donc on ajoute -es.', 'Mary goes to school every day.'],
      pieges: ['Après does, le verbe ne prend pas de -s : Does she go ?', 'Know, like, want, need ne s\'emploient presque jamais au présent continu.'],
    },
    g: banque('en-present', [
      T('Complete with the correct form: "Mary … (go) to school every day."', ['goes'], ['« every day » indique une habitude : on emploie le présent simple.', 'Mary = she, donc le verbe prend une terminaison.', 'go prend -es : Mary goes to school every day.']),
      T('Complete with the correct form: "Look! The children … (play) football."', ['are playing', '\'re playing'], ['« Look! » montre que l\'action se passe maintenant : présent continu.', 'The children = they, donc l\'auxiliaire est are.', 'The children are playing football.']),
      T('Complete with the correct form: "My father … (not / drink) coffee. He hates it."', ['doesn\'t drink', 'does not drink'], ['C\'est une vérité générale : présent simple.', 'La négation avec he se fait avec does not, ou doesn\'t.', 'Le verbe reste à la base verbale : My father doesn\'t drink coffee.']),
      Q('Choose the correct question.', ['Does she speak English?', 'Does she speaks English?', 'Do she speak English?', 'Is she speak English?'], ['Le sujet est she : on emploie does.', 'Après does, le verbe reste à la base verbale, sans -s.', 'Does she speak English?']),
      Q('Choose the correct sentence.', ['I need some water now.', 'I am needing some water now.', 'I needs some water now.', 'I am need some water now.'], ['need est un verbe d\'état : il ne se met pas au présent continu.', 'Avec I, le verbe ne prend pas de -s.', 'I need some water now.']),
      T('Complete with the correct form: "Be quiet! The baby … (sleep)."', ['is sleeping', '\'s sleeping'], ['On demande le silence parce que l\'action est en cours : présent continu.', 'The baby = it, he ou she, donc l\'auxiliaire est is.', 'The baby is sleeping.']),
      T('Complete with the correct form: "Water … (boil) at 100 degrees."', ['boils'], ['C\'est une vérité scientifique : présent simple.', 'Water = it, donc on ajoute -s.', 'Water boils at 100 degrees.']),

      T('Put into the negative: “She likes fish.”', ['she doesn\'t like fish', 'she does not like fish'], ['likes est au présent simple, avec she.', 'Négation : doesn\'t + verbe tout simple. Le -s disparaît.', 'She doesn\'t like fish.']),
      Q('Complete: “My aunt usually … to the market on foot, but today she is taking the bus.”', ['goes', 'is going', 'go', 'going'], ['« usually » indique une habitude : présent simple.', 'My aunt = she : go prend -es.', 'My aunt usually goes to the market on foot.']),
      T('Complete with the correct form: “Listen! Somebody … (knock) at the door.”', ['is knocking', '\'s knocking'], ['« Listen! » montre que l\'action se passe maintenant.', 'Présent continu : somebody + is + -ing.', 'Somebody is knocking at the door.']),
    ]),
  },
  'en-passive': {
    cours: {
      idee: 'On emploie le passif quand on s\'intéresse à ce qui subit l\'action, plutôt qu\'à celui qui la fait.',
      regles: ['Passif = be, au temps du verbe actif, + participe passé.', 'Présent : is / are + participe passé. Prétérit : was / were + participe passé.', 'Futur et modaux : will be, can be, must be + participe passé.', 'L\'agent est introduit par by. On ne le dit pas s\'il est inconnu ou sans intérêt.', 'Present perfect : has / have been + participe passé. Présent continu : is / are being + participe passé.', 'Phrase impersonnelle : It is said that… People say that…', 'Somebody, people, they : on ne garde pas l\'agent.'],
      exemple: ['Farmers grow cotton.', 'L\'objet cotton devient le sujet.', 'Présent simple : is + grown.', 'Cotton is grown by farmers.'],
      pieges: ['Ne pas oublier be : « Cotton grown » n\'est pas une phrase.', 'Accorder be avec le nouveau sujet : The books were bought.'],
    },
    g: banque('en-passive', [
      T('Put into the passive: "Farmers grow cotton."', ['Cotton is grown by farmers'], ['L\'objet « cotton » devient le sujet, au singulier.', 'Le verbe est au présent simple : is + participe passé ; grow, grew, grown.', 'Cotton is grown by farmers.']),
      T('Put into the passive: "Paul wrote the letters."', ['The letters were written by Paul'], ['L\'objet « the letters » devient le sujet, au pluriel.', 'Le verbe est au prétérit : were + participe passé ; write, wrote, written.', 'The letters were written by Paul.']),
      T('Put into the passive: "They will build a new school." (without agent)', ['A new school will be built'], ['L\'objet « a new school » devient le sujet.', 'Au futur : will be + participe passé ; build, built, built.', 'A new school will be built.']),
      autre(Q('Choose the correct passive form: "Somebody stole my bike."', ['My bike was stolen.', 'My bike is stolen.', 'My bike was stole.', 'My bike stolen.'], ['« stole » est au prétérit : be devient was.', 'Le participe passé de steal est stolen.', 'My bike was stolen. L\'agent est inconnu, on ne le dit pas.'])),
      autre(Q('Which sentence is in the passive?', ['English is spoken in Ghana.', 'He is speaking English.', 'They speak English in Ghana.', 'She has spoken English.'], ['« is spoken » contient be + participe passé.', 'be + participe passé, c\'est le passif.', '« is speaking » est un présent continu ; « has spoken » est un present perfect.'])),
      T('Put into the active: "The house was painted by my uncle."', ['My uncle painted the house'], ['L\'agent « my uncle » redevient le sujet.', '« was painted » est un prétérit passif : à l\'actif, painted.', 'My uncle painted the house.']),
      autre(Q('Complete: "The homework must … today."', ['be done', 'done', 'is done', 'be do'], ['Le devoir ne fait pas l\'action : il la subit, donc passif.', 'Après un modal comme must, on emploie be + participe passé.', 'The homework must be done today.'])),

      T('Put into the passive: “The council has repaired the well.”', ['The well has been repaired by the council', 'The well has been repaired'], ['L\'objet « the well » devient le sujet, au singulier.', 'Present perfect : has been + participe passé.', 'The well has been repaired by the council.']),
      T('Put into the passive: “They are building a bridge.” (without agent)', ['A bridge is being built'], ['L\'objet « a bridge » devient le sujet, au singulier.', 'Présent continu : is being + participe passé ; build, built, built.', 'A bridge is being built.']),
      T('Put into the passive: “Vaccines save many lives.”', ['Many lives are saved by vaccines'], ['L\'objet « many lives » devient le sujet, au pluriel.', 'Présent simple : are + participe passé.', 'Many lives are saved by vaccines.']),
    ]),
  },
  'en-reported': {
    cours: {
      idee: 'Le discours indirect rapporte ce que quelqu\'un a dit, sans guillemets et avec quelques changements.',
      regles: ['Verbe introducteur au passé : présent → prétérit, will → would, can → could, prétérit → past perfect.', 'Question fermée : asked if + sujet + verbe. Question en wh- : asked where, when, why + sujet + verbe.', 'Ordre : told somebody to + verbe. Interdiction : told somebody not to + verbe.', 'now → then, today → that day, tomorrow → the next day, yesterday → the day before.', 'say et tell : He said that… mais He told me that…', 'this → that, these → those, here → there, ago → before.', 'Verbe introducteur au présent (He says) : le temps ne change pas.'],
      exemple: ['He said, "I am tired."', '« said » est au passé : am devient was.', '« I » devient « he ».', 'He said that he was tired.'],
      pieges: ['Dans une question indirecte, l\'ordre est sujet + verbe, sans do ni did.', 'On dit « He told me », mais « He said to me ».'],
    },
    g: banque('en-reported', [
      T('Put into reported speech: He said, "I am tired."', ['He said that he was tired', 'He said he was tired'], ['« said » est au passé : les temps changent.', 'C\'est une phrase simple : on emploie that.', '« I » devient « he » et am devient was.', 'He said that he was tired.']),
      T('Put into reported speech: The teacher told us, "Close the door."', ['The teacher told us to close the door'], ['« told » annonce ici un ordre.', 'Pour un ordre, on emploie to + verbe.', '« Close » devient « to close ».', 'The teacher told us to close the door.']),
      T('Put into reported speech: Mum told me, "Don\'t run."', ['Mum told me not to run'], ['« told » annonce ici une interdiction.', 'Pour une interdiction, on emploie not to + verbe.', '« Don\'t run » devient « not to run ».', 'Mum told me not to run.']),
      Q('Choose the correct reported question: She asked me, "Do you like rice?"', ['She asked me if I liked rice.', 'She asked me do I like rice.', 'She asked me if did I like rice.', 'She asked me that I liked rice.'], ['« asked » est au passé : les temps changent.', 'On peut répondre par oui ou non : on emploie if.', '« you » devient « I » et « like » devient « liked », sans do.', 'L\'ordre est sujet + verbe.']),
      Q('Choose the correct reported question: He asked, "Where is the market?"', ['He asked where the market was.', 'He asked where was the market.', 'He asked where is the market.', 'He asked if where the market was.'], ['« asked » est au passé : les temps changent.', 'On garde le mot interrogatif where.', '« is » devient « was » et le sujet passe avant le verbe.', 'L\'ordre est sujet + verbe.']),
      autre(Q('In reported speech, what does "tomorrow" become?', ['the next day', 'the day before', 'that day', 'yesterday'], ['« tomorrow » désigne le jour après celui des paroles.', '« yesterday » devient the day before et « today » devient that day.', '« tomorrow » devient the next day.'])),
      autre(Q('Complete: She said that she … come later.', ['would', 'will', 'can', 'is'], ['Les paroles étaient : "I will come later."', '« said » est au passé : il faut reculer le temps.', 'will devient would : She said that she would come later.'])),

      T('Put into reported speech: “People waste water,” I said.', ['I said that people wasted water', 'I said people wasted water'], ['« said » est au passé : les temps changent.', 'C\'est une phrase simple : on emploie that.', 'waste devient wasted. « I » ne change pas : c\'est moi qui rapporte.', 'I said that people wasted water.']),
      T('Put into reported speech: “We will protect the forest,” they said.', ['They said that they would protect the forest', 'They said they would protect the forest'], ['« said » est au passé : les temps changent.', 'C\'est une phrase simple : on emploie that.', '« we » devient « they » et will devient would.', 'They said that they would protect the forest.']),
      T('Put into direct speech: He said that he was hungry.', ['He said, "I am hungry."', 'He said "I am hungry"', 'He said: "I am hungry"', 'He said, "I\'m hungry"', 'He said "I\'m hungry"', 'He said: "I\'m hungry"', '"I am hungry," he said', '"I\'m hungry," he said'], ['« said » est au passé. On revient aux paroles exactes.', 'Phrase simple : that disparaît, les guillemets arrivent.', '« he » redevient « I » et was redevient am.', 'He said, "I am hungry."']),
    ]),
  },
  'en-conditionals': {
    cours: {
      idee: 'Les phrases avec « if » expriment une condition. Le temps des verbes montre si la condition est probable ou imaginaire.',
      regles: ['Type 1, probable : if + présent simple, will + verbe.', 'Type 2, imaginaire : if + prétérit, would + verbe.', 'Type 3, passé qu\'on ne peut plus changer : if + past perfect, would have + participe passé.', 'Au type 2, on emploie souvent were à toutes les personnes : If I were you…', 'unless = if… not : Unless you hurry, you will be late.', 'Type 0, toujours vrai : if + présent, présent. If you heat ice, it melts.', 'if peut disparaître, le verbe passe devant : Had I known, I would have come.'],
      exemple: ['If it rains, we (stay) at home.', '« rains » est au présent : c\'est le type 1.', 'Dans l\'autre partie : will + verbe.', 'If it rains, we will stay at home.'],
      pieges: ['Ne pas écrire « If it will rain » : après if, on met le présent.', 'Unless signifie « sauf si » : il contient déjà la négation.'],
    },
    g: banque('en-conditionals', [
      T('Complete with the correct form: "If it rains, we … (stay) at home."', ['will stay', '\'ll stay'], ['« rains » est au présent : la condition est probable, c\'est le type 1.', 'Dans la principale, on emploie will + verbe.', 'If it rains, we will stay at home.']),
      T('Complete with the correct form: "If I had money, I … (buy) a bike."', ['would buy', '\'d buy'], ['« had » est au prétérit : la condition est imaginaire, c\'est le type 2.', 'Dans la principale, on emploie would + verbe.', 'If I had money, I would buy a bike.']),
      T('Complete with the correct form: "You will pass your exam if you … (work) hard."', ['work'], ['« will pass » montre le type 1.', 'Après if, on emploie le présent simple, jamais will.', 'You will pass your exam if you work hard.']),
      Q('Complete: "If I … you, I would see a doctor."', ['were', 'am', 'will be', 'have been'], ['« would see » montre le type 2 : la condition est imaginaire.', 'Après if, on emploie le prétérit ; pour be, on préfère were.', 'If I were you, I would see a doctor. C\'est une façon de donner un conseil.']),
      Q('Complete: "If he had worked, he … the exam."', ['would have passed', 'will pass', 'would pass', 'passes'], ['« had worked » est un past perfect : c\'est le type 3.', 'On parle d\'un passé qu\'on ne peut plus changer.', 'La principale est would have + participe passé : he would have passed.']),
      Q('What does this sentence mean? "I won\'t go unless you come."', ['I will go only if you come.', 'I will go if you don\'t come.', 'I will never go.', 'You will go without me.'], ['unless signifie « sauf si », c\'est-à-dire if … not.', 'La phrase veut dire : si tu ne viens pas, je n\'irai pas.', 'Donc : I will go only if you come.']),
      T('Complete with the correct form: "What would you do if you … (see) a lion?"', ['saw'], ['« would you do » montre le type 2 : la situation est imaginaire.', 'Après if, on emploie le prétérit ; see, saw, seen.', 'What would you do if you saw a lion?']),

      T('Complete with the correct form: “If people stopped cutting trees, the desert … (not / advance).”', ['wouldn\'t advance', 'would not advance'], ['« stopped » est au prétérit : c\'est le type 2.', 'Dans la principale : would + verbe ; à la négation, wouldn\'t.', 'If people stopped cutting trees, the desert wouldn\'t advance.']),
      T('Complete with the correct form: “If I had known, I … (come) earlier.”', ['would have come', '\'d have come'], ['« had known » est un past perfect : c\'est le type 3.', 'La principale est would have + participe passé ; come, came, come.', 'If I had known, I would have come earlier.']),
      Q('Complete: “… you hurry, you will miss the bus.”', ['Unless', 'If', 'Because', 'So'], ['Sans se dépêcher, on rate le bus.', 'Il faut une condition négative : unless = if you don\'t.', 'Unless you hurry, you will miss the bus.']),
      Q('Which sentence means the same as “If I had known, I would have helped you”?', ['Had I known, I would have helped you.', 'I knew, so I helped you.', 'If I know, I will help you.', 'Did I know, I would help you.'], ['C\'est le type 3 : le passé qu\'on ne peut plus changer.', 'On peut enlever if et mettre had devant le sujet.', 'Had I known, I would have helped you.']),
    ]),
  },
  'en-comparatives': {
    cours: {
      idee: 'Le comparatif compare deux éléments. Le superlatif place un élément au-dessus ou au-dessous de tous les autres.',
      regles: ['Adjectif court : -er than ; the -est. Tall, taller than, the tallest.', 'Adjectif long : more … than ; the most … Beautiful, more beautiful than, the most beautiful.', 'Égalité : as … as. Infériorité : less … than ou not as … as.', 'Irréguliers : good, better, the best ; bad, worse, the worst ; far, farther ou further.', 'Double comparatif, « de plus en plus » : colder and colder, more and more difficult. « De moins en moins » : less and less interesting.', 'Plus… plus… : The more you read, the better you write.'],
      exemple: ['Awa is (tall) Fatou.', 'On compare deux personnes : comparatif.', 'tall est court : taller than.', 'Awa is taller than Fatou.'],
      pieges: ['Ne pas écrire « more taller » : une seule marque suffit.', 'big → bigger, hot → hotter : on double la consonne. easy → easier.'],
    },
    g: banque('en-comparatives', [
      T('Complete with the comparative: "Awa is … (tall) than Fatou."', ['taller'], ['On compare deux personnes : comparatif.', 'tall est un adjectif court : on ajoute -er.', 'Awa is taller than Fatou.']),
      T('Complete with the comparative: "This exercise is … (difficult) than the first one."', ['more difficult'], ['On compare deux exercices : comparatif.', 'difficult est un adjectif long : on emploie more.', 'This exercise is more difficult than the first one.']),
      T('Complete with the superlative: "She is … (good) pupil in the class."', ['the best'], ['On la compare à toute la classe : superlatif.', 'good est irrégulier : good, better, the best.', 'She is the best pupil in the class.']),
      T('Complete with the comparative: "April is … (hot) than December in Ouagadougou."', ['hotter'], ['On compare deux mois : comparatif.', 'hot est court et finit par une voyelle et une consonne : on double le t.', 'April is hotter than December in Ouagadougou.']),
      Q('Complete: "My bag is as heavy … yours."', ['as', 'than', 'like', 'that'], ['« as heavy » annonce une égalité.', 'La structure est as + adjectif + as.', 'My bag is as heavy as yours.']),
      Q('Choose the correct sentence.', ['Health is more important than money.', 'Health is importanter than money.', 'Health is more important that money.', 'Health is most important than money.'], ['On compare deux éléments : comparatif.', 'important est long : more important, suivi de than.', 'Health is more important than money.']),
      Q('Complete: "The Nile is … river in Africa."', ['the longest', 'longer', 'the most long', 'longest than'], ['On compare le Nil à tous les fleuves d\'Afrique : superlatif.', 'long est court : the + adjectif + -est.', 'The Nile is the longest river in Africa.']),

      T('Use the double comparative (superiority): “Petrol is getting … (expensive).”', ['more and more expensive'], ['« is getting » + double comparatif : « de plus en plus ».', 'expensive est long : more and more + adjectif.', 'Petrol is getting more and more expensive.']),
      T('Use the double comparative (superiority): “The days are getting … (hot).”', ['hotter and hotter'], ['« are getting » + double comparatif : « de plus en plus ».', 'hot est court : on répète le comparatif. On double le t.', 'The days are getting hotter and hotter.']),
      T('Use the double comparative (inferiority): “Rain is getting … (regular).”', ['less and less regular'], ['On demande l\'infériorité : « de moins en moins ».', 'less and less + adjectif, court ou long.', 'Rain is getting less and less regular.']),
      T('Complete with the superlative: “It was the … (bad) drought of the century.”', ['worst'], ['On compare à tout le siècle : superlatif.', 'bad est irrégulier : bad, worse, the worst.', 'It was the worst drought of the century.']),
    ]),
  },
};
