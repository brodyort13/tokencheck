export type AnswerKey = "A" | "B" | "C" | "D" | "E" | "F";

export type QuestionId =
  | "q1"
  | "q2"
  | "q2b"
  | "q3"
  | "q4"
  | "q5"
  | "q6"
  | "q7"
  | "q8"
  | "q9"
  | "q10";

export type TokenCategory =
  | "digital-commodity"
  | "digital-collectible"
  | "digital-tool"
  | "payment-stablecoin"
  | "digital-security";

export type Answers = Partial<Record<QuestionId, AnswerKey>>;

export interface QuestionOption {
  key: AnswerKey;
  text: string;
}

export interface Question {
  id: QuestionId;
  text: string;
  options: QuestionOption[];
}

export type BadgeTreatment = "outline" | "inverted" | "critical";

export interface ResultContent {
  slug: TokenCategory;
  name: string;
  badgeTreatment: BadgeTreatment;
  oneLine: string;
  why: string[];
  whatItMeans: string[];
  exemptions?: string[];
  whatToDoNext: string[];
  citations: string[];
  shareTweet: string;
}
