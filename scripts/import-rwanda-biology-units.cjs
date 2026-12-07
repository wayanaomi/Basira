const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const levels = [
  {
    level: "S1",
    units: [
      "Introduction to Biology",
      "Introduction to classification",
      "The external structure and importance of flowering plants",
      "Magnifying instruments and biological drawings",
      "Plant and animal cells",
      "Levels of organisation in multicellular organisms",
      "Food nutrients and diet",
      "Structure and functions of human gas exchange system",
      "Tropic responses",
      "Skeletal systems of organisms",
      "Classification of diseases",
      "Human reproductive system",
      "Puberty and sexual maturation",
      "Reproduction, pregnancy and childbirth",
    ],
  },
  {
    level: "S2",
    units: [
      "Classification of Kingdom Animalia",
      "Introduction to environmental biology",
      "Passive movement across a cell membrane",
      "Active transport",
      "Identification of food components",
      "Enzymes",
      "Photosynthesis",
      "Transport of water, minerals and organic foods in plants",
      "Gaseous exchange in humans and plants",
      "Excretion in Humans",
      "Joints and movement",
      "Infectious diseases",
      "Immunity and vaccination",
      "Sexual behaviour and sexual response",
      "Pregnancy prevention",
      "Reducing risk of STIs and HIV and AIDS",
    ],
  },
  {
    level: "S3",
    units: [
      "Interdependence among organisms in an ecosystem",
      "Population size",
      "Nutrient cycles",
      "Effects of human activities on ecosystems 1",
      "Effects of human activities on ecosystems 2 (conservation and sustainability)",
      "Mitosis and meiosis",
      "Heterotrophic nutrition",
      "Circulatory system in humans",
      "Cellular respiration",
      "Skin and homeostatic mechanisms",
      "Response and coordination in plants",
      "Response and coordination in animals",
      "Asexual and sexual reproduction",
      "Sexual reproduction in flowering plants",
      "Reproduction in human beings",
      "Social factors that affect good health",
      "Decision-making regarding sexual relationships",
      "HIV and AIDS (stigma, treatment, care and support)",
      "Sexual behaviour and sexual response",
      "Genetics",
      "Gene technology",
      "Variation and adaptive features",
      "Natural and artificial selection",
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

  const subject = await prisma.subject.findFirst({
    where: {
      examId: exam.id,
      OR: [
        { slug: "biology" },
        { name: "Biology and Health Sciences" },
      ],
    },
  });

  if (!subject) {
    throw new Error(
      "Existing Rwanda Biology and Health Sciences subject was not found. No subject was created."
    );
  }

  let created = 0;
  let preserved = 0;

  for (const group of levels) {
    for (let index = 0; index < group.units.length; index++) {
      const name = group.units[index];
      const slug =
        `${group.level.toLowerCase()}-unit-${String(index + 1).padStart(2, "0")}-${slugify(name)}`;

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
          description: `${group.level} Biology and Health Sciences curriculum unit.`,
          order: index,
        },
      });

      created++;
    }
  }

  const saved = await prisma.topic.findMany({
    where: { subjectId: subject.id },
    orderBy: [{ slug: "asc" }],
    select: { slug: true, name: true },
  });

  console.log("\nRwanda Biology and Health Sciences import complete.");
  console.log(`New topics created: ${created}`);
  console.log(`Existing topics preserved: ${preserved}`);
  console.log(`Total subject topics: ${saved.length}`);

  for (const group of levels) {
    console.log(`\n${group.level}:`);
    for (const topic of saved.filter((item) =>
      item.slug.startsWith(`${group.level.toLowerCase()}-`)
    )) {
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
  console.log("Source basis: REB Biology and Health Sciences learning materials.");
  console.log("Source edition: 2020; currentness review pending.");
}

main()
  .catch((error) => {
    console.error("Biology curriculum import failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
