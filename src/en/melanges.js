// Dix sujets mélangés : le texte et son vocabulaire viennent d'une année, la grammaire et le writing viennent d'autres années.
// « texte writing | grammaire ». 2025.3 = 3e question de Grammar de 2025. Chaque question vaut 1 point, sauf celles de 2016.1 à 2016.4 et 2024.5, 2024.6 (0,5).
// Une étoile après l'année du texte : nous avons écrit de nouvelles questions sur ce texte (NOUVELLES, plus bas).
import { ANNALES } from './annales.js';
import { choisir, lignes, repondre, situation, vraiFaux } from './gabarits.js';

export const MELANGES = [
  '2014 2017 | 2025.1 2022.2 2024.1 2017.4 2026.3 2016.7',
  '2016 2022 | 2014.1 2025.4 2022.3 2024.3 2017.6 2026.1',
  '2017 2024 | 2016.1 2016.2 2022.4 2025.2 2014.4 2024.4 2026.2',
  '2022 2014 | 2017.1 2016.6 2014.3 2024.2 2025.5 2026.4',
  '2024 2016 | 2014.5 2017.3 2022.5 2025.6 2016.8',
  '2025 2022 | 2017.2 2014.6 2016.5 2022.1 2024.1 2026.3',
  '2026* 2026* | 2025.3 2014.4 2022.6 2016.7',
  '2025* 2014 | 2016.3 2016.4 2017.5 2014.2 2022.3 2024.4 2026.4',
  '2022* 2025 | 2024.5 2024.6 2016.6 2014.1 2025.2 2017.3 2026.2',
  '2017* 2016 | 2022.2 2025.5 2014.6 2024.3 2016.8 2026.1',
];

const NOUVELLES = {
  2026: { Writing: () => [situation('Your friend Aline has received a message which insults another ethnic group. She finds it funny and wants to share it. You want to stop her.',
    ['say why sharing this message is dangerous', 'give one example of a good use of the telephone', 'propose one thing that Aline can do with this message'],
    ['Dear Aline, puis ce que tu as appris.', 'Consigne 1 : le mal que peut faire le message.', 'Consigne 2 : un bon usage du téléphone.', 'Consigne 3 : un conseil avec « you should ».', 'Une formule de fin et ton prénom.'],
    ['Dear Aline,', 'Please do not share that message. First, it is dangerous because it teaches people to hate their neighbours, and hate can lead to violence. A telephone can do much better things. For example, my brother uses his to learn English every evening. So, here is my advice: you should delete the message and tell the sender that it is not funny. Our real jokes make everybody laugh, don\'t they?', 'Your friend,', 'Rachid'])] },
  2025: {
    Comprehension: () => [
      choisir('reading', 'Rakiéta fetched more water than the other girls because …', ['she carried three cans.', 'she had a new car.', 'she got up late.', 'she had seven brothers.'], '« The other girls carried one can; she carried three. »', 'Trois bidons, au lieu d\'un.'),
      choisir('reading', 'In “She fell on the first day”, “She” refers to …', ['Rakiéta.', 'her sister.', 'a girl from Morocco.', 'her coach.'], '« Two years later, she took part in a big competition in Morocco. »', 'Tout le paragraphe parle de Rakiéta.'),
      choisir('reading', '“My legs are not special” means that …', ['her body is like other people\'s bodies.', 'her legs hurt every day.', 'she cannot ride any more.', 'she wants new legs.'], '« What is special is my alarm clock »', 'Sa force vient du travail, pas de ses jambes.'),
      choisir('reading', 'Rakiéta thinks that a real champion should …', ['help other people.', 'win alone.', 'buy a big car.', 'live abroad.'], '« A champion who wins alone has won nothing »', 'Gagner seul ne sert à rien : il faut partager.'),
      vraiFaux([['Rakiéta\'s first bicycle was her brother\'s.', true, '« she rode her brother\'s old bicycle »'], ['She won her first race in Morocco.', false, '« she won her first race, in Bobo-Dioulasso »'], ['She was hurt during a competition.', true, 'Elle « hurt her knee ».'], ['Few people welcomed her in Banfora.', false, '« a big crowd welcomed her in Banfora »']]),
      repondre([[1, 'How old was Rakiéta when she won her first race?', 'Question 1 : paragraphe 2, première phrase.', 'She was nineteen years old.'],
        [1, 'At what time does she get up?', 'Question 2 : paragraphe 3, « alarm clock ».', 'She gets up at half past four.'],
        [2, 'According to Rakiéta, where does victory come from? Give two things.', 'Question 3 : paragraphe 3. Il faut deux choses.', 'Victory comes from regular work and from a calm mind.']]),
    ],
    Vocabulary: () => [
      lignes('synonyms', 0.5, 'Find in the text the opposite of each word.', [['new (paragraph 1):', 'old', 'new : neuf. old : vieux.'], ['small (paragraph 2):', 'big', 'small : petit. big : grand.']]),
      lignes('society', 0.5, 'Find in the text the word to complete each sentence.', [['The winner received a … : a new bicycle. (paragraph 4)', 'prize', 'a prize : un prix, une récompense.'], ['My … rings at six in the morning. (paragraph 3)', 'alarm clock|clock', 'alarm clock : le réveil.']]),
    ],
  },
  2022: {
    Comprehension: () => [
      choisir('reading', 'When the old men came, Safiatou was …', ['fifteen.', 'twenty-two.', 'two months old.', 'already married.'], '« At fifteen, I loved mathematics. »', '22 ans, c\'est son âge aujourd\'hui.'),
      choisir('reading', 'The two old men came to the house …', ['to arrange a wedding.', 'to sell cola nuts.', 'to teach mathematics.', 'to build a bridge.'], '« my father had promised me to a rich trader »', 'Les noix de cola servent à demander la main d\'une fille.'),
      choisir('reading', 'In the rainy season, the village was isolated because of …', ['the river.', 'the trader.', 'the school.', 'the nurse.'], '« every rainy season the river cut our village off from the market »', 'cut off : isoler.'),
      choisir('reading', 'What made the father change his mind?', ['The nurse\'s words about dead girls', 'The laughter of the people', 'The money of the trader', 'The tears of the old men'], '« She talked about girls who had died in childbirth »', 'Il a eu peur pour la vie de sa fille.'),
      vraiFaux([['Safiatou\'s mother was happy about the wedding.', false, '« My mother began to cry »'], ['Safiatou\'s teacher believed in her.', true, 'Elle disait « that I would become an engineer ».'], ['The father answered the nurse immediately.', false, '« My father listened in silence for a long time. »'], ['The father gave the cola nuts back.', true, '« he gave the cola nuts back »']]),
      repondre([[1, 'What was Safiatou\'s dream?', 'Question 1 : paragraphe 1.', 'She dreamt of building a bridge.'],
        [1, 'Where is she studying now?', 'Question 2 : dernière phrase du texte.', 'She is studying in Bobo-Dioulasso.'],
        [2, 'What was Safiatou\'s idea, and what did her teacher do?', 'Question 3 : paragraphe 3, le début. Il faut deux choses.', 'Her idea was to talk to her teacher. The teacher spoke to the nurse, and they visited her father together.']]),
    ],
    Vocabulary: () => [
      lignes('words', 0.5, 'Find in the text the noun deriving from each word.', [['to teach (paragraph 1):', 'teacher|my teacher', 'teach + -er : la personne qui enseigne.'], ['silent (paragraph 3):', 'silence', 'silent : silencieux. silence : le silence.']]),
      lignes('synonyms', 0.5, 'Find in the text the synonym of each word.', [['started (paragraph 2):', 'began', 'begin, began, begun : commencer.'], ['talked (paragraph 3):', 'spoke', 'speak, spoke, spoken : parler.']]),
    ],
  },
  2017: {
    Comprehension: () => [
      choisir('reading', 'The man who promised a job to Assèta was …', ['a thief.', 'a dressmaker.', 'her uncle.', 'a shopkeeper.'], '« The man took her money and disappeared. »', 'a thief : un voleur.'),
      choisir('reading', 'In Ouagadougou, Assèta shared a room with …', ['three girls.', 'her mother.', 'Mrs Nikiéma.', 'five workers.'], '« slept in a small room with three other girls »', 'Les cinq filles travaillent avec elle plus tard.'),
      choisir('reading', 'It took Assèta eight months …', ['to save money.', 'to find her mother.', 'to make a dress.', 'to reach the town.'], '« After eight months, she had enough money »', 'save money : économiser.'),
      choisir('reading', '“Somebody opened a door for me” means:', ['Somebody helped me.', 'Somebody visited me.', 'Somebody robbed me.', 'Somebody followed me.'], '« I keep it open for the others. »', 'La porte ouverte est une image : une chance.'),
      vraiFaux([['Assèta\'s mother trusted the man.', false, '« Trust your hands, not promises. »'], ['Assèta went back to Dédougou after a week.', false, '« She did not go back home. »'], ['Her sewing machine was old.', true, '« an old sewing machine »'], ['Mrs Nikiéma lived near Assèta.', true, '« Her neighbour, Mrs Nikiéma »']]),
      repondre([[1, 'How old was Assèta when she left Dédougou?', 'Question 1 : première phrase du texte.', 'She was eighteen years old.'],
        [1, 'What did she buy with her money?', 'Question 2 : paragraphe 2, dernière phrase.', 'She bought an old sewing machine.'],
        [2, 'Where is her workshop, and how many girls work there?', 'Question 3 : paragraphe 4. Il faut deux choses.', 'Her workshop is near the market, and five girls work there.']]),
    ],
    Vocabulary: () => [
      lignes('synonyms', 0.5, 'Find in the text the opposite of each word.', [['big (paragraph 2):', 'small', 'big : grand. small : petit.'], ['long (paragraph 3):', 'short', 'long : long. short : court.']]),
      lignes('society', 0.5, 'Find in the text the word to complete each sentence.', [['A … makes clothes for women. (paragraph 3)', 'dressmaker', 'dressmaker : couturière.'], ['The tailor works in a small … . (paragraph 4)', 'workshop', 'workshop : atelier.']]),
    ],
  },
};

export const melange = (ligne) => () => {
  const [tete, grammaire] = ligne.split(' | '), [base, writing] = tete.split(' '), nu = (a) => a.replace('*', ''), sujet = (a) => ANNALES[`en-${nu(a)}`]();
  const prendre = (a, nom) => ((a.endsWith('*') && NOUVELLES[nu(a)][nom]?.()) || sujet(a).parties.find((p) => p[0] === nom)[1]).map((x) => ({ ...x, source: `en-${nu(a)}` }));
  return { ...sujet(base), parties: [['Comprehension', prendre(base, 'Comprehension')], ['Vocabulary', prendre(base, 'Vocabulary')],
    ['Grammar', grammaire.split(' ').map((c) => { const [a, k] = c.split('.'); return prendre(a, 'Grammar')[k - 1]; })], ['Writing', prendre(writing, 'Writing')]] };
};
