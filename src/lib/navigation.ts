import type { AnswerKey, Answers, QuestionId, TokenCategory } from "./types";
import { SEQUENTIAL_QUESTION_IDS } from "./questions";
import { classifyToken } from "./classification";

export type NavigationOutcome =
  | { type: "question"; questionId: QuestionId }
  | { type: "result"; category: TokenCategory; warning: boolean };

export function getFirstQuestion(): QuestionId {
  return "q1";
}

export function getNextStep(
  currentQuestionId: QuestionId,
  answer: AnswerKey,
  answers: Answers
): NavigationOutcome {
  const updatedAnswers: Answers = { ...answers, [currentQuestionId]: answer };

  switch (currentQuestionId) {
    case "q1":
      if (answer === "E") {
        return { type: "result", category: "digital-security", warning: false };
      }
      if (answer === "D") {
        return { type: "question", questionId: "q2" };
      }
      if (answer === "C") {
        return { type: "question", questionId: "q3" };
      }
      return { type: "question", questionId: "q4" };

    case "q2":
      if (answer === "A") {
        return { type: "question", questionId: "q2b" };
      }
      return { type: "question", questionId: "q4" };

    case "q2b":
      if (answer === "A") {
        return {
          type: "result",
          category: "payment-stablecoin",
          warning: false,
        };
      }
      return { type: "question", questionId: "q4" };

    case "q3":
      if (answer === "A") {
        return { type: "result", category: "digital-collectible", warning: false };
      }
      return { type: "question", questionId: "q4" };

    case "q4":
    case "q5":
    case "q6":
    case "q7":
    case "q8":
    case "q9": {
      const index = SEQUENTIAL_QUESTION_IDS.indexOf(currentQuestionId);
      const nextId = SEQUENTIAL_QUESTION_IDS[index + 1];
      return { type: "question", questionId: nextId };
    }

    case "q10": {
      const result = classifyToken(updatedAnswers);
      return {
        type: "result",
        category: result.category,
        warning: result.warning,
      };
    }

    default:
      return { type: "question", questionId: "q1" };
  }
}

export function getPreviousQuestion(
  currentQuestionId: QuestionId,
  answers: Answers
): QuestionId | null {
  if (currentQuestionId === "q1") {
    return null;
  }

  if (currentQuestionId === "q2") {
    return "q1";
  }

  if (currentQuestionId === "q2b") {
    return "q2";
  }

  if (currentQuestionId === "q3") {
    return "q1";
  }

  if (currentQuestionId === "q4") {
    const q1 = answers.q1;
    if (q1 === "D") return "q2";
    if (q1 === "C") return "q3";
    return "q1";
  }

  const index = SEQUENTIAL_QUESTION_IDS.indexOf(currentQuestionId);
  if (index > 0) {
    return SEQUENTIAL_QUESTION_IDS[index - 1];
  }

  return null;
}

export function getProgressStep(
  currentQuestionId: QuestionId,
  answers: Answers
): number {
  const visitedOrder: QuestionId[] = ["q1"];

  const q1 = answers.q1;
  if (!q1) {
    return currentQuestionId === "q1" ? 1 : 1;
  }

  if (q1 === "E") {
    return 1;
  }

  if (q1 === "D") {
    visitedOrder.push("q2");
    if (answers.q2 === "A") {
      visitedOrder.push("q2b");
    }
  } else if (q1 === "C") {
    visitedOrder.push("q3");
  }

  for (const id of SEQUENTIAL_QUESTION_IDS) {
    if (answers[id] !== undefined || id === currentQuestionId) {
      if (!visitedOrder.includes(id)) {
        visitedOrder.push(id);
      }
    }
    if (id === currentQuestionId) {
      break;
    }
  }

  if (!visitedOrder.includes(currentQuestionId)) {
    visitedOrder.push(currentQuestionId);
  }

  const step = visitedOrder.indexOf(currentQuestionId) + 1;
  return Math.min(Math.max(step, 1), 10);
}

export function buildResultsUrl(
  category: TokenCategory,
  warning: boolean
): string {
  const base = `/results/${category}`;
  if (warning && category !== "digital-security") {
    return `${base}?warning=investment-contract`;
  }
  return base;
}
