const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const lessons = [
  {
    unit: 2,
    slug: "s1-unit-02-sets-of-numbers",
    title: "Sets of Numbers",
    minutes: 25,
    content: [
      ["Introduction", "Numbers belong to different sets. Understanding these sets helps us describe numbers, compare them and choose the correct mathematical operations."],
      ["Natural numbers and integers", "Natural numbers are used for counting: 1, 2, 3, 4, and so on. Integers include positive whole numbers, negative whole numbers and zero. For example, -4, -1, 0, 3 and 8 are integers."],
      ["Rational and irrational numbers", "A rational number can be written as a fraction a/b, where a and b are integers and b is not zero. Examples include 3/4, -2 and 0.5. Irrational numbers cannot be expressed exactly as a ratio of two integers. Examples include √2 and π."],
      ["Real numbers and the number line", "Real numbers include both rational and irrational numbers. They can be represented on a number line. The number sets are related: natural numbers are contained in the integers, integers in the rational numbers, and rational numbers in the real numbers."],
      ["Operations and their properties", "Study addition, subtraction, multiplication and division within each number set. Closure is important: an operation is closed in a set when applying it to members of that set always produces a member of the same set. For example, natural numbers are closed under addition but not under subtraction."],
      ["Worked examples", "Example 1: 3/4 is rational because it is already a ratio of integers. Example 2: √9 = 3, so √9 is rational. Example 3: √2 is irrational. Example 4: 7 - 10 = -3, which is an integer but not a natural number."],
      ["Learning activity", "Construct a number-set diagram showing how natural numbers, integers, rational numbers, irrational numbers and real numbers are related. Then investigate whether addition, subtraction, multiplication and division always keep results within each set."],
      ["Summary", "You should be able to identify number sets, place numbers on a number line, distinguish rational from irrational numbers, convert between fractions and decimals, and explain how operations behave within different sets."]
    ]
  },
  {
    unit: 3,
    slug: "s1-unit-03-linear-functions-equations-and-inequalities",
    title: "Linear Functions, Equations and Inequalities",
    minutes: 30,
    content: [
      ["Introduction", "Linear functions describe relationships that produce straight-line graphs. They can represent everyday situations in which one quantity changes at a constant rate in relation to another."],
      ["Linear functions", "A linear function can be written as y = mx + c. Here, m is the gradient or steepness of the line, while c is the y-intercept, where the graph crosses the vertical axis."],
      ["Coordinates and graphs", "The Cartesian plane has a horizontal x-axis and a vertical y-axis. A point is written as an ordered pair (x, y). To draw a linear graph, choose values of x, calculate the corresponding values of y, plot the points and join them with a straight line."],
      ["Worked example: a linear function", "Consider y = 2x + 1. When x = 0, y = 1. When x = 1, y = 3. When x = 2, y = 5. The points are (0,1), (1,3) and (2,5). The gradient is 2 and the y-intercept is 1."],
      ["Linear equations", "A linear equation contains an unknown whose highest power is one. To solve 3x + 5 = 20, subtract 5 from both sides to obtain 3x = 15. Divide both sides by 3: x = 5. Check by substitution: 3(5) + 5 = 20."],
      ["Linear inequalities", "An inequality compares quantities using symbols such as less than (<), greater than (>), less than or equal to (≤), and greater than or equal to (≥). For example, 2x + 3 < 11 gives 2x < 8 and therefore x < 4. When multiplying or dividing an inequality by a negative number, reverse the inequality sign."],
      ["Representing solutions", "An equation may be represented by its solution on a graph. An inequality in one unknown can be represented on a number line. Use an open circle for a strict inequality and a closed circle when the endpoint is included."],
      ["Learning activity", "Draw the graph of y = 3x - 2 using at least three values of x. Identify its gradient and y-intercept. Then solve 4x - 7 = 9 and represent x ≥ 2 on a number line."],
      ["Summary", "You should be able to define linear functions, plot and interpret their graphs, identify intercepts and gradients, solve linear equations and inequalities, and check your solutions."]
    ]
  },
  {
    unit: 4,
    slug: "s1-unit-04-percentage-discount-profit-and-loss",
    title: "Percentage, Discount, Profit and Loss",
    minutes: 25,
    content: [
      ["Introduction", "Percentages express quantities as parts of one hundred. They are used in shopping, business, savings, loans, taxes, insurance and other financial calculations."],
      ["Understanding percentages", "The word percent means per hundred. To convert a percentage to a fraction, divide it by 100. For example, 25% = 25/100 = 1/4. To calculate a percentage of an amount, multiply the amount by the percentage expressed as a decimal."],
      ["Discount", "A discount is a reduction from the original price. Discount = discount rate × original price. The selling price after discount is the original price minus the discount."],
      ["Profit and loss", "Profit occurs when the selling price is greater than the cost price. Profit = selling price - cost price. Loss occurs when the cost price is greater than the selling price. Loss = cost price - selling price. Profit percentage and loss percentage are normally calculated using cost price as the base."],
      ["Commission, simple interest and tax", "Commission is an amount paid or earned based on a transaction, often calculated as a percentage of sales. Simple interest is calculated using I = P × R × T, where P is principal, R is the annual rate expressed as a decimal, and T is time in years. A tax calculation applies the relevant tax rate to its taxable base."],
      ["Worked examples", "A shirt costs 20,000 units of currency and receives a 10% discount. Discount = 0.10 × 20,000 = 2,000. New price = 18,000. If an item costs 8,000 and sells for 10,000, profit = 2,000 and profit percentage = (2,000/8,000) × 100 = 25%."],
      ["Learning activity", "Compare two discount offers on the same item. Calculate the final prices. Then calculate the profit or loss in a separate buying-and-selling example. Explain why the cost price matters when calculating profit percentage."],
      ["Summary", "You should be able to calculate percentages, discounts, commission, profit, loss, simple interest and basic tax or insurance-related percentages."]
    ]
  },
  {
    unit: 5,
    slug: "s1-unit-05-ratio-and-proportions",
    title: "Ratio and Proportions",
    minutes: 25,
    content: [
      ["Introduction", "A ratio compares quantities. Proportion describes an equality between ratios. These ideas are useful when sharing resources, adjusting recipes, reading maps and solving everyday problems."],
      ["Writing and simplifying ratios", "A ratio can be written using a colon, such as 2:3. To simplify a ratio, divide every term by their greatest common factor. For example, 12:18 simplifies to 2:3 because both terms can be divided by 6."],
      ["Sharing in a ratio", "To share an amount in a ratio, add the ratio parts, divide the total amount by that sum, and multiply by each person's number of parts. For example, sharing 60 in the ratio 2:3 gives 24 and 36."],
      ["Direct proportion", "Two quantities are directly proportional when one changes by the same factor as the other. If y is directly proportional to x, then y = kx for a constant k. Doubling x doubles y."],
      ["Indirect or inverse proportion", "Two quantities are inversely proportional when one increases as the other decreases in a way that keeps their product constant. If y is inversely proportional to x, then xy = k. For example, for a fixed journey, increasing speed reduces the time required."],
      ["Worked example", "If 4 notebooks cost 2,000, then one notebook costs 500. At the same unit price, 7 notebooks cost 7 × 500 = 3,500. This is direct proportion."],
      ["Learning activity", "Adjust a recipe designed for four people to serve six people. Write the ingredient ratios and calculate the new quantities. Then solve a simple inverse-proportion problem involving workers and time."],
      ["Summary", "You should be able to simplify ratios, compare quantities, share amounts in a given ratio, distinguish direct from inverse proportion and solve practical problems using tables and graphs."]
    ]
  },
  {
    unit: 6,
    slug: "s1-unit-06-points-lines-and-angles",
    title: "Points, Lines and Angles",
    minutes: 30,
    content: [
      ["Introduction", "Geometry uses points, lines, line segments, rays and angles to describe shapes and positions. Understanding angle properties allows us to calculate unknown angles and construct mathematical arguments."],
      ["Lines and angles", "A line extends indefinitely in both directions. A line segment has two endpoints, while a ray starts at one point and continues indefinitely in one direction. An angle is formed when two rays meet at a common endpoint called the vertex."],
      ["Types of angles", "An acute angle is less than 90°. A right angle is 90°. An obtuse angle is greater than 90° but less than 180°. A straight angle is 180°. A reflex angle is greater than 180° but less than 360°."],
      ["Angles at a point and on a straight line", "Angles around a point add up to 360°. Angles on a straight line add up to 180°. Vertically opposite angles formed by intersecting lines are equal."],
      ["Parallel lines and a transversal", "When a transversal crosses parallel lines, corresponding angles are equal, alternate angles are equal, and co-interior angles on the same side of the transversal add up to 180°."],
      ["Worked example", "Two angles on a straight line are x and 65°. Since they add up to 180°, x = 180° - 65° = 115°. If one of a pair of vertically opposite angles is 42°, the opposite angle is also 42°."],
      ["Learning activity", "Draw two parallel lines and a transversal. Identify corresponding, alternate and co-interior angles. Measure the angles to check the relationships, then solve missing-angle problems and state the reason for each step."],
      ["Summary", "You should be able to recognise lines and angle types, use the 360° and 180° rules, identify vertically opposite angles and apply parallel-line angle properties."]
    ]
  },
  {
    unit: 7,
    slug: "s1-unit-07-solids",
    title: "Solids: Surface Area and Volume",
    minutes: 30,
    content: [
      ["Introduction", "A solid is a three-dimensional object. Solids occupy space and have measurable surface area and volume. Examples include prisms, pyramids, cylinders, cones and spheres."],
      ["Faces, edges and vertices", "A face is a flat or curved surface of a solid. An edge is where two faces meet. A vertex is a corner where edges meet. Counting these features helps describe and classify solids."],
      ["Surface area and nets", "Surface area is the total area covering the outside of a solid. A net is a two-dimensional arrangement of the faces that can be folded to form the solid. Finding the area of each face and adding the areas gives the total surface area."],
      ["Volume", "Volume measures the space occupied by a solid. It is measured in cubic units, such as cm³ or m³. Surface area is measured in square units, such as cm² or m². These units must not be confused."],
      ["Common formulae", "For a prism, volume = cross-sectional area × length. For a cylinder, volume = πr²h. For a cone, volume = (1/3)πr²h. For a sphere, volume = (4/3)πr³. Use the appropriate formula and units for each solid."],
      ["Worked example", "A cylinder has radius 3 cm and height 5 cm. Its volume is π × 3² × 5 = 45π cm³, approximately 141.37 cm³. The answer is expressed in cubic centimetres because volume is three-dimensional."],
      ["Learning activity", "Draw nets for simple solids. Identify faces, edges and vertices. Calculate the volume of a cylinder with a given radius and height, and explain why the answer uses cubic units."],
      ["Summary", "You should be able to identify components of solids, interpret nets, distinguish surface area from volume and select formulae for prisms, pyramids, cylinders, cones and spheres."]
    ]
  },
  {
    unit: 8,
    slug: "s1-unit-08-statistics-ungrouped-data",
    title: "Statistics: Ungrouped Data",
    minutes: 30,
    content: [
      ["Introduction", "Statistics involves collecting, organising, representing and interpreting data. Ungrouped data are individual observations that have not yet been organised into class intervals."],
      ["Types of data", "Qualitative data describe qualities or categories, such as colour or blood group. Quantitative data are numerical. Discrete data are countable values, while continuous data can take any value within a range, such as height or weight."],
      ["Collecting and organising data", "Begin with a clear question. Collect relevant observations, record them accurately and organise them in a frequency table. A frequency tells how many times a value occurs."],
      ["Measures of central tendency", "The mean is the sum of all observations divided by the number of observations. The median is the middle value after arranging data in order. The mode is the value that occurs most frequently."],
      ["Quartiles and range", "Quartiles divide ordered data into four parts. The first quartile is the lower quartile, the second quartile is the median, and the third quartile is the upper quartile. The interquartile range is Q3 - Q1. The range is the largest value minus the smallest value."],
      ["Representing data", "Bar charts compare categories or discrete values. Histograms represent grouped continuous data using adjoining bars. Frequency polygons join plotted frequency points. Pie charts show how a whole is divided into categories, and pictograms use symbols to represent quantities."],
      ["Worked example", "For the data 2, 3, 3, 4, 8: the mean is (2+3+3+4+8)/5 = 4. The median is 3, and the mode is 3. The range is 8 - 2 = 6."],
      ["Learning activity", "Collect a small set of numerical observations, create a frequency table, calculate the mean, median and mode, and choose a suitable chart. Explain what the chart reveals."],
      ["Summary", "You should be able to classify data, collect observations, create frequency tables, calculate measures of central tendency and interpret statistical diagrams."]
    ]
  },
  {
    unit: 9,
    slug: "s1-unit-09-probability",
    title: "Probability",
    minutes: 25,
    content: [
      ["Introduction", "Probability measures how likely an event is to happen. It can be calculated for equally likely outcomes or estimated using experimental data."],
      ["Events and outcomes", "An outcome is a possible result of an experiment. An event is an outcome or collection of outcomes of interest. For example, when a fair coin is tossed, the possible outcomes are heads and tails."],
      ["The probability scale", "Probability is between 0 and 1. A probability of 0 means an event is impossible, while a probability of 1 means it is certain. A value closer to 1 indicates a more likely event."],
      ["Equally likely outcomes", "When all outcomes are equally likely, probability of an event = number of favourable outcomes divided by total number of possible outcomes."],
      ["Worked example", "A fair six-sided die has six equally likely outcomes. The probability of rolling a 4 is 1/6 because there is one favourable outcome out of six. The probability of rolling an even number is 3/6 = 1/2."],
      ["Experimental probability", "Experimental probability is estimated from observed results. It is calculated as the number of times the event occurs divided by the number of trials. More trials often produce a more stable estimate, although the result may not equal the theoretical probability exactly."],
      ["Learning activity", "Toss a coin repeatedly and record the number of heads and tails. Calculate the experimental probability of heads after different numbers of tosses. Compare your estimates with the theoretical probability of 1/2."],
      ["Summary", "You should be able to define events and outcomes, use the probability scale, calculate probabilities for equally likely outcomes and estimate probabilities from experiments."]
    ]
  }
];

async function main() {
  const sourcePath =
    "research/rwanda-olevel/curriculum/mathematics/all_mathematics_units_source_extract.txt";

  const fs = require("fs");
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Official source extract not found: ${sourcePath}`);
  }

  const source = fs.readFileSync(sourcePath, "utf8");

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

  for (const item of lessons) {
    const heading = new RegExp(
      `S1 UNIT ${item.unit}:`,
      "i"
    );
    if (!heading.test(source)) {
      throw new Error(`Unit ${item.unit} is missing from the official source extract.`);
    }

    const topic = await prisma.topic.findUnique({
      where: {
        subjectId_slug: {
          subjectId: subject.id,
          slug: item.slug,
        },
      },
    });

    if (!topic) {
      throw new Error(`Topic not found: ${item.slug}. Run the curriculum topic import first.`);
    }

    const existing = await prisma.lesson.findFirst({
      where: {
        topicId: topic.id,
        title: item.title,
      },
      select: { id: true, isPublished: true },
    });

    if (existing) {
      preserved++;
      console.log(`Preserved existing lesson: ${item.title} (published: ${existing.isPublished})`);
      continue;
    }

    const lesson = await prisma.lesson.create({
      data: {
        topicId: topic.id,
        title: item.title,
        order: 0,
        estimatedMinutes: item.minutes,
        content: JSON.stringify(
          item.content.map(([type, text]) => ({ type, text }))
        ),
        isPublished: true,
      },
    });

    created++;
    console.log(`Published: ${lesson.title} (${item.content.length} steps)`);
  }

  const summary = await prisma.lesson.groupBy({
    by: ["isPublished"],
    where: { topic: { subjectId: subject.id } },
    _count: { id: true },
  });

  const total = await prisma.lesson.count({
    where: { topic: { subjectId: subject.id } },
  });

  console.log("\nS1 Mathematics lesson batch complete.");
  console.log(`New lessons published: ${created}`);
  console.log(`Existing lessons preserved: ${preserved}`);
  console.log(`Total Mathematics lessons: ${total}`);
  console.log("Published/draft breakdown:", summary);
  console.log("No NESA past-paper questions were fabricated or imported.");
}

main()
  .catch((error) => {
    console.error("S1 Mathematics lesson creation failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
