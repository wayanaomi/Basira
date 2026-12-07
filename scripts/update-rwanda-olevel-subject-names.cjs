const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const exam = await prisma.exam.findUnique({
    where: { slug: "rwanda-o-level" },
  });

  if (!exam) throw new Error("Rwanda O-Level exam not found.");

  const updates = [
    ["kinyarwanda", "Ikinyarwanda"],
    ["history", "History and Citizenship"],
    ["geography", "Geography and Environment"],
    ["biology", "Biology and Health Sciences"],
  ];

  for (const [slug, name] of updates) {
    await prisma.subject.update({
      where: {
        examId_slug: {
          examId: exam.id,
          slug,
        },
      },
      data: { name },
    });
  }

  const subjects = await prisma.subject.findMany({
    where: { examId: exam.id },
    orderBy: { order: "asc" },
    select: { name: true },
  });

  console.log("Updated Rwanda O-Level catalogue:");
  subjects.forEach((subject, index) => {
    console.log(`${index + 1}. ${subject.name}`);
  });
  console.log(`Total subjects: ${subjects.length}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
