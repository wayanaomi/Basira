const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const exam = await prisma.exam.upsert({
    where: { slug: "rwanda-o-level" },
    create: {
      slug: "rwanda-o-level",
      name: "Rwanda Ordinary Level National Examination",
      shortName: "Rwanda O-Level",
      description:
        "Rwanda's NESA-administered Ordinary Level national examination at the end of Senior 3 (S3).",
      isActive: true,
      order: 3,
    },
    update: {
      name: "Rwanda Ordinary Level National Examination",
      shortName: "Rwanda O-Level",
      description:
        "Rwanda's NESA-administered Ordinary Level national examination at the end of Senior 3 (S3).",
      isActive: true,
      order: 3,
    },
  });

  const subjects = [
    {
      slug: "mathematics",
      name: "Mathematics",
      description: "Rwanda O-Level examination subject.",
      order: 0,
    },
    {
      slug: "biology",
      name: "Biology",
      description: "Rwanda O-Level examination subject.",
      order: 1,
    },
    {
      slug: "chemistry",
      name: "Chemistry",
      description: "Rwanda O-Level examination subject.",
      order: 2,
    },
    {
      slug: "physics",
      name: "Physics",
      description: "Rwanda O-Level examination subject.",
      order: 3,
    },
    {
      slug: "geography",
      name: "Geography",
      description: "Rwanda O-Level examination subject.",
      order: 4,
    },
    {
      slug: "history",
      name: "History",
      description: "Rwanda O-Level examination subject.",
      order: 5,
    },
    {
      slug: "kinyarwanda",
      name: "Kinyarwanda",
      description: "Rwanda O-Level examination subject.",
      order: 6,
    },
    {
      slug: "english",
      name: "English",
      description: "Rwanda O-Level examination subject.",
      order: 7,
    },
    {
      slug: "entrepreneurship",
      name: "Entrepreneurship",
      description: "Rwanda O-Level examination subject.",
      order: 8,
    },
  ];

  for (const subject of subjects) {
    await prisma.subject.upsert({
      where: {
        examId_slug: {
          examId: exam.id,
          slug: subject.slug,
        },
      },
      create: {
        examId: exam.id,
        ...subject,
        kind: "SUBJECT",
      },
      update: {
        name: subject.name,
        description: subject.description,
        order: subject.order,
      },
    });
  }

  const saved = await prisma.exam.findUnique({
    where: { id: exam.id },
    include: {
      subjects: { orderBy: { order: "asc" } },
    },
  });

  console.log("\nRwanda O-Level database setup complete.");
  console.log(`Exam: ${saved.name}`);
  console.log(`Slug: ${saved.slug}`);
  console.log(`Active: ${saved.isActive}`);
  console.log(`Subjects: ${saved.subjects.length}`);

  for (const subject of saved.subjects) {
    console.log(`- ${subject.name}`);
  }

  console.log("\nNo lessons, questions, mock exams, or learner records were created.");
}

main()
  .catch((error) => {
    console.error("Rwanda O-Level setup failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
