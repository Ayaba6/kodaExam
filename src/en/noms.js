// Anglais 3e : le nom et les mots autour de lui. À faire relire par un professeur d'anglais.
import { Q, T } from "../matieres/outils.js";

export const NOMS = {
  "en-nouns": {
    cours: {
      idee: "Au pluriel, on ajoute presque toujours -s. Quelques noms très courants changent tout seuls : man, men ; child, children.",
      regles: ["-s, -x, -ch, -sh : + -es. bus, buses ; box, boxes ; watch, watches.", "Consonne + y : -ies. baby, babies. Voyelle + y : -s. boy, boys.", "<b>-f ou -fe</b><br>souvent -ves. wife, wives<br>knife, knives<br>leaf, leaves<br>life, lives", "-o : souvent -oes. mango, mangoes ; potato, potatoes ; tomato, tomatoes.", "<b>Irréguliers</b><br>man, men<br>woman, women<br>child, children<br>foot, feet<br>tooth, teeth<br>mouse, mice<br>person, people", "Pareils au pluriel : sheep, fish.", "Sans pluriel : information, advice, news, money, furniture, water."],
      exemple: ["Put into the plural: “knife”", "Le mot finit par -fe.", "-fe devient -ves.", "knives"],
      pieges: ["L'adjectif ne prend jamais de -s : two big mangoes.", "people est déjà un pluriel : people are, jamais « people is »."],
    },
    questions: [
      T("Put the word in brackets into the plural: “He has two (wife).”", ["wives"], ["« wife » finit par -fe.", "-fe devient -ves.", "He has two wives."]),
      T("Put the word in brackets into the plural: “The (child) are playing.”", ["children"], ["« child » est irrégulier.", "child, children.", "The children are playing."]),
      T("Put the word in brackets into the plural: “She sells (mango).”", ["mangoes", "mangos"], ["« mango » finit par -o.", "On ajoute -es : mangoes.", "She sells mangoes."]),
      T("Put the word in brackets into the plural: “Many (country) are in danger.”", ["countries"], ["« country » finit par une consonne + y.", "Le y devient -ies.", "Many countries are in danger."]),
      T("Put the word in brackets into the plural: “Three (woman) were at the well.”", ["women"], ["« woman » est irrégulier.", "woman, women, comme man, men.", "Three women were at the well."]),
      Q("What is the plural of “tooth”?", ["teeth", "tooths", "teeths", "toothes"], ["« tooth » est irrégulier.", "tooth, teeth, comme foot, feet.", "teeth"]),
      Q("Choose the correct sentence.", ["He gave me some good advice.", "He gave me some good advices.", "He gave me a good advices.", "He gave me many advice."], ["« advice » ne se compte pas en anglais.", "Pas de -s, pas de « a », pas de many.", "He gave me some good advice."]),
      Q("Choose the correct sentence.", ["I have two black sheep.", "I have two blacks sheep.", "I have two black sheeps.", "I have two blacks sheeps."], ["« sheep » ne change pas au pluriel.", "Et l'adjectif ne prend jamais de -s.", "I have two black sheep."]),
    ],
  },
  "en-articles": {
    cours: {
      idee: "a, an, the, ou rien du tout ? L'article dépend du nom : le connaît-on déjà ? Peut-on le compter ?",
      regles: ["a devant un SON de consonne : a book, a university. an devant un SON de voyelle : an egg, an hour.", "a / an : on ne connaît pas encore la chose, ou c'est un métier. She is a nurse.", "the : on sait de quoi on parle, ou il n'y en a qu'un. the sun, the river.", "Rien : pour parler en général. Children like sweets. Water is life.", "Rien devant les pays, les langues, les repas : Ghana, English, lunch. Mais the USA, the Gambia.", "a / an veut aussi dire « par » : twice a week, ten miles an hour, 500 francs a kilo."],
      exemple: ["“She works eight hours … day.”", "On dit combien d'heures PAR jour.", "« par » + unité de temps : a ou an. « day » commence par une consonne.", "She works eight hours a day."],
      pieges: ["an hour : le h ne s'entend pas. a uniform : on entend « you ».", "Jamais « the life is hard » pour parler de la vie en général : Life is hard."],
    },
    questions: [
      Q("Complete: “He is … honest man.”", ["an", "a", "the", "some"], ["On écoute le début du mot suivant : honest. Le h ne s'entend pas.", "Son de voyelle : an.", "He is an honest man."]),
      Q("Complete: “She wears … uniform at school.”", ["a", "an", "some", "any"], ["On écoute le début du mot suivant : on entend « you ».", "Le son « you » compte comme une consonne : a.", "She wears a uniform at school."]),
      T("Complete with “a”, “an” or “the”: “Wash your hands five times … day.”", ["a"], ["On dit combien de fois PAR jour.", "« par » : a devant une consonne.", "Wash your hands five times a day."]),
      T("Complete with “a”, “an” or “the”: “The car was going at sixty kilometres … hour.”", ["an"], ["On dit combien de kilomètres PAR heure.", "« par » : an, car le h de hour ne s'entend pas.", "The car was going at sixty kilometres an hour."]),
      T("Complete with “a”, “an” or “the”: “… sun rises in the east.”", ["the"], ["Il n'y a qu'un seul soleil.", "Chose unique : the.", "The sun rises in the east."]),
      Q("Choose the correct sentence.", ["My brother is a teacher.", "My brother is teacher.", "My brother is an teacher.", "My brother is the teacher job."], ["« teacher » est un métier.", "Métier : a ou an, toujours.", "My brother is a teacher."]),
      Q("Choose the correct sentence to speak about life in general.", ["Life is beautiful.", "The life is beautiful.", "A life is beautiful.", "The lifes are beautiful."], ["On parle de la vie en général.", "En général : pas d'article.", "Life is beautiful."]),
      Q("Complete: “I bought a goat and a sheep. … goat was cheap.”", ["The", "A", "An", "Any"], ["On a déjà parlé de cette chèvre.", "On sait laquelle : the.", "The goat was cheap."]),
    ],
  },
  "en-quantifiers": {
    cours: {
      idee: "Beaucoup, un peu, quelques : le mot change selon que l'on peut compter la chose ou non.",
      regles: ["On compte (pluriel) : many, a few, few. many books, a few days.", "On ne compte pas : much, a little, little. much water, a little time.", "Les deux : a lot of, some, any, enough, no.", "some : phrase affirmative. any : question et négation. I have some rice. I haven't any milk.", "a few, a little : un peu, et c'est suffisant. few, little : presque pas.", "Pour compter une chose qui ne se compte pas : a cup of tea, a bag of rice, a piece of advice, a loaf of bread."],
      exemple: ["“There is … oil in the bottle.” (a few, a little)", "« oil » : on ne compte pas l'huile.", "On ne compte pas : a little.", "There is a little oil in the bottle."],
      pieges: ["much s'emploie surtout dans les questions et les négations. Dans une phrase affirmative, prends a lot of.", "« money » ne se compte pas : much money. On compte les francs : many francs."],
    },
    questions: [
      Q("Complete: “There are only … eggs in the basket.”", ["a few", "a little", "much", "any"], ["« eggs » est au pluriel : on compte.", "On compte : a few.", "There are only a few eggs in the basket."]),
      Q("Complete: “Add … salt to the soup.”", ["a little", "a few", "many", "few"], ["« salt » : on ne compte pas le sel.", "On ne compte pas : a little.", "Add a little salt to the soup."]),
      Q("Complete: “How … water do you drink every day?”", ["much", "many", "a few", "few"], ["« water » : on ne compte pas l'eau.", "On ne compte pas : much.", "How much water do you drink every day?"]),
      Q("Complete: “There aren't … chairs in this room.”", ["many", "much", "a little", "some"], ["« chairs » est au pluriel, et la phrase est négative.", "On compte : many.", "There aren't many chairs in this room."]),
      T("Complete with “some” or “any”: “Have you got … brothers?”", ["any"], ["C'est une question.", "Question : any.", "Have you got any brothers?"]),
      T("Complete with “some” or “any”: “I bought … tomatoes at the market.”", ["some"], ["La phrase est affirmative.", "Affirmative : some.", "I bought some tomatoes at the market."]),
      Q("Complete: “Can you give me a … of advice?”", ["piece", "cup", "loaf", "few"], ["« advice » ne se compte pas : il faut un mot devant.", "a piece of advice : un conseil. cup : tasse. loaf : pain.", "Can you give me a piece of advice?"]),
      Q("Complete: “He has … friends. He feels very lonely.”", ["few", "a few", "little", "much"], ["« friends » se compte. « lonely » veut dire seul.", "few : presque pas. a few : quelques-uns, et c'est positif.", "He has few friends. He feels very lonely."]),
    ],
  },
  "en-pronouns": {
    cours: {
      idee: "Je, me, mon, le mien, moi-même : l'anglais a une forme pour chaque place dans la phrase.",
      regles: ["Sujet, devant le verbe : I, you, he, she, it, we, you, they.", "Complément, après le verbe ou une préposition : me, you, him, her, it, us, you, them.", "Possessif + nom : my, your, his, her, its, our, your, their.", "Possessif sans nom : mine, yours, his, hers, ours, yours, theirs.", "Réfléchi : myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.", "« 's » : Awa's book, le livre d'Awa. Pluriel en -s : the boys' books."],
      exemple: ["Replace: “I saw <u>Awa and Ali</u>.”", "Le groupe est après le verbe : complément. Deux personnes.", "Complément, pluriel : them.", "I saw them."],
      pieges: ["his ou her ? On regarde la personne qui possède, pas la chose. Ali et sa sœur : Ali and his sister.", "by myself : tout seul."],
    },
    questions: [
      T("Replace the underlined words with a pronoun. Write only the pronoun: “<u>My mother</u> sells cloth.”", ["she"], ["Le groupe est devant le verbe : sujet. Une femme.", "Sujet, une femme : she.", "She sells cloth."]),
      T("Replace the underlined words with a pronoun. Write only the pronoun: “We gave <u>the refugees</u> some food.”", ["them"], ["Le groupe est après le verbe : complément. Plusieurs personnes.", "Complément, pluriel : them.", "We gave them some food."]),
      T("Replace the underlined words with a pronoun. Write only the pronoun: “I'm waiting for <u>Mr Kaboré</u>.”", ["him"], ["Le groupe est après la préposition « for ». Un homme.", "Complément, un homme : him.", "I'm waiting for him."]),
      Q("Choose the right reflexive pronoun: “The girl looked at … in the mirror.”", ["herself", "himself", "itself", "themselves"], ["Le sujet est « The girl », une fille.", "Réfléchi, une fille : herself.", "The girl looked at herself in the mirror."]),
      Q("Choose the right reflexive pronoun: “We built this house by … .”", ["ourselves", "ourself", "themselves", "us"], ["Le sujet est « We », un pluriel.", "Réfléchi avec we : ourselves, avec -ves.", "We built this house by ourselves."]),
      Q("Complete: “This bag isn't mine. It is … .” (à elle)", ["hers", "her", "she", "her's"], ["Il n'y a pas de nom après.", "Possessif sans nom, une femme : hers, sans apostrophe.", "It is hers."]),
      Q("Complete: “Moussa loves … daughter.”", ["his", "her", "him", "its"], ["Celui qui possède est « Moussa », un homme.", "On regarde la personne qui possède : his.", "Moussa loves his daughter."]),
      Q("How do you say « le vélo de Karim »?", ["Karim's bike", "the bike's Karim", "Karim bike's", "the Karim's bike"], ["Celui qui possède est Karim.", "Possesseur + 's + chose, sans article.", "Karim's bike"]),
    ],
  },
  "en-prepositions": {
    cours: {
      idee: "Les prépositions sont de tout petits mots : in, on, at, for, to… Il faut apprendre le verbe AVEC sa préposition.",
      regles: ["Temps : at 5 o'clock, at night ; on Monday, on 5th August ; in May, in 2026, in the morning.", "Lieu : at school, at home ; in Kaya, in the house ; on the table, on the wall.", "Mouvement : go to, come from, into (dans, avec mouvement), out of.", "Verbes : listen to, look at, look for, look after, wait for, depend on, agree with, think of, belong to, fight against, pay for, thank for.", "Adjectifs : good at, afraid of, proud of, different from, interested in, famous for, responsible for, married to.", "Moyens : by bus, by car, mais on foot."],
      exemple: ["“She is looking … her lost goat.” (for, at, after)", "Le verbe est look. La chèvre est perdue : on la cherche.", "look for : chercher. look at : regarder. look after : s'occuper de.", "She is looking for her lost goat."],
      pieges: ["go home, sans « to ».", "discuss, enter, marry : sans préposition. She married Ali."],
    },
    questions: [
      Q("Complete: “I am waiting … the bus.”", ["for", "at", "to", "of"], ["Le verbe est « wait ».", "wait for : attendre.", "I am waiting for the bus."]),
      Q("Complete: “He is listening … his teacher.”", ["to", "at", "for", "of"], ["Le verbe est « listen ».", "listen to : écouter.", "He is listening to his teacher."]),
      T("Complete with “in”, “on” or “at”: “We celebrate Independence Day … 5th August.”", ["on"], ["C'est un jour précis, avec une date.", "Jour ou date : on.", "We celebrate Independence Day on 5th August."]),
      T("Complete with “in”, “on” or “at”: “The rainy season begins … June.”", ["in"], ["C'est un mois.", "Mois, année, saison : in.", "The rainy season begins in June."]),
      T("Complete with “in”, “on” or “at”: “The film starts … eight o'clock.”", ["at"], ["C'est une heure.", "Heure : at.", "The film starts at eight o'clock."]),
      Q("Complete: “My twin sister is different … me.”", ["from", "of", "to", "with"], ["L'adjectif est « different ».", "different from : différent de.", "My twin sister is different from me."]),
      Q("Complete: “Everybody must fight … corruption.”", ["against", "at", "from", "of"], ["Le verbe est « fight », et la corruption est mauvaise.", "fight against : lutter contre. fight for : lutter pour.", "Everybody must fight against corruption."]),
      Q("Complete: “My grandmother looks … my little brother when we are at work.”", ["after", "for", "at", "like"], ["Le verbe est « look ». La grand-mère garde l'enfant.", "look after : s'occuper de.", "My grandmother looks after my little brother when we are at work."]),
      Q("Complete: “They go to school … foot.”", ["on", "by", "with", "at"], ["On parle du moyen de se déplacer.", "by bus, by car, mais on foot.", "They go to school on foot."]),
    ],
  },
  "en-makedo": {
    cours: {
      idee: "En français, on dit « faire » pour tout. L'anglais a deux verbes : do pour une activité, make pour fabriquer ou créer.",
      regles: ["do : travail et devoirs. do your homework, do the washing-up, do an exercise, do your best, do business.", "make : fabriquer, créer. make a cake, make a chair, make clothes.", "make aussi avec : a mistake, a noise, a decision, a promise, money, progress, friends, peace, a speech.", "do someone a favour : rendre service.", "Formes : do, did, done ; make, made, made.", "make + quelqu'un + verbe tout simple : He makes me laugh."],
      exemple: ["“You … too many mistakes.” (make, do)", "Le nom est « mistakes ».", "On apprend par cœur : make a mistake.", "You make too many mistakes."],
      pieges: ["« faire du sport » : do sport, ou play football.", "« avoir » se dit parfois be : I am hungry, I am fifteen."],
    },
    questions: [
      T("Complete with “make” or “do”: “I always … my homework before dinner.”", ["do"], ["Le nom est « homework », un travail.", "Devoirs, travail : do.", "I always do my homework before dinner."]),
      T("Complete with “make” or “do”: “Please don't … a noise.”", ["make"], ["Le nom est « noise ».", "make a noise : faire du bruit.", "Please don't make a noise."]),
      T("Complete with “make” or “do”: “Leaders must … peace.”", ["make"], ["Le nom est « peace ». On la construit.", "make peace : faire la paix.", "Leaders must make peace."]),
      T("Complete with “make” or “do”: “… your best at the exam!”", ["do"], ["Le nom est « best ».", "do your best : fais de ton mieux.", "Do your best at the exam!"]),
      Q("Complete: “My aunt … beautiful baskets.”", ["makes", "does", "is", "do"], ["Un panier, on le fabrique.", "Fabriquer : make. Avec she : makes.", "My aunt makes beautiful baskets."]),
      Q("Complete: “The pupils have … great progress.”", ["made", "done", "did", "make"], ["Le nom est « progress ». « have » est devant le verbe.", "make progress. 3e forme : made.", "The pupils have made great progress."]),
      Q("Complete: “Can you … me a favour?”", ["do", "make", "give to", "take"], ["Le nom est « favour » : un service.", "do someone a favour.", "Can you do me a favour?"]),
      Q("How do you say « J'ai faim »?", ["I am hungry.", "I have hungry.", "I make hungry.", "I have hunger me."], ["« hungry » est un adjectif : affamé.", "Avec un adjectif : be.", "I am hungry."]),
    ],
  },
};
