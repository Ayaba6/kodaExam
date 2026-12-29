// Anglais 3e : lire un texte et écrire. Tous les textes sont de Kodaexam, aucun ne vient d'un sujet officiel.
// À faire relire par un professeur d'anglais.
import { Q, T } from "../matieres/outils.js";

const lire = (texte, question) => `<b>Read:</b> ${texte}<br><b>${question}</b>`;
const SALIF = "“Salif is seventeen. He left his village last year because the harvest was poor. Now he sells phones in Bobo-Dioulasso. He earns some money, but he misses his mother. Every Sunday, he calls her.”";
const WELL = "“In Tanlili, women used to spend three hours a day carrying water. In 2021, the village built a well. Since then, girls have had more time to study. The number of girls at school has doubled.”";
const NURSE = "“Mrs Zongo is a nurse. She travels by motorbike from village to village. She teaches mothers how to protect their babies against malaria. At first, people didn't trust her. Today, everybody welcomes her.”";

export const LIRE_ECRIRE = {
  "en-reading": {
    cours: {
      idee: "« True or false », choisir, relier : toutes les réponses sont dans le texte. Ce n'est pas ton avis qu'on demande, c'est ce qui est écrit.",
      regles: ["Lis d'abord les questions, puis le texte.", "Ne traduis pas tout : cherche de qui on parle, où, quand, pourquoi.", "True / False : trouve la phrase du texte, puis compare chaque mot.", "Attention aux petits mots : always, never, only, all, before, after, not.", "Le texte dit souvent la même idée avec d'autres mots : poor harvest = little food.", "Relier (match) : commence par les paires dont tu es sûr."],
      exemple: ["Text: “Ali has never been to Ghana.” True or false: “Ali knows Ghana well.”", "La phrase du texte : « has never been to Ghana ».", "never : jamais. Il n'y est pas allé, donc il ne connaît pas bien ce pays.", "False"],
      pieges: ["Un mot du texte dans la phrase ne veut pas dire que la phrase est vraie.", "Si on te demande de justifier, recopie les mots du texte entre guillemets."],
    },
    questions: [
      Q(lire(SALIF, "True or false? “Salif lives with his mother.”"), ["False", "True", "The text does not say it"], ["« he misses his mother. Every Sunday, he calls her. »", "miss somebody : quelqu'un nous manque. Il lui téléphone, donc elle est loin.", "False"]),
      Q(lire(SALIF, "Why did Salif leave his village?"), ["Because there was not enough food.", "Because he hated his mother.", "Because he wanted a phone.", "Because he was ill."], ["« because the harvest was poor ».", "poor harvest : mauvaise récolte, donc peu à manger.", "Because there was not enough food."]),
      Q(lire(SALIF, "What is Salif's job?"), ["He is a trader.", "He is a farmer.", "He is a pupil.", "He is a driver."], ["« he sells phones ».", "sell : vendre. Celui qui vend est un commerçant : trader.", "He is a trader."]),
      Q(lire(WELL, "True or false? “Before 2021, water was easy to find.”"), ["False", "True", "The text does not say it"], ["« women used to spend three hours a day carrying water. In 2021, the village built a well. »", "used to : avant, d'habitude. Trois heures pour porter l'eau : elle était loin, ce n'était pas facile.", "False"]),
      Q(lire(WELL, "What changed for the girls?"), ["More girls go to school.", "They walk more.", "They left the village.", "They built the school."], ["« The number of girls at school has doubled. »", "double : deux fois plus. Donc plus de filles à l'école.", "More girls go to school."]),
      Q(lire(NURSE, "“At first, people didn't trust her” means:"), ["In the beginning, people were suspicious.", "People liked her from the start.", "People were the first to come.", "People never saw her."], ["« At first » et « didn't trust ».", "at first : au début. trust : faire confiance.", "In the beginning, people were suspicious."]),
      Q(lire(NURSE, "In the sentence “everybody welcomes her”, what does “her” refer to?"), ["Mrs Zongo", "a mother", "a baby", "malaria"], ["« Today, everybody welcomes her. » On regarde les phrases d'avant.", "On parle depuis le début de la même femme : l'infirmière.", "Mrs Zongo"]),
      Q(lire(NURSE, "Choose the best title."), ["A nurse who helps villages", "How to repair a motorbike", "A sick baby", "The history of malaria"], ["Tout le texte parle de Mrs Zongo et de son travail.", "Un titre résume tout le texte, et pas un seul détail.", "A nurse who helps villages"]),
    ],
  },
  "en-answers": {
    cours: {
      idee: "On te demande une phrase complète. Astuce : une bonne partie de ta réponse est déjà dans la question.",
      regles: ["Why : Because + sujet + verbe. Where : un lieu. When : un moment. Who : une personne. How : une manière.", "Reprends les mots de la question, puis ajoute l'information du texte.", "Enlève did, does ou do, et remets le verbe à la bonne forme : When did he leave? He left…", "Remplace le nom par un pronom : Salif, he.", "Change les personnes : « your opinion » devient « my opinion ».", "Majuscule au début, point à la fin."],
      exemple: ["Text: “Awa went to Kaya on Monday to see her aunt.” Question: “When did Awa go to Kaya?”", "« When » demande un moment.", "Dans le texte : on Monday.", "did disparaît, go devient went : She went to Kaya on Monday."],
      pieges: ["« He did left » est faux : did disparaît dans la réponse affirmative.", "Ne recopie pas tout le paragraphe. Une phrase suffit."],
    },
    questions: [
      T(lire(SALIF, "Answer in a full sentence, with “He”: Where does Salif work?"), ["He works in Bobo-Dioulasso", "He works in Bobo Dioulasso", "He sells phones in Bobo-Dioulasso"], ["« Where » demande un lieu.", "Dans le texte : in Bobo-Dioulasso.", "does disparaît, work prend -s : He works in Bobo-Dioulasso."]),
      T(lire(WELL, "Answer in a full sentence, with “They”: When did the villagers build the well?"), ["They built the well in 2021", "They built it in 2021", "They built a well in 2021", "In 2021, they built the well", "In 2021 they built the well"], ["« When » demande un moment.", "Dans le texte : In 2021.", "did disparaît, build devient built : They built the well in 2021."]),
      T(lire(NURSE, "Answer in a full sentence, with “She”: How does Mrs Zongo travel?"), ["She travels by motorbike", "She travels by motorbike from village to village", "She travels from village to village by motorbike"], ["« How » demande une manière.", "Dans le texte : by motorbike.", "does disparaît, travel prend -s : She travels by motorbike."]),
      Q(lire(SALIF, "Choose the best full answer: Why did Salif leave his village?"), ["He left his village because the harvest was poor.", "He did left because the harvest was poor.", "Because poor.", "He leaves his village because he sells phones."], ["« Why » demande une raison.", "Dans le texte : because the harvest was poor.", "did disparaît, leave devient left : He left his village because the harvest was poor."]),
      Q(lire(NURSE, "Choose the best full answer: What does she teach mothers?"), ["She teaches them how to protect their babies against malaria.", "She teach protect babies.", "She does teaches them malaria.", "Mothers teach her how to ride a motorbike."], ["« What » demande une chose : ce qu'elle enseigne.", "Dans le texte : how to protect their babies against malaria.", "does disparaît, teach devient teaches, « mothers » devient « them »."]),
      Q("The question starts with “Who”. What must your answer contain?", ["a person", "a place", "a date", "a reason"], ["« Who » demande qui.", "where : un lieu. when : une date. why : une raison.", "a person"]),
      Q("The question is: “What is <b>your</b> opinion about early marriage?” How do you start?", ["In my opinion, early marriage…", "In your opinion, early marriage…", "In his opinion, early marriage…", "Because early marriage…"], ["La question demande ton avis.", "On te parle : your devient my.", "In my opinion, early marriage…"]),
      Q("Choose the correct answer to: “Where did they go?”", ["They went to the river.", "They did went to the river.", "They go to the river yesterday.", "Because of the river."], ["« Where » demande un lieu.", "Le lieu : the river.", "did disparaît, go devient went : They went to the river."]),
    ],
  },
  "en-opinion": {
    cours: {
      idee: "Donner ton avis, c'est facile avec un plan en quatre morceaux : mon avis, raison 1, raison 2, conclusion.",
      regles: ["Ton avis : In my opinion… I think that… I believe that… I agree with… I disagree with…", "Raison 1 : First, … Firstly, …", "Raison 2 : Moreover, … Secondly, … What is more, …", "Un exemple : For example, … For instance, …", "Conclusion : That is why… To conclude, … In conclusion, …", "Fais des phrases courtes : sujet + verbe + complément. Des phrases simples et justes valent mieux que des phrases longues et fausses.", "Compte tes mots, et relis les -s et les temps."],
      exemple: ["Should girls finish school? Give your opinion.", "La consigne demande : un avis et des raisons.", "Plan : avis, First, Moreover, conclusion.", "I think that girls should finish school. First, they can get a good job. Moreover, they can help their family. That is why parents must support them."],
      pieges: ["« I am agree » est faux. agree est un verbe : I agree.", "Ne traduis pas mot à mot depuis le français. Prends les mots que tu connais."],
    },
    questions: [
      Q("Which sentence gives an opinion?", ["I think that every pupil should plant a tree.", "The school is near the market.", "It rained on Sunday.", "There are forty pupils in my class."], ["On cherche ce qu'une personne pense.", "« I think that » annonce un avis. Les autres phrases donnent des faits.", "I think that every pupil should plant a tree."]),
      Q("Choose the correct sentence.", ["I agree with you.", "I am agree with you.", "I agree you.", "I am agreeing you."], ["On veut dire « je suis d'accord avec toi ».", "agree est un verbe : pas de « am ». agree with + personne.", "I agree with you."]),
      Q("You have given your first reason. Which word introduces the second one?", ["Moreover", "However", "First", "To conclude"], ["On ajoute une deuxième raison du même côté.", "however : opposition. to conclude : la fin.", "Moreover"]),
      Q("Which reason is good for: “Children should not work in gold mines”?", ["Because it is dangerous and they miss school.", "Because gold is yellow.", "Because my uncle is tall.", "Because they like football."], ["La raison doit expliquer l'avis.", "Le danger et l'école perdue sont de vraies raisons.", "Because it is dangerous and they miss school."]),
      Q("Which sentence can end your text?", ["That is why we must protect our forests.", "First, trees give us shade.", "For example, the baobab.", "Moreover, trees give us fruit."], ["On cherche la conclusion.", "First, for example et moreover sont pour le milieu du texte.", "That is why we must protect our forests."]),
      Q("Put the parts of the text in order.", ["opinion, reasons, conclusion", "conclusion, reasons, opinion", "reasons, conclusion, opinion", "conclusion, opinion, reasons"], ["Le lecteur veut d'abord savoir ce que tu penses.", "Ensuite tu expliques, et tu finis.", "opinion, reasons, conclusion"]),
      T("Complete with one word: “… my opinion, mobile phones are useful.”", ["in"], ["On donne son avis avec « opinion ».", "L'expression est toute faite : in my opinion.", "In my opinion, mobile phones are useful."]),
      Q("You must write 60 words. You have only 30. What do you do?", ["Add a second reason and an example.", "Write the same sentence twice.", "Write bigger letters.", "Copy the text."], ["Il manque trente mots.", "Une raison et un exemple ajoutent des idées, et donc des points.", "Add a second reason and an example."]),
    ],
  },
  "en-letter": {
    cours: {
      idee: "Un message ou une lettre à un ami a toujours la même forme. Apprends-la une fois : ces points sont faciles à gagner.",
      regles: ["Lettre : lieu et date en haut à droite. Kaya, 12th May 2026.", "Bonjour : Dear Ali, ou Hello Ali, avec une virgule.", "Début : How are you? I hope you are fine. I am writing to tell you that…", "Milieu : les informations demandées, une idée par phrase.", "Fin : I am looking forward to hearing from you. Write soon.", "Au revoir : Best wishes, Your friend, puis ton prénom.", "Inviter : Would you like to come? Conseiller : You should… Remercier : Thank you for…"],
      exemple: ["Write to your friend Paul to invite him to a party.", "La consigne : un message à un ami, pour inviter.", "Forme : Dear, invitation avec le jour et le lieu, au revoir.", "Dear Paul, How are you? Would you like to come to my party on Saturday? It starts at 4 o'clock at my house. Best wishes, Issa"],
      pieges: ["Thank you for + -ing : Thank you for helping me.", "Prends le nom demandé dans la consigne. N'écris pas ton vrai nom si on t'en donne un autre."],
    },
    questions: [
      Q("How do you start a letter to your friend Mariam?", ["Dear Mariam,", "Dear Sir,", "Best wishes,", "Madam Mariam,"], ["On écrit à une amie.", "Dear Sir : lettre officielle. Best wishes : la fin.", "Dear Mariam,"]),
      Q("How do you finish a letter to a friend?", ["Best wishes,", "Dear friend,", "Yours faithfully,", "How are you?"], ["On cherche la formule de fin, pour un ami.", "Yours faithfully : fin d'une lettre officielle.", "Best wishes,"]),
      Q("Which sentence invites your friend?", ["Would you like to come to my village?", "You mustn't come to my village.", "Did you come to my village?", "I came to my village."], ["On veut proposer quelque chose, avec politesse.", "Would you like to + verbe : aimerais-tu… ?", "Would you like to come to my village?"]),
      T("Write the correct form of the verb: “Thank you for … (send) me the photos.”", ["sending"], ["On remercie dans un message.", "for est une préposition : verbe en -ing.", "Thank you for sending me the photos."]),
      T("Write the correct form of the verb: “I'm looking forward to … (see) you.”", ["seeing"], ["C'est une phrase de fin de lettre : j'ai hâte de te voir.", "look forward to + -ing.", "I'm looking forward to seeing you."]),
      Q("Where do you write the date in a letter?", ["At the top right", "In the middle", "After your name", "You never write it"], ["On pense à la forme d'une lettre.", "Lieu et date viennent avant « Dear ».", "At the top right"]),
      Q("Your friend is ill. Which sentence is good advice?", ["You should drink a lot of water and rest.", "I am sorry I am late.", "Would you like to dance all night?", "You should to work more."], ["La consigne : donner un conseil à un ami malade.", "Conseil : You should + verbe, sans to.", "You should drink a lot of water and rest."]),
      Q("Your invitation must contain:", ["the day, the time and the place", "the price of rice", "your marks at school", "the history of your village"], ["On écrit pour inviter.", "Ton ami doit savoir quand et où venir.", "the day, the time and the place"]),
    ],
  },
  "en-situation": {
    cours: {
      idee: "Depuis 2026, le « writing » est une situation : on raconte un problème, puis on te donne trois consignes. Il vaut 6 points sur 20.",
      regles: ["Lis la situation : qui suis-je ? à qui j'écris ? pourquoi ?", "Numérote les trois consignes. Fais une partie pour chacune.", "Prévois environ 25 mots par consigne, pour arriver à 70 ou 80 mots.", "Dis le problème : There is a big problem in my school. Donne les effets : because of this… as a result…", "Propose : We should… We must… You can… Let's…", "Relie tes parties : First, Then, Finally.", "Avant de rendre : majuscules, points, -s de he et she, temps des verbes, nombre de mots."],
      exemple: ["Your classmates insult pupils from other villages. Write to a friend. 1. Say the problem. 2. Give its effects. 3. Propose solutions.", "Trois consignes : problème, effets, solutions.", "Une partie pour chacune, avec First, Then, Finally.", "Dear Ali, First, some pupils insult others in my school. This makes them sad and they stop coming. We should talk together and respect everybody. Finally, let's play in mixed teams. Your friend, Awa"],
      pieges: ["Oublier une consigne fait perdre des points, même si le reste est très bon.", "Ne recopie pas la situation : elle ne compte pas comme ton travail."],
    },
    questions: [
      Q("The task says: “1. Describe the problem. 2. Give two causes. 3. Suggest two solutions.” How many parts does your text have?", ["Three", "One", "Two", "Six"], ["Il y a trois consignes, numérotées.", "Une partie par consigne.", "Three"]),
      Q("The task says: “Suggest solutions.” Which sentence do you write?", ["We should put dustbins in the school yard.", "The yard is full of plastic bags.", "Pupils throw their bags everywhere.", "I don't know the yard."], ["suggest solutions : proposer des solutions.", "Les autres phrases décrivent le problème.", "We should put dustbins in the school yard."]),
      Q("The task says: “Give the causes of the problem.” Which sentence do you write?", ["Many pupils are late because they live far away.", "We should buy bicycles.", "Hello, how are you?", "Let's build a school."], ["causes : pourquoi le problème existe.", "« because » donne une cause.", "Many pupils are late because they live far away."]),
      Q("The task says: “Give the effects of drugs.” Which sentence do you write?", ["Drugs destroy your health and your future.", "Drugs are sold in the street.", "You should say no.", "My friend is called Paul."], ["effects : ce qui arrive après, les conséquences.", "« destroy your health » est une conséquence.", "Drugs destroy your health and your future."]),
      Q("You must write 70 to 80 words, with three tasks. How many words for each task?", ["about 25", "about 5", "about 70", "about 100"], ["Trois consignes, et 70 à 80 mots en tout.", "75 ÷ 3 = 25.", "about 25"]),
      Q("The task says: “Write a message to your friend Karim.” Who reads your text?", ["Karim", "The headmaster", "Your mother", "Nobody"], ["to your friend Karim : à ton ami Karim.", "Tu commences donc par « Dear Karim, » ou « Hello Karim, ».", "Karim"]),
      Q("Which sentence has no mistake?", ["She doesn't eat well.", "She don't eat well.", "She doesn't eats well.", "She not eat well."], ["On relit le -s de he et she.", "doesn't + verbe tout simple.", "She doesn't eat well."]),
      Q("You have five minutes left. What is the best thing to do?", ["Check the verbs and count the words.", "Write a new text.", "Sleep.", "Copy the situation."], ["La copie est presque finie.", "Une relecture corrige les -s, les temps et les majuscules.", "Check the verbs and count the words."]),
    ],
  },
};
