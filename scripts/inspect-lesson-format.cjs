const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const lessons = await prisma.lesson.findMany({
    take: 3,
    orderBy: { createdAt: "asc" },
    select: {
      title: true,
      content: true,
      estimatedMinutes: true,
      isPublished: true,
      topic: {
        select: {
          name: true,
          subject: { select: { name: true, exam: { select: { name: true } } } },
        },
      },
    },
  });

  console.log(JSON.stringify(lessons, null, 2));
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
