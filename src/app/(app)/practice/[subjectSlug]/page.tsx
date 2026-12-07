import { notFound } from "next/navigation";
import { getAssessmentSubjects } from "@/lib/actions/assessment";
import { PracticePlayer } from "./PracticePlayer";

export default async function SubjectPracticePage({
  params,
}: {
  params: Promise<{ subjectSlug: string }>;
}) {
  const { subjectSlug } = await params;
  const subjects = await getAssessmentSubjects();
  const subject = subjects.find((item) => item.slug === subjectSlug);

  if (!subject) notFound();

  return (
    <main className="mx-auto max-w-3xl px-5 py-8 pb-28 sm:px-8">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-violet">
          Assessment Centre / Subject Practice
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-indigo">
          {subject.name}
        </h1>
        <p className="mt-3 text-xs text-ink/45">
          {subject.questionCount} published questions available
        </p>
      </header>

      <PracticePlayer
        subjectId={subject.id}
        subjectName={subject.name}
      />
    </main>
  );
}
