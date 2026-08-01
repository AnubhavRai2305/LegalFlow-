export const analyzeDraft = (draftText) => {
  
  const requiredKeywords = ['liability', 'indemnification', 'pursuant', 'agreement'];
  
  const missingKeywords = [];
  let score = 100;

  
  const lowerCaseText = draftText.toLowerCase();

  
  requiredKeywords.forEach(word => {
    if (!lowerCaseText.includes(word)) {
      missingKeywords.push(word);
      score -= 25; 
    }
  });

  if (draftText.length < 50) {
    score -= 30;
    missingKeywords.push("Draft is too short. Please expand.");
  }

  const passed = score >= 75;

  return {
    passed,
    score,
    missingKeywords
  };
};