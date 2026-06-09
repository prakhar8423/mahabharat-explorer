import { Check, RotateCcw, Trophy, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useQuiz } from "@/hooks/useQuiz";
import { cn } from "@/lib/utils";

function optionState(idx, { selected, revealed, answer }) {
  if (!revealed) return "idle";
  if (idx === answer) return "correct";
  if (idx === selected) return "wrong";
  return "muted";
}

const optionClasses = {
  idle: "border-border bg-card hover:border-primary/50 hover:bg-primary/5",
  correct: "border-[var(--success)] bg-[var(--success)]/10 text-foreground",
  wrong: "border-destructive bg-destructive/10 text-foreground",
  muted: "border-border bg-card opacity-60",
};

export function QuizSection() {
  const quiz = useQuiz();

  if (quiz.completed) {
    const pct = Math.round((quiz.score / quiz.total) * 100);
    let verdict = "A worthy first journey through the epic.";
    if (pct === 100) verdict = "Flawless. You know the epic as a sage would.";
    else if (pct >= 80) verdict = "Excellent. The tale runs deep in you.";
    else if (pct >= 50) verdict = "A solid showing. Revisit the parvas and return.";

    return (
      <div className="mx-auto max-w-2xl">
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-primary/12 text-primary">
            <Trophy className="size-8" />
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold">
            {quiz.score} / {quiz.total}
          </h2>
          <p className="mt-1 text-muted-foreground">{verdict}</p>
          <div className="mx-auto mt-5 max-w-xs">
            <Progress value={pct} aria-label={`Score ${pct} percent`} />
          </div>
          <Button onClick={quiz.restart} className="mt-7 gap-2">
            <RotateCcw className="size-4" /> Take the quiz again
          </Button>
        </div>

        <div className="mt-8 space-y-3">
          <h3 className="font-display text-lg font-semibold">Review answers</h3>
          {quiz.questions.map((q, idx) => {
            const userAnswer = quiz.answers[idx];
            const correct = userAnswer === q.answer;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="flex items-start gap-3">
                  <span
                    className={cn(
                      "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full",
                      correct
                        ? "bg-[var(--success)]/15 text-[var(--success)]"
                        : "bg-destructive/15 text-destructive",
                    )}
                  >
                    {correct ? (
                      <Check className="size-4" />
                    ) : (
                      <X className="size-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium leading-snug">{q.question}</p>
                    {!correct && userAnswer != null && (
                      <p className="mt-1.5 text-sm text-destructive">
                        Your answer: {q.options[userAnswer]}
                      </p>
                    )}
                    <p className="mt-1 text-sm text-[var(--success)]">
                      Correct: {q.options[q.answer]}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {q.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const progressValue = ((quiz.current + (quiz.revealed ? 1 : 0)) / quiz.total) * 100;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <span className="text-sm font-medium text-muted-foreground">
          Question {quiz.current + 1} of {quiz.total}
        </span>
        <span className="text-sm font-medium text-primary">
          Score {quiz.score}
        </span>
      </div>
      <Progress value={progressValue} className="mb-8" aria-label="Quiz progress" />

      <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
        <h2 className="text-balance font-display text-xl font-semibold leading-snug">
          {quiz.question.question}
        </h2>

        <div className="mt-6 space-y-3">
          {quiz.question.options.map((option, idx) => {
            const state = optionState(idx, {
              selected: quiz.selected,
              revealed: quiz.revealed,
              answer: quiz.question.answer,
            });
            return (
              <button
                key={option}
                type="button"
                disabled={quiz.revealed}
                onClick={() => quiz.select(idx)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg border px-4 py-3.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-default",
                  optionClasses[state],
                )}
              >
                <span
                  className={cn(
                    "grid size-7 shrink-0 place-items-center rounded-md border text-xs font-bold",
                    state === "correct" && "border-[var(--success)] text-[var(--success)]",
                    state === "wrong" && "border-destructive text-destructive",
                    (state === "idle" || state === "muted") &&
                      "border-border text-muted-foreground",
                  )}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1">{option}</span>
                {state === "correct" && (
                  <Check className="size-4 text-[var(--success)]" />
                )}
                {state === "wrong" && <X className="size-4 text-destructive" />}
              </button>
            );
          })}
        </div>

        {quiz.revealed && (
          <div className="mt-6 rounded-lg bg-muted/60 p-4">
            <p className="text-sm leading-relaxed text-foreground/90">
              {quiz.question.explanation}
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <Button onClick={quiz.next} disabled={!quiz.revealed}>
            {quiz.current + 1 >= quiz.total ? "See results" : "Next question"}
          </Button>
        </div>
      </div>
    </div>
  );
}
