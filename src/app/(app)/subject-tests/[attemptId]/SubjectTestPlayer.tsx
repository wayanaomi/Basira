"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import {
  checkSubjectTestAnswer,
  saveSubjectTestAnswer,
  submitSubjectTest,
} from "@/lib/actions/assessment";
import { ExamTimer } from "@/components/assessment/ExamTimer";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type TestQuestion = {
  id: string;
  prompt: string;
  passageText: string | null;
  options: { id: string; text: string }[];
  selectedOptionId: string | null;
};

type AnswerFeedback = {
  isCorrect: boolean;
  correctOptionId: string;
};

export function SubjectTestPlayer({
  attemptId,
  subjectName,
  remainingSeconds,
  questions: initialQuestions,
}: {
  attemptId: string;
  subjectName: string;
  remainingSeconds: number;
  questions: TestQuestion[];
}) {
  const router = useRouter();
  const [questions, setQuestions] = useState(initialQuestions);
  const [index, setIndex] = useState(0);
  const [saving, setSaving] = useState(false);
  const [checking, setChecking] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [checkedAnswers, setCheckedAnswers] = useState<
    Record<string, AnswerFeedback>
  >({});
  const [error, setError] = useState("");

  const current = questions[index];
  const feedback = current ? checkedAnswers[current.id] : undefined;

  const answeredCount = questions.filter(
    (question) => question.selectedOptionId,
  ).length;

  const handleSubmit = useCallback(async () => {
    if (submitting || saving || checking) return;

    setSubmitting(true);
    setError("");

    try {
      await submitSubjectTest(attemptId);
      router.replace(`/subject-tests/${attemptId}/results`);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to submit your test.",
      );
      setSubmitting(false);
    }
  }, [attemptId, router, submitting, saving, checking]);

  async function chooseOption(optionId: string) {
    if (
      !current ||
      saving ||
      checking ||
      submitting ||
      checkedAnswers[current.id]
    ) {
      return;
    }

    const previous = current.selectedOptionId;

    setQuestions((items) =>
      items.map((question, questionIndex) =>
        questionIndex === index
          ? { ...question, selectedOptionId: optionId }
          : question,
      ),
    );

    setSaving(true);
    setError("");

    try {
      await saveSubjectTestAnswer({
        attemptId,
        questionId: current.id,
        selectedOptionId: optionId,
      });
    } catch (err) {
      setQuestions((items) =>
        items.map((question, questionIndex) =>
          questionIndex === index
            ? { ...question, selectedOptionId: previous }
            : question,
        ),
      );

      setError(
        err instanceof Error ? err.message : "Unable to save your answer.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleCheckAnswer() {
    if (
      !current ||
      !current.selectedOptionId ||
      saving ||
      checking ||
      submitting ||
      feedback
    ) {
      return;
    }

    setChecking(true);
    setError("");

    try {
      const result = await checkSubjectTestAnswer({
        attemptId,
        questionId: current.id,
      });

      setCheckedAnswers((items) => ({
        ...items,
        [current.id]: result,
      }));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to check your answer.",
      );
    } finally {
      setChecking(false);
    }
  }

  if (!current) {
    return (
      <div className="rounded-2xl border border-indigo/10 bg-paper p-6">
        No questions were assigned to this test.
      </div>
    );
  }

  const correctOptionText = current.options.find(
    (option) => option.id === feedback?.correctOptionId,
  )?.text;

  return (
    <main className="mx-auto max-w-3xl px-5 py-6 pb-56 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-violet">
            Subject Test
          </p>
          <h1 className="mt-1 font-display text-xl font-semibold text-indigo">
            {subjectName}
          </h1>
        </div>

        <div className="rounded-xl bg-cloud-mist px-4 py-2">
          <ExamTimer
            initialSeconds={remainingSeconds}
            onExpire={handleSubmit}
          />
        </div>
      </header>

      <div className="mt-6 flex items-center justify-between text-sm text-ink/55">
        <span>
          Question {index + 1} of {questions.length}
        </span>
        <span>{answeredCount} answered</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {questions.map((question, questionIndex) => {
          const isChecked = Boolean(checkedAnswers[question.id]);

          return (
            <button
              key={question.id}
              type="button"
              disabled={saving || checking || submitting}
              onClick={() => setIndex(questionIndex)}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold",
                index === questionIndex && "ring-2 ring-indigo ring-offset-2",
                isChecked
                  ? checkedAnswers[question.id].isCorrect
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-rose-100 text-rose-800"
                  : question.selectedOptionId
                    ? "bg-indigo/10 text-indigo"
                    : "bg-ink/5 text-ink/45",
              )}
            >
              {questionIndex + 1}
            </button>
          );
        })}
      </div>

      <section className="mt-7 rounded-3xl border border-indigo/10 bg-paper p-5 sm:p-7">
        {current.passageText && (
          <div className="mb-6 rounded-2xl bg-cloud-mist p-4 text-sm leading-7 text-ink/75">
            {current.passageText}
          </div>
        )}

        <h2 className="font-display text-xl font-semibold leading-8 text-ink">
          {current.prompt}
        </h2>

        <div className="mt-6 flex flex-col gap-3">
          {current.options.map((option) => {
            const isSelected = current.selectedOptionId === option.id;
            const isCorrectOption =
              feedback?.correctOptionId === option.id;
            const isWrongSelection =
              feedback && isSelected && !feedback.isCorrect;

            return (
              <button
                key={option.id}
                type="button"
                disabled={saving || checking || submitting || Boolean(feedback)}
                onClick={() => chooseOption(option.id)}
                className={cn(
                  "rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-medium transition-colors",
                  isCorrectOption
                    ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                    : isWrongSelection
                      ? "border-rose-500 bg-rose-50 text-rose-900"
                      : isSelected
                        ? "border-indigo bg-indigo/5"
                        : "border-ink/10 hover:border-indigo/40",
                )}
              >
                <span className="flex items-center justify-between gap-3">
                  <span>{option.text}</span>
                  {feedback && isCorrectOption && (
                    <span className="text-xs font-bold text-emerald-700">
                      Correct
                    </span>
                  )}
                  {feedback && isWrongSelection && (
                    <span className="text-xs font-bold text-rose-700">
                      Your answer
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>


      </section>

      {error && (
        <p className="mt-4 rounded-xl bg-alert/10 p-3 text-sm text-alert">
          {error}
        </p>
      )}

      <footer
        className={cn(
          "fixed bottom-0 left-0 right-0 md:left-64 z-40 border-t p-4 shadow-[0_-8px_30px_rgba(0,0,0,0.06)]",
          feedback
            ? feedback.isCorrect
              ? "border-emerald-200 bg-emerald-50"
              : "border-rose-200 bg-rose-50"
            : "border-ink/10 bg-paper",
        )}
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1">
            {feedback ? (
              <div role="status">
                <p
                  className={cn(
                    "text-lg font-bold",
                    feedback.isCorrect ? "text-emerald-800" : "text-rose-800",
                  )}
                >
                  {feedback.isCorrect ? "Awesome! That's correct." : "Not quite. Keep learning!"}
                </p>
                {!feedback.isCorrect && (
                  <p className="mt-1 text-sm text-ink/75">
                    Correct answer: <strong>{correctOptionText ?? "Unavailable"}</strong>
                  </p>
                )}
              </div>
            ) : (
              <p className="text-sm font-semibold text-ink">
                {checking
                  ? "Checking your answer..."
                  : saving
                    ? "Saving your answer..."
                    : current.selectedOptionId
                      ? "Ready to check your answer?"
                      : "Choose an answer to continue"}
              </p>
            )}
            <p className="mt-1 text-xs text-ink/50">
              {answeredCount}/{questions.length} answered
            </p>
          </div>

          {feedback ? (
            index < questions.length - 1 ? (
              <Button
                className="w-full sm:w-auto sm:min-w-40"
                disabled={saving || checking || submitting}
                onClick={() => setIndex((value) => Math.min(questions.length - 1, value + 1))}
              >
                Continue
              </Button>
            ) : (
              <Button
                className="w-full sm:w-auto sm:min-w-40"
                disabled={saving || checking || submitting}
                onClick={handleSubmit}
              >
                {submitting ? "Submitting..." : "Finish test"}
              </Button>
            )
          ) : (
            <Button
              className="w-full sm:w-auto sm:min-w-40"
              disabled={!current.selectedOptionId || saving || checking || submitting}
              onClick={handleCheckAnswer}
            >
              {checking ? "Checking..." : "Check answer"}
            </Button>
          )}
        </div>

        <div className="mx-auto mt-3 flex max-w-3xl justify-start">
          <Button
            size="sm"
            variant="ghost"
            disabled={index === 0 || saving || checking || submitting}
            onClick={() => setIndex((value) => Math.max(0, value - 1))}
          >
            Previous question
          </Button>
        </div>
      </footer>
    </main>
  );
}
