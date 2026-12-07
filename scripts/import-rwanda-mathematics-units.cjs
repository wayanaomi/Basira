const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const levels = [
  {
    level: "S1",
    units: [
      "Sets",
      "Sets of numbers",
      "Linear functions, equations, and inequalities",
      "Percentage, discount, profit, and loss",
      "Ratio and proportions",
      "Points, lines, and angles",
      "Solids",
      "Statistics (ungrouped data)",
      "Probability",
    ],
  },
  {
    level: "S2",
    units: [
      "Indices and surds",
      "Polynomials",
      "Simultaneous linear equations and inequalities",
      "Multiplier for proportional change",
      "Thales theorem",
      "Pythagoras's theorem",
      "Vectors",
      "Parallel and orthogonal projections",
      "Isometries",
      "Statistics (grouped data)",
      "Tree and Venn diagrams",
    ],
  },
  {
    level: "S3",
    units: [
      "Problem sets",
      "Number bases",
      "Algebraic fractions",
      "Simultaneous linear equations and inequalities",
      "Quadratic equations",
      "Linear and quadratic functions",
      "Compound interest, reverse percentage, and compound proportional change",
      "Right angle triangles",
      "Circle theorem",
      "Collinear points and orthogonal vectors",
      "Enlargement and similarity in 2D",
      "Inverse and composite transformations in 2D",
      "Statistics (bivariate data)",
    ],
  },
];

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

async function main() {
  const exam = await prisma.exam.findUnique({
    where: { slug: "rwanda-o-level" },
  });

  if (!exam) throw new Error("Rwanda O-Level exam not found.");

  const subject = await prisma.subject.findUnique({
    where: {
      examId_slug: {
        examId: exam.id,
        slug: "mathematics",
      },
    },
  });

  if (!subject) throw new Error("Rwanda Mathematics subject not found.");

  let created = 0;
  let preserved = 0;

  for (const group of levels) {
    for (let index = 0; index < group.units.length; index++) {
      const name = group.units[index];
      const slug = `${group.level.toLowerCase()}-unit-${String(index + 1).padStart(2, "0")}-${slugify(name)}`;

      const existing = await prisma.topic.findUnique({
        where: {
          subjectId_slug: {
            subjectId: subject.id,
            slug,
          },
        },
      });

      if (existing) {
        preserved++;
        continue;
      }

      await prisma.topic.create({
        data: {
          subjectId: subject.id,
          slug,
          name,
          description: `${group.level} Mathematics curriculum unit.`,
          order: index,
        },
      });

      created++;
    }
  }

  const saved = await prisma.topic.findMany({
    where: { subjectId: subject.id },
    orderBy: { slug: "asc" },
    select: {
      id: true,
      slug: true,
      name: true,
      description: true,
    },
  });

  console.log("\nRwanda Mathematics curriculum import complete.");
  console.log(`New topics created: ${created}`);
  console.log(`Existing topics preserved: ${preserved}`);
  console.log(`Total Mathematics topics now in database: ${saved.length}`);

  for (const group of levels) {
    console.log(`\n${group.level}:`);
    for (const topic of saved.filter((item) => item.slug.startsWith(`${group.level.toLowerCase()}-`))) {
      console.log(`- ${topic.name}`);
    }
  }

  const lessons = await prisma.lesson.count({
    where: { topic: { subjectId: subject.id } },
  });
  const questions = await prisma.question.count({
    where: { topic: { subjectId: subject.id } },
  });

  console.log(`\nExisting lessons preserved: ${lessons}`);
  console.log(`Existing questions preserved: ${questions}`);
  console.log("No lessons, questions or mock examinations were generated.");
}

main()
  .catch((error) => {
    console.error("Mathematics curriculum import failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
