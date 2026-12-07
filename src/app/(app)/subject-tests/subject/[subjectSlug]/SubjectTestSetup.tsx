"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { startSubjectTest } from "@/lib/actions/assessment";
import { Button } from "@/components/ui/Button";

export function SubjectTestSetup({
  subjectId,
  subjectName,
  availableQuestions,
}: {
  subjectId: string;
  subjectName: string;
  availableQuestions: number;
}) {
  const router = useRouter();
  const maxQuestions = Math.min(50, availableQuestions);
  const [questionCount, setQuestionCount] = useState(Math.min(20, maxQuestions));
  const [duration, setDuration] = useState(30);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function begin() {
    setLoading(true);
    setError("");

    try {
      const attemptId = await startSubjectTest({
        subjectId,
        questionCount,
        durationMinutes: duration,
      });
      router.push(`/subject-tests/${attemptId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to start this test.");
      setLoading(false);
    }
  }

  if (maxQuestions < 5) {
    return (
      <div className="rounded-2xl border border-indigo/10 bg-paper p-6">
        <p className="text-sm leading-6 text-ink/65">
          At least five valid published questions are required to start a
          subject test. There are currently {availableQuestions} published
          questions available.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-indigo/10 bg-paper p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-violet">
        Test configuration
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-indigo">
        {subjectName}
      </h2>
      <p className="mt-2 text-sm text-ink/55">
        {availableQuestions} published questions available
      </p>

      <div className="mt-7">
        <label htmlFor="question-count" className="text-sm font-semibold text-indigo">
          Number of questions
        </label>
        <select
          id="question-count"
          value={questionCount}
          onChange={(event) => setQuestionCount(Number(event.target.value))}
          className="mt-2 w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-sm text-ink"
        >
          {Array.from(
            { length: maxQuestions - 4 },
            (_, index) => index + 5,
          ).map((count) => (
            <option key={count} value={count}>
              {count} questions
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="test-duration" className="text-sm font-semibold text-indigo">
          Duration
        </label>
        <select
          id="test-duration"
          value={duration}
          onChange={(event) => setDuration(Number(event.target.value))}
          className="mt-2 w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 text-sm text-ink"
        >
          {[5, 10, 15, 20, 30, 45, 60, 90, 120].map((minutes) => (
            <option key={minutes} value={minutes}>
              {minutes} minutes
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 rounded-2xl bg-cloud-mist p-4 text-sm leading-6 text-ink/65">
        Your answers are saved as you progress. Correct answers and explanations
        will only be shown after submission.
      </div>

      {error && (
        <p className="mt-4 rounded-xl bg-alert/10 p-3 text-sm text-alert">
          {error}
        </p>
      )}

      <Button className="mt-6 w-full" size="lg" onClick={begin} disabled={loading}>
        {loading ? "Preparing your test…" : "Start subject test"}
      </Button>
    </div>
  );
}
