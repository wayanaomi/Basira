"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { QuestionCard } from "@/components/learning/QuestionCard";
import {
  getPracticeQuestions,
  submitPracticeAnswer,
} from "@/lib/actions/assessment";
import { Button } from "@/components/ui/Button";

type PracticeQuestion = {
  id: string;
  prompt: string;
  passageText: string | null;
  options: { id: string; text: string }[];
  topicId: string;
};

export function PracticePlayer({
  subjectId,
  subjectName,
}: {
  subjectId: string;
  subjectName: string;
}) {
  const router = useRouter();
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [correctId, setCorrectId] = useState<string | null>(null);
  const [explanation, setExplanation] = useState("");
  const [correctCount, setCorrectCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [questionStartedAt, setQuestionStartedAt] = useState(Date.now());

  useEffect(() => {
    let active = true;

    getPracticeQuestions(subjectId)
      .then((result) => {
        if (active) setQuestions(result);
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : "Unable to load questions.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [subjectId]);

  const current = questions[index];

  function chooseAnswer(optionId: string) {
    if (!current || selectedId || submitting || correctId !== null) return;

    setSelectedId(optionId);
    setError(null);
  }

  async function checkAnswer() {
    if (!current || !selectedId || submitting || correctId !== null) return;

    setSubmitting(true);
    setError(null);

    try {
      const result = await submitPracticeAnswer({
        questionId: current.id,
        selectedOptionId: selectedId,
        timeSpentMs: Math.max(0, Date.now() - questionStartedAt),
      });

      const feedback = result as {
        correctOptionId?: string;
        explanation?: string | null;
        isCorrect?: boolean;
      };

      setCorrectId(feedback.correctOptionId ?? null);
      setExplanation(feedback.explanation ?? "");

      if (feedback.isCorrect) {
        setCorrectCount((count) => count + 1);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to check this answer.");
    } finally {
      setSubmitting(false);
    }
  }

  function nextQuestion() {
    if (index + 1 >= questions.length) {
      setFinished(true);
      return;
    }

    setIndex((value) => value + 1);
    setSelectedId(null);
    setCorrectId(null);
    setExplanation("");
    setQuestionStartedAt(Date.now());
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-indigo/10 bg-paper p-8 text-center text-sm text-ink/60">
        Loading published questions…
      </div>
    );
  }

  if (error && questions.length === 0) {
    return (
      <div className="rounded-2xl border border-alert/20 bg-paper p-6">
        <p className="text-sm text-alert">{error}</p>
        <Button className="mt-4" variant="secondary" onClick={() => router.refresh()}>
          Try again
        </Button>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl border border-indigo/10 bg-paper p-8">
        <h2 className="font-display text-xl font-semibold text-indigo">
          No published questions yet
        </h2>
        <p className="mt-2 text-sm leading-6 text-ink/60">
          There are currently no usable published multiple-choice questions
          available for this subject.
        </p>
        <Button className="mt-5" variant="secondary" onClick={() => router.push("/assessments")}>
          Back to assessments
        </Button>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="rounded-3xl border border-indigo/10 bg-paper p-7">
        <p className="text-xs font-semibold uppercase tracking-widest text-violet">
          Practice completed
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-indigo">
          {correctCount} / {questions.length}
        </h2>
        <p className="mt-2 text-sm text-ink/60">
          Correct answers in {subjectName}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => router.refresh()}>Practise again</Button>
          <Button variant="secondary" onClick={() => router.push("/assessments")}>
            Assessment Centre
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-40">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-violet">
            Subject Practice
          </p>
          <p className="mt-1 text-sm font-medium text-ink/60">
            Question {index + 1} of {questions.length}
          </p>
        </div>
        <p className="text-sm font-semibold text-indigo">
          {correctCount} correct
        </p>
      </div>

      <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-ink/5">
        <div
          className="h-full rounded-full bg-indigo transition-all"
          style={{ width: `${((index + 1) / questions.length) * 100}%` }}
        />
      </div>

      <div className="rounded-3xl border border-indigo/10 bg-paper p-5 pb-8 sm:p-7">
        {current.passageText && (
          <div className="mb-6 rounded-2xl bg-cloud-mist p-4 text-sm leading-7 text-ink/75">
            {current.passageText}
          </div>
        )}

        <QuestionCard
          prompt={current.prompt}
          options={current.options}
          selectedId={selectedId}
          correctId={correctId}
          revealed={correctId !== null}
          onSelect={chooseAnswer}
        />

        {error && (
          <p className="mt-4 rounded-xl bg-alert/10 p-3 text-sm text-alert">
            {error}
          </p>
        )}
      </div>

      <footer
        className={`fixed bottom-0 left-0 right-0 md:left-64 z-40 border-t p-4 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] ${
          correctId !== null
            ? selectedId === correctId
              ? "border-emerald-200 bg-emerald-50"
              : "border-rose-200 bg-rose-50"
            : "border-ink/10 bg-paper"
        }`}
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {correctId !== null ? (
            <div role="status" className="min-w-0 flex-1">
              <p
                className={`text-lg font-bold ${
                  selectedId === correctId ? "text-emerald-800" : "text-rose-800"
                }`}
              >
                {selectedId === correctId ? "Awesome! That's correct." : "Not quite. Keep learning!"}
              </p>
              {explanation && (
                <p className="mt-1 max-h-24 overflow-y-auto whitespace-pre-wrap text-sm leading-6 text-ink/75">
                  {explanation}
                </p>
              )}
            </div>
          ) : (
            <div className="flex-1">
              <p className="text-sm font-semibold text-ink">
                {submitting
                  ? "Checking your answer..."
                  : selectedId
                    ? "Ready to check your answer?"
                    : "Choose an answer to continue"}
              </p>
            </div>
          )}

          {correctId !== null ? (
            <Button className="w-full sm:w-auto sm:min-w-40" onClick={nextQuestion}>
              {index + 1 === questions.length ? "Finish practice" : "Continue"}
            </Button>
          ) : (
            <Button
              className="w-full sm:w-auto sm:min-w-40"
              disabled={!selectedId || submitting}
              onClick={checkAnswer}
            >
              {submitting ? "Checking..." : "Check answer"}
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
}
