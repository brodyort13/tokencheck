import {
  buildResultsUrl,
  getFirstQuestion,
  getNextStep,
  getProgressStep,
} from "../src/lib/navigation";
import type { AnswerKey, Answers, QuestionId, TokenCategory } from "../src/lib/types";

type Step = { q: QuestionId; a: AnswerKey };
type Simulation =
  | { type: "question"; nextQuestion: QuestionId; answers: Answers }
  | { type: "result"; category: TokenCategory; warning: boolean; answers: Answers };

function simulate(steps: Step[]): Simulation {
  let answers: Answers = {};
  let current: QuestionId = getFirstQuestion();

  for (const step of steps) {
    if (step.q !== current) {
      throw new Error(`Expected question ${current} but received ${step.q}`);
    }

    const outcome = getNextStep(current, step.a, answers);
    answers = { ...answers, [step.q]: step.a };

    if (outcome.type === "result") {
      return {
        type: "result",
        category: outcome.category,
        warning: outcome.warning,
        answers,
      };
    }

    current = outcome.questionId;
  }

  return { type: "question", nextQuestion: current, answers };
}

let passed = 0;
let failed = 0;

function pass(name: string) {
  console.log(`PASS: ${name}`);
  passed += 1;
}

function fail(name: string, message: string) {
  console.log(`FAIL: ${name} — ${message}`);
  failed += 1;
}

function expectQuestion(name: string, steps: Step[], nextQuestion: QuestionId) {
  try {
    const result = simulate(steps);
    if (result.type === "question" && result.nextQuestion === nextQuestion) {
      pass(name);
    } else {
      fail(name, `expected next question ${nextQuestion}, got ${JSON.stringify(result)}`);
    }
  } catch (error) {
    fail(name, (error as Error).message);
  }
}

function expectResult(
  name: string,
  steps: Step[],
  category: TokenCategory,
  warning: boolean
) {
  try {
    const result = simulate(steps);
    if (
      result.type === "result" &&
      result.category === category &&
      result.warning === warning
    ) {
      pass(name);
    } else {
      fail(
        name,
        `expected ${category} warning=${warning}, got ${JSON.stringify(result)}`
      );
    }
  } catch (error) {
    fail(name, (error as Error).message);
  }
}

expectResult("Path 1: Q1=E", [{ q: "q1", a: "E" }], "digital-security", false);

expectResult(
  "Path 2: stablecoin licensed",
  [
    { q: "q1", a: "D" },
    { q: "q2", a: "A" },
    { q: "q2b", a: "A" },
  ],
  "payment-stablecoin",
  false
);

expectQuestion(
  "Path 3: reserve stablecoin, no license",
  [
    { q: "q1", a: "D" },
    { q: "q2", a: "A" },
    { q: "q2b", a: "B" },
  ],
  "q4"
);

expectQuestion(
  "Path 4: algorithmic stablecoin",
  [
    { q: "q1", a: "D" },
    { q: "q2", a: "B" },
  ],
  "q4"
);

expectQuestion(
  "Path 5: fluctuating stable-value answer",
  [
    { q: "q1", a: "D" },
    { q: "q2", a: "C" },
  ],
  "q4"
);

expectResult(
  "Path 6: collectible",
  [
    { q: "q1", a: "C" },
    { q: "q3", a: "A" },
  ],
  "digital-collectible",
  false
);

expectQuestion(
  "Path 7: collectible investment motivation",
  [
    { q: "q1", a: "C" },
    { q: "q3", a: "B" },
  ],
  "q4"
);

expectResult(
  "Path 8: digital commodity",
  [
    { q: "q1", a: "F" },
    { q: "q4", a: "B" },
    { q: "q5", a: "B" },
    { q: "q6", a: "B" },
    { q: "q7", a: "B" },
    { q: "q8", a: "C" },
    { q: "q9", a: "A" },
    { q: "q10", a: "B" },
  ],
  "digital-commodity",
  false
);

expectResult(
  "Path 9: digital security via q5/q6/q7",
  [
    { q: "q1", a: "A" },
    { q: "q4", a: "A" },
    { q: "q5", a: "A" },
    { q: "q6", a: "A" },
    { q: "q7", a: "A" },
    { q: "q8", a: "B" },
    { q: "q9", a: "B" },
    { q: "q10", a: "A" },
  ],
  "digital-security",
  true
);

expectResult(
  "Path 10: q1=A commodity signals dominate",
  [
    { q: "q1", a: "A" },
    { q: "q4", a: "B" },
    { q: "q5", a: "B" },
    { q: "q6", a: "B" },
    { q: "q7", a: "B" },
    { q: "q8", a: "C" },
    { q: "q9", a: "A" },
    { q: "q10", a: "B" },
  ],
  "digital-commodity",
  false
);

expectResult(
  "Path 11: digital tool",
  [
    { q: "q1", a: "A" },
    { q: "q4", a: "A" },
    { q: "q5", a: "B" },
    { q: "q6", a: "C" },
    { q: "q7", a: "B" },
    { q: "q8", a: "C" },
    { q: "q9", a: "A" },
    { q: "q10", a: "B" },
  ],
  "digital-tool",
  false
);

expectResult(
  "Path 12: digital tool fallback",
  [
    { q: "q1", a: "B" },
    { q: "q4", a: "A" },
    { q: "q5", a: "B" },
    { q: "q6", a: "C" },
    { q: "q7", a: "B" },
    { q: "q8", a: "B" },
    { q: "q9", a: "B" },
    { q: "q10", a: "C" },
  ],
  "digital-tool",
  false
);

expectResult(
  "Path 13: digital security via q8=A after required main-flow completion",
  [
    { q: "q1", a: "F" },
    { q: "q4", a: "A" },
    { q: "q5", a: "A" },
    { q: "q6", a: "A" },
    { q: "q7", a: "A" },
    { q: "q8", a: "A" },
    { q: "q9", a: "A" },
    { q: "q10", a: "B" },
  ],
  "digital-security",
  true
);

expectResult(
  "Path 14: investment-contract warning on non-security commodity",
  [
    { q: "q1", a: "A" },
    { q: "q4", a: "A" },
    { q: "q5", a: "A" },
    { q: "q6", a: "B" },
    { q: "q7", a: "B" },
    { q: "q8", a: "C" },
    { q: "q9", a: "A" },
    { q: "q10", a: "B" },
  ],
  "digital-commodity",
  true
);

const q1Progress = getProgressStep("q1", {});
const q4Progress = getProgressStep("q4", { q1: "A" });
const q10Progress = getProgressStep("q10", {
  q1: "A",
  q4: "B",
  q5: "B",
  q6: "B",
  q7: "B",
  q8: "C",
  q9: "A",
});

if (q1Progress === 1 && q4Progress === 2 && q10Progress === 8) {
  pass("Progress step bounds and main-flow progression");
} else {
  fail("Progress step bounds and main-flow progression", `${q1Progress}, ${q4Progress}, ${q10Progress}`);
}

if (
  buildResultsUrl("digital-security", true) === "/results/digital-security" &&
  buildResultsUrl("digital-commodity", true) ===
    "/results/digital-commodity?warning=investment-contract" &&
  buildResultsUrl("digital-tool", false) === "/results/digital-tool"
) {
  pass("Warning query param routing");
} else {
  fail("Warning query param routing", "unexpected result URL");
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
