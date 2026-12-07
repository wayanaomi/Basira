import { notFound } from "next/navigation";
import { getAssessmentSubjects } from "@/lib/actions/assessment";
import { SubjectTestSetup } from "./SubjectTestSetup";

export default async function SubjectTestSetupPage({
  params,
}: {
  params: Promise<{ subjectSlug: string }>;
}) {
  const { subjectSlug } = await params;
  const subjects = await getAssessmentSubjects();
  const subject = subjects.find((item) => item.slug === subjectSlug);

  if (!subject) notFound();

  return (
    <main className="mx-auto max-w-2xl px-5 py-8 pb-28 sm:px-8">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-violet">
          Assessment Centre / Subject Tests
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-indigo">
          Set up your test
        </h1>
        <p className="mt-2 text-sm leading-7 text-ink/60">
          Choose your test length and duration. Your test will use published
          questions from your selected subject.
        </p>
      </header>

      <SubjectTestSetup
        subjectId={subject.id}
        subjectName={subject.name}
        availableQuestions={subject.questionCount}
      />
    </main>
  );
}
