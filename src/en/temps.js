// Anglais 3e : les temps, d'après le programme officiel (docs/programme-anglais-3e.md). À faire relire par un professeur d'anglais.
// Q(question, [bonne réponse, puis les fausses], [une phrase par étape de la méthode]). T : réponse à écrire.
import { Q, T } from "../matieres/outils.js";

export const TEMPS = {
  "en-past": {
    cours: {
      idee: "Le past simple (ou prétérit) raconte une action finie, à un moment précis du passé : hier, lundi dernier, en 2020.",
      regles: ["Verbe régulier : + -ed. work, worked. live, lived. study, studied. stop, stopped.", "Verbe irrégulier : forme à apprendre. go, went. buy, bought.", "be : I / he / she / it was, you / we / they were.", "Négation : didn't + verbe tout simple. He didn't go.", "Question : Did + sujet + verbe tout simple ? Did he go?", "Indices : yesterday, last week, two days ago, in 2015, when I was young."],
      exemple: ["“Issa … (go) to Koudougou yesterday.”", "« yesterday » : un moment fini du passé.", "go est irrégulier : go, went, gone.", "Issa went to Koudougou yesterday."],
      pieges: ["Après did ou didn't, le verbe redevient tout simple : Did he go? et jamais « Did he went? ».", "study devient studied, mais play devient played : il y a une voyelle devant le y."],
    },
    questions: [
      T("Put the verb into the correct tense: “Our school … (win) the cup last year.”", ["won"], ["« last year » : un moment fini du passé, donc past simple.", "win est irrégulier : win, won, won.", "Our school won the cup last year."]),
      T("Put the verb into the correct tense: “The farmers … (plant) forty trees yesterday.”", ["planted"], ["« yesterday » : un moment fini du passé, donc past simple.", "plant est régulier : on ajoute -ed.", "The farmers planted forty trees yesterday."]),
      T("Put the verb into the correct tense: “My sister … (not / come) to school on Monday. She was ill.”", ["didn't come", "did not come"], ["« was ill » montre que l'histoire est au passé.", "Négation au past simple : didn't + verbe tout simple.", "My sister didn't come to school on Monday."]),
      T("Put the verb into the correct tense: “We … (be) at the market two hours ago.”", ["were"], ["« two hours ago » : un moment fini du passé.", "be au past simple : we were.", "We were at the market two hours ago."]),
      Q("Choose the correct question.", ["Did you see the film last night?", "Did you saw the film last night?", "Do you saw the film last night?", "Have you see the film last night?"], ["« last night » : un moment fini du passé.", "Question : did + sujet + verbe tout simple. did porte déjà le passé.", "Did you see the film last night?"]),
      T("Put the verb into the correct tense: “In 2015, my uncle … (build) his house.”", ["built"], ["« In 2015 » : une date passée.", "build est irrégulier : build, built, built.", "In 2015, my uncle built his house."]),
      Q("Choose the correct spelling of “study” in the past simple.", ["studied", "studyed", "studed", "studyied"], ["study finit par une consonne + y.", "Le y devient i, puis on ajoute -ed.", "studied"]),
      Q("Complete: “Awa … her keys, so she couldn't open the door.”", ["lost", "loses", "losed", "has lose"], ["« couldn't » montre que l'histoire est au passé.", "lose est irrégulier : lose, lost, lost.", "Awa lost her keys, so she couldn't open the door."]),
      T("Turn into a question: “They enjoyed the party.”", ["did they enjoy the party"], ["« enjoyed » est au past simple.", "Question : did + sujet + verbe tout simple. On enlève -ed.", "Did they enjoy the party?"]),
    ],
  },
  "en-continuous": {
    cours: {
      idee: "Le past continuous montre une action en train de se faire dans le passé. C'est le décor. Une autre action arrive et la coupe.",
      regles: ["Forme : was / were + verbe en -ing.", "Négation : wasn't / weren't + -ing. Question : Was he sleeping?", "Action longue : past continuous. Action courte qui la coupe : past simple.", "when + action courte : I was reading when he came.", "while + action longue : While I was reading, he came.", "Indices : at 8 o'clock yesterday, while, all morning."],
      exemple: ["“I … (sleep) when the phone rang.”", "« rang » est l'action courte. Dormir est l'action longue.", "Action longue : was / were + -ing.", "I was sleeping when the phone rang."],
      pieges: ["Les verbes know, want, like, need, believe ne se mettent presque jamais en -ing.", "write devient writing : on enlève le e. run devient running : on double le n."],
    },
    questions: [
      T("Put the verb into the correct tense: “I … (cook) when my father arrived.”", ["was cooking"], ["« arrived » est l'action courte. Cuisiner est l'action longue.", "Action longue dans le passé : was + -ing.", "I was cooking when my father arrived."]),
      T("Put the verb into the correct tense: “The children were playing when the rain … (start).”", ["started"], ["« were playing » est l'action longue, le décor.", "L'action courte qui la coupe est au past simple.", "The children were playing when the rain started."]),
      T("Put the verb into the correct tense: “While we … (walk) to school, we saw an accident.”", ["were walking"], ["« while » annonce une action longue.", "we + were + -ing.", "While we were walking to school, we saw an accident."]),
      Q("Complete: “… my mother was washing the clothes, my brother was sleeping.”", ["While", "Ago", "Since", "During"], ["Les deux actions sont longues et se passent en même temps.", "while + sujet + verbe. during se met devant un nom : during the night.", "While my mother was washing the clothes, my brother was sleeping."]),
      Q("Complete: “At eight o'clock last night, they … TV.”", ["were watching", "are watching", "watch", "was watching"], ["« At eight o'clock last night » : une action en cours à ce moment du passé.", "they + were + -ing.", "At eight o'clock last night, they were watching TV."]),
      Q("Choose the correct sentence.", ["He was writing a letter when I came in.", "He was writeing a letter when I came in.", "He writing a letter when I came in.", "He were writing a letter when I came in."], ["« came in » coupe une action longue.", "he + was, et write perd son e : writing.", "He was writing a letter when I came in."]),
      T("Put the verb into the correct tense: “It … (rain) all night, so the road was wet.”", ["was raining", "rained"], ["« all night » : l'action a duré.", "it + was + -ing. (« rained » est accepté aussi.)", "It was raining all night, so the road was wet."]),
      Q("Why do we use the past simple for “fell” in: “She was running when she fell”?", ["It is a short action.", "It is a long action.", "It is a habit.", "It is in the future."], ["Il y a deux actions : courir et tomber.", "Courir dure. Tomber arrive d'un coup.", "It is a short action."]),
    ],
  },
  "en-perfect": {
    cours: {
      idee: "Le present perfect relie le passé au présent : l'action a commencé avant et compte encore maintenant.",
      regles: ["Forme : have / has + participe passé. She has finished.", "Indices : ever, never, already, just, yet, since, for.", "since + point de départ : since 2015, since Monday. for + durée : for two years, for a week.", "Present perfect continu : have / has been + -ing. On insiste sur la durée. It has been raining for two hours.", "already et just : phrase affirmative. yet : à la fin d'une question ou d'une négation.", "Avec un moment fini (yesterday, last week, ago) : past simple, jamais present perfect."],
      exemple: ["“They … (live) in Bobo since 2015.”", "« since 2015 » : cela a commencé avant et continue.", "Present perfect : have + participe passé.", "They have lived in Bobo since 2015."],
      pieges: ["En français on dit « j'habite ici depuis 5 ans » au présent. En anglais : I have lived here for 5 years.", "« He's gone » peut être « he has gone »."],
    },
    questions: [
      T("Put the verb into the correct tense: “Many families … (live) in this village for years.”", ["have lived", "have been living"], ["« for years » : cela a commencé avant et continue.", "families = they : have + participe passé.", "Many families have lived in this village for years."]),
      T("Put the verb into the correct tense: “I … (never / eat) crocodile meat.”", ["have never eaten", "'ve never eaten"], ["« never » parle de toute la vie jusqu'à maintenant.", "have + never + participe passé. eat, ate, eaten.", "I have never eaten crocodile meat."]),
      Q("Complete: “She has been a nurse … 2018.”", ["since", "for", "ago", "during"], ["Le verbe est au present perfect : cela continue.", "2018 est un point de départ, pas une durée.", "She has been a nurse since 2018."]),
      Q("Complete: “We have studied English … four years.”", ["for", "since", "ago", "from"], ["Le verbe est au present perfect : cela continue.", "« four years » est une durée.", "We have studied English for four years."]),
      Q("Complete: “Have you … been to Ghana?”", ["ever", "since", "yet", "ago"], ["C'est une question sur toute la vie de la personne.", "Dans une question : ever, entre le sujet et le participe passé.", "Have you ever been to Ghana?"]),
      Q("Complete: “He hasn't done his homework … .”", ["yet", "already", "just", "ever"], ["La phrase est négative : hasn't.", "yet se met à la fin d'une négation. Il veut dire « pas encore ».", "He hasn't done his homework yet."]),
      Q("Choose the correct sentence.", ["I saw him yesterday.", "I have seen him yesterday.", "I have saw him yesterday.", "I seen him yesterday."], ["« yesterday » est un moment fini.", "Moment fini : past simple, jamais present perfect. see, saw, seen.", "I saw him yesterday."]),
      T("Use the present perfect continuous: “It … (rain) for three hours.”", ["has been raining", "'s been raining"], ["« for three hours » : l'action dure encore.", "it + has been + -ing.", "It has been raining for three hours."]),
      T("Put the verb into the correct tense: “The bus … (just / leave). You are late!”", ["has just left", "'s just left"], ["« just » : c'est arrivé il y a un instant.", "has + just + participe passé. leave, left, left.", "The bus has just left. You are late!"]),
    ],
  },
  "en-pluperfect": {
    cours: {
      idee: "Le past perfect sert quand il y a deux actions dans le passé. Il montre celle qui s'est passée en premier.",
      regles: ["Forme : had + participe passé, à toutes les personnes.", "Négation : hadn't + participe passé.", "Première action : past perfect. Deuxième action : past simple.", "after + past perfect : After he had eaten, he went out.", "before + past simple : She had left before I arrived.", "Durée : had been + -ing. They had been waiting for an hour."],
      exemple: ["“When I arrived, the bus … (leave).”", "D'abord le bus part, ensuite j'arrive.", "La première action : had + participe passé.", "When I arrived, the bus had left."],
      pieges: ["Pour mettre « can » ou « must » au past perfect : had been able to, had had to.", "had had est correct : He had had an accident."],
    },
    questions: [
      T("Put the verb into the past perfect: “After she … (finish) her work, she went to bed.”", ["had finished"], ["D'abord elle finit, ensuite elle va au lit.", "La première action : had + participe passé.", "After she had finished her work, she went to bed."]),
      T("Put the verb into the past perfect: “The thief … (escape) when the police came.”", ["had escaped"], ["D'abord le voleur s'enfuit, ensuite la police arrive.", "La première action : had + participe passé.", "The thief had escaped when the police came."]),
      T("Put the verb into the past perfect: “I was hungry because I … (not / eat).”", ["hadn't eaten", "had not eaten"], ["Ne pas manger vient avant la faim.", "Négation : hadn't + participe passé. eat, ate, eaten.", "I was hungry because I hadn't eaten."]),
      Q("Complete: “When the teacher came in, the pupils … the board.”", ["had already cleaned", "have already cleaned", "already clean", "will already clean"], ["Le tableau était propre avant l'arrivée du professeur.", "La première action : had + participe passé.", "When the teacher came in, the pupils had already cleaned the board."]),
      Q("“He had sold his goats before the drought began.” What happened first?", ["He sold his goats.", "The drought began.", "Both at the same time.", "We cannot know."], ["« had sold » est au past perfect.", "Le past perfect marque la première action.", "He sold his goats."]),
      T("Put this sentence into the past perfect: “She lives in Banfora.”", ["she had lived in Banfora"], ["Le verbe est « lives », au présent.", "Past perfect : had + participe passé. live, lived.", "She had lived in Banfora."]),
      Q("Put this sentence into the past perfect: “They can help their parents.”", ["They had been able to help their parents.", "They had can help their parents.", "They had could help their parents.", "They could had help their parents."], ["Le verbe est « can ». Il n'a pas de participe passé.", "On prend « be able to » : had been able to.", "They had been able to help their parents."]),
      Q("Complete: “… he had read the letter, he started to cry.”", ["After", "While", "Until", "During"], ["Il lit d'abord, il pleure ensuite.", "after + past perfect.", "After he had read the letter, he started to cry."]),
    ],
  },
  "en-future": {
    cours: {
      idee: "Pour parler de demain : will, ou be going to. Mais après « when » et « if », l'anglais garde le présent.",
      regles: ["will + verbe tout simple : She will come. Négation : won't.", "be going to + verbe : c'est prévu, ou on voit que cela va arriver. Look at the clouds! It is going to rain.", "Après when, as soon as, before, after, until, if : présent simple, jamais will.", "can au futur : will be able to. must au futur : will have to. may (permission) au futur : will be allowed to.", "Indices : tomorrow, next week, soon, in ten years."],
      exemple: ["“When they … (get) married, they will live in Kaya.”", "« will live » : on parle du futur. Le verbe suit « when ».", "Après when : présent simple.", "When they get married, they will live in Kaya."],
      pieges: ["« Quand il viendra » se dit : when he comes. Jamais « when he will come ».", "will ne prend jamais de -s : he will, she will."],
    },
    questions: [
      T("Put the verb into the correct tense: “Tomorrow, the minister … (open) the new school.”", ["will open", "is going to open", "is opening"], ["« Tomorrow » : c'est le futur.", "will + verbe tout simple.", "Tomorrow, the minister will open the new school."]),
      T("Put the verb into the correct tense: “I will call you when I … (arrive).”", ["arrive"], ["« will call » : on parle du futur. Le verbe suit « when ».", "Après when : présent simple.", "I will call you when I arrive."]),
      T("Put into the future simple: “She can speak English.”", ["she will be able to speak English", "she'll be able to speak English"], ["Le verbe est « can ». « will can » n'existe pas.", "can au futur : will be able to.", "She will be able to speak English."]),
      T("Put into the future simple: “We must work hard.”", ["we will have to work hard", "we'll have to work hard"], ["Le verbe est « must ». « will must » n'existe pas.", "must au futur : will have to.", "We will have to work hard."]),
      Q("Put into the future simple: “They may go out.” (permission)", ["They will be allowed to go out.", "They will may go out.", "They will allowed to go out.", "They will be may go out."], ["« may » donne ici une permission.", "may au futur : will be allowed to.", "They will be allowed to go out."]),
      Q("Complete: “Look at those black clouds! It … .”", ["is going to rain", "rained", "rains yesterday", "will raining"], ["On voit les nuages : cela va arriver.", "be going to + verbe.", "It is going to rain."]),
      Q("Complete: “As soon as the rain …, we will plant the millet.”", ["stops", "will stop", "stopped", "is stop"], ["« will plant » : on parle du futur. Le verbe suit « as soon as ».", "Après as soon as : présent simple.", "As soon as the rain stops, we will plant the millet."]),
      Q("Put into the negative: “He will come.”", ["He won't come.", "He willn't come.", "He doesn't will come.", "He not will come."], ["Le verbe est au futur : will.", "will not se contracte en won't.", "He won't come."]),
    ],
  },
  "en-modals": {
    cours: {
      idee: "Can, must, may, should… sont de petits verbes. Ils disent si on peut, si on doit, si on a le droit. On les appelle modaux, ou « defectives ».",
      regles: ["Après un modal : verbe tout simple, sans to et sans -s. She can swim.", "can : être capable, ou avoir le droit. Passé : could.", "must : obligation. mustn't : interdiction. needn't : ce n'est pas la peine.", "should : conseil. You should see a doctor.", "may, might : peut-être. It may rain.", "Quand le modal n'a pas la forme voulue, on prend son équivalent : can, be able to ; must, have to ; may, be allowed to."],
      exemple: ["Put into the past: “They must leave.”", "« must » n'a pas de passé.", "Équivalent : have to. Au passé : had to.", "They had to leave."],
      pieges: ["mustn't : c'est interdit. don't have to ou needn't : on n'est pas obligé. Ce n'est pas la même chose !", "Jamais « to can » ni « will can »."],
    },
    questions: [
      T("Rewrite in the past, with the equivalent of “must”: “The pupils must walk to school.”", ["the pupils had to walk to school"], ["« must » n'a pas de passé.", "Équivalent : have to. Au passé : had to.", "The pupils had to walk to school."]),
      T("Rewrite in the future, with the equivalent of “can”: “The girls can finish their studies.”", ["the girls will be able to finish their studies"], ["« can » n'a pas de futur.", "Équivalent : be able to. Au futur : will be able to.", "The girls will be able to finish their studies."]),
      Q("Complete: “You … smoke in the classroom. It is forbidden.”", ["mustn't", "needn't", "don't have to", "should"], ["« It is forbidden » : c'est interdit.", "Interdiction : mustn't. needn't veut dire « pas la peine ».", "You mustn't smoke in the classroom."]),
      Q("Complete: “You … bring food. There is enough for everybody.”", ["needn't", "mustn't", "can't", "must"], ["Il y a assez à manger : ce n'est pas la peine.", "Pas nécessaire : needn't, ou don't have to.", "You needn't bring food."]),
      Q("Your friend has a bad cough. Give him some advice.", ["You should see a doctor.", "You mustn't see a doctor.", "You can to see a doctor.", "You should to see a doctor."], ["On demande un conseil.", "Conseil : should + verbe tout simple, sans to.", "You should see a doctor."]),
      Q("Complete: “When I was five, I … swim, but now I can.”", ["couldn't", "can't", "mustn't", "won't"], ["« When I was five » : c'est le passé. « but now » dit le contraire.", "can au passé : could. Négation : couldn't.", "When I was five, I couldn't swim, but now I can."]),
      Q("Choose the correct sentence.", ["She can drive a tractor.", "She cans drive a tractor.", "She can drives a tractor.", "She can to drive a tractor."], ["« can » est un modal.", "Pas de -s, pas de to : modal + verbe tout simple.", "She can drive a tractor."]),
      Q("What does “may” express? “Take an umbrella. It may rain.”", ["Possibility", "Obligation", "Interdiction", "Ability"], ["On prend un parapluie, mais on n'est pas sûr.", "may : peut-être.", "Possibility"]),
    ],
  },
  "en-verbforms": {
    cours: {
      idee: "Quand deux verbes se suivent, le premier commande la forme du deuxième : to go, going, ou go tout court.",
      regles: ["-ing après une préposition : by working, before leaving, good at swimming, without speaking.", "-ing après enjoy, stop, finish, avoid, mind, keep, be busy, it's no use, can't help, spend time.", "to + verbe après want, decide, hope, need, refuse, promise, agree, would like, learn.", "ask, tell, teach, want, advise + quelqu'un + to + verbe : He told me to wait.", "Verbe tout simple après let, make et les modaux : Let me go. It makes me cry.", "Verbe en -ing sujet : Smoking is dangerous."],
      exemple: ["“He is good at … (draw).”", "Le mot juste avant est « at », une préposition.", "Après une préposition : -ing.", "He is good at drawing."],
      pieges: ["look forward to + -ing : ici, « to » est une préposition.", "stop doing : arrêter de faire. stop to do : s'arrêter pour faire."],
    },
    questions: [
      T("Write the correct form of the verb: “He learnt English by … (listen) to the radio.”", ["listening"], ["Le mot juste avant est « by », une préposition.", "Après une préposition : -ing.", "He learnt English by listening to the radio."]),
      T("Write the correct form of the verb: “My mother is busy … (prepare) the meal.”", ["preparing"], ["Les mots juste avant sont « is busy ».", "be busy + -ing. prepare perd son e.", "My mother is busy preparing the meal."]),
      T("Write the correct form of the verb: “Her parents didn't let her … (go) out.”", ["go"], ["Le verbe qui commande est « let ».", "let + quelqu'un + verbe tout simple.", "Her parents didn't let her go out."]),
      T("Write the correct form of the verb: “We decided … (help) the refugees.”", ["to help"], ["Le verbe qui commande est « decided ».", "decide + to + verbe.", "We decided to help the refugees."]),
      Q("Complete: “It's no use … . The bus has gone.”", ["running", "run", "to run", "runs"], ["L'expression juste avant est « It's no use ».", "it's no use + -ing : cela ne sert à rien de…", "It's no use running. The bus has gone."]),
      Q("Complete: “This story makes people … .”", ["laugh", "to laugh", "laughing", "laughs"], ["Le verbe qui commande est « makes ».", "make + quelqu'un + verbe tout simple.", "This story makes people laugh."]),
      Q("Complete: “Please stop … noise. The baby is sleeping.”", ["making", "make", "to make", "makes"], ["Le bruit existe déjà : on demande de l'arrêter.", "stop + -ing : arrêter de faire.", "Please stop making noise."]),
      Q("Complete: “The teacher asked us … quiet.”", ["to be", "be", "being", "are"], ["Le verbe qui commande est « asked us ».", "ask + quelqu'un + to + verbe.", "The teacher asked us to be quiet."]),
      T("Write the correct form of the verb: “… (wash) your hands often is good for your health.”", ["washing"], ["Le verbe est au début, il est sujet de « is ».", "Verbe sujet : -ing.", "Washing your hands often is good for your health."]),
    ],
  },
  "en-irregular": {
    cours: {
      idee: "Certains verbes ne prennent pas -ed. On apprend leurs trois formes : base, passé, participe passé. Go, went, gone.",
      regles: ["<b>Trois formes pareilles</b><br>cut, cut, cut<br>put, put, put<br>hit, hit, hit<br>cost, cost, cost", "<b>Deux formes pareilles</b><br>buy, bought, bought<br>think, thought, thought<br>teach, taught, taught<br>bring, brought, brought<br>find, found, found<br>leave, left, left<br>sell, sold, sold<br>send, sent, sent", "<b>i, a, u</b><br>begin, began, begun<br>drink, drank, drunk<br>sing, sang, sung<br>swim, swam, swum", "<b>Avec -en ou -n à la fin</b><br>speak, spoke, spoken<br>steal, stole, stolen<br>write, wrote, written<br>eat, ate, eaten<br>give, gave, given<br>take, took, taken<br>know, knew, known<br>grow, grew, grown<br>fall, fell, fallen", "come, came, come ; become, became, become ; run, ran, run.", "2e forme : past simple. 3e forme : après have, has, had, et au passif."],
      exemple: ["“He has … (write) three letters.”", "« has » est devant le verbe.", "Après has : 3e forme. write, wrote, written.", "He has written three letters."],
      pieges: ["read s'écrit pareil aux trois formes, mais le passé se prononce comme « red ».", "bought vient de buy. brought vient de bring."],
    },
    questions: [
      T("Write the past participle of the verb: “This book was … (write) by a Burkinabe author.”", ["written"], ["« was » est devant le verbe : c'est un passif.", "3e forme : write, wrote, written.", "This book was written by a Burkinabe author."]),
      T("Write the correct form: “My father has … (sell) his old motorbike.”", ["sold"], ["« has » est devant le verbe.", "3e forme : sell, sold, sold.", "My father has sold his old motorbike."]),
      T("Write the past simple of the verb: “Last year, Mr Sanou … (teach) us English.”", ["taught"], ["« Last year » : past simple.", "2e forme : teach, taught, taught.", "Last year, Mr Sanou taught us English."]),
      Q("What is the past simple of “bring”?", ["brought", "bought", "bringed", "brang"], ["bring est irrégulier.", "bring, brought, brought. « bought » vient de buy.", "brought"]),
      Q("Which verb has three identical forms?", ["cut", "come", "sing", "give"], ["On cherche un verbe qui ne change jamais.", "come, came, come. sing, sang, sung. give, gave, given.", "cut"]),
      Q("Complete: “Somebody has … my bike!”", ["stolen", "stole", "stealed", "steal"], ["« has » est devant le verbe.", "3e forme : steal, stole, stolen.", "Somebody has stolen my bike!"]),
      T("Write the past simple of the verb: “The harvest … (begin) in October.”", ["began"], ["On demande le past simple.", "2e forme : begin, began, begun.", "The harvest began in October."]),
      Q("Which group is correct?", ["take, took, taken", "take, taked, taken", "take, taken, took", "take, took, tooken"], ["L'ordre est : base, passé, participe passé.", "Le participe passé de take finit par -en.", "take, took, taken"]),
      T("Write the correct form: “I had … (know) him for ten years.”", ["known"], ["« had » est devant le verbe.", "3e forme : know, knew, known.", "I had known him for ten years."]),
    ],
  },
};
