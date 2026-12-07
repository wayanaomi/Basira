"use server";

import { auth } from "@/auth";
import { getLocale, getTranslations } from "next-intl/server";
import { prisma } from "@/lib/prisma";
import { isPro } from "@/lib/subscription";

type Recommendation = {
  id: string;
  type: "WEAK_TOPIC" | "WRONG_ANSWERS" | "MOCK" | "CONTINUE";
  title: string;
  description: string;
  href: string;
  actionLabel: string;
  priority: "HIGH" | "MEDIUM" | "LOW";
};

export async function getPersonalizedRecommendations() {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  const userId = session.user.id;
  const locale = await getLocale();
  const t = await getTranslations("recommendations");
  const pro = await isPro(userId);

  if (!pro) {
    return {
      isPro: false,
      recommendations: [],
      weaknesses: [],
      hasActivity: false,
    };
  }

  const [masteries, recentAttempts, mockAttempts] = await Promise.all([
    prisma.topicMastery.findMany({
      where: {
        userId,
        questionsAttempted: {
          gt: 0,
        },
      },
      include: {
        topic: {
          include: {
            translations: {
              where: { locale, status: "APPROVED" },
              take: 1,
            },
            subject: {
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
      orderBy: {
        masteryPercent: "asc",
      },
    }),

    prisma.questionAttempt.findMany({
      where: {
        userId,
      },
      include: {
        question: {
          include: {
            topic: {
              include: {
                translations: {
                  where: { locale, status: "APPROVED" },
                  take: 1,
                },
                subject: {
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
      },
      orderBy: {
        attemptedAt: "desc",
      },
      take: 20,
    }),

    prisma.mockExamAttempt.findMany({
      where: {
        userId,
        status: "SUBMITTED",
      },
      orderBy: {
        submittedAt: "desc",
      },
      take: 5,
    }),
  ]);

  const weaknesses = masteries
    .filter((item) => item.masteryPercent < 70)
    .map((item) => ({
      id: item.topicId,
      topicId: item.topicId,
      topic: item.topic.translations[0]?.name ?? item.topic.name,
      topicName: item.topic.translations[0]?.name ?? item.topic.name,
      subject: item.topic.subject.translations[0]?.name ?? item.topic.subject.name,
      subjectName: item.topic.subject.translations[0]?.name ?? item.topic.subject.name,
      subjectSlug: item.topic.subject.slug,
      topicSlug: item.topic.slug,
      masteryPercent: item.masteryPercent,
      priority: item.masteryPercent < 50 ? "HIGH" as const : "MEDIUM" as const,
      questionsAttempted: item.questionsAttempted,
      questionsCorrect: item.questionsCorrect,
      level:
        item.masteryPercent < 50
          ? ("HIGH" as const)
          : ("MEDIUM" as const),
    }));

  const recentWrongAnswers = recentAttempts.filter(
    (attempt) => !attempt.isCorrect,
  );

  const wrongTopicCounts = new Map<
    string,
    {
      topicId: string;
      topicName: string;
      subjectName: string;
      subjectSlug: string;
      topicSlug: string;
      count: number;
    }
  >();

  for (const attempt of recentWrongAnswers) {
    const topic = attempt.question.topic;

    const existing = wrongTopicCounts.get(topic.id);

    if (existing) {
      existing.count += 1;
    } else {
      wrongTopicCounts.set(topic.id, {
        topicId: topic.id,
        topicName: topic.translations[0]?.name ?? topic.name,
        subjectName: topic.subject.translations[0]?.name ?? topic.subject.name,
        subjectSlug: topic.subject.slug,
        topicSlug: topic.slug,
        count: 1,
      });
    }
  }

  const mostMissedTopic = [...wrongTopicCounts.values()].sort(
    (a, b) => b.count - a.count,
  )[0];

  const recommendations: Recommendation[] = [];

  const weakestTopic = weaknesses[0];

  if (weakestTopic) {
    recommendations.push({
      id: `weak-topic-${weakestTopic.topicId}`,
      type: "WEAK_TOPIC",
      title: t("weakTitle", { topic: weakestTopic.topicName }),
      description: t("weakDescription", { subject: weakestTopic.subjectName, percent: weakestTopic.masteryPercent }),
      href: `/learn/${weakestTopic.subjectSlug}/${weakestTopic.topicSlug}`,
      actionLabel: t("reviewTopic"),
      priority: weakestTopic.level,
    });
  }

  if (mostMissedTopic) {
    recommendations.push({
      id: `wrong-topic-${mostMissedTopic.topicId}`,
      type: "WRONG_ANSWERS",
      title: t("wrongTopicTitle", { topic: mostMissedTopic.topicName }),
      description: t("wrongTopicDescription", { count: mostMissedTopic.count }),
      href: "/wrong-answers",
      actionLabel: t("reviewMistakes"),
      priority: "HIGH",
    });
  } else if (recentWrongAnswers.length > 0) {
    recommendations.push({
      id: "wrong-answers",
      type: "WRONG_ANSWERS",
      title: t("recentMistakesTitle"),
      description: t("recentMistakesDescription", { count: recentWrongAnswers.length }),
      href: "/wrong-answers",
      actionLabel: t("openWrongAnswers"),
      priority: "MEDIUM",
    });
  }

  if (mockAttempts.length === 0) {
    recommendations.push({
      id: "first-mock",
      type: "MOCK",
      title: t("firstMockTitle"),
      description: t("firstMockDescription"),
      href: "/mock",
      actionLabel: t("takeMock"),
      priority: "MEDIUM",
    });
  } else if (weakestTopic && mockAttempts.length >= 1) {
    recommendations.push({
      id: "next-mock",
      type: "MOCK",
      title: t("nextMockTitle"),
      description: t("nextMockDescription"),
      href: "/mock",
      actionLabel: t("anotherMock"),
      priority: "LOW",
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      id: "continue",
      type: "CONTINUE",
      title: t("continueTitle"),
      description: t("continueDescription"),
      href: "/learn",
      actionLabel: t("continueAction"),
      priority: "LOW",
    });
  }

  return {
    isPro: true,
    hasActivity:
      masteries.length > 0 ||
      recentAttempts.length > 0 ||
      mockAttempts.length > 0,
    recommendations: recommendations.slice(0, 3),
    weaknesses: weaknesses.slice(0, 8),
  };
}