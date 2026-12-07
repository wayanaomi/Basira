import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";

import { prisma } from "@/lib/prisma";
import { startLesson } from "@/lib/actions/lesson";
import { LessonPlayer } from "@/components/learning/LessonPlayer";

export default async function LessonPage({ params }: PageProps<"/lesson/[lessonId]">) {
  const { lessonId } = await params;
  const locale = await getLocale();

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: {
      translations: {
        where: { locale, status: "APPROVED" },
        take: 1,
      },
      topic: { include: { subject: true } },
      questions: {
        where: { isPublished: true },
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
  });

  if (!lesson) notFound();

  await startLesson(lessonId);

  const translatedContent = lesson.translations[0]?.content;
  const content = JSON.parse(
    translatedContent ?? lesson.content,
  ) as { type: string; text: string }[];

  return (
    <LessonPlayer
      lessonId={lesson.id}
      lessonTitle={lesson.translations[0]?.title ?? lesson.title}
      subjectSlug={lesson.topic.subject.slug}
      topicSlug={lesson.topic.slug}
      content={content}
      questions={lesson.questions.map((question) => ({
        id: question.id,
        prompt: question.translations[0]?.prompt ?? question.prompt,
        options: question.options.map((option) => ({
          id: option.id,
          text: option.translations[0]?.text ?? option.text,
        })),
      }))}
    />
  );
}
