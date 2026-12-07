"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getLocale } from "next-intl/server";
import {
  awardXp,
  recordStreakActivity,
  updateTopicMastery,
  evaluateAchievements,
} from "@/lib/gamification";

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

async function requireUserId() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Not authenticated.");
  return session.user.id;
}

async function requireSelectedSubject(userId: string, subjectId: string) {
  const profile = await prisma.studentProfile.findUnique({
    where: { userId },
    select: {
      id: true,
      subjects: {
        where: { subjectId },
        select: { subjectId: true },
      },
    },
  });

  if (!profile || profile.subjects.length === 0) {
    throw new Error("This subject is not in your selected study subjects.");
  }
}

export async function getAssessmentSubjects() {
  const userId = await requireUserId();

  const profile = await prisma.studentProfile.findUnique({
    where: { userId },
    include: {
      subjects: {
        orderBy: { subject: { order: "asc" } },
        include: {
          subject: {
            include: {
              _count: {
                select: {
                  topics: true,
                },
              },
            },
          },
        },
      },
    },
  });

  if (!profile) throw new Error("Complete onboarding first.");

  const subjects = await Promise.all(
    profile.subjects.map(async ({ subject }) => {
      const questionCount = await prisma.question.count({
        where: {
          isPublished: true,
          type: "MULTIPLE_CHOICE",
          topic: { subjectId: subject.id },
          options: { some: { isCorrect: true } },
        },
      });

      return {
        id: subject.id,
        slug: subject.slug,
        name: subject.name,
        description: subject.description,
        topicCount: subject._count.topics,
        questionCount,
      };
    }),
  );

  return subjects;
}

export async function getPracticeQuestions(subjectId: string, topicId?: string) {
  const userId = await requireUserId();
  await requireSelectedSubject(userId, subjectId);

  if (topicId) {
    const topic = await prisma.topic.findFirst({
      where: { id: topicId, subjectId },
      select: { id: true },
    });
    if (!topic) throw new Error("Topic not found in this subject.");
  }

  const locale = await getLocale();

  const questions = await prisma.question.findMany({
    where: {
      isPublished: true,
      type: "MULTIPLE_CHOICE",
      topic: {
        subjectId,
        ...(topicId ? { id: topicId } : {}),
      },
      options: { some: { isCorrect: true } },
    },
    take: 100,
    orderBy: { createdAt: "desc" },
    include: {
      translations: {
        where: { locale, status: "APPROVED" },
        take: 1,
      },
      options: {
        orderBy: { order: "asc" },
        include: {
          translations: {
            where: { locale, status: "APPROVED" },
            take: 1,
          },
        },
      },
    },
  });

  const usable = shuffle(
    questions.filter(
      (q) =>
        q.options.length >= 2 &&
        q.options.some((option) => option.isCorrect),
    ),
  );

  return usable.slice(0, 20).map((q) => ({
    id: q.id,
    prompt: q.translations[0]?.prompt ?? q.prompt,
    passageText: q.translations[0]?.passageText ?? q.passageText,
    options: q.options.map((option) => ({
      id: option.id,
      text: option.translations[0]?.text ?? option.text,
    })),
    topicId: q.topicId,
  }));
}

export async function submitPracticeAnswer(input: {
  questionId: string;
  selectedOptionId: string;
  timeSpentMs: number;
}) {
  const userId = await requireUserId();

  const question = await prisma.question.findFirst({
    where: {
      id: input.questionId,
      isPublished: true,
      type: "MULTIPLE_CHOICE",
    },
    select: {
      id: true,
      topic: {
        select: {
          subjectId: true,
        },
      },
    },
  });

  if (!question) throw new Error("Question unavailable.");

  await requireSelectedSubject(userId, question.topic.subjectId);

  const { submitAnswer } = await import("@/lib/actions/lesson");

  return submitAnswer({
    questionId: input.questionId,
    selectedOptionId: input.selectedOptionId,
    timeSpentMs: Math.max(0, Math.min(input.timeSpentMs, 600000)),
    source: "PRACTICE",
  });
}

export async function startSubjectTest(input: {
  subjectId: string;
  questionCount: number;
  durationMinutes: number;
}) {
  const userId = await requireUserId();
  await requireSelectedSubject(userId, input.subjectId);

  const questionCount = Math.max(5, Math.min(50, Math.floor(input.questionCount)));
  const durationMinutes = Math.max(5, Math.min(120, Math.floor(input.durationMinutes)));

  const candidates = await prisma.question.findMany({
    where: {
      isPublished: true,
      type: "MULTIPLE_CHOICE",
      topic: { subjectId: input.subjectId },
      options: { some: { isCorrect: true } },
    },
    select: {
      id: true,
      options: {
        select: { id: true, isCorrect: true },
      },
    },
  });

  const usable = shuffle(
    candidates.filter(
      (question) =>
        question.options.length >= 2 &&
        question.options.some((option) => option.isCorrect),
    ),
  );

  if (usable.length < questionCount) {
    throw new Error(
      `Only ${usable.length} valid published questions are available for this subject. Choose a smaller test or use Practice.`,
    );
  }

  const selected = usable.slice(0, questionCount);

  const attempt = await prisma.subjectTestAttempt.create({
    data: {
      userId,
      subjectId: input.subjectId,
      durationMinutes,
      totalQuestions: selected.length,
      questions: {
        create: selected.map((question, index) => ({
          questionId: question.id,
          order: index,
        })),
      },
    },
    select: { id: true },
  });

  return attempt.id;
}

export async function getSubjectTestAttempt(attemptId: string) {
  const userId = await requireUserId();
  const locale = await getLocale();

  const attempt = await prisma.subjectTestAttempt.findFirst({
    where: { id: attemptId, userId },
    include: {
      subject: {
        include: {
          translations: {
            where: { locale, status: "APPROVED" },
            take: 1,
          },
        },
      },
      questions: {
        orderBy: { order: "asc" },
        include: {
          question: {
            include: {
              translations: {
                where: { locale, status: "APPROVED" },
                take: 1,
              },
              options: {
                orderBy: { order: "asc" },
                include: {
                  translations: {
                    where: { locale, status: "APPROVED" },
                    take: 1,
                  },
                },
              },
            },
          },
        },
      },
      answers: true,
    },
  });

  if (!attempt) throw new Error("Subject test not found.");

  if (attempt.status !== "IN_PROGRESS") {
    throw new Error("This test has already been submitted.");
  }

  const expiresAt =
    attempt.startedAt.getTime() + attempt.durationMinutes * 60_000;
  const remainingSeconds = Math.max(
    0,
    Math.floor((expiresAt - Date.now()) / 1000),
  );

  return {
    id: attempt.id,
    subjectName:
      attempt.subject.translations[0]?.name ?? attempt.subject.name,
    durationMinutes: attempt.durationMinutes,
    remainingSeconds,
    questions: attempt.questions.map(({ question }) => ({
      id: question.id,
      prompt: question.translations[0]?.prompt ?? question.prompt,
      passageText:
        question.translations[0]?.passageText ?? question.passageText,
      options: question.options.map((option) => ({
        id: option.id,
        text: option.translations[0]?.text ?? option.text,
      })),
      selectedOptionId:
        attempt.answers.find((answer) => answer.questionId === question.id)
          ?.selectedOptionId ?? null,
    })),
  };
}

export async function saveSubjectTestAnswer(input: {
  attemptId: string;
  questionId: string;
  selectedOptionId: string | null;
}) {
  const userId = await requireUserId();

  const attempt = await prisma.subjectTestAttempt.findFirst({
    where: {
      id: input.attemptId,
      userId,
      status: "IN_PROGRESS",
    },
    include: {
      questions: {
        where: { questionId: input.questionId },
        select: { questionId: true },
      },
    },
  });

  if (!attempt || attempt.questions.length === 0) {
    throw new Error("This question does not belong to your active test.");
  }

  const expiresAt =
    attempt.startedAt.getTime() + attempt.durationMinutes * 60_000;

  if (Date.now() >= expiresAt) {
    throw new Error("Time is up. Submit your test to see your result.");
  }

  if (input.selectedOptionId !== null) {
    const option = await prisma.questionOption.findFirst({
      where: {
        id: input.selectedOptionId,
        questionId: input.questionId,
      },
      select: { id: true },
    });

    if (!option) throw new Error("Invalid answer option.");
  }

  if (input.selectedOptionId === null) {
    await prisma.subjectTestAnswer.deleteMany({
      where: {
        attemptId: attempt.id,
        questionId: input.questionId,
      },
    });
    return { saved: true };
  }

  await prisma.subjectTestAnswer.upsert({
    where: {
      attemptId_questionId: {
        attemptId: attempt.id,
        questionId: input.questionId,
      },
    },
    create: {
      attemptId: attempt.id,
      questionId: input.questionId,
      selectedOptionId: input.selectedOptionId,
    },
    update: {
      selectedOptionId: input.selectedOptionId,
    },
  });

  return { saved: true };
}

export async function checkSubjectTestAnswer(input: {
  attemptId: string;
  questionId: string;
}) {
  const userId = await requireUserId();

  const attempt = await prisma.subjectTestAttempt.findFirst({
    where: {
      id: input.attemptId,
      userId,
      status: "IN_PROGRESS",
    },
    select: {
      id: true,
      startedAt: true,
      durationMinutes: true,
      questions: {
        where: { questionId: input.questionId },
        select: {
          question: {
            select: {
              options: {
                where: { isCorrect: true },
                select: { id: true },
              },
            },
          },
        },
      },
    },
  });

  if (!attempt || attempt.questions.length === 0) {
    throw new Error("This question does not belong to your active test.");
  }

  const expiresAt =
    attempt.startedAt.getTime() + attempt.durationMinutes * 60_000;

  if (Date.now() >= expiresAt) {
    throw new Error("Time is up. Submit your test to see your result.");
  }

  const answer = await prisma.subjectTestAnswer.findUnique({
    where: {
      attemptId_questionId: {
        attemptId: attempt.id,
        questionId: input.questionId,
      },
    },
    select: { selectedOptionId: true },
  });

  if (!answer?.selectedOptionId) {
    throw new Error("Select an answer before checking it.");
  }

  const correctOptionId =
    attempt.questions[0].question.options[0]?.id ?? null;

  if (!correctOptionId) {
    throw new Error("The correct answer is unavailable.");
  }

  return {
    isCorrect: answer.selectedOptionId === correctOptionId,
    correctOptionId,
  };
}

export async function submitSubjectTest(attemptId: string) {
  const userId = await requireUserId();

  const existing = await prisma.subjectTestAttempt.findFirst({
    where: { id: attemptId, userId },
    select: { id: true, status: true, score: true },
  });

  if (!existing) throw new Error("Subject test not found.");

  if (existing.status === "SUBMITTED") {
    return { attemptId, score: existing.score ?? 0 };
  }

  const result = await prisma.$transaction(async (tx) => {
    // Claim the attempt atomically so concurrent submissions cannot score it twice.
    const claim = await tx.subjectTestAttempt.updateMany({
      where: {
        id: attemptId,
        userId,
        status: "IN_PROGRESS",
      },
      data: { status: "SUBMITTING" },
    });

    if (claim.count === 0) {
      const latest = await tx.subjectTestAttempt.findFirst({
        where: { id: attemptId, userId },
        select: {
          score: true,
          totalQuestions: true,
          answers: {
            where: { isCorrect: true },
            select: { id: true },
          },
        },
      });

      return {
        alreadySubmitted: true,
        correctCount: latest?.answers.length ?? 0,
        totalQuestions: latest?.totalQuestions ?? 0,
        score: latest?.score ?? 0,
        answeredRecords: [],
        timeSpentSeconds: 0,
      };
    }

    const attempt = await tx.subjectTestAttempt.findFirst({
      where: {
        id: attemptId,
        userId,
        status: "SUBMITTING",
      },
      include: {
        questions: {
          include: {
            question: {
              select: {
                id: true,
                topicId: true,
                options: {
                  select: { id: true, isCorrect: true },
                },
              },
            },
          },
        },
        answers: true,
      },
    });

    if (!attempt) throw new Error("This test is no longer active.");

    const answerByQuestion = new Map(
      attempt.answers.map((answer) => [answer.questionId, answer]),
    );

    let correctCount = 0;
    const answeredRecords: {
      questionId: string;
      topicId: string;
      selectedOptionId: string;
      isCorrect: boolean;
    }[] = [];

    for (const entry of attempt.questions) {
      const answer = answerByQuestion.get(entry.questionId);
      if (!answer?.selectedOptionId) continue;

      const correct = entry.question.options.some(
        (option) =>
          option.id === answer.selectedOptionId && option.isCorrect,
      );

      if (correct) correctCount++;

      answeredRecords.push({
        questionId: entry.questionId,
        topicId: entry.question.topicId,
        selectedOptionId: answer.selectedOptionId,
        isCorrect: correct,
      });

      await tx.subjectTestAnswer.update({
        where: { id: answer.id },
        data: { isCorrect: correct },
      });
    }

    const totalQuestions = attempt.questions.length;
    const score = totalQuestions
      ? Math.round((correctCount / totalQuestions) * 100)
      : 0;

    const elapsed = Math.max(
      0,
      Math.min(
        Math.floor((Date.now() - attempt.startedAt.getTime()) / 1000),
        attempt.durationMinutes * 60,
      ),
    );

    await tx.subjectTestAttempt.update({
      where: { id: attempt.id },
      data: {
        status: "SUBMITTED",
        submittedAt: new Date(),
        score,
        totalQuestions,
        timeSpentSeconds: elapsed,
      },
    });

    for (const answer of answeredRecords) {
      await tx.questionAttempt.create({
        data: {
          userId,
          questionId: answer.questionId,
          selectedOptionId: answer.selectedOptionId,
          isCorrect: answer.isCorrect,
          timeSpentMs: null,
          source: "SUBJECT_TEST",
        },
      });
    }

    return {
      alreadySubmitted: false,
      correctCount,
      totalQuestions,
      score,
      answeredRecords,
      timeSpentSeconds: elapsed,
    };
  });

  if (result.alreadySubmitted) {
    return {
      attemptId,
      score: result.score,
      correctCount: result.correctCount,
      totalQuestions: result.totalQuestions,
    };
  }

  const topicIds = [...new Set(result.answeredRecords.map((a) => a.topicId))];

  for (const topicId of topicIds) {
    await updateTopicMastery(userId, topicId);
  }

  if (result.correctCount > 0) {
    await awardXp(userId, "CORRECT_ANSWER", {
      subjectTestAttemptId: attemptId,
      correctCount: result.correctCount,
    });
  }

  await recordStreakActivity(userId);
  await evaluateAchievements(userId);

  return {
    attemptId,
    score: result.score,
    correctCount: result.correctCount,
    totalQuestions: result.totalQuestions,
  };
}

export async function getSubjectTestResult(attemptId: string) {
  const userId = await requireUserId();
  const locale = await getLocale();

  const attempt = await prisma.subjectTestAttempt.findFirst({
    where: {
      id: attemptId,
      userId,
      status: "SUBMITTED",
    },
    include: {
      subject: {
        include: {
          translations: {
            where: { locale, status: "APPROVED" },
            take: 1,
          },
        },
      },
      questions: {
        orderBy: { order: "asc" },
        include: {
          question: {
            include: {
              translations: {
                where: { locale, status: "APPROVED" },
                take: 1,
              },
              topic: {
                include: {
                  translations: {
                    where: { locale, status: "APPROVED" },
                    take: 1,
                  },
                },
              },
              options: {
                orderBy: { order: "asc" },
                include: {
                  translations: {
                    where: { locale, status: "APPROVED" },
                    take: 1,
                  },
                },
              },
            },
          },
        },
      },
      answers: true,
    },
  });

  if (!attempt) throw new Error("Submitted result not found.");

  return {
    id: attempt.id,
    subjectName:
      attempt.subject.translations[0]?.name ?? attempt.subject.name,
    score: attempt.score ?? 0,
    totalQuestions: attempt.totalQuestions,
    timeSpentSeconds: attempt.timeSpentSeconds,
    questions: attempt.questions.map(({ question }) => {
      const answer = attempt.answers.find(
        (item) => item.questionId === question.id,
      );
      const correctOption = question.options.find((o) => o.isCorrect);

      return {
        id: question.id,
        prompt: question.translations[0]?.prompt ?? question.prompt,
        explanation:
          question.translations[0]?.status === "APPROVED"
            ? question.translations[0].explanation
            : question.explanation,
        topicName:
          question.topic.translations[0]?.name ?? question.topic.name,
        selectedOptionId: answer?.selectedOptionId ?? null,
        isCorrect: answer?.isCorrect ?? false,
        correctOptionId: correctOption?.id ?? null,
        options: question.options.map((option) => ({
          id: option.id,
          text: option.translations[0]?.text ?? option.text,
        })),
      };
    }),
  };
}
