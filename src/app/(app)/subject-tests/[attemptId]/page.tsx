import { notFound, redirect } from "next/navigation";
import { getSubjectTestAttempt, submitSubjectTest } from "@/lib/actions/assessment";
import { SubjectTestPlayer } from "./SubjectTestPlayer";

export default async function SubjectTestAttemptPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;

  try {
    const attempt = await getSubjectTestAttempt(attemptId);

    if (attempt.remainingSeconds <= 0) {
      await submitSubjectTest(attemptId);
      redirect(`/subject-tests/${attemptId}/results`);
    }

    return (
      <SubjectTestPlayer
        attemptId={attempt.id}
        subjectName={attempt.subjectName}
        remainingSeconds={attempt.remainingSeconds}
        questions={attempt.questions}
      />
    );
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "digest" in error &&
      typeof error.digest === "string" &&
      error.digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }
    notFound();
  }
}
