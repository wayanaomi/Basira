const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const content = [
  {
    type: "Introduction",
    text: "In mathematics, sets help us organise and classify objects, numbers and information. We use sets to describe groups that follow a particular rule.",
  },
  {
    type: "Learning objectives",
    text: "By the end of this lesson, you should be able to define a set, give examples, identify elements of a set, use set notation and describe subsets.",
  },
  {
    type: "Concept",
    text: "A set is a well-defined collection of distinct objects. Each object in a set is called an element or member. For example, A = {2, 4, 6, 8} is the set of the first four positive even numbers.",
  },
  {
    type: "Set notation",
    text: "Capital letters commonly name sets. Curly brackets { } contain their elements. The notation 2 ∈ A means 2 belongs to set A. The notation 3 ∉ A means 3 does not belong to set A.",
  },
  {
    type: "Worked example",
    text: "Let B = {a, e, i, o, u}. This is the set of vowels in the English alphabet. The elements are a, e, i, o and u. Therefore, e ∈ B, while b ∉ B.",
  },
  {
    type: "Subsets",
    text: "A set C is a subset of set D when every element of C is also an element of D. For example, if D = {1, 2, 3, 4, 5} and C = {2, 4}, then C is a subset of D.",
  },
  {
    type: "Cardinal number",
    text: "The cardinal number of a finite set is the number of distinct elements it contains. If E = {red, blue, green}, then E has three elements and its cardinal number is 3.",
  },
  {
    type: "Venn diagrams",
    text: "A Venn diagram represents sets using closed shapes, usually circles, inside a universal set. It helps show relationships between groups and can represent union, intersection and complement.",
  },
  {
    type: "Set operations",
    text: "The union of two sets contains elements in either set. Their intersection contains elements common to both. The complement contains elements in the universal set that are not in the chosen set. Difference contains elements in one set but not the other.",
  },
  {
    type: "Relations and mappings",
    text: "A relation describes a connection between elements of sets. Ordered pairs can represent these connections. A mapping associates elements of one set with elements of another. The domain is the set of input values and the range is the set of resulting output values.",
  },
  {
    type: "Further study",
    text: "The REB syllabus also includes Cartesian products, graphs of relations, equivalence relations, functions, one-to-one mappings, onto mappings, bijections, inverse relations and composite relations. These will be developed in subsequent lessons.",
  },
  {
    type: "Lesson summary",
    text: "Sets organise information into well-defined collections. Set notation identifies membership, subsets and cardinal numbers. Venn diagrams and set operations represent relationships between groups. Relations and mappings describe connections between sets.",
  },
];

async function main() {
  const subject = await prisma.subject.findUnique({
    where: {
      examId_slug: {
        examId: (
          await prisma.exam.findUniqueOrThrow({
            where: { slug: "rwanda-o-level" },
            select: { id: true },
          })
        ).id,
        slug: "mathematics",
      },
    },
  });

  if (!subject) throw new Error("Rwanda Mathematics subject not found.");

  const topic = await prisma.topic.findUnique({
    where: {
      subjectId_slug: {
        subjectId: subject.id,
        slug: "s1-unit-01-sets",
      },
    },
  });

  if (!topic) throw new Error("S1 Sets topic not found.");

  const title = "Introduction to Sets and Set Notation";

  const existing = await prisma.lesson.findFirst({
    where: { topicId: topic.id, title },
  });

  if (existing) {
    console.log("Lesson already exists. No duplicate created.");
    console.log("Lesson ID:", existing.id);
    console.log("Published:", existing.isPublished);
    return;
  }

  const lesson = await prisma.lesson.create({
    data: {
      topicId: topic.id,
      title,
      order: 0,
      estimatedMinutes: 12,
      content: JSON.stringify(content),
      isPublished: false,
    },
  });

  console.log("S1 Sets lesson draft created.");
  console.log("Title:", lesson.title);
  console.log("Lesson ID:", lesson.id);
  console.log("Content steps:", content.length);
  console.log("Published:", lesson.isPublished);
  console.log("Questions created: 0");
  console.log("Source basis: REB Mathematics S1-S3 syllabus, Unit 1.");
  console.log("Source version: 2015; currentness review pending.");
}

main()
  .catch((error) => {
    console.error("Lesson draft creation failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
