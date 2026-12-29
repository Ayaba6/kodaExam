// Sept examens d'anglais d'après le BEPC : 2014, 2016, 2017, 2022, 2024, 2025 et 2026.
// Même plan, mêmes notions, mêmes points que les vrais sujets. Les textes, les personnages et les phrases sont de Kodaexam.
// 2025 : la page 3 du vrai sujet n'a pas été retrouvée. Grammar et Writing sont donc choisis par nous.
// À faire relire par un professeur d'anglais.
import { choisir, lignes, paragraphe, relier, repondre, situation, texte, vraiFaux } from './gabarits.js';

const [C, V, G, W] = ['Comprehension', 'Vocabulary', 'Grammar', 'Writing'];
const mots = (t) => `<b>Vocabulary.</b> ${t}`;

export const ANNALES = {
  'en-2026': () => ({ titre: 'Two feasts, one courtyard', texte: texte(
    'In Koudougou, the Zongo and the Toé families share the same courtyard. The first family is Muslim; the second one is Christian. They have lived side by side for thirty years, and their children have grown up like brothers and sisters.',
    'At Christmas, Mrs Toé sends the first plate of rice to her neighbours. At Tabaski, the best piece of meat goes to the Toés. The two grandfathers, a Mossi and a Samo, joke with each other all day long. “You eat too much!” one shouts. “And you talk too much!” the other replies. Visitors are sometimes shocked, but this joking kinship is a wise custom: it turns anger into laughter.',
    'However, harmony is fragile. Last year, a young man posted a false message about one of the two religions. Some people became aggressive. The two families went from door to door to explain the truth. They organised a common meal, and the quarrel ended peacefully.',
    'Respect does not fall from the sky. It is learnt at home, at school and on our phones. Before sending a message, we should ask ourselves a simple question: will these words build a bridge or a wall?',
    mots('courtyard: cour ; joking kinship: parenté à plaisanterie ; quarrel: dispute.')), parties: [
    [C, [
      vraiFaux([['The two families have the same religion.', false, '« The first family is Muslim; the second one is Christian. »'], ['Joking kinship helps people to live together.', true, '« it turns anger into laughter »']]),
      relier('reading', 0.5, 'Match each expression with its definition.', [['Tabaski', 'a Muslim feast', 'La famille Zongo, musulmane, offre alors de la viande.'], ['Joking kinship', 'making fun of each other without anger', 'Les deux grands-pères se taquinent.']], ['a quarrel between two countries']),
      repondre([[1, 'Give one example of sharing between the two families.', 'Question 1 : paragraphe 2, à Christmas et à Tabaski.', 'At Christmas, Mrs Toé sends a plate of rice to her neighbours.'],
        [2, 'How did the two families solve the problem of the false message? Give two actions.', 'Question 2 : paragraphe 3. Il faut deux actions.', 'They went from door to door to explain the truth, and they organised a common meal.'],
        [1, 'Where can people learn respect?', 'Question 3 : paragraphe 4.', 'People can learn respect at home, at school and on their phones.']]),
    ]],
    [V, [
      lignes('synonyms', 0.5, 'Replace the words in bold with their synonyms from the text. Write only the synonym.', [['We want to live in <b>peace</b>. (paragraph 3)', 'harmony', 'harmony : l\'harmonie, la paix entre les gens.'], ['This <b>tradition</b> is very old. (paragraph 2)', 'custom', 'custom : la coutume.']]),
      lignes('words', 0.5, 'Find in the text the adjectives deriving from these words.', [['wisdom (paragraph 2):', 'wise', 'wisdom : la sagesse. wise : sage.'], ['aggression (paragraph 3):', 'aggressive', 'Le suffixe -ive forme un adjectif.']]),
      lignes('society', 0.5, 'Complete with a word from the text.', [['Before you send a message, check that it is the … . (paragraph 3)', 'truth', 'the truth : la vérité.'], ['… for others is learnt at home and at school. (paragraph 4)', 'respect', 'respect for others : le respect des autres.']]),
      choisir('synonyms', 'Choose the correct word: “A message that is not true is … .”', ['false', 'common', 'simple', 'wise'], '« not true » : pas vrai.', 'false veut dire faux.'),
      choisir('society', 'Choose the correct word: “The people who live next to you are your … .”', ['neighbours', 'visitors', 'grandfathers', 'strangers'], '« next to you » : à côté de toi.', 'neighbour : voisin. stranger : inconnu.'),
    ]],
    [G, [
      lignes('perfect', 0.5, 'Put the verbs into the correct tense.', [['Last month, the two families … (to organise) a common meal.', 'organised|organized', '« Last month » : moment fini, donc past simple.'], ['They … (to practise) joking kinship for many years.', 'have practised|\'ve practised|have practiced|\'ve practiced', '« for many years » : cela continue. have + participe passé.']]),
      lignes('prepositions', 0.5, 'Fill in the blanks with “for”, “at” or “in”.', [['The children are playing … the courtyard.', ['in', 'at', 'for'], 'Ils sont dans la cour : in.'], ['Thank you … your kindness.', ['for', 'at', 'in'], 'On dit thank somebody for something.']]),
      lignes('passive', 0.5, 'Turn each sentence into the passive voice.', [['Respect brings peace.<br>', 'Peace is brought by respect', 'Présent : is + participe passé. bring, brought, brought.'], ['The country has passed a new law.<br>', 'A new law has been passed by the country', 'Present perfect : has been + participe passé.']]),
      lignes('relatives', 0.5, 'Complete with “who”, “which”, “whom” or “whose”.', [['The message … shocked the neighbours was false.', ['which', 'who', 'whom', 'whose'], 'Un message est une chose : which.'], ['The family … house is next to ours is Christian.', ['whose', 'who', 'whom', 'which'], 'C\'est la maison de cette famille : whose.']]),
    ]],
    [W, [situation('In your class, some pupils refuse to sit next to Awa, a new pupil, because she speaks another language. Your friend Boris thinks that they are right. You do not agree.',
      ['say why this behaviour is bad', 'give one example of people who live well together in Burkina Faso', 'propose one thing that your class can do'],
      ['Dear Boris, puis le problème en une phrase.', 'Consigne 1 : ce que ressent la nouvelle élève.', 'Consigne 2 : un exemple vrai, au village ou au quartier.', 'Consigne 3 : une action simple, avec « we should » ou « let\'s ».', 'Une formule de fin et ton prénom.'],
      ['Dear Boris,', 'I don\'t agree with you about Awa. First, this behaviour is bad because it makes her sad and lonely. She only wants to learn, like us. Secondly, look at our town: Mossi, Bobo and Fulani people work and laugh together in the market every day. Finally, I have an idea. Each of us should teach her one word of our language and learn one of hers. Will you help me?', 'Best wishes,', 'Karim'])]],
  ] }),

  'en-2025': () => ({ titre: 'The girl with three cans', texte: texte(
    'Rakiéta Traoré was born in Banfora, in a family of seven children. At the age of ten, she rode her brother\'s old bicycle to fetch water. The other girls carried one can; she carried three.',
    'At nineteen, she won her first race, in Bobo-Dioulasso. People were surprised, for she had no team and no real racing bike. Two years later, she took part in a big competition in Morocco. She fell on the first day and hurt her knee, but she finished the race.',
    '“My legs are not special,” she explains. “What is special is my alarm clock: it rings at half past four every morning.” For her, victory comes from regular work and from a calm mind. She never listens to people who say that sport is not for women.',
    'In 2024, she became the champion of her country, and a big crowd welcomed her in Banfora. With her prize, she did not buy a car. She bought twenty bicycles for girls who live far from school. “A champion who wins alone has won nothing,” she likes to say.',
    mots('can: bidon ; race: course ; alarm clock: réveil ; prize: prix, récompense.')), parties: [
    [C, [
      choisir('reading', 'When she was ten, Rakiéta used a bicycle …', ['to fetch water.', 'to go to school.', 'to win races.', 'to sell bread.'], '« she rode her brother\'s old bicycle to fetch water »', 'fetch : aller chercher.'),
      choisir('reading', 'People were surprised by her first victory because …', ['she did not have good equipment.', 'she was too old.', 'she came from Morocco.', 'she had a big team.'], '« she had no team and no real racing bike »', 'Elle a gagné sans équipe et sans vrai vélo de course.'),
      choisir('reading', 'According to Rakiéta, what makes her a champion?', ['Training every day', 'Having special legs', 'Having a rich family', 'Listening to everybody'], '« victory comes from regular work and from a calm mind »', 'regular work : un travail régulier.'),
      choisir('reading', 'With her prize, Rakiéta …', ['helped schoolgirls.', 'bought a car.', 'opened a shop.', 'visited Morocco.'], '« She bought twenty bicycles for girls who live far from school. »', 'Les vélos aident des élèves.'),
      vraiFaux([['Rakiéta has no brothers or sisters.', false, '« in a family of seven children »'], ['She stopped the race in Morocco after her fall.', false, '« but she finished the race »'], ['She gets up early in the morning.', true, 'Son réveil « rings at half past four every morning ».'], ['She thinks that women can do sport.', true, 'Elle n\'écoute pas ceux qui disent le contraire.']]),
      repondre([[1, 'Where did Rakiéta win her first race?', 'Question 1 : paragraphe 2, première phrase.', 'She won her first race in Bobo-Dioulasso.'],
        [1, 'What happened to her on the first day of the competition in Morocco?', 'Question 2 : paragraphe 2, dernière phrase.', 'She fell and hurt her knee.'],
        [2, 'Why did she buy twenty bicycles? What does it show about her?', 'Question 3 : paragraphe 4. Il faut deux choses : la raison, puis une qualité.', 'She bought them because some girls live far from school. It shows that she is generous.']]),
    ]],
    [V, [
      lignes('synonyms', 0.5, 'Find in the text the opposite of each word.', [['last (paragraph 2):', 'first', 'last : dernier. first : premier.'], ['near (paragraph 4):', 'far', 'near : près. far : loin.']]),
      relier('words', 0.5, 'Match each word with its definition.', [['Crowd', 'a large group of people', 'crowd : la foule.'], ['Race', 'a competition of speed', 'race : la course.']], ['a person who repairs bicycles']),
    ]],
    [G, [
      lignes('past', 0.5, 'Put the verbs into the correct tense.', [['Rakiéta … (to ride) her bicycle every morning.', 'rides', '« every morning » : habitude, donc présent simple, avec -s.'], ['My cousin … (to fall) from his bike two days ago.', 'fell', '« ago » : past simple. fall, fell, fallen.']]),
      lignes('passive', 0.5, 'Turn each sentence into the passive voice.', [['The girls use the bicycles.<br>', 'The bicycles are used by the girls', 'Présent : are + participe passé.'], ['A journalist interviewed Rakiéta.<br>', 'Rakiéta was interviewed by a journalist|Rakieta was interviewed by a journalist', 'Past simple : was + participe passé.']]),
      lignes('comparatives', 0.5, 'Write the correct form of the adjectives.', [['Rakiéta is … (fast) than her brother.', 'faster', 'fast est court : -er, puis than.'], ['It was the … (beautiful) day of her life.', 'most beautiful', 'beautiful est long : the most.']]),
      lignes('relatives', 0.5, 'Complete with “who” or “which”.', [['The bicycle … she rides is red.', ['which', 'who'], 'Un vélo est une chose : which.'], ['The girls … live near the river walk to school.', ['who', 'which'], 'Les filles sont des personnes : who.']]),
      lignes('conditionals', 0.5, 'Put the verbs into the correct tense.', [['If you train hard, you … (to win).', 'will win|\'ll win', '« train » est au présent : type 1, donc will.'], ['If I had a bicycle, I … (to arrive) earlier.', 'would arrive|\'d arrive', '« had » : type 2, donc would.']]),
      lignes('prepositions', 0.5, 'Fill in the blanks with “of”, “to” or “at”.', [['Her parents are proud … her.', ['of', 'to', 'at'], 'proud of : fier de.'], ['She listens … her coach.', ['to', 'at', 'of'], 'listen to : écouter.']]),
    ]],
    [W, [paragraphe([50, 60], 'Who is your hero? It can be a famous person or somebody in your family. Give three reasons for your choice.', ['Une phrase : who is your hero?', 'Raison 1 : ce que la personne fait. First…', 'Raison 2 : une qualité. Moreover…', 'Raison 3 : ce qu\'elle t\'apprend. Finally…', 'Une phrase pour finir.'],
      'My hero is my grandmother. First, she works hard: she sells vegetables every day, even when she is tired. Moreover, she is generous, because she always feeds the children of our neighbours. Finally, she cannot read, but she paid for my books and she checks my marks. That is why I want to be as brave as her.')]],
  ] }),

  'en-2024': () => ({ titre: 'The man who planted stones', texte: texte(
    'Tiga Sawadogo is seventy. He has grown millet and beans near Kongoussi since he was a boy. He also rears goats and a few hens.',
    '“In 1984, the sky forgot us,” he says. “Not a drop of rain for months! Our soil became as hard as a road. The goats had nothing to eat, and we sold them one after another. Many of my friends went away. I stayed, but I often went to bed hungry.”',
    'A few years later, an old farmer from Yatenga showed him a simple technique. In the dry season, Tiga dug small holes and filled them with manure. He also put lines of stones across his field to keep the water. His neighbours laughed at him. “Are you planting stones?” they asked. The following year, his harvest was twice as big as theirs, and nobody laughed any more.',
    'Nowadays, the whole village digs holes in March, and the granaries stay full until August. “The rain does what it likes,” Tiga concludes. “But we can decide what the earth does with it.”',
    mots('drop: goutte ; to dig (dug): creuser ; manure: fumier ; granary: grenier.')), parties: [
    [C, [
      choisir('reading', 'In 1984, the main problem was …', ['the lack of rain.', 'a big flood.', 'a war.', 'a disease.'], '« Not a drop of rain for months! »', 'lack of rain : le manque de pluie.'),
      choisir('reading', 'Tiga sold his goats because …', ['he could not feed them.', 'they were too fat.', 'he did not like them.', 'he wanted to travel.'], '« The goats had nothing to eat »', 'feed : nourrir.'),
      choisir('reading', 'Tiga put stones in his field …', ['to keep the water.', 'to build a house.', 'to stop the goats.', 'to make a road.'], '« He also put lines of stones across his field to keep the water. »', '« to keep » dit le but.'),
      choisir('reading', 'His neighbours laughed at him because …', ['they did not understand his idea.', 'he was poor.', 'he had no goats.', 'he was seventy.'], '« Are you planting stones? » : ils se moquent.', 'Ils ne savent pas à quoi servent les pierres.'),
      vraiFaux([['Tiga left his village in 1984.', false, '« I stayed »'], ['The technique came from another region.', true, '« an old farmer from Yatenga showed him »'], ['His harvest was better than his neighbours\' harvest.', true, '« twice as big as theirs »'], ['Today, Tiga is the only one who uses this technique.', false, '« the whole village digs holes in March »']]),
      repondre([[1, 'Which animals does Tiga rear?', 'Question 1 : paragraphe 1, dernière phrase.', 'He rears goats and hens.'],
        [1, 'Until when do the granaries stay full?', 'Question 2 : paragraphe 4.', 'They stay full until August.'],
        [2, 'What did Tiga do to improve his field? Give two actions.', 'Question 3 : paragraphe 3. Il faut deux actions.', 'He dug small holes and filled them with manure. He also put lines of stones across his field.']]),
    ]],
    [V, [
      lignes('synonyms', 0.5, 'Find in the text the synonym of each word.', [['ground (paragraph 2):', 'soil', 'soil : le sol, la terre des champs.'], ['easy (paragraph 3):', 'simple', 'easy et simple veulent dire facile.']]),
      relier('environment', 0.5, 'Match each word with its definition.', [['To dig', 'to make a hole in the ground', 'dig, dug, dug : creuser.'], ['Harvest', 'the crops that farmers gather', 'harvest : la récolte.'], ['Granary', 'a place where cereals are kept', 'granary : le grenier.'], ['Manure', 'natural food for the soil', 'manure : le fumier.']], ['a heavy storm']),
    ]],
    [G, [
      lignes('quantifiers', 0.5, 'Choose the correct quantifier.', [['There is … milk in the cup.', ['a little', 'a few'], 'milk ne se compte pas : a little.'], ['I can see … goats behind the house.', ['some', 'much'], 'goats se compte : some. much va avec ce qui ne se compte pas.']]),
      lignes('pronouns', 0.5, 'Replace the words in bold with the correct personal pronoun. Write only the pronoun.', [['<b>Tiga\'s brother</b> grows beans.', 'he', 'Sujet, un homme : he.'], ['Everybody admires <b>the old farmers</b>.', 'them', 'Complément, pluriel : them.']]),
      lignes('modals', 0.5, 'Rewrite with the correct equivalent of the verb in brackets.', [['The farmers will keep the water. (can)<br>', 'The farmers will be able to keep the water', 'can n\'a pas de futur : will be able to.'], ['We sold our goats last year. (must)<br>', 'We had to sell our goats last year', 'must n\'a pas de passé : had to + verbe tout simple.']]),
      lignes('comparatives', 0.5, 'Use the double comparative.', [['His work is getting … . (interesting, superiority)', 'more and more interesting', 'interesting est long : more and more.'], ['In the dry season, the goats are getting … . (fat, inferiority)', 'less and less fat', 'Infériorité : less and less.']]),
      choisir('verbforms', 'Complete: “It\'s no use … beans before the rain.”', ['planting', 'plant', 'to plant', 'plants'], 'L\'expression est « It\'s no use ».', 'it\'s no use + -ing.'),
      choisir('verbforms', 'Complete: “My uncle enjoys … grass for the goats.”', ['cutting', 'cut', 'to cut', 'cuts'], 'Le verbe qui commande est « enjoys ».', 'enjoy + -ing. On double le t : cutting.'),
    ]],
    [W, [paragraphe([50, 60], 'In your opinion, how can pupils protect the trees of their region? Give at least three ideas. Write complete sentences.', ['Une phrase : why are trees important?', 'Idée 1 : planter. First…', 'Idée 2 : arroser ou protéger des animaux. Then…', 'Idée 3 : parler aux parents. Finally…', 'Une phrase pour finir.'],
      'Trees give us shade, fruit and rain, so pupils must protect them. First, each class should plant ten trees in the school yard in July. Then, the pupils can water them and build small fences against the goats. Finally, they should ask their parents to use less wood in the kitchen. If we all act, our region will be green.')]],
  ] }),

  'en-2022': () => ({ titre: 'The day my father listened', texte: texte(
    'My name is Safiatou. At fifteen, I loved mathematics. My teacher often said that I would become an engineer. I dreamt of building a bridge, because every rainy season the river cut our village off from the market.',
    'One evening, two old men came to our house with cola nuts. My mother began to cry, and I understood: my father had promised me to a rich trader. The wedding was in two months. I did not eat for two days.',
    'Then I had an idea. I went to see my teacher, and she spoke to the village nurse. Together, they visited my father. The nurse did not shout. She talked about girls who had died in childbirth because they were too young. My father listened in silence for a long time.',
    'The next morning, he gave the cola nuts back. “People will laugh at me,” he said, “but my daughter will live.” Today I am twenty-two. I am finishing my studies in Bobo-Dioulasso, and my father tells everybody that he has an engineer at home.',
    mots('to cut off: isoler ; cola nut: noix de cola ; childbirth: accouchement.')), parties: [
    [C, [
      choisir('reading', 'In “Together, they visited my father”, “they” refers to …', ['the teacher and the nurse.', 'the two old men.', 'Safiatou and her mother.', 'the trader and his wife.'], '« I went to see my teacher, and she spoke to the village nurse. »', 'On regarde les personnes de la phrase d\'avant.'),
      choisir('reading', 'Safiatou wanted to be an engineer because …', ['her village needed a bridge.', 'her father was rich.', 'the trader asked her.', 'she disliked school.'], '« the river cut our village off from the market »', 'Un pont aiderait tout le village.'),
      choisir('reading', 'When she understood the news, Safiatou was …', ['very sad.', 'very proud.', 'very happy.', 'very calm.'], '« I did not eat for two days. »', 'Elle ne mange plus : elle est très triste.'),
      choisir('reading', 'In the end, her father …', ['changed his mind.', 'kept his promise to the trader.', 'left the village.', 'became an engineer.'], '« he gave the cola nuts back »', 'Rendre les colas, c\'est refuser le mariage.'),
      vraiFaux([['The wedding was planned for the next day.', false, '« The wedding was in two months. »'], ['The nurse was angry with the father and shouted.', false, '« The nurse did not shout. »'], ['The father knew that some people would criticise him.', true, '« People will laugh at me »'], ['Safiatou continued her studies.', true, '« I am finishing my studies in Bobo-Dioulasso »']]),
      repondre([[1, 'Who helped Safiatou?', 'Question 1 : paragraphe 3.', 'Her teacher and the village nurse helped her.'],
        [1, 'Why did her father refuse the wedding in the end?', 'Question 2 : paragraphes 3 et 4.', 'He refused it because he did not want his daughter to die in childbirth.'],
        [2, 'Is her father proud of her today? Justify your answer.', 'Question 3 : dernière phrase du texte. Il faut l\'avis et la preuve.', 'Yes, he is. He tells everybody that he has an engineer at home.']]),
    ]],
    [V, [
      lignes('words', 0.5, 'Find in the text the noun deriving from each verb.', [['to wed (paragraph 2):', 'wedding|the wedding', 'to wed : épouser. a wedding : un mariage.'], ['to study (paragraph 4):', 'studies|study|my studies', 'study devient studies au pluriel.']]),
      lignes('synonyms', 0.5, 'Find in the text the opposite of each word.', [['hated (paragraph 1):', 'loved', 'hate : détester. love : aimer.'], ['poor (paragraph 2):', 'rich', 'poor : pauvre. rich : riche.']]),
    ]],
    [G, [
      lignes('questions', 0.5, 'Turn these sentences into the negative form.', [['We were ready.<br>', 'We were not ready', 'were + not : weren\'t.'], ['My father listens to me.<br>', 'My father does not listen to me', 'doesn\'t + verbe tout simple : le -s disparaît.']]),
      lignes('comparatives', 0.5, 'Write the superlative form of superiority.', [['It was the … (bad) news of my life.', 'worst', 'bad est irrégulier : bad, worse, the worst.'], ['Safiatou has the … (adorable) little sister.', 'most adorable', 'adorable est long : the most.']]),
      lignes('tags', 0.5, 'Complete the tag questions.', [['Safiatou loved school, … she?', 'didn\'t', 'loved : passé, sans petit verbe. On prend didn\'t.'], ['The old men won\'t come back, … they?', 'will', 'Phrase négative : le tag est positif.']]),
      lignes('nouns', 0.5, 'Put the words in brackets into the plural.', [['The nurse is weighing the … (baby).', 'babies', 'Consonne + y : -ies.'], ['All the … (child) of the village go to school.', 'children', 'child, children : pluriel irrégulier.']]),
      lignes('conditionals', 0.5, 'Put the verbs into the correct tense.', [['Safiatou … (to get) good marks last year.', 'got', '« last year » : past simple. get, got, got.'], ['If her father agreed, she … (to continue) her studies.', 'would continue|\'d continue', '« agreed » est au prétérit : type 2, donc would.']]),
      lignes('future', 0.5, 'Put these sentences into the future simple.', [['She can build a bridge.<br>', 'She will be able to build a bridge', 'can n\'a pas de futur : will be able to.'], ['May we visit the hospital?<br>', 'Will we be allowed to visit the hospital', 'may : will be allowed to. Dans la question, will passe devant.']]),
    ]],
    [W, [paragraphe([40, 50], 'In your opinion, why is early marriage bad for girls? Write a paragraph giving three reasons.', ['Une phrase : ton avis.', 'Raison 1 : l\'école. First…', 'Raison 2 : la santé. Moreover…', 'Raison 3 : la liberté de choisir. Finally…', 'Une phrase pour finir.'],
      'In my opinion, early marriage is bad for girls. First, a married girl often leaves school, so she cannot get a good job. Moreover, having a baby too young is dangerous for her health. Finally, she does not choose her husband. That is why parents should wait.')]],
  ] }),

  'en-2017': () => ({ titre: 'Assèta\'s sewing machine', texte: texte(
    'Assèta was eighteen when she left Dédougou for Ouagadougou. Her mother had warned her: “Trust your hands, not promises.” Assèta laughed. A man had promised her a good job in a shop. On her arrival, there was no shop. The man took her money and disappeared.',
    'She did not go back home. She washed clothes, sold water and slept in a small room with three other girls. Every evening, she slowly counted her coins. After eight months, she had enough money to buy an old sewing machine.',
    'Her neighbour, Mrs Nikiéma, was a dressmaker. She invited Assèta to her workshop and patiently showed her the job. Assèta\'s first dress was too short; the second one was perfect.',
    'Today, Assèta has her own workshop near the market. Five girls work there, and none of them pays for the training. “Somebody opened a door for me,” she says. “I keep it open for the others.”',
    mots('to warn: avertir ; coin: pièce de monnaie ; dressmaker: couturière ; workshop: atelier.')), parties: [
    [C, [
      choisir('reading', 'Assèta went to Ouagadougou …', ['to work in a shop.', 'to visit her mother.', 'to get married.', 'to learn English.'], '« A man had promised her a good job in a shop. »', 'Elle part pour ce travail.'),
      choisir('reading', '“Trust your hands, not promises” means:', ['Count on your own work.', 'Never shake hands.', 'Always make promises.', 'Stay at home.'], '« your hands » : tes mains, donc ton travail.', 'trust : faire confiance à.'),
      choisir('reading', 'Mrs Nikiéma was … with Assèta.', ['patient', 'angry', 'dishonest', 'lazy'], 'Elle « patiently showed her the job ».', 'patiently vient de patient.'),
      choisir('reading', 'Today, Assèta is …', ['generous.', 'selfish.', 'homeless.', 'lonely.'], '« I keep it open for the others. »', 'Elle aide d\'autres filles : generous.'),
      vraiFaux([['The man gave Assèta a job.', false, '« The man took her money and disappeared. »'], ['Assèta saved money to buy a machine.', true, '« After eight months, she had enough money »'], ['Her first dress was a success.', false, '« Assèta\'s first dress was too short »'], ['The girls learn the job for free.', true, '« none of them pays for the training »']]),
      repondre([[1, 'What did Assèta do to earn money in Ouagadougou? Give one job.', 'Question 1 : paragraphe 2, deuxième phrase.', 'She washed clothes. (Ou : She sold water.)'],
        [1, 'Who taught her how to make dresses?', 'Question 2 : paragraphe 3.', 'Her neighbour, Mrs Nikiéma, taught her.'],
        [2, 'Why don\'t the five girls pay for the training?', 'Question 3 : les dernières phrases du texte.', 'They don\'t pay because somebody helped Assèta in the past. Now she wants to help other girls.']]),
    ]],
    [V, [
      lignes('words', 0.5, 'Find in the text the noun deriving from each verb.', [['to arrive (paragraph 1):', 'arrival', 'arrive, arrival : le suffixe -al forme un nom.'], ['to train (paragraph 4):', 'training|the training', 'train : former. training : la formation.']]),
      lignes('words', 0.5, 'Complete with an adverb from the text.', [['The old man walks … because his leg hurts. (paragraph 2)', 'slowly', 'slow + -ly : lentement.'], ['The nurse … explained the treatment again and again. (paragraph 3)', 'patiently', 'patient + -ly : avec patience.']]),
    ]],
    [G, [
      lignes('verbforms', 0.5, 'Write the correct form of the verbs.', [['Mrs Nikiéma is busy … (to work) on a new dress.', 'working', 'be busy + -ing.'], ['Her mother let Assèta … (to go) to town.', 'go', 'let + quelqu\'un + verbe tout simple.']]),
      lignes('future', 0.5, 'Put the verbs into the correct tense.', [['When I … (to get) some money, I will buy a machine.', 'get', 'Après when : présent, jamais will.'], ['The girls … (to be) tired last night.', 'were', '« last night » : past simple. they were.']]),
      lignes('questions', 0.5, 'Turn these sentences into the interrogative form.', [['Assèta sells dresses.<br>', 'Does Assèta sell dresses|Does Asseta sell dresses', 'does + sujet + verbe tout simple.'], ['The girls can use the machine.<br>', 'Can the girls use the machine', 'can passe devant le sujet.']]),
      lignes('tags', 0.5, 'Complete the tag questions.', [['Assèta is working hard, … she?', 'isn\'t', 'Phrase positive : le tag est négatif.'], ['The man will not come back, … he?', 'will', 'Phrase négative : le tag est positif.']]),
      lignes('pronouns', 0.5, 'Choose the right reflexive pronoun.', [['My brother hurt … with a knife.', ['himself', 'herself', 'itself'], 'Un frère est un homme : himself.'], ['I made this dress by … .', ['myself', 'herself', 'itself'], 'Avec I : myself.']]),
      lignes('prepositions', 0.5, 'Choose the correct preposition.', [['The girls often listen … music at work.', ['to', 'at', 'for'], 'listen to : écouter.'], ['I agree … your mother.', ['with', 'for', 'in'], 'agree with somebody : être d\'accord avec quelqu\'un.']]),
    ]],
    [W, [paragraphe([40, 50], 'Would you prefer to live in a village or in a town? Justify your choice.', ['Une phrase : ton choix.', 'Raison 1. First…', 'Raison 2. Moreover…', 'Raison 3. Finally…', 'Une phrase pour finir.'],
      'I would prefer to live in a village. First, life is cheap there, because we grow our own food. Moreover, the air is clean and there is little noise. Finally, neighbours know and help each other. For these reasons, I will stay in my village after my studies.')]],
  ] }),

  'en-2016': () => ({ titre: 'Leaving and coming back', texte: texte(
    'Every year, thousands of young Africans leave their villages. Some run away from war or drought. Others look for a job, because the land no longer feeds their families. A few of them only want to see the world.',
    'Life abroad is hard at the beginning. Newcomers must learn a language, taste different food and respect other rules. Those who make friends quickly find help faster than the others.',
    'Idrissa left Boromo for Ghana in 2009. He worked on a cocoa farm, and his neighbours soon became his friends. But in 2016, the owner sold the farm. Idrissa lost his job and came home with his wife and two bags.',
    'He was not ashamed. With his savings, he planted three hundred cashew trees. Today, he employs six people and teaches them what he learnt in Ghana. “Travelling is useful,” he says, “but a country needs its children too.”',
    mots('abroad: à l\'étranger ; owner: propriétaire ; savings: économies ; cashew tree: anacardier.')), parties: [
    [C, [
      choisir('reading', 'According to the text, some young people leave because …', ['they need work.', 'they hate their families.', 'their villages are too rich.', 'they are too old.'], '« Others look for a job »', 'Ils cherchent du travail.'),
      choisir('reading', 'Newcomers do not have to …', ['forget their families.', 'learn a language.', 'taste different food.', 'respect other rules.'], '« Newcomers must learn a language, taste different food and respect other rules. »', 'On cherche ce qui n\'est pas dans la liste.'),
      choisir('reading', 'In Ghana, Idrissa …', ['had good relations with his neighbours.', 'fought with his neighbours.', 'had no job at all.', 'owned a cocoa farm.'], '« his neighbours soon became his friends »', 'La ferme n\'était pas à lui : il y travaillait.'),
      choisir('reading', 'Today, Idrissa\'s work is useful …', ['to him and to other people.', 'only to him.', 'only to farmers in Ghana.', 'to nobody.'], '« he employs six people and teaches them »', 'Il donne un travail et un savoir.'),
      vraiFaux([['Some people leave because they are curious.', true, '« A few of them only want to see the world. »'], ['Having friends helps newcomers.', true, '« Those who make friends quickly find help faster »'], ['Idrissa came home because of a war.', false, '« the owner sold the farm »'], ['Idrissa thinks that all young people should live abroad.', false, '« a country needs its children too »']]),
      repondre([[2, 'Why do young people leave their villages? Give two reasons.', 'Question 1 : paragraphe 1. Il faut deux raisons.', 'They leave because of war or drought, and because they want to find a job.'],
        [1, 'Why did Idrissa lose his job?', 'Question 2 : paragraphe 3.', 'He lost his job because the owner sold the farm.'],
        [1, 'What did he do with his savings?', 'Question 3 : paragraphe 4.', 'He planted three hundred cashew trees.']]),
    ]],
    [V, [
      lignes('synonyms', 0.5, 'Find in the text the opposite of each word.', [['to arrive (paragraph 1):', 'leave|to leave', 'arrive : arriver. leave : partir.'], ['easy (paragraph 2):', 'hard', 'easy : facile. hard : difficile.']]),
      lignes('synonyms', 0.5, 'Find in the text the synonym of each word.', [['work (paragraph 1):', 'job|a job', 'a job : un travail.'], ['helpful (paragraph 4):', 'useful', 'helpful et useful : utile.']]),
    ]],
    [G, [
      choisir('conditionals', 'If Idrissa had a big farm, his sons … in Boromo.', ['would stay', 'will stay', 'stayed', 'stay'], '« had » est au prétérit : condition imaginaire.', 'Type 2 : would + verbe.'),
      choisir('verbforms', 'He saved money by … every day.', ['working', 'work', 'worked', 'works'], 'Le mot juste avant est « by », une préposition.', 'Après une préposition : -ing.'),
      choisir('past', 'My cousins … in Abidjan ten years ago.', ['lived', 'live', 'have lived', 'are living'], '« ten years ago » : un moment fini.', 'Moment fini : past simple.'),
      choisir('verbforms', 'The drought made many farmers … their land.', ['leave', 'leaving', 'left', 'leaves'], 'Le verbe qui commande est « made ».', 'make + quelqu\'un + verbe tout simple.'),
      lignes('nouns', 0.5, 'Put the words in brackets into the plural.', [['She is selling … (a mango).', 'mangoes|some mangoes|mangos|some mangos', '-o devient -oes, et « a » disparaît.'], ['The two brothers live with their … (wife).', 'wives', '-fe devient -ves.']]),
      lignes('exclamations', 0.5, 'Complete with “how” or “what”.', [['… a long journey!', ['What', 'How'], 'Il y a un nom, journey : what.'], ['… brave she is!', ['How', 'What'], 'brave est un adjectif seul : how.']]),
      lignes('reported', 0.5, 'Put these sentences into indirect speech.', [['“Newcomers meet many difficulties,” he said.<br>', 'He said that newcomers met many difficulties|He said newcomers met many difficulties', 'said est au passé : meet devient met.'], ['“Go back to school,” she told her son.<br>', 'She told her son to go back to school', 'Un ordre : told + quelqu\'un + to + verbe.']]),
      lignes('pluperfect', 0.5, 'Put the verbs into the past perfect simple. Rewrite the sentence.', [['We can stay with our friends.<br>', 'We had been able to stay with our friends', 'can devient be able to : had been able to.'], ['He lives in Ghana.<br>', 'He had lived in Ghana', 'had + participe passé.']]),
    ]],
    [W, [paragraphe([40, 50], 'Your best friend wants to leave school and go abroad. Do you agree? Give at least three reasons to justify your answer.', ['Une phrase : oui ou non.', 'Raison 1 : le diplôme. First…', 'Raison 2 : les dangers du voyage. Moreover…', 'Raison 3 : la famille ou le pays. Finally…', 'Une phrase pour finir.'],
      'I do not agree with my friend. First, without a diploma, it is hard to find a good job abroad. Moreover, the journey is long and dangerous. Finally, his parents need him, and our country needs him too. He should finish school before he travels.')]],
  ] }),

  'en-2014': () => ({ titre: 'Rasmata\'s lamp', texte: texte(
    'Rasmata is an orphan. When she lost her parents, her uncle took her to his house in Tenkodogo. He was often away, for he drove a lorry between Burkina Faso and Togo. His wife, Aunt Bibata, did not want the girl. Her son Désiré was even worse: he hurt Rasmata with his words every day.',
    'Every evening, after the housework, Rasmata sat in the kitchen and opened her science book. One night, Désiré came in without a sound. He looked at her lamp and smiled.',
    '“What are you doing here?” he asked.<br>“I am learning my lesson,” she answered.<br>“A girl like you doesn\'t need lessons. Oil costs money, and you bring nothing to this house!”',
    'He put out the lamp and threw the book into the yard. It was raining. Rasmata ran out, picked up the wet pages and dried them one by one near the fire. The next morning, her teacher saw the damaged book. He asked no question, but he gave her the key of the library.',
    mots('orphan: orphelin, orpheline ; lorry: camion ; housework: ménage ; to put out: éteindre.')), parties: [
    [C, [
      choisir('reading', 'Rasmata lives in her uncle\'s house because …', ['she has no parents.', 'she works for him.', 'her aunt invited her.', 'her school is far away.'], '« When she lost her parents, her uncle took her to his house »', 'lose somebody : perdre quelqu\'un.'),
      choisir('reading', 'Who was the most unkind to Rasmata?', ['Désiré', 'Aunt Bibata', 'Her uncle', 'Her teacher'], '« Her son Désiré was even worse »', 'even worse : encore pire que sa mère.'),
      choisir('reading', 'In the evening, Rasmata used the lamp …', ['to study.', 'to cook.', 'to drive.', 'to dry her clothes.'], 'Elle « opened her science book ».', 'Elle apprend sa leçon.'),
      choisir('reading', 'When he saw the damaged book, the teacher …', ['helped Rasmata.', 'punished Rasmata.', 'laughed at Rasmata.', 'went to see Désiré.'], '« he gave her the key of the library »', 'Avec la clé, elle peut lire et étudier.'),
      vraiFaux([['Rasmata\'s uncle spent little time at home.', true, '« He was often away »'], ['Aunt Bibata was happy to receive Rasmata.', false, '« did not want the girl »'], ['Désiré wanted Rasmata to learn her lessons.', false, '« A girl like you doesn\'t need lessons. »'], ['Rasmata tried to save her book.', true, 'Elle « picked up the wet pages and dried them ».']]),
      repondre([[1, 'What is the uncle\'s job?', 'Question 1 : paragraphe 1, « he drove a lorry ».', 'He is a lorry driver.'],
        [1, 'According to Désiré, why should Rasmata not use the lamp?', 'Question 2 : paragraphe 3.', 'She should not use it because oil costs money.'],
        [2, 'Is Rasmata a brave girl? Why, or why not?', 'Question 3 : paragraphe 4. Il faut l\'avis et la preuve.', 'Yes, she is brave. She ran out in the rain to save her book, and she dried the pages one by one.']]),
    ]],
    [V, [
      lignes('words', 0.5, 'Find in the text the verb deriving from each noun.', [['loss (paragraph 1):', 'lost|lose|to lose', 'loss : la perte. lose, lost, lost : perdre.'], ['gift (paragraph 4):', 'gave|give|to give', 'gift : le cadeau. give, gave, given : donner.']]),
      lignes('society', 0.5, 'Find in the text the word to complete each sentence.', [['A child who has no parents is an … . (paragraph 1)', 'orphan', 'orphan : orphelin.'], ['After the rain, the pages of the book were … . (paragraph 4)', 'wet|damaged', 'wet : mouillé.']]),
    ]],
    [G, [
      lignes('present', 0.5, 'Put the verbs into the correct tense.', [['Listen! The baby … (to cry).', 'is crying', '« Listen! » : maintenant, donc be + -ing.'], ['You … (to be) a nurse in ten years.', 'will be|\'ll be', '« in ten years » : futur.']]),
      lignes('prepositions', 0.5, 'Fill in the blanks with “for”, “after”, “at” or “from”.', [['Désiré is waiting … his father.', ['for', 'after', 'at', 'from'], 'wait for : attendre.'], ['My friend comes … a small village.', ['from', 'after', 'at', 'for'], 'come from : venir de.']]),
      lignes('reported', 0.5, 'Put these sentences into indirect speech.', [['Rasmata said: “I am drying my book.”<br>', 'Rasmata said that she was drying her book|Rasmata said she was drying her book', 'am devient was, I devient she, my devient her.'], ['“Open the library,” the teacher told Rasmata.<br>', 'The teacher told Rasmata to open the library', 'Un ordre : told + quelqu\'un + to + verbe.']]),
      lignes('relatives', 0.5, 'Choose the correct relative pronoun.', [['The teacher … gave her the key is kind.', ['who', 'whose', 'which'], 'Une personne qui fait l\'action : who.'], ['The girl … lamp was broken did not cry.', ['whose', 'who', 'which'], 'C\'est la lampe de la fille : whose.']]),
      lignes('tags', 0.5, 'Choose the correct tag question.', [['We must never hurt an orphan, …?', ['must we', 'mustn\'t we', 'must we not'], 'never rend la phrase négative : tag positif.'], ['Aunt Bibata cooks every day, …?', ['doesn\'t she', 'does she', 'does she not'], 'Phrase positive, présent : doesn\'t.']]),
      lignes('makedo', 0.5, 'Complete with “make” or “do”.', [['The girls … their homework in the evening.', 'do', 'On dit do homework.'], ['Even good pupils sometimes … mistakes.', 'make', 'On dit make mistakes.']]),
    ]],
    [W, [paragraphe([40, 50], 'A pupil of your class has lost his or her parents. In your opinion, what can the class do to help?', ['Une phrase : on doit aider.', 'Idée 1 : les affaires d\'école. First…', 'Idée 2 : les leçons. Moreover…', 'Idée 3 : l\'amitié. Finally…', 'Une phrase pour finir.'],
      'We must help our classmate. First, we can collect some money to buy books and pens. Moreover, we should do our homework together, because it is hard to study alone. Finally, we can invite him to our homes at the weekend. A friend is also a family.')]],
  ] }),
};
