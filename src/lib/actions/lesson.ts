"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getLocale } from "next-intl/server";
import {
  awardXp,
  recordStreakActivity,
  updateTopicMastery,
  logDailyGoalMinutes,
  evaluateAchievements,
} from "@/lib/gamification";

export async function submitAnswer({
  questionId,
  selectedOptionId,
  timeSpentMs,
  source = "LESSON",
}: {
  questionId: string;
  selectedOptionId: string;
  timeSpentMs: number;
  source?: "LESSON" | "REVIEW" | "MOCK" | "PRACTICE" | "SUBJECT_TEST";
}) {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Not authenticated.");
  }

  const userId = session.user.id;

  const question = await prisma.question.findFirst({
    where: {
      id: questionId,
      isPublished: true,
    },
    include: {
      options: true,
    },
  });

  if (!question) {
    throw new Error("This question is unavailable.");
  }

  const selectedOption = question.options.find(
    (option) => option.id === selectedOptionId,
  );

  if (!selectedOption) {
    throw new Error("The selected option does not belong to this question.");
  }

  const isCorrect = selectedOption.isCorrect;

  const correctOption = question.options.find(
    (option) => option.isCorrect,
  );

  await prisma.questionAttempt.create({
    data: {
      userId,
      questionId,
      selectedOptionId,
      isCorrect,
      timeSpentMs,
      source,
    },
  });

  let xpAwarded = 0;

  if (isCorrect) {
    xpAwarded = await awardXp(
      userId,
      "CORRECT_ANSWER",
    );
  }

  await updateTopicMastery(
    userId,
    question.topicId,
  );

  /*
   * A real answered question is meaningful activity.
   * This means students don't have to complete an entire
   * lesson before their streak becomes active.
   */
  const streak = await recordStreakActivity(userId);

  const achievements =
    await evaluateAchievements(userId);

  const locale = await getLocale();

  const questionTranslation =
    locale === "en"
      ? null
      : await prisma.questionTranslation.findUnique({
          where: {
            questionId_locale: {
              questionId,
              locale,
            },
          },
          select: {
            explanation: true,
            status: true,
          },
        });

  const explanation =
    questionTranslation?.status === "APPROVED"
      ? questionTranslation.explanation
      : question.explanation;

  return {
    isCorrect,
    explanation,
    correctOptionId:
      correctOption?.id ?? null,
    xpAwarded,
    streak: streak.currentStreak,
    achievements,
  };
}

export async function completeLesson({
  lessonId,
  correctCount,
  totalCount,
  timeSpentSeconds,
}: {
  lessonId: string;
  correctCount: number;
  totalCount: number;
  timeSpentSeconds: number;
}) {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Not authenticated.");
  }

  const userId = session.user.id;

  const existing =
    await prisma.lessonProgress.findUnique({
      where: {
        userId_lessonId: {
          userId,
          lessonId,
        },
      },
    });

  // Content-only lessons have no assessment score.
  // Preserve an existing score when a learner reviews a completed lesson.
  const score =
    totalCount === 0
      ? (existing?.score ?? null)
      : Math.round(
          (correctCount / totalCount) * 100,
        );

  await prisma.lessonProgress.upsert({
    where: {
      userId_lessonId: {
        userId,
        lessonId,
      },
    },
    create: {
      userId,
      lessonId,
      status: "COMPLETED",
      ...(score !== null ? { score } : {}),
      completedAt: new Date(),
    },
    update: {
      status: "COMPLETED",
      ...(score !== null ? { score } : {}),
      completedAt: new Date(),
    },
  });

  /*
   * Only the first actual completion earns lesson XP.
   * Reviewing a completed lesson can still improve mastery,
   * but it doesn't farm XP.
   */
  let xpAwarded = 0;

  if (existing?.status !== "COMPLETED") {
    xpAwarded = await awardXp(
      userId,
      "LESSON_COMPLETE",
      { lessonId },
    );
  }

  const streak =
    await recordStreakActivity(userId);

  const minutes = Math.max(
    1,
    Math.round(timeSpentSeconds / 60),
  );

  const goal =
    await logDailyGoalMinutes(
      userId,
      minutes,
    );

  const achievements =
    await evaluateAchievements(userId);

  return {
    xpAwarded,
    streak: streak.currentStreak,
    goal,
    achievements,
  };
}

export async function startLesson(
  lessonId: string,
) {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Not authenticated.");
  }

  const userId = session.user.id;

  const existing =
    await prisma.lessonProgress.findUnique({
      where: {
        userId_lessonId: {
          userId,
          lessonId,
        },
      },
    });

  if (existing?.status === "COMPLETED") {
    return;
  }

  await prisma.lessonProgress.upsert({
    where: {
      userId_lessonId: {
        userId,
        lessonId,
      },
    },
    create: {
      userId,
      lessonId,
      status: "IN_PROGRESS",
      startedAt: new Date(),
    },
    update: {
      status: "IN_PROGRESS",
    },
  });
}
