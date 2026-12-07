import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getAssessmentSubjects } from "@/lib/actions/assessment";

export default async function AssessmentsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const subjects = await getAssessmentSubjects();
  const available = subjects.filter((subject) => subject.questionCount > 0);

  return (
    <main className="mx-auto max-w-5xl px-5 py-8 pb-28 sm:px-8">
      <header className="mb-8">
        <p className="font-mono-basira text-xs font-semibold uppercase tracking-[0.18em] text-violet">
          Your learning progress
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-indigo sm:text-4xl">
          Assessment Centre
        </h1>
      </header>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="rounded-3xl border border-indigo/10 bg-paper p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-violet">
            Immediate feedback
          </p>
          <h2 className="mt-3 font-display text-xl font-semibold text-indigo">
            Subject Practice
          </h2>
          <p className="mt-2 min-h-16 text-sm leading-6 text-ink/60">
            Practise published questions by subject and topic. See explanations
            and correct answers as you go.
          </p>
          <Link
            href="#subjects"
            className="mt-5 inline-flex rounded-full bg-indigo px-5 py-3 text-sm font-semibold text-white"
          >
            Choose a subject
          </Link>
        </article>

        <article className="rounded-3xl border border-indigo/10 bg-paper p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-violet">
            Timed assessment
          </p>
          <h2 className="mt-3 font-display text-xl font-semibold text-indigo">
            Subject Tests
          </h2>
          <p className="mt-2 min-h-16 text-sm leading-6 text-ink/60">
            Take a timed test in one subject. Your answers and score are
            revealed after submission.
          </p>
          <Link
            href="#subjects"
            className="mt-5 inline-flex rounded-full bg-indigo px-5 py-3 text-sm font-semibold text-white"
          >
            Choose a subject
          </Link>
        </article>

        <article className="rounded-3xl border border-indigo/10 bg-paper p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-violet">
            Exam simulation
          </p>
          <h2 className="mt-3 font-display text-xl font-semibold text-indigo">
            Full Mock Exams
          </h2>
          <p className="mt-2 min-h-16 text-sm leading-6 text-ink/60">
            Open the existing full mock exam experience where it is supported
            for your exam track.
          </p>
          <Link
            href="/mock"
            className="mt-5 inline-flex rounded-full border border-indigo/20 px-5 py-3 text-sm font-semibold text-indigo"
          >
            View mock exams
          </Link>
        </article>
      </section>

      <section id="subjects" className="mt-12">
        <div className="mb-5">
          <h2 className="font-display text-2xl font-semibold text-indigo">
            Your subjects
          </h2>
          <p className="mt-1 text-sm text-ink/55">
            Availability is based on published questions, not placeholder
            content.
          </p>
        </div>

        {subjects.length === 0 ? (
          <div className="rounded-2xl border border-indigo/10 bg-paper p-6 text-sm text-ink/60">
            No subjects are linked to your profile yet. Complete onboarding to
            select your subjects.
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {subjects.map((subject) => (
              <article
                key={subject.id}
                className="rounded-2xl border border-indigo/10 bg-paper p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-indigo">{subject.name}</h3>
                    <p className="mt-1 text-xs text-ink/50">
                      {subject.topicCount} topics · {subject.questionCount} published questions
                    </p>
                  </div>
                  {subject.questionCount > 0 ? (
                    <span className="rounded-full bg-sage/10 px-3 py-1 text-xs font-semibold text-sage">
                      Available
                    </span>
                  ) : (
                    <span className="rounded-full bg-ink/5 px-3 py-1 text-xs font-semibold text-ink/45">
                      Coming later
                    </span>
                  )}
                </div>

                {subject.questionCount > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Link
                      href={`/practice/${subject.slug}`}
                      className="rounded-full bg-indigo px-4 py-2.5 text-xs font-semibold text-white"
                    >
                      Practise
                    </Link>
                    <Link
                      href={`/subject-tests/${subject.slug}`}
                      className="rounded-full border border-indigo/20 px-4 py-2.5 text-xs font-semibold text-indigo"
                    >
                      Take a test
                    </Link>
                  </div>
                ) : (
                  <p className="mt-4 text-xs leading-5 text-ink/45">
                    There are no published multiple-choice questions for this
                    subject yet.
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
