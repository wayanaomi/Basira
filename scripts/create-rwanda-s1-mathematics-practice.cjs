const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const SOURCE = "BASIRA_PRACTICE_RWA_OLEVEL_MATHS_V1";

const units = [
  {
    slug: "s1-unit-01-sets",
    questions: [
      ["Which of the following is a well-defined set?", ["Tall learners in a class", "The first five natural numbers", "Beautiful houses", "Interesting books"], 1, "EASY", "The first five natural numbers are precisely identifiable: {1, 2, 3, 4, 5}."],
      ["If A = {2, 4, 6, 8}, what is the cardinal number of A?", ["2", "3", "4", "8"], 2, "EASY", "A contains four distinct elements, so n(A) = 4."],
      ["If A = {1, 2, 3} and B = {3, 4, 5}, find A intersection B.", ["{1, 2}", "{3}", "{4, 5}", "{1, 2, 3, 4, 5}"], 1, "EASY", "The intersection contains elements common to both sets. Only 3 is common."],
      ["If A = {a, b, c} and B = {c, d}, find A union B.", ["{c}", "{a, b, d}", "{a, b, c, d}", "{a, b, c, c, d}"], 2, "EASY", "The union contains every distinct element in either set."],
      ["The universal set is U = {1, 2, 3, 4, 5, 6}. If A = {2, 4, 6}, find the complement of A.", ["{1, 3, 5}", "{2, 4, 6}", "{1, 2, 3}", "{4, 5, 6}"], 0, "MEDIUM", "The complement contains elements of U that are not in A."],
      ["In a class of 30 learners, 18 study French, 12 study English and 5 study both. How many study at least one of the two languages?", ["25", "30", "35", "23"], 0, "MEDIUM", "n(F union E) = 18 + 12 - 5 = 25."],
      ["If A = {1, 2, 3, 4} and B = {3, 4, 5}, find A minus B.", ["{3, 4}", "{1, 2}", "{5}", "{1, 2, 5}"], 1, "MEDIUM", "A minus B contains elements in A but not in B."],
      ["If A = {1, 2, 3} and B = {3, 4}, find the symmetric difference of A and B.", ["{3}", "{1, 2, 3, 4}", "{1, 2, 4}", "{1, 2}"], 2, "MEDIUM", "The symmetric difference contains elements in exactly one of the sets."],
      ["Let A = {1, 2} and B = {a, b}. How many ordered pairs are in A Cartesian product B?", ["2", "3", "4", "6"], 2, "HARD", "The Cartesian product has 2 × 2 = 4 ordered pairs."],
      ["A relation from A = {1, 2, 3} to B = {2, 4, 6} is defined by y = 2x. What is its range?", ["{1, 2, 3}", "{2, 4, 6}", "{2, 3, 4}", "{1, 4, 6}"], 1, "HARD", "The outputs for 1, 2 and 3 are 2, 4 and 6 respectively."]
    ]
  },
  {
    slug: "s1-unit-02-sets-of-numbers",
    questions: [
      ["Which number is a natural number?", ["-3", "0.5", "7", "√2"], 2, "EASY", "7 is a positive counting number."],
      ["Which of the following is an integer but not a natural number?", ["4", "0.25", "-6", "3/4"], 2, "EASY", "-6 is an integer and is not a positive counting number."],
      ["Which fraction is equivalent to 0.75?", ["1/4", "2/3", "3/4", "4/5"], 2, "EASY", "0.75 = 75/100 = 3/4."],
      ["Which of these is an irrational number?", ["0.5", "√2", "3/5", "0.25"], 1, "EASY", "√2 cannot be expressed as a ratio of two integers."],
      ["Evaluate |-9|.", ["-9", "0", "9", "18"], 2, "MEDIUM", "Absolute value is the non-negative distance from zero."],
      ["Arrange -3, 2, -1 and 0 in ascending order.", ["-3, -1, 0, 2", "2, 0, -1, -3", "-1, -3, 0, 2", "0, -1, -3, 2"], 0, "MEDIUM", "Ascending order moves from the smallest value to the largest."],
      ["Which number belongs to both the integers and rational numbers?", ["√5", "π", "-4", "√3"], 2, "MEDIUM", "Every integer is rational because it can be written over 1."],
      ["Express 0.125 as a fraction in its simplest form.", ["1/4", "1/8", "1/5", "3/8"], 1, "MEDIUM", "0.125 = 125/1000 = 1/8."],
      ["Which statement about the number sets is correct?", ["Every irrational number is an integer", "Every integer is rational", "Every rational number is natural", "Every real number is irrational"], 1, "HARD", "An integer n can always be written as n/1, so it is rational."],
      ["Between which two consecutive integers does √30 lie?", ["3 and 4", "4 and 5", "5 and 6", "6 and 7"], 2, "HARD", "25 < 30 < 36, so 5 < √30 < 6."]
    ]
  },
  {
    slug: "s1-unit-03-linear-functions-equations-and-inequalities",
    questions: [
      ["Solve x + 7 = 12.", ["3", "4", "5", "19"], 2, "EASY", "Subtract 7 from both sides: x = 5."],
      ["Solve 3x = 21.", ["6", "7", "8", "18"], 1, "EASY", "Divide both sides by 3."],
      ["If y = 2x + 1, find y when x = 4.", ["7", "8", "9", "10"], 2, "EASY", "Substitute x = 4: y = 2(4) + 1 = 9."],
      ["Which is the gradient of y = 5x - 3?", ["-3", "3", "5", "-5"], 2, "EASY", "In y = mx + c, the gradient is the coefficient m of x."],
      ["Solve 2x - 5 = 9.", ["2", "5", "7", "9"], 2, "MEDIUM", "Add 5 to get 2x = 14, then divide by 2."],
      ["Solve 4(x - 2) = 12.", ["1", "3", "5", "8"], 2, "MEDIUM", "Divide by 4: x - 2 = 3, hence x = 5."],
      ["Solve 3x + 2 < 14.", ["x < 4", "x > 4", "x < 12", "x > 12"], 0, "MEDIUM", "Subtract 2 and divide by 3 to obtain x < 4."],
      ["Find the y-intercept of y = -2x + 6.", ["-2", "2", "6", "-6"], 2, "MEDIUM", "The y-intercept is the value of y when x = 0, which is 6."],
      ["A line passes through (0, 2) and (3, 8). Find its gradient.", ["1", "2", "3", "6"], 1, "HARD", "Gradient = (8 - 2)/(3 - 0) = 6/3 = 2."],
      ["The cost C of hiring a service is a fixed 500 francs plus 200 francs per hour h. Which equation represents the cost?", ["C = 500h + 200", "C = 200h + 500", "C = 700h", "C = 500 - 200h"], 1, "HARD", "The fixed charge is 500 and the hourly charge is 200h."]
    ]
  },
  {
    slug: "s1-unit-04-percentage-discount-profit-and-loss",
    questions: [
      ["Find 10% of 300.", ["3", "10", "30", "300"], 2, "EASY", "10/100 × 300 = 30."],
      ["Express 25% as a fraction in simplest form.", ["1/2", "1/3", "1/4", "3/4"], 2, "EASY", "25/100 simplifies to 1/4."],
      ["A shirt costs 8,000 francs. What is its price after a 10% discount?", ["7,000", "7,200", "7,800", "8,800"], 1, "EASY", "The discount is 800, so the new price is 8,000 - 800 = 7,200."],
      ["An item bought for 2,000 francs is sold for 2,500 francs. Find the profit.", ["300", "400", "500", "700"], 2, "EASY", "Profit = selling price - cost price = 500."],
      ["A trader buys an item for 4,000 francs and sells it for 5,000 francs. Find the profit percentage.", ["20%", "25%", "30%", "40%"], 1, "MEDIUM", "Profit percentage = 1,000/4,000 × 100 = 25%."],
      ["A price of 12,000 francs is increased by 15%. Find the new price.", ["12,150", "13,200", "13,800", "14,000"], 2, "MEDIUM", "15% of 12,000 is 1,800. New price = 13,800."],
      ["A radio marked at 20,000 francs is discounted by 12%. Find the discount amount.", ["1,200", "2,000", "2,400", "2,800"], 2, "MEDIUM", "12/100 × 20,000 = 2,400."],
      ["An article is sold for 9,000 francs at a loss of 10%. Find its cost price.", ["8,100", "9,000", "9,900", "10,000"], 3, "MEDIUM", "Selling price is 90% of cost price, so cost = 9,000/0.9 = 10,000."],
      ["After a 20% discount, a bag costs 16,000 francs. What was its original price?", ["18,000", "19,200", "20,000", "24,000"], 2, "HARD", "16,000 is 80% of the original price. Original = 16,000/0.8 = 20,000."],
      ["A trader buys 40 books at 1,500 francs each and sells all of them at 1,800 francs each. What is the total profit?", ["6,000", "9,000", "12,000", "15,000"], 2, "HARD", "Profit per book is 300 francs. Total profit = 40 × 300 = 12,000."]
    ]
  },
  {
    slug: "s1-unit-05-ratio-and-proportions",
    questions: [
      ["Simplify the ratio 6:9.", ["1:2", "2:3", "3:2", "3:4"], 1, "EASY", "Divide both terms by their highest common factor, 3."],
      ["Share 20 sweets in the ratio 2:3. How many sweets does the larger share receive?", ["8", "10", "12", "15"], 2, "EASY", "There are 5 parts. Each part is 4, so the larger share is 12."],
      ["If 3 pens cost 600 francs, how much does one pen cost?", ["100", "150", "200", "300"], 2, "EASY", "600 divided by 3 is 200 francs."],
      ["Write 4 metres to 200 centimetres as a ratio in simplest form.", ["1:2", "2:1", "4:2", "4:200"], 1, "EASY", "Convert 4 metres to 400 cm. The ratio 400:200 simplifies to 2:1."],
      ["If x/5 = 6/10, find x.", ["2", "3", "4", "5"], 1, "MEDIUM", "Cross multiply: 10x = 30, so x = 3."],
      ["A map scale is 1:50,000. What actual distance does 4 cm represent?", ["200 m", "500 m", "2 km", "20 km"], 2, "MEDIUM", "4 × 50,000 = 200,000 cm = 2,000 m = 2 km."],
      ["Six workers complete a task in 10 days. At the same rate, how many days would 12 workers take?", ["2", "5", "10", "20"], 1, "MEDIUM", "Workers and days are inversely proportional: 6 × 10 = 12 × d, so d = 5."],
      ["Divide 840 francs between A and B in the ratio 3:4. How much does A receive?", ["240", "360", "420", "480"], 1, "MEDIUM", "There are 7 parts. Each is 120, so A receives 3 × 120 = 360."],
      ["If 8 kg of rice costs 12,000 francs, what is the cost of 5 kg at the same rate?", ["6,000", "7,000", "7,500", "8,000"], 2, "HARD", "Unit price is 1,500 francs per kg. Five kg costs 7,500."],
      ["Two quantities are in the ratio 5:7 and their difference is 18. Find the larger quantity.", ["45", "54", "63", "72"], 2, "HARD", "The difference is 2 parts, so one part is 9. The larger quantity is 7 × 9 = 63."]
    ]
  },
  {
    slug: "s1-unit-06-points-lines-and-angles",
    questions: [
      ["How many degrees are in a right angle?", ["45°", "90°", "180°", "360°"], 1, "EASY", "A right angle measures exactly 90 degrees."],
      ["What is the sum of angles on a straight line?", ["90°", "180°", "270°", "360°"], 1, "EASY", "Angles on a straight line add up to 180 degrees."],
      ["Two angles are complementary. One is 35°. Find the other.", ["45°", "55°", "65°", "145°"], 1, "EASY", "Complementary angles add up to 90 degrees: 90 - 35 = 55."],
      ["What is the size of an angle that is vertically opposite to 72°?", ["18°", "72°", "108°", "288°"], 1, "EASY", "Vertically opposite angles are equal."],
      ["Two angles on a straight line are x° and 125°. Find x.", ["45°", "55°", "65°", "125°"], 1, "MEDIUM", "x + 125 = 180, so x = 55 degrees."],
      ["The angles of a triangle are 50°, 60° and x°. Find x.", ["60°", "70°", "80°", "90°"], 1, "MEDIUM", "Angles in a triangle total 180 degrees. x = 180 - 110 = 70."],
      ["Two parallel lines are crossed by a transversal. If one corresponding angle is 115°, find the other corresponding angle.", ["65°", "75°", "115°", "180°"], 2, "MEDIUM", "Corresponding angles are equal when the lines are parallel."],
      ["An exterior angle of a triangle is 120°. One opposite interior angle is 45°. Find the other opposite interior angle.", ["65°", "75°", "85°", "165°"], 1, "MEDIUM", "An exterior angle equals the sum of the two opposite interior angles. 120 - 45 = 75."],
      ["The interior angles of a quadrilateral are 80°, 95°, 105° and x°. Find x.", ["70°", "80°", "90°", "100°"], 1, "HARD", "The sum is 360 degrees. x = 360 - 280 = 80 degrees."],
      ["Two parallel lines are cut by a transversal. An interior angle on one side is 68°. Find the co-interior angle on the same side.", ["68°", "102°", "112°", "122°"], 2, "HARD", "Co-interior angles on parallel lines sum to 180 degrees: 180 - 68 = 112."]
    ]
  },
  {
    slug: "s1-unit-07-solids",
    questions: [
      ["How many faces does a cube have?", ["4", "6", "8", "12"], 1, "EASY", "A cube has six square faces."],
      ["How many edges does a cuboid have?", ["6", "8", "10", "12"], 3, "EASY", "A cuboid has twelve edges."],
      ["Find the volume of a cube with side length 3 cm.", ["9 cm³", "18 cm³", "27 cm³", "36 cm³"], 2, "EASY", "Volume = side³ = 3 × 3 × 3 = 27 cm³."],
      ["Find the volume of a cuboid measuring 5 cm by 3 cm by 2 cm.", ["10 cm³", "15 cm³", "30 cm³", "60 cm³"], 2, "EASY", "Volume = length × width × height = 5 × 3 × 2 = 30 cm³."],
      ["Find the total surface area of a cube with side 4 cm.", ["16 cm²", "64 cm²", "80 cm²", "96 cm²"], 3, "MEDIUM", "Surface area = 6 × side² = 6 × 16 = 96 cm²."],
      ["A cuboid has length 8 cm, width 4 cm and height 3 cm. Find its volume.", ["15 cm³", "32 cm³", "96 cm³", "128 cm³"], 2, "MEDIUM", "Volume = 8 × 4 × 3 = 96 cm³."],
      ["A rectangular box has a base of 6 cm by 5 cm and height 4 cm. Find its volume.", ["30 cm³", "60 cm³", "100 cm³", "120 cm³"], 3, "MEDIUM", "Volume = base area × height = 6 × 5 × 4 = 120 cm³."],
      ["Find the curved surface area of a cylinder of radius 7 cm and height 10 cm. Use π = 22/7.", ["220 cm²", "440 cm²", "484 cm²", "770 cm²"], 1, "MEDIUM", "Curved surface area = 2πrh = 2 × 22/7 × 7 × 10 = 440 cm²."],
      ["A cube has a volume of 125 cm³. Find its side length.", ["3 cm", "4 cm", "5 cm", "25 cm"], 2, "HARD", "The cube root of 125 is 5, so each side is 5 cm."],
      ["A closed cuboid measures 10 cm by 6 cm by 4 cm. Find its total surface area.", ["120 cm²", "184 cm²", "248 cm²", "280 cm²"], 2, "HARD", "Surface area = 2(lw + lh + wh) = 2(60 + 40 + 24) = 248 cm²."]
    ]
  },
  {
    slug: "s1-unit-08-statistics-ungrouped-data",
    questions: [
      ["Find the mean of 2, 4 and 6.", ["3", "4", "5", "6"], 1, "EASY", "Mean = (2 + 4 + 6)/3 = 4."],
      ["Find the median of 3, 7 and 9.", ["3", "7", "9", "19"], 1, "EASY", "The middle value in the ordered list is 7."],
      ["Find the mode of 2, 3, 3, 4, 5.", ["2", "3", "4", "5"], 1, "EASY", "3 occurs more often than any other value."],
      ["Find the range of 4, 8, 10 and 15.", ["7", "9", "11", "19"], 2, "EASY", "Range = largest - smallest = 15 - 4 = 11."],
      ["Find the mean of 5, 7, 8 and 10.", ["7", "7.5", "8", "8.5"], 1, "MEDIUM", "The sum is 30. Divide by 4 to obtain 7.5."],
      ["Find the median of 2, 4, 6, 8, 10 and 12.", ["6", "7", "8", "9"], 1, "MEDIUM", "For six values, median is the average of the third and fourth: (6 + 8)/2 = 7."],
      ["The mean of five numbers is 12. What is their total sum?", ["17", "50", "60", "72"], 2, "MEDIUM", "Sum = mean × number of values = 12 × 5 = 60."],
      ["The values 1, 2 and 3 occur 2, 3 and 5 times respectively. How many observations are there?", ["3", "5", "8", "10"], 3, "MEDIUM", "Total frequency = 2 + 3 + 5 = 10."],
      ["The mean of 4, 6, 8 and x is 7. Find x.", ["8", "9", "10", "12"], 2, "HARD", "The total must be 4 × 7 = 28. Therefore x = 28 - 18 = 10."],
      ["A learner scores 60, 70, 75, 85 and 90. What is the median score?", ["70", "75", "80", "85"], 1, "HARD", "The ordered list has five values, so the middle (third) value is 75."]
    ]
  },
  {
    slug: "s1-unit-09-probability",
    questions: [
      ["What is the probability of getting a head when a fair coin is tossed once?", ["0", "1/4", "1/2", "1"], 2, "EASY", "There are two equally likely outcomes and one is a head."],
      ["What is the probability of rolling a 6 on a fair six-sided die?", ["1/2", "1/3", "1/6", "5/6"], 2, "EASY", "Only one of the six equally likely outcomes is a 6."],
      ["What is the probability of an impossible event?", ["0", "1/4", "1/2", "1"], 0, "EASY", "An impossible event has probability zero."],
      ["What is the probability of a certain event?", ["0", "1/4", "1/2", "1"], 3, "EASY", "A certain event always occurs and has probability one."],
      ["A bag contains 3 red balls and 2 blue balls. Find the probability of selecting a red ball.", ["2/5", "3/5", "1/2", "3/2"], 1, "MEDIUM", "There are five balls in total and three are red."],
      ["A fair die is rolled. What is the probability of getting an even number?", ["1/6", "1/3", "1/2", "2/3"], 2, "MEDIUM", "The even outcomes are 2, 4 and 6: three out of six."],
      ["A card is selected at random from cards numbered 1 to 10. Find the probability of selecting a number greater than 7.", ["1/10", "2/10", "3/10", "7/10"], 2, "MEDIUM", "The favourable numbers are 8, 9 and 10: three out of ten."],
      ["A coin is tossed 40 times and heads appears 24 times. What is the experimental probability of heads?", ["2/5", "3/5", "1/2", "4/5"], 1, "MEDIUM", "Experimental probability = 24/40 = 3/5."],
      ["A bag contains 4 green, 5 yellow and 1 black ball. Find the probability of not selecting a black ball.", ["1/10", "4/10", "5/10", "9/10"], 3, "HARD", "Nine of the ten balls are not black."],
      ["A fair die is rolled 120 times. Based on theoretical probability, how many sixes would be expected?", ["10", "15", "20", "30"], 2, "HARD", "Expected frequency = 120 × 1/6 = 20."]
    ]
  }
];

async function main() {
  const exam = await prisma.exam.findUnique({
    where: { slug: "rwanda-o-level" }
  });
  if (!exam) throw new Error("Rwanda O-Level exam not found.");

  const subject = await prisma.subject.findFirst({
    where: { examId: exam.id, slug: "mathematics" }
  });
  if (!subject) throw new Error("Rwanda O-Level Mathematics subject not found.");

  const slugs = units.map(u => u.slug);
  const topics = await prisma.topic.findMany({
    where: { subjectId: subject.id, slug: { in: slugs } },
    include: {
      lessons: {
        where: { isPublished: true },
        orderBy: { order: "asc" }
      }
    }
  });

  const topicBySlug = new Map(topics.map(t => [t.slug, t]));
  const missing = slugs.filter(slug => !topicBySlug.has(slug));
  if (missing.length) throw new Error("Missing topics: " + missing.join(", "));

  const total = units.reduce((sum, unit) => sum + unit.questions.length, 0);
  if (total !== 90) throw new Error(`Expected 90 questions; found ${total}.`);

  for (const unit of units) {
    const topic = topicBySlug.get(unit.slug);
    if (!topic.lessons.length) throw new Error(`No published lesson for ${unit.slug}.`);
    if (unit.questions.length !== 10) throw new Error(`${unit.slug} does not have 10 questions.`);

    for (const [index, q] of unit.questions.entries()) {
      const [prompt, options, correctIndex, difficulty, explanation] = q;
      if (!prompt || !explanation || options.length !== 4 ||
          correctIndex < 0 || correctIndex > 3 ||
          !["EASY", "MEDIUM", "HARD"].includes(difficulty)) {
        throw new Error(`Invalid question ${unit.slug} #${index + 1}`);
      }
    }
  }

  let created = 0;
  let skipped = 0;

  for (const unit of units) {
    const topic = topicBySlug.get(unit.slug);
    const lesson = topic.lessons[0];

    for (const [index, q] of unit.questions.entries()) {
      const [prompt, options, correctIndex, difficulty, explanation] = q;

      const existing = await prisma.question.findFirst({
        where: {
          topicId: topic.id,
          lessonId: lesson.id,
          source: SOURCE,
          prompt
        },
        select: { id: true }
      });

      if (existing) {
        skipped++;
        continue;
      }

      await prisma.question.create({
        data: {
          topicId: topic.id,
          lessonId: lesson.id,
          type: "MULTIPLE_CHOICE",
          prompt,
          difficulty,
          explanation,
          source: SOURCE,
          isPublished: true,
          options: {
            create: options.map((text, optionIndex) => ({
              text,
              isCorrect: optionIndex === correctIndex,
              order: optionIndex
            }))
          }
        }
      });

      created++;
    }

    console.log(`Processed ${unit.slug}: ${unit.questions.length} questions`);
  }

  const finalCounts = await prisma.question.groupBy({
    by: ["topicId"],
    where: {
      topic: { subjectId: subject.id },
      source: SOURCE
    },
    _count: { id: true }
  });

  console.log("\nS1 MATHEMATICS PRACTICE IMPORT COMPLETE");
  console.log("Questions created this run:", created);
  console.log("Existing questions skipped:", skipped);
  console.log("S1 questions carrying internal provenance:", finalCounts.reduce((n, x) => n + x._count.id, 0));
  console.log("Expected S1 question count:", 90);
}

main()
  .catch(error => {
    console.error("S1 practice import failed:", error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
