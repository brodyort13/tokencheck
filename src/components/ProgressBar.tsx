import { TOTAL_QUESTIONNAIRE_STEPS } from "@/lib/constants";

interface ProgressBarProps {
  currentStep: number;
}

export default function ProgressBar({ currentStep }: ProgressBarProps) {
  const percentage = Math.round((currentStep / TOTAL_QUESTIONNAIRE_STEPS) * 100);

  return (
    <section className="w-full">
      <header className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-mutedForeground">
        <span>Progress</span>
        <span>
          Step {currentStep} of {TOTAL_QUESTIONNAIRE_STEPS}{" "}
          <span className="text-foreground">{percentage}%</span>
        </span>
      </header>
      <p className="h-[2px] w-full overflow-hidden bg-borderLight">
        <span
          className="block h-full bg-foreground transition-all duration-interactive ease-linear"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Questionnaire progress: ${percentage}% complete, step ${currentStep} of ${TOTAL_QUESTIONNAIRE_STEPS}`}
        />
      </p>
    </section>
  );
}
