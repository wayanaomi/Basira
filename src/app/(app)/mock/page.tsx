import Link from "next/link";
import { redirect } from "next/navigation";
import { createPersonalizedUtmeMock, getStudentUtmeSubjects } from "@/lib/actions/mock";
import { auth } from "@/auth";
import { isPro } from "@/lib/subscription";

export default async function MockPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  let data: Awaited<ReturnType<typeof getStudentUtmeSubjects>> | null = null;
  let availabilityMessage: string | null = null;

  try {
    data = await getStudentUtmeSubjects();
  } catch (error) {
    const message = error instanceof Error ? error.message : "";

    if (message.includes("currently for UTME students")) {
      availabilityMessage =
        "The personalized mock generator currently supports UTME students only. Rwanda O-Level mock exams are not available yet.";
    } else if (
      message.includes("Use of English") ||
      message.includes("exactly four subjects") ||
      message.includes("combination")
    ) {
      availabilityMessage = message;
    } else {
      availabilityMessage =
        "We couldn't load your mock setup. Please try again later.";
      console.error("[MockPage] Could not load mock setup:", error);
    }
  }

  const subjects = data?.subjects ?? [];
  const pro = data ? await isPro(session.user.id) : false;

  async function startMock() {
    "use server";

    const mock = await createPersonalizedUtmeMock();

    redirect(`/mock/${mock.id}`);
  }

  return (
    <main className="min-h-screen bg-cloud-mist px-5 py-10 text-ink">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="font-mono-basira text-xs font-semibold uppercase tracking-[0.2em] text-violet">
            UTME Practice
          </p>

          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-indigo">
            Your mock follows your subjects.
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-ink/60">
            Basira uses the subjects you selected during onboarding.
            There is no fixed science mock or fixed arts mock.
          </p>
        </div>

        {availabilityMessage ? (
          <section className="rounded-3xl border border-indigo/10 bg-paper p-8 shadow-sm">
            <h2 className="font-display text-2xl font-bold text-indigo">
              Mock exams aren&apos;t available for this exam yet
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/65">
              {availabilityMessage}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/65">
              You can continue learning through your available lessons and practice questions.
            </p>
            <Link
              href="/dashboard"
              className="mt-6 inline-flex rounded-2xl bg-indigo px-6 py-3 text-sm font-semibold text-white"
            >
              Return to dashboard
            </Link>
          </section>
        ) : (
          <section className="rounded-3xl border border-indigo/10 bg-paper p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-ink">
                Your UTME combination
              </p>

              <p className="mt-1 text-sm text-ink/50">
                Use of English + three other subjects
              </p>
            </div>

            <Link
              href="/onboarding"
              className="text-sm font-semibold text-indigo underline underline-offset-4"
            >
              Change subjects
            </Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {subjects.map((subject) => (
              <div
                key={subject.id}
                className="rounded-2xl border border-indigo/10 bg-cloud-mist px-4 py-4"
              >
                <p className="font-semibold text-indigo">
                  {subject.name}
                </p>

                <p className="mt-1 text-xs text-ink/50">

                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-gold/30 bg-gold/10 p-5">
            <p className="font-semibold text-indigo">
               Practice Mock
            </p>

            <p className="mt-2 text-sm leading-6 text-ink/60">
              20 questions · 20 minutes · randomized questions

            </p>
          </div>

          {pro ? (
            <form action={startMock} className="mt-6">
              <button
                type="submit"
                className="w-full rounded-2xl bg-indigo px-6 py-4 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Start mock
              </button>
            </form>
          ) : (
            <div className="mt-6 rounded-2xl border border-indigo/10 bg-cloud-mist p-6">
              <p className="font-display text-xl font-semibold text-indigo">
                Personalized mocks are part of Basira Pro.
              </p>

              <p className="mt-2 text-sm leading-6 text-ink/60">
                Get randomized practice built around your exact UTME subject
                combination, with subject-specific scoring and detailed
                performance results.
              </p>

              <Link
                href="/upgrade"
                className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-indigo px-6 py-4 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Upgrade to Pro
              </Link>
            </div>
          )}
          </section>
        )}
      </div>
    </main>
  );
}
