"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { IUL_QUIZ_QUESTIONS, scoreIulQuiz } from "@/lib/calculators";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function IulQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(IUL_QUIZ_QUESTIONS.length).fill(-1));
  const [finished, setFinished] = useState(false);

  const question = IUL_QUIZ_QUESTIONS[step];
  const result = finished ? scoreIulQuiz(answers) : null;
  const progress = Math.round(((finished ? IUL_QUIZ_QUESTIONS.length : step) / IUL_QUIZ_QUESTIONS.length) * 100);

  function selectOption(index: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = index;
      return next;
    });
  }

  function reset() {
    setStep(0);
    setAnswers(Array(IUL_QUIZ_QUESTIONS.length).fill(-1));
    setFinished(false);
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-1.5 flex justify-between text-xs font-medium text-ink-faint">
          <span>
            {finished
              ? "Complete"
              : `Question ${step + 1} of ${IUL_QUIZ_QUESTIONS.length}`}
          </span>
          <span>{progress}%</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Quiz progress"
          className="h-1.5 w-full overflow-hidden rounded-full bg-surface-3"
        >
          <div className="h-full rounded-full bg-brass" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {!finished && (
        <fieldset>
          <legend className="font-display text-xl font-semibold text-ink">
            {question.question}
          </legend>
          <div className="mt-4 grid gap-2.5">
            {question.options.map((option, i) => {
              const selected = answers[step] === i;
              return (
                <label
                  key={i}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-sm transition-colors",
                    selected
                      ? "border-brass bg-brass-soft font-medium text-ink"
                      : "border-border bg-surface text-ink-muted hover:border-border-strong hover:bg-surface-2",
                  )}
                >
                  <input
                    type="radio"
                    name={question.id}
                    checked={selected}
                    onChange={() => selectOption(i)}
                    className="size-4 accent-[var(--brass)]"
                  />
                  {option.label}
                </label>
              );
            })}
          </div>
          <div className="mt-6 flex justify-between">
            <Button
              variant="ghost"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
            >
              <ArrowLeft aria-hidden="true" className="size-4" /> Back
            </Button>
            <Button
              onClick={() =>
                step === IUL_QUIZ_QUESTIONS.length - 1 ? setFinished(true) : setStep((s) => s + 1)
              }
              disabled={answers[step] === -1}
            >
              {step === IUL_QUIZ_QUESTIONS.length - 1 ? "See my result" : "Next"}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </fieldset>
      )}

      {finished && result && (
        <div className="rounded-xl border border-border bg-surface-2 p-6 sm:p-8" role="status">
          <Badge
            variant={result.tier === "strong" ? "success" : result.tier === "possible" ? "brass" : "info"}
          >
            {result.tier === "strong"
              ? "Strong alignment"
              : result.tier === "possible"
                ? "Possible fit"
                : "Explore alternatives"}
          </Badge>
          <h4 className="mt-3 font-display text-2xl font-semibold text-ink">{result.headline}</h4>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">{result.summary}</p>
          <p className="mt-3 text-xs text-ink-faint">
            Score: {result.score} of {result.maxScore}. This quiz is an educational starting point,
            not a suitability determination or a recommendation.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact#schedule" className={buttonVariants({ variant: "primary" })}>
              Talk it through with a professional
            </Link>
            <Button variant="outline" onClick={reset}>
              <RotateCcw aria-hidden="true" className="size-4" /> Retake quiz
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
