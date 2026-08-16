export const dimensions = {
  openness: {
    name: 'Openness to Experience',
    shortName: 'Openness',
    abbrev: 'O',
    color: '#7C3AED',
    description: 'Reflects the degree of intellectual curiosity, creativity, and preference for novelty and variety.',
    lowLabel: 'Practical & Conventional',
    highLabel: 'Curious & Creative'
  },
  conscientiousness: {
    name: 'Conscientiousness',
    shortName: 'Conscientiousness',
    abbrev: 'C',
    color: '#059669',
    description: 'Reflects the tendency to be organized, dependable, self-disciplined, and goal-directed.',
    lowLabel: 'Flexible & Spontaneous',
    highLabel: 'Organized & Disciplined'
  },
  extraversion: {
    name: 'Extraversion',
    shortName: 'Extraversion',
    abbrev: 'E',
    color: '#D97706',
    description: 'Reflects the degree of sociability, assertiveness, and tendency to seek stimulation in the company of others.',
    lowLabel: 'Reserved & Reflective',
    highLabel: 'Outgoing & Energetic'
  },
  agreeableness: {
    name: 'Agreeableness',
    shortName: 'Agreeableness',
    abbrev: 'A',
    color: '#DC2626',
    description: 'Reflects the tendency to be compassionate, cooperative, and trusting toward others.',
    lowLabel: 'Competitive & Skeptical',
    highLabel: 'Cooperative & Trusting'
  },
  stability: {
    name: 'Emotional Stability',
    shortName: 'Emotional Stability',
    abbrev: 'ES',
    color: '#2563EB',
    description: 'Reflects the degree of emotional resilience, calmness, and ability to manage stress effectively.',
    lowLabel: 'Sensitive & Reactive',
    highLabel: 'Calm & Resilient'
  }
};

export const questions = [
  // Openness
  { id: 1, text: 'I have a vivid imagination.', dimension: 'openness', isReversed: false },
  { id: 2, text: 'I enjoy thinking about abstract concepts and ideas.', dimension: 'openness', isReversed: false },
  { id: 3, text: 'I am interested in learning about the history and politics of other countries.', dimension: 'openness', isReversed: false },
  { id: 4, text: 'I enjoy trying new and unfamiliar experiences.', dimension: 'openness', isReversed: false },
  { id: 5, text: 'I often come up with creative solutions to problems.', dimension: 'openness', isReversed: false },
  { id: 6, text: 'I prefer to stick with things I know rather than try new things.', dimension: 'openness', isReversed: true },
  { id: 7, text: 'I enjoy artistic and creative experiences.', dimension: 'openness', isReversed: false },
  { id: 8, text: 'I find philosophical discussions uninteresting.', dimension: 'openness', isReversed: true },
  { id: 9, text: 'I tend to vote for traditional and established approaches.', dimension: 'openness', isReversed: true },
  { id: 10, text: 'I am not particularly interested in exploring new ideas.', dimension: 'openness', isReversed: true },

  // Conscientiousness
  { id: 11, text: 'I am always prepared for things.', dimension: 'conscientiousness', isReversed: false },
  { id: 12, text: 'I follow through on my plans and commitments.', dimension: 'conscientiousness', isReversed: false },
  { id: 13, text: 'I pay attention to details in my work.', dimension: 'conscientiousness', isReversed: false },
  { id: 14, text: 'I keep my belongings organized and tidy.', dimension: 'conscientiousness', isReversed: false },
  { id: 15, text: 'I make plans and stick to them.', dimension: 'conscientiousness', isReversed: false },
  { id: 16, text: 'I set clear goals and work systematically toward them.', dimension: 'conscientiousness', isReversed: false },
  { id: 17, text: 'I sometimes neglect my responsibilities.', dimension: 'conscientiousness', isReversed: true },
  { id: 18, text: 'I often leave tasks unfinished.', dimension: 'conscientiousness', isReversed: true },
  { id: 19, text: 'I find it difficult to get started on tasks.', dimension: 'conscientiousness', isReversed: true },
  { id: 20, text: 'I tend to act without thinking things through.', dimension: 'conscientiousness', isReversed: true },

  // Extraversion
  { id: 21, text: 'I feel comfortable around other people.', dimension: 'extraversion', isReversed: false },
  { id: 22, text: 'I enjoy being the center of attention in social situations.', dimension: 'extraversion', isReversed: false },
  { id: 23, text: 'I start conversations easily with strangers.', dimension: 'extraversion', isReversed: false },
  { id: 24, text: 'I am energized by spending time with groups of people.', dimension: 'extraversion', isReversed: false },
  { id: 25, text: 'I enjoy attending social events and gatherings.', dimension: 'extraversion', isReversed: false },
  { id: 26, text: 'I am the life of the party in social situations.', dimension: 'extraversion', isReversed: false },
  { id: 27, text: 'I prefer spending time alone rather than in large groups.', dimension: 'extraversion', isReversed: true },
  { id: 28, text: 'I find it difficult to approach others in social settings.', dimension: 'extraversion', isReversed: true },
  { id: 29, text: 'I tend to keep my thoughts and opinions to myself.', dimension: 'extraversion', isReversed: true },
  { id: 30, text: 'I feel drained after extended social interactions.', dimension: 'extraversion', isReversed: true },

  // Agreeableness
  { id: 31, text: 'I take time to help others when they need it.', dimension: 'agreeableness', isReversed: false },
  { id: 32, text: 'I sympathize with the feelings and emotions of others.', dimension: 'agreeableness', isReversed: false },
  { id: 33, text: 'I try to see the best in people and give them the benefit of the doubt.', dimension: 'agreeableness', isReversed: false },
  { id: 34, text: 'I believe in cooperating with others rather than competing.', dimension: 'agreeableness', isReversed: false },
  { id: 35, text: 'I am considerate of other people\'s feelings before speaking.', dimension: 'agreeableness', isReversed: false },
  { id: 36, text: 'I make people feel at ease and welcome.', dimension: 'agreeableness', isReversed: false },
  { id: 37, text: 'I can sometimes be indifferent to the feelings of others.', dimension: 'agreeableness', isReversed: true },
  { id: 38, text: 'I tend to find fault with and criticize others.', dimension: 'agreeableness', isReversed: true },
  { id: 39, text: 'I sometimes put my own interests ahead of others without considering their needs.', dimension: 'agreeableness', isReversed: true },
  { id: 40, text: 'I can be confrontational when I disagree with someone.', dimension: 'agreeableness', isReversed: true },

  // Emotional Stability
  { id: 41, text: 'I remain calm in stressful situations.', dimension: 'stability', isReversed: false },
  { id: 42, text: 'I am generally relaxed and handle pressure well.', dimension: 'stability', isReversed: false },
  { id: 43, text: 'I recover quickly from setbacks and disappointments.', dimension: 'stability', isReversed: false },
  { id: 44, text: 'I maintain a positive outlook even during difficult times.', dimension: 'stability', isReversed: false },
  { id: 45, text: 'I feel emotionally stable and even-tempered most of the time.', dimension: 'stability', isReversed: false },
  { id: 46, text: 'I manage my emotions effectively in challenging situations.', dimension: 'stability', isReversed: false },
  { id: 47, text: 'I worry about things more than most people.', dimension: 'stability', isReversed: true },
  { id: 48, text: 'I get upset or irritated easily.', dimension: 'stability', isReversed: true },
  { id: 49, text: 'I often feel anxious or nervous without a clear reason.', dimension: 'stability', isReversed: true },
  { id: 50, text: 'I am easily discouraged when things go wrong.', dimension: 'stability', isReversed: true }
];

export function shuffleQuestions(questionsArray, seed) {
  // Create a copy of the array
  const shuffled = [...questionsArray];
  
  // Mulberry32 PRNG
  function mulberry32(a) {
    return function() {
      var t = a += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
  }

  const random = mulberry32(seed);

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

export function generateSeed() {
  return Math.floor(Math.random() * 2147483647);
}
