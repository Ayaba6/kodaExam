// Anglais 3e : la phrase. À faire relire par un professeur d'anglais.
import { Q, T } from "../matieres/outils.js";

export const PHRASES = {
  "en-questions": {
    cours: {
      idee: "Pour poser une question ou dire non, l'anglais a besoin d'un petit verbe : is, can, do, does, did…",
      regles: ["S'il y a déjà be, have (auxiliaire) ou un modal : on le met devant le sujet. She can swim. Can she swim?", "Sinon, on ajoute do, does (he, she, it) ou did (passé). Le verbe redevient tout simple.", "Négation : le même petit verbe + not. isn't, can't, don't, doesn't, didn't.", "Mots de question : who (qui), what (quoi), where (où), when (quand), why (pourquoi), how (comment), whose (à qui).", "how much + indénombrable. how many + pluriel. how old, how far, how long, how often.", "who sujet : pas de do. Who broke the glass?"],
      exemple: ["Turn into a question: “Ali loves music.”", "« loves » : pas de be, pas de modal. C'est du présent, avec he.", "On ajoute does devant le sujet. Le -s disparaît.", "Does Ali love music?"],
      pieges: ["Jamais « Does he loves » : le -s est déjà dans does.", "On ne répond pas à why par « for » : on répond par because."],
    },
    questions: [
      T("Turn into a question: “Fatou speaks Dioula.”", ["does Fatou speak Dioula"], ["« speaks » : pas de be, pas de modal. Présent, avec she.", "does + sujet + verbe tout simple. Le -s disparaît.", "Does Fatou speak Dioula?"]),
      T("Turn into a question: “The baker can make cakes.”", ["can the baker make cakes"], ["Il y a déjà le modal « can ».", "On met can devant le sujet.", "Can the baker make cakes?"]),
      T("Turn into the negative form: “I was tired.”", ["I wasn't tired", "I was not tired"], ["Il y a déjà « was ».", "was + not : wasn't.", "I wasn't tired."]),
      T("Turn into the negative form: “My cousin works in a bank.”", ["my cousin doesn't work in a bank", "my cousin does not work in a bank"], ["« works » : pas de be, pas de modal. Présent, avec he ou she.", "doesn't + verbe tout simple. Le -s disparaît.", "My cousin doesn't work in a bank."]),
      T("Turn into the negative form: “They sold the donkey.”", ["they didn't sell the donkey", "they did not sell the donkey"], ["« sold » est au passé : sell, sold, sold.", "didn't + verbe tout simple.", "They didn't sell the donkey."]),
      Q("Ask a question about the underlined words: “She lives <u>in Dori</u>.”", ["Where does she live?", "Where she lives?", "When does she live?", "Where does she lives?"], ["« in Dori » est un lieu : where.", "where + does + sujet + verbe tout simple.", "Where does she live?"]),
      Q("Ask a question about the underlined words: “He came late <u>because of the rain</u>.”", ["Why did he come late?", "How did he come late?", "Why he came late?", "Why did he came late?"], ["« because of » donne une raison : why.", "why + did + sujet + verbe tout simple.", "Why did he come late?"]),
      Q("Complete: “How … brothers have you got?”", ["many", "much", "old", "long"], ["« brothers » est au pluriel : on peut les compter.", "how many + pluriel. how much + ce qu'on ne compte pas.", "How many brothers have you got?"]),
      Q("Choose the correct question.", ["Who broke the window?", "Who did break the window?", "Who did broke the window?", "Who does broke the window?"], ["On cherche celui qui a fait l'action : who est sujet.", "who sujet : pas de did, le verbe reste au passé.", "Who broke the window?"]),
    ],
  },
  "en-tags": {
    cours: {
      idee: "Le tag, c'est le petit « n'est-ce pas ? » à la fin de la phrase. Il tombe souvent au BEPC, et il suit une règle toute simple.",
      regles: ["Phrase positive : tag négatif. She is tired, isn't she?", "Phrase négative : tag positif. She isn't tired, is she?", "On reprend le petit verbe de la phrase : is, can, will, have…", "Pas de petit verbe ? On prend do, does ou did. He works, doesn't he?", "Le sujet devient un pronom : Awa, she ; the boys, they ; the book, it.", "never, nobody, nothing rendent la phrase négative : He never lies, does he?", "Cas à part : I am, aren't I? ; Let's go, shall we? ; Open the door, will you? ; everybody, they."],
      exemple: ["“Awa works hard, …?”", "Phrase positive, verbe « works » : pas de petit verbe, présent.", "Positif devient négatif : doesn't. Awa devient she.", "Awa works hard, doesn't she?"],
      pieges: ["« He's gone » : 's = has. Tag : hasn't he?", "« won't » vient de will. They won't come, will they?"],
    },
    questions: [
      T("Complete with the correct tag question: “Your father is a farmer, …?”", ["isn't he"], ["Phrase positive. Le petit verbe est « is ».", "Il devient négatif : isn't. Your father devient he.", "Your father is a farmer, isn't he?"]),
      T("Complete with the correct tag question: “Your parents won't sell the house, …?”", ["will they"], ["Phrase négative. « won't » vient de will.", "Il devient positif : will. Your parents devient they.", "Your parents won't sell the house, will they?"]),
      T("Complete with the correct tag question: “Mariam went to Ouahigouya, …?”", ["didn't she"], ["Phrase positive. « went » est au passé, sans petit verbe.", "On prend did, au négatif : didn't. Mariam devient she.", "Mariam went to Ouahigouya, didn't she?"]),
      T("Complete with the correct tag question: “You can swim, …?”", ["can't you"], ["Phrase positive. Le petit verbe est « can ».", "Il devient négatif : can't.", "You can swim, can't you?"]),
      T("Complete with the correct tag question: “The boys don't like rice, …?”", ["do they"], ["Phrase négative. Le petit verbe est « don't ».", "Il devient positif : do. The boys devient they.", "The boys don't like rice, do they?"]),
      Q("Complete: “He never tells lies, …?”", ["does he", "doesn't he", "is he", "do he"], ["« never » rend la phrase négative. « tells » est au présent.", "Le tag devient positif : does.", "He never tells lies, does he?"]),
      Q("Complete: “Let's go home, …?”", ["shall we", "will we", "don't we", "let us"], ["La phrase commence par « Let's » : c'est un cas à part.", "Let's… : le tag est toujours shall we.", "Let's go home, shall we?"]),
      Q("Complete: “Everybody has eaten, …?”", ["haven't they", "hasn't everybody", "have they", "don't they"], ["Phrase positive. Le petit verbe est « has ».", "everybody devient they. has devient haven't.", "Everybody has eaten, haven't they?"]),
      Q("Complete: “The well was deep, …?”", ["wasn't it", "was it", "isn't it", "wasn't he"], ["Phrase positive. Le petit verbe est « was ».", "Il devient négatif : wasn't. The well est une chose : it.", "The well was deep, wasn't it?"]),
    ],
  },
  "en-short": {
    cours: {
      idee: "« Moi aussi », « lui non plus » : en anglais, on répond avec so ou neither, puis le petit verbe, puis le sujet.",
      regles: ["Après une phrase positive, « aussi » : so + petit verbe + sujet. I am tired. So is he.", "Après une phrase négative, « non plus » : neither (ou nor) + petit verbe + sujet. I can't swim. Neither can she.", "Pas de petit verbe ? do, does ou did. I like tea. So does my sister.", "Le petit verbe s'accorde avec le NOUVEAU sujet.", "Réponse courte : Yes, she does. No, they aren't.", "« Moi, si » ou « moi, non » : I don't like tea. I do! / I like tea. I don't."],
      exemple: ["“I love football. … my brother.”", "Phrase positive, verbe « love » : pas de petit verbe, présent.", "« aussi » : so. my brother = he : does.", "So does my brother."],
      pieges: ["neither contient déjà la négation : jamais « Neither can't I ».", "Après so ou neither, le petit verbe passe AVANT le sujet."],
    },
    questions: [
      T("Complete with “so” or “neither” (moi aussi): “Issa is happy.” “… I.”", ["so am"], ["Phrase positive avec be : on veut dire « moi aussi ».", "so + be + sujet. Avec I : am.", "So am I."]),
      T("Complete with “so” or “neither” (elle non plus): “Ali can't drive.” “… she.”", ["neither can", "nor can"], ["Phrase négative avec can : on veut dire « elle non plus ».", "neither + can + sujet. Sans not.", "Neither can she."]),
      T("Complete with “so” or “neither” (ma sœur aussi): “I play handball.” “… my sister.”", ["so does"], ["Phrase positive, « play » au présent, sans petit verbe.", "so + does + sujet, car my sister = she.", "So does my sister."]),
      Q("Complete: “My mother doesn't eat pork.” “… my father.”", ["Neither does", "So does", "Neither doesn't", "Neither is"], ["Phrase négative : on veut dire « non plus ».", "neither + does + sujet. Sans deuxième négation.", "Neither does my father."]),
      Q("Complete: “We went to the wedding.” “… they.”", ["So did", "So do", "So went", "Neither did"], ["Phrase positive, au passé : went.", "so + did + sujet.", "So did they."]),
      Q("Give a short answer: “Does your village have a school?”", ["Yes, it does.", "Yes, it has a.", "Yes, it is.", "Yes, he do."], ["La question commence par « Does ».", "On reprend le même petit verbe : does. your village = it.", "Yes, it does."]),
      Q("Your friend says: “I will help them.” You want to do the same. What do you say?", ["So will I.", "So do I.", "Neither will I.", "So I will help."], ["Phrase positive avec will.", "so + will + sujet.", "So will I."]),
      Q("Give a short answer: “Have they finished?” (no)", ["No, they haven't.", "No, they don't.", "No, they aren't.", "No, they have."], ["La question commence par « Have ».", "On reprend have, au négatif.", "No, they haven't."]),
    ],
  },
  "en-relatives": {
    cours: {
      idee: "Le pronom relatif colle deux phrases ensemble. On le choisit en regardant le mot qui est juste avant.",
      regles: ["who : une personne qui fait l'action. The man who works here.", "whom : une personne qui reçoit l'action, dans un anglais soigné. The man whom I met.", "which : une chose ou un animal. The book which I read.", "that : peut souvent remplacer who et which.", "whose : « dont le », « à qui est ». The girl whose father is ill.", "where : un lieu. The village where I was born. when : un moment."],
      exemple: ["“The boy … bike was stolen is crying.” (who, which, whose)", "Le mot avant est « boy », le mot après est « bike ».", "C'est le vélo du garçon : whose.", "The boy whose bike was stolen is crying."],
      pieges: ["whose est toujours suivi d'un nom, sans article : whose father, jamais « whose the father ».", "who's = who is. whose = à qui. Ce n'est pas pareil."],
    },
    questions: [
      Q("Choose the correct relative pronoun: “The nurse … helped us is very kind.”", ["who", "which", "whose", "where"], ["Le mot avant est « nurse », une personne. Elle fait l'action.", "Personne qui fait l'action : who.", "The nurse who helped us is very kind."]),
      Q("Choose the correct relative pronoun: “The custom … surprised me is very old.”", ["which", "who", "whom", "whose"], ["Le mot avant est « custom », une chose.", "Chose : which.", "The custom which surprised me is very old."]),
      Q("Choose the correct relative pronoun: “The woman … son is a pilot lives here.”", ["whose", "who", "which", "whom"], ["Le mot après est « son », sans article.", "C'est le fils de la femme : whose.", "The woman whose son is a pilot lives here."]),
      Q("Choose the correct relative pronoun: “The doctor … they called lives in Léo.”", ["whom", "which", "whose", "where"], ["Le mot avant est « doctor ». Après, il y a déjà un sujet : they.", "Personne qui reçoit l'action : whom.", "The doctor whom they called lives in Léo."]),
      Q("Choose the correct word: “This is the village … I was born.”", ["where", "which", "who", "whose"], ["Le mot avant est « village », un lieu où il se passe quelque chose.", "Lieu : where.", "This is the village where I was born."]),
      T("Complete with “who”, “which” or “whose”: “Children … parents are dead need help.”", ["whose"], ["Le mot après est « parents », sans article.", "Ce sont les parents des enfants : whose.", "Children whose parents are dead need help."]),
      T("Complete with “who”, “which” or “whose”: “The trees … we planted are growing.”", ["which"], ["Le mot avant est « trees », des choses.", "Chose : which.", "The trees which we planted are growing."]),
      T("Join the sentences with “who”: “I know a girl. She speaks five languages.”", ["I know a girl who speaks five languages", "I know a girl who speaks 5 languages"], ["« She » reprend « a girl », une personne.", "who remplace she.", "I know a girl who speaks five languages."]),
    ],
  },
  "en-linkers": {
    cours: {
      idee: "Les mots de liaison attachent les idées. Ils te servent en grammaire, et surtout dans ton « writing ».",
      regles: ["Ajouter : and, also, moreover, as well as, not only… but also.", "Opposer : but, however, yet, although + phrase, in spite of + nom.", "Donner la cause : because + phrase, because of + nom, since, as.", "Donner la conséquence : so, therefore, that is why.", "Donner le but : to, in order to, so as to + verbe ; so that + phrase.", "Ranger : first, then, next, finally, in conclusion.", "Donner un exemple : for example, for instance, such as."],
      exemple: ["“… it was raining, we went out.” (Because, Although)", "Il pleut, et pourtant on sort : les deux idées vont mal ensemble.", "Opposition + phrase : although.", "Although it was raining, we went out."],
      pieges: ["although et but ne vont jamais ensemble dans la même phrase.", "because + sujet + verbe, mais because of + nom."],
    },
    questions: [
      Q("Complete: “… he was ill, he went to work.”", ["Although", "Because", "So", "In spite of"], ["Il est malade, et pourtant il travaille : opposition.", "Opposition + phrase : although. in spite of se met devant un nom.", "Although he was ill, he went to work."]),
      Q("Complete: “The match was cancelled … the storm.”", ["because of", "because", "although", "so that"], ["L'orage est la cause.", "Cause + nom : because of. because se met devant une phrase.", "The match was cancelled because of the storm."]),
      Q("Complete: “She saved money … buy a sewing machine.”", ["in order to", "so that", "because", "for to"], ["Acheter la machine est son but.", "But + verbe : in order to. « for to » n'existe pas.", "She saved money in order to buy a sewing machine."]),
      Q("Complete: “The road was flooded. …, the bus arrived on time.”", ["However", "Therefore", "Because", "For example"], ["Route inondée, et pourtant le bus est à l'heure : opposition.", "however se met au début, suivi d'une virgule.", "However, the bus arrived on time."]),
      Q("Complete: “The well is dry, … the women walk five kilometres.”", ["so", "although", "because", "but"], ["Le puits est sec. La marche est la conséquence.", "Conséquence : so.", "The well is dry, so the women walk five kilometres."]),
      Q("Complete: “Many crops grow here, … millet, maize and cotton.”", ["such as", "however", "in order to", "therefore"], ["Mil, maïs et coton sont des exemples.", "such as + exemples.", "Many crops grow here, such as millet, maize and cotton."]),
      T("Join with “because”: “He stayed at home. He had no money.”", ["he stayed at home because he had no money", "because he had no money, he stayed at home"], ["Pas d'argent : c'est la cause.", "because se met devant la phrase qui donne la cause.", "He stayed at home because he had no money."]),
      Q("Which word can start the last paragraph of your essay?", ["Finally", "First", "For example", "Then"], ["On cherche le mot de la fin.", "first ouvre. then continue. for example donne un exemple.", "Finally"]),
    ],
  },
  "en-exclamations": {
    cours: {
      idee: "Quel beau pays ! Que c'est beau ! Pour s'exclamer, l'anglais choisit entre what et how. Il suffit de chercher un nom.",
      regles: ["what a / an + (adjectif) + nom singulier : What a beautiful country!", "what + (adjectif) + nom pluriel ou indénombrable : What good friends! What bad weather!", "how + adjectif ou adverbe, sans nom : How beautiful! How fast he runs!", "L'ordre reste normal : sujet + verbe. How tall she is!", "such a + nom, so + adjectif : She is such a kind girl. She is so kind."],
      exemple: ["“… a clever girl!”", "Après l'adjectif, il y a un nom : girl.", "Avec un nom : what.", "What a clever girl!"],
      pieges: ["« How tall she is! » et jamais « How tall is she! » : ça, c'est une question.", "advice, news, weather, information sont sans « a » : What good news!"],
    },
    questions: [
      T("Complete with “how” or “what”: “… a big fish!”", ["what"], ["Il y a un nom : fish.", "Avec un nom : what.", "What a big fish!"]),
      T("Complete with “how” or “what”: “… happy they are!”", ["how"], ["« happy » est un adjectif tout seul, sans nom.", "Adjectif seul : how.", "How happy they are!"]),
      T("Complete with “how” or “what”: “… brave soldiers!”", ["what"], ["Il y a un nom : soldiers.", "Avec un nom, même au pluriel : what.", "What brave soldiers!"]),
      T("Complete with “how” or “what”: “… quickly he learns!”", ["how"], ["« quickly » est un adverbe, sans nom.", "Adverbe : how.", "How quickly he learns!"]),
      Q("Choose the correct sentence.", ["What bad weather!", "What a bad weather!", "How bad weather!", "What a weather bad!"], ["Il y a un nom : weather. On ne peut pas le compter.", "what + adjectif + nom, sans « a ».", "What bad weather!"]),
      Q("Choose the correct exclamation.", ["How tall she is!", "How tall is she!", "What tall she is!", "How she is tall!"], ["« tall » est un adjectif, sans nom : how.", "Ensuite l'ordre est normal : sujet + verbe.", "How tall she is!"]),
      Q("Complete: “He is … kind man that everybody loves him.”", ["such a", "so", "so a", "such"], ["Il y a un nom singulier : man.", "such a + adjectif + nom. so se met devant un adjectif seul.", "He is such a kind man that everybody loves him."]),
      Q("Complete: “The soup is … hot that I can't eat it.”", ["so", "such", "such a", "what"], ["« hot » est un adjectif seul.", "so + adjectif + that.", "The soup is so hot that I can't eat it."]),
    ],
  },
};
