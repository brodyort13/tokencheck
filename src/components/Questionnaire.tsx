"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "./ProgressBar";
import { getQuestion } from "@/lib/questions";
import {
  buildResultsUrl,
  getFirstQuestion,
  getNextStep,
  getProgressStep,
} from "@/lib/navigation";
import type { AnswerKey, Answers, QuestionId } from "@/lib/types";

export default function Questionnaire() {
  const router = useRouter();
  const firstQuestion = getFirstQuestion();
  const [currentQuestionId, setCurrentQuestionId] =
    useState<QuestionId>(firstQuestion);
  const [history, setHistory] = useState<QuestionId[]>([firstQuestion]);
  const [answers, setAnswers] = useState<Answers>({});
  const [animationKey, setAnimationKey] = useState(0);

  const question = getQuestion(currentQuestionId);
  const progressStep =
    currentQuestionId === "q10"
      ? 10
      : getProgressStep(currentQuestionId, answers);
  const canGoBack = history.length > 1;

  const advance = useCallback(
    (questionId: QuestionId, answer: AnswerKey, updatedAnswers: Answers) => {
      const outcome = getNextStep(questionId, answer, updatedAnswers);

      if (outcome.type === "result") {
        router.push(buildResultsUrl(outcome.category, outcome.warning));
        return;
      }

      setAnswers(updatedAnswers);
      setCurrentQuestionId(outcome.questionId);
      setHistory((prev) => [...prev, outcome.questionId]);
      setAnimationKey((key) => key + 1);
    },
    [router]
  );

  function handleAnswer(answer: AnswerKey) {
    const updatedAnswers: Answers = {
      ...answers,
      [currentQuestionId]: answer,
    };
    advance(currentQuestionId, answer, updatedAnswers);
  }

  function handleBack() {
    if (currentQuestionId === firstQuestion) {
      router.push("/");
      return;
    }

    if (!canGoBack) return;

    const leaving = history[history.length - 1];
    const newHistory = history.slice(0, -1);
    const previous = newHistory[newHistory.length - 1];

    setHistory(newHistory);
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[leaving];
      return next;
    });
    setCurrentQuestionId(previous);
    setAnimationKey((key) => key + 1);
  }

  return (
    <section className="w-full">
      <ProgressBar currentStep={progressStep} />

      <article
        key={animationKey}
        className="mt-8 border-2 border-border bg-background px-5 py-6 sm:px-8 sm:py-10"
      >
        <h1 className="font-display text-question-prompt font-semibold tracking-tight text-foreground sm:text-question-prompt-lg">
          {question.text}
        </h1>

        <fieldset className="mt-6 space-y-3 border-0 p-0">
          <legend className="sr-only">{question.text}</legend>
          {question.options.map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => handleAnswer(option.key)}
              className="group relative flex min-h-11 w-full items-start gap-4 border border-border bg-background px-4 py-5 text-left transition-interactive before:absolute before:inset-y-0 before:left-0 before:w-1 before:bg-foreground before:opacity-0 hover:bg-foreground hover:text-background hover:before:opacity-100 focus-visible:outline-foreground"
            >
              <span className="shrink-0 font-mono text-sm font-bold">
                {option.key}
              </span>
              <span className="text-base leading-relaxed">
                {option.text}
              </span>
            </button>
          ))}
        </fieldset>

        <button
          type="button"
          onClick={handleBack}
          className="mt-6 inline-flex min-h-11 items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-widest text-foreground underline underline-offset-4 transition-interactive hover:bg-foreground hover:px-2 hover:text-background focus-visible:outline-foreground"
        >
          <span aria-hidden="true">←</span>
          <span>Back</span>
        </button>
      </article>
    </section>
  );
}
