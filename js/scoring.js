export function reverseScore(value) {
  return 6 - value;
}

export function getAdjustedValue(value, isReversed) {
  return isReversed ? reverseScore(value) : value;
}

export function calculateDimensionScore(answers, questions, dimensionKey) {
  const dimensionQuestions = questions.filter(q => q.dimension === dimensionKey);
  
  let rawScore = 0;
  for (const q of dimensionQuestions) {
    const value = answers[q.id];
    if (value !== undefined) {
      rawScore += getAdjustedValue(value, q.isReversed);
    }
  }
  
  return rawScore;
}

export function normalizeScore(rawScore, numQuestions = 10) {
  // Convert raw score to 0-100 scale
  // Min raw = numQuestions (all 1s) -> 0
  // Max raw = numQuestions * 5 (all 5s) -> 100
  return Math.round(((rawScore - numQuestions) / (numQuestions * 4)) * 100);
}

export function calculateAllScores(answers, questions) {
  const dimensions = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'stability'];
  const scores = {};
  
  for (const dim of dimensions) {
    const rawScore = calculateDimensionScore(answers, questions, dim);
    scores[dim] = normalizeScore(rawScore, 10);
  }
  
  return scores;
}
