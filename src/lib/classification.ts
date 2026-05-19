import type { Answers, TokenCategory } from "./types";

export interface ClassificationResult {
  category: TokenCategory;
  warning: boolean;
}

export function hasInvestmentContractWarning(answers: Answers): boolean {
  return answers.q4 === "A" && answers.q5 === "A";
}

function isAutomaticDigitalSecurity(answers: Answers): boolean {
  return (
    answers.q1 === "E" ||
    answers.q8 === "A" ||
    (answers.q5 === "A" && answers.q6 === "A" && answers.q7 === "A")
  );
}

function isAutomaticPaymentStablecoin(answers: Answers): boolean {
  return answers.q2b === "A";
}

function isAutomaticDigitalCollectible(answers: Answers): boolean {
  return answers.q3 === "A";
}

function scoreCommoditySignals(answers: Answers): number {
  let score = 0;
  if (answers.q1 === "F") score += 1;
  if (answers.q6 === "B") score += 1;
  if (answers.q7 === "B") score += 1;
  if (answers.q9 === "A") score += 1;
  if (answers.q10 === "B") score += 1;
  if (answers.q4 === "B") score += 1;
  return score;
}

function scoreToolSignals(answers: Answers): number {
  let score = 0;
  if (answers.q1 === "A" || answers.q1 === "B") score += 1;
  if (answers.q5 === "B" || answers.q5 === "C") score += 1;
  if (answers.q8 === "C") score += 1;
  if (answers.q9 === "A") score += 1;
  return score;
}

export function classifyToken(answers: Answers): ClassificationResult {
  const warning = hasInvestmentContractWarning(answers);

  if (isAutomaticDigitalSecurity(answers)) {
    return { category: "digital-security", warning };
  }

  if (isAutomaticPaymentStablecoin(answers)) {
    return { category: "payment-stablecoin", warning };
  }

  if (isAutomaticDigitalCollectible(answers)) {
    return { category: "digital-collectible", warning };
  }

  const commodityScore = scoreCommoditySignals(answers);
  const toolScore = scoreToolSignals(answers);

  if (commodityScore > toolScore) {
    return { category: "digital-commodity", warning };
  }

  return { category: "digital-tool", warning };
}
