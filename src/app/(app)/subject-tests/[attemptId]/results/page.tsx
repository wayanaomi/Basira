import { notFound } from "next/navigation";
import { getSubjectTestResult } from "@/lib/actions/assessment";

export default async function SubjectTestResultsPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;

  let result;

  try {
    result = await getSubjectTestResult(attemptId);
  } catch {
    notFound();
  }

  const correct = result.questions.filter(
    (question) =>
      question.selectedOptionId !== null && question.isCorrect,
  ).length;

  const incorrect = result.questions.filter(
    (question) =>
      question.selectedOptionId !== null && !question.isCorrect,
  ).length;

  const unanswered = result.questions.filter(
    (question) => question.selectedOptionId === null,
  ).length;

  const minutes = Math.floor(result.timeSpentSeconds / 60);
  const seconds = result.timeSpentSeconds % 60;

  return (
    <main className="min-h-screen bg-cloud-mist px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-4xl">

        <header className="mb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-indigo/50">
            Subject test completed
          </p>

          <h1 className="mt-2 font-display text-3xl font-semibold text-indigo sm:text-4xl">
            {result.subjectName}
          </h1>

          <p className="mt-2 text-sm text-ink/55">
            Your submitted assessment and performance review.
          </p>
        </header>

        <section className="rounded-3xl border border-indigo/10 bg-paper p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo/50">
                Overall score
              </p>

              <p className="mt-2 font-mono text-5xl font-bold text-indigo sm:text-6xl">
                {result.score}%
              </p>

              <p className="mt-2 text-sm text-ink/55">
                {correct} of {result.totalQuestions} questions correct
              </p>
            </div>

            <div className="rounded-2xl bg-cloud-mist px-5 py-4">
              <p className="text-xs uppercase tracking-widest text-ink/45">
                Time spent
              </p>
              <p className="mt-1 font-mono text-xl font-semibold text-indigo">
                {minutes}m {seconds.toString().padStart(2, "0")}s
              </p>
            </div>
          </div>

          <div className="mt-7 h-3 overflow-hidden rounded-full bg-ink/10">
            <div
              className="h-full rounded-full bg-sage transition-all"
              style={{ width: `${result.score}%` }}
            />
          </div>
        </section>

        <section className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-indigo/10 bg-paper p-5">
            <p className="text-xs uppercase tracking-wide text-ink/45">
              Correct
            </p>
            <p className="mt-2 font-mono text-3xl font-semibold text-sage">
              {correct}
            </p>
          </div>

          <div className="rounded-2xl border border-indigo/10 bg-paper p-5">
            <p className="text-xs uppercase tracking-wide text-ink/45">
              Incorrect
            </p>
            <p className="mt-2 font-mono text-3xl font-semibold text-alert">
              {incorrect}
            </p>
          </div>

          <div className="rounded-2xl border border-indigo/10 bg-paper p-5">
            <p className="text-xs uppercase tracking-wide text-ink/45">
              Unanswered
            </p>
            <p className="mt-2 font-mono text-3xl font-semibold text-ember">
              {unanswered}
            </p>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-5">
            <p className="font-mono text-xs uppercase tracking-widest text-indigo/45">
              Assessment review
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-indigo">
              Review your answers
            </h2>
            <p className="mt-2 text-sm text-ink/55">
              Compare your answers with the correct answers and read the explanations.
            </p>
          </div>

          <div className="space-y-5">
            {result.questions.map((question, index) => {
              const isUnanswered = question.selectedOptionId === null;

              return (
                <article
                  key={question.id}
                  className="rounded-2xl border border-indigo/10 bg-paper p-5 shadow-sm sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-widest text-indigo/45">
                      Question {index + 1}
                    </p>

                    <span
                      className={
                        isUnanswered
                          ? "rounded-full bg-ember/10 px-3 py-1 text-xs font-semibold text-ember"
                          : question.isCorrect
                            ? "rounded-full bg-sage/10 px-3 py-1 text-xs font-semibold text-sage"
                            : "rounded-full bg-alert/10 px-3 py-1 text-xs font-semibold text-alert"
                      }
                    >
                      {isUnanswered
                        ? "Unanswered"
                        : question.isCorrect
                          ? "Correct"
                          : "Incorrect"}
                    </span>
                  </div>

                  <p className="mt-4 font-semibold leading-7 text-ink">
                    {question.prompt}
                  </p>

                  <div className="mt-5 space-y-3">
                    {question.options.map((option) => {
                      const isSelected =
                        option.id === question.selectedOptionId;

                      const isCorrectOption =
                        option.id === question.correctOptionId;

                      return (
                        <div
                          key={option.id}
                          className={`rounded-xl border p-4 text-sm ${
                            isCorrectOption
                              ? "border-sage bg-sage/10 text-ink"
                              : isSelected
                                ? "border-alert bg-alert/10 text-ink"
                                : "border-ink/10 text-ink/70"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span>{option.text}</span>

                            <span className="text-xs font-semibold">
                              {isCorrectOption
                                ? "Correct answer"
                                : isSelected
                                  ? "Your answer"
                                  : ""}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {question.explanation && (
                    <div className="mt-5 rounded-xl bg-cloud-mist p-4">
                      <p className="text-xs font-semibold uppercase tracking-widest text-indigo/55">
                        Explanation
                      </p>
                      <p className="mt-2 text-sm leading-7 text-ink/75">
                        {question.explanation}
                      </p>
                    </div>
                  )}

                  <p className="mt-4 text-xs text-ink/45">
                    Topic: {question.topicName}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

      </div>
    </main>
  );
}
