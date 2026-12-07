const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const lessons = [
{
unit:1, slug:"s2-unit-01-indices-and-surds", title:"Indices and Surds", minutes:30,
content:[
["Introduction","Indices are powers or exponents. They provide a shorter way to express repeated multiplication. Surds are roots that cannot be simplified into rational numbers."],
["Laws of indices","For a non-zero base a: a^m × a^n = a^(m+n); a^m ÷ a^n = a^(m-n); (a^m)^n = a^(mn); a^0 = 1; and a^(-n) = 1/a^n. These laws help simplify expressions."],
["Worked examples: indices","2^3 × 2^4 = 2^7 = 128. Also, 5^6 ÷ 5^2 = 5^4 = 625. For a non-zero a, a^0 = 1."],
["Standard form","Standard form expresses a number as A × 10^n, where 1 ≤ A < 10 and n is an integer. For example, 450000 = 4.5 × 10^5, while 0.00032 = 3.2 × 10^-4."],
["Understanding surds","A surd is an irrational root expressed exactly, such as √2, √3 or √5. A square root that simplifies to a rational number is not a surd; for example √9 = 3."],
["Simplifying and operating on surds","Simplify by taking out perfect-square factors: √12 = √(4 × 3) = 2√3. Like surds can be added: 3√2 + 2√2 = 5√2. Multiplication uses √a × √b = √(ab) for non-negative a and b."],
["Conjugates and rationalisation","The conjugate of a + √b is a - √b. Multiplying by a conjugate can remove a surd from a denominator. For example, 1/√2 = √2/2 after multiplying numerator and denominator by √2."],
["Learning activity","Express very large and very small numbers in standard form. Simplify √18 and √50. Then rationalise 3/√5 and solve simple equations involving powers."],
["Summary","You should be able to apply index laws, use standard form, simplify surds, identify conjugates, perform operations and rationalise denominators."]
]},
{
unit:2, slug:"s2-unit-02-polynomials", title:"Polynomials: Operations and Factorisation", minutes:35,
content:[
["Introduction","A polynomial is an algebraic expression made from variables, coefficients and non-negative integer powers of variables. Examples include 3x² + 2x - 5 and 4a - 7."],
["Classifying polynomials","A monomial has one term, a binomial has two terms and a trinomial has three terms. The degree is the highest power of the variable. For example, 5x³ + 2x² - 1 has degree 3."],
["Like terms and operations","Like terms have the same variable parts and powers. Add or subtract their coefficients. For example, 3x + 5x - 2 = 8x - 2. When multiplying, expand brackets and collect like terms."],
["Expansion","Use the distributive law: a(b + c) = ab + ac. For example, 3(x + 4) = 3x + 12. For two brackets, (x + 2)(x + 3) = x² + 5x + 6."],
["Algebraic identities","Important identities include (a + b)² = a² + 2ab + b²; (a - b)² = a² - 2ab + b²; and (a + b)(a - b) = a² - b². Learn to recognise when each identity applies."],
["Factorisation by common factors and grouping","Factorisation reverses expansion. For example, 6x + 9 = 3(2x + 3). Grouping can be used when terms share factors in pairs: ax + ay + bx + by = a(x+y) + b(x+y) = (a+b)(x+y)."],
["Quadratic factorisation","For x² + 5x + 6, find two numbers whose product is 6 and sum is 5. They are 2 and 3, so x² + 5x + 6 = (x+2)(x+3). Check by expanding."],
["Learning activity","Classify expressions by degree and number of terms. Expand (x+4)(x+2), factorise 4x² + 8x, and factorise x² - 9. Verify each factorisation by expanding the answer."],
["Summary","You should be able to classify polynomials, calculate their numerical values, perform operations, expand expressions, use identities and factorise using common factors, grouping and quadratic methods."]
]},
{
unit:3, slug:"s2-unit-03-simultaneous-linear-equations-and-inequalities", title:"Simultaneous Linear Equations and Inequalities", minutes:40,
content:[
["Introduction","A system of simultaneous equations contains two or more equations whose unknowns must satisfy all equations at the same time. In this unit, the main focus is two linear equations in two unknowns and compound inequalities."],
["Types of systems","An independent system has one solution. A dependent system has infinitely many solutions because the equations represent the same line. An inconsistent system has no solution because the equations cannot both be satisfied."],
["Substitution method","Rearrange one equation to make one variable the subject, then substitute that expression into the other equation. Solve for one variable and substitute back to find the other."],
["Worked example: substitution","Solve x + y = 7 and x - y = 1. From the first equation, x = 7 - y. Substitute: 7 - y - y = 1, so 2y = 6 and y = 3. Therefore x = 4."],
["Elimination and comparison","In elimination, multiply equations if necessary so that one variable has equal or opposite coefficients, then add or subtract. In comparison, make the same variable the subject in both equations and equate the expressions."],
["Cramer's rule","For ax + by = e and cx + dy = f, define D = ad - bc. If D is not zero, x = (ed - bf)/D and y = (af - ec)/D. This is another method for solving two linear equations."],
["Compound inequalities","A compound inequality combines conditions. For example, 2 < x + 1 ≤ 6 gives 1 < x ≤ 5 after subtracting 1 from all three parts. Represent the solution on a number line."],
["Graphical interpretation","Each linear equation represents a straight line. The intersection of two non-parallel lines gives the simultaneous solution. Parallel distinct lines have no intersection; coincident lines represent infinitely many solutions."],
["Learning activity","Solve a pair of equations using substitution and elimination. Compare the results. Then solve a compound inequality and represent its solution on a number line. Explain how a graph can show whether a system has one, none or infinitely many solutions."],
["Summary","You should be able to classify systems, solve simultaneous equations using substitution, comparison, elimination and Cramer's rule, model word problems and solve compound inequalities."]
]},
{
unit:4, slug:"s2-unit-04-multiplier-for-proportional-change", title:"Multipliers for Proportional Change", minutes:25,
content:[
["Introduction","A multiplier provides a direct way to calculate a new quantity after a proportional increase or decrease. It is useful in money, business, accounting and everyday comparisons."],
["Increasing by a percentage","To increase an amount by n%, use the multiplier 1 + n/100. New amount = original amount × multiplier. An increase of 15% therefore uses multiplier 1.15."],
["Decreasing by a percentage","To decrease an amount by n%, use the multiplier 1 - n/100. A reduction of 20% uses multiplier 0.80. The new amount is the original amount multiplied by 0.80."],
["Worked example: increase","A price of 8,000 increases by 12%. Multiplier = 1.12. New price = 8,000 × 1.12 = 8,960."],
["Worked example: decrease","A quantity of 500 decreases by 8%. Multiplier = 0.92. New quantity = 500 × 0.92 = 460."],
["Repeated proportional changes","For successive changes, multiply the relevant multipliers. An increase of 10% followed by a decrease of 10% uses 1.10 × 0.90 = 0.99. The final amount is 99% of the original, not the original amount."],
["Ratios and sharing","Simplify ratios by dividing all parts by their greatest common factor. To share an amount in a ratio, add the parts, divide the total by the sum, then multiply by each part."],
["Learning activity","Calculate the new prices after a 7% increase and a 15% decrease. Compare two successive percentage changes with one equivalent overall multiplier."],
["Summary","You should be able to simplify ratios, share quantities proportionally and apply multipliers to calculate increases, decreases and successive proportional changes."]
]},
{
unit:5, slug:"s2-unit-05-thales-theorem", title:"Thales' Theorem and the Midpoint Theorem", minutes:30,
content:[
["Introduction","Thales' theorem connects parallel lines and proportional lengths in triangles. It is useful for finding unknown lengths and understanding similar shapes."],
["Midpoint theorem","In a triangle, the line segment joining the midpoints of two sides is parallel to the third side and has half its length."],
["Thales' theorem","When a line is drawn parallel to one side of a triangle and intersects the other two sides, it divides those sides proportionally. If D lies on AB and E lies on AC with DE parallel to BC, then AD/DB = AE/EC."],
["Similar triangles","The smaller triangle formed by the parallel line is similar to the original triangle. Corresponding angles are equal and corresponding side lengths have the same ratio."],
["Worked example","In triangle ABC, D and E lie on AB and AC, and DE is parallel to BC. If AD = 4, DB = 6 and AE = 8, then AD/DB = AE/EC gives 4/6 = 8/EC. Therefore EC = 12."],
["Converse of Thales' theorem","The converse allows us to establish that two lines are parallel. If a line divides two sides of a triangle in the same proportion, then it is parallel to the third side, under the theorem's conditions."],
["Applying the theorem","Identify the parallel lines, mark corresponding segments and write the correct proportion before substituting values. Keep corresponding sides in the same order."],
["Learning activity","Draw a triangle and construct the segment joining the midpoints of two sides. Measure and compare it with the third side. Then solve length problems using Thales' theorem and its converse."],
["Summary","You should be able to state the midpoint theorem and Thales' theorem, recognise similar triangles, calculate proportional lengths and use the converse to establish parallelism."]
]},
{
unit:6, slug:"s2-unit-06-pythagoras-s-theorem", title:"Pythagoras' Theorem", minutes:25,
content:[
["Introduction","Pythagoras' theorem relates the three side lengths of a right-angled triangle. It is used to calculate an unknown side when the other two sides are known."],
["Recognising the hypotenuse","The hypotenuse is the side opposite the right angle. It is always the longest side of a right-angled triangle. The other two sides are called the shorter sides or legs."],
["The theorem","For a right-angled triangle with shorter sides a and b and hypotenuse c: a² + b² = c². The theorem applies only to right-angled triangles."],
["Finding the hypotenuse","If the shorter sides are 6 cm and 8 cm, then c² = 6² + 8² = 36 + 64 = 100. Therefore c = 10 cm."],
["Finding a shorter side","If the hypotenuse is 13 cm and one shorter side is 5 cm, then the other side squared is 13² - 5² = 169 - 25 = 144. The missing side is 12 cm."],
["Checking a right angle","For a triangle with side lengths a, b and c, where c is the longest side, if a² + b² = c², the triangle is right-angled. This is the converse of Pythagoras' theorem."],
["Practical applications","The theorem can be used to find a diagonal, the shortest straight-line distance across a rectangular area or a missing side in a construction diagram. Draw and label the right angle before calculating."],
["Learning activity","Draw a right-angled triangle with shorter sides 9 cm and 12 cm. Calculate the hypotenuse. Then test whether a triangle with sides 7 cm, 24 cm and 25 cm is right-angled."],
["Summary","You should be able to identify the hypotenuse, state and apply Pythagoras' theorem, find any missing side and use the converse to test for a right angle."]
]},
{
unit:7, slug:"s2-unit-07-vectors", title:"Vectors and Vector Operations", minutes:30,
content:[
["Introduction","A vector is a quantity with both magnitude and direction. A scalar has magnitude only. Displacement and velocity are examples of vectors; mass and temperature are examples of scalars."],
["Vector notation","A vector can be represented by an arrow or by its components. In a Cartesian plane, a vector may be written as (a,b), meaning a horizontal component a and a vertical component b."],
["Equality of vectors","Two vectors are equal if they have the same magnitude and direction, even if they are drawn at different positions."],
["Adding vectors","Add corresponding components: (a,b) + (c,d) = (a+c,b+d). Graphically, vectors can be added using the head-to-tail method or the parallelogram rule."],
["Subtracting and scalar multiplication","Subtract corresponding components: (a,b) - (c,d) = (a-c,b-d). Multiplying by a scalar k gives k(a,b) = (ka,kb). A negative scalar reverses direction."],
["Magnitude of a vector","For vector v = (a,b), its magnitude is |v| = √(a² + b²). This follows from Pythagoras' theorem because the components form perpendicular sides of a right triangle."],
["Worked example","Let u = (3,4) and v = (1,2). Then u + v = (4,6), u - v = (2,2), and 2u = (6,8). The magnitude of u is √(3² + 4²) = 5."],
["Learning activity","Represent two vectors on graph paper. Add them using components and the parallelogram rule. Calculate the magnitude of each vector and compare the two methods."],
["Summary","You should be able to distinguish vectors from scalars, represent vectors in a Cartesian plane, test equality, perform vector operations and calculate magnitude."]
]},
{
unit:8, slug:"s2-unit-08-parallel-and-orthogonal-projections", title:"Parallel and Orthogonal Projections", minutes:25,
content:[
["Introduction","Projection is a way of representing a geometric figure or object through its image on a line or plane. This unit studies parallel and orthogonal projections."],
["Parallel projection","In parallel projection, projectors travel in parallel directions. The resulting image depends on the direction of projection and the plane or line onto which the figure is projected."],
["Orthogonal projection","Orthogonal projection uses projectors perpendicular to the projection line or plane. The right-angle relationship is central to constructing and interpreting the image."],
["Comparing projections","Both methods represent geometric objects, but the direction of the projectors differs. In orthogonal projection, the projectors meet the projection plane at right angles; in parallel projection, they remain parallel to one another."],
["Constructing an image","Identify the original figure and projection direction. Draw the projectors according to the required method, locate their intersections with the projection line or plane and join the resulting image points in the correct order."],
["Technical drawing","Projection methods are used in technical and scientific drawing to communicate the shape and position of objects. Accurate construction and clear labelling are essential."],
["Learning activity","Observe drawings of objects represented using parallel and orthogonal projection. Identify the type of projection and explain which geometric properties are visible. Construct an image of a simple shape using each method."],
["Summary","You should be able to identify parallel and orthogonal projections, explain their differences and construct images of geometric figures using each method."]
]},
{
unit:9, slug:"s2-unit-09-isometries", title:"Isometries: Reflection, Translation, Rotation and Symmetry", minutes:35,
content:[
["Introduction","An isometry is a transformation that preserves distances and angles. The image has the same size and shape as the original figure, so the two figures are congruent."],
["Reflection","A reflection flips a figure across a line called the mirror line or axis of reflection. Each point and its image lie on opposite sides of the mirror line at equal perpendicular distances."],
["Translation","A translation moves every point by the same distance and in the same direction. It can be described by a translation vector. The orientation and size of the figure remain unchanged."],
["Rotation","A rotation turns a figure around a fixed centre through a specified angle and direction. Every point moves along a circular arc centred at the rotation centre."],
["Central symmetry","A central symmetry maps a point to the opposite side of a fixed centre at the same distance. The centre is the midpoint of the segment joining a point and its image. It is equivalent to a half-turn rotation."],
["Coordinates of transformations","For reflection in the x-axis, (x,y) maps to (x,-y). For reflection in the y-axis, (x,y) maps to (-x,y). A translation by (a,b) maps (x,y) to (x+a,y+b). A 90° anticlockwise rotation about the origin maps (x,y) to (-y,x)."],
["Composite transformations","A composite transformation applies more than one transformation in sequence. The order matters: applying a reflection and then a translation may produce a different image from applying them in the reverse order."],
["Learning activity","Plot a simple polygon on graph paper. Construct its image under reflection, translation and rotation. Record the coordinates before and after each transformation, then perform a sequence of two transformations."],
["Summary","You should be able to identify and construct central symmetry, reflection, translation and rotation, determine image coordinates and apply composite transformations while preserving congruence."]
]},
{
unit:10, slug:"s2-unit-10-statistics-grouped-data", title:"Statistics: Grouped Data", minutes:35,
content:[
["Introduction","Grouped data are observations organised into class intervals. Grouping makes large data sets easier to summarise, represent and interpret."],
["Class intervals and frequency","A class interval is a range of values. Frequency is the number of observations in that interval. A frequency distribution table lists each class and its frequency."],
["Cumulative frequency","Cumulative frequency is the running total of frequencies. It helps show how many observations are at or below a particular class boundary and supports the analysis of medians and quartiles."],
["Measures of central tendency","For grouped data, the estimated mean is calculated using class midpoints: sum of (frequency × midpoint) divided by total frequency. The modal class has the highest frequency. The median class contains the middle observation."],
["Worked example: grouped mean","Suppose class midpoints are 5, 15 and 25, with frequencies 2, 3 and 1. The estimated mean is (2×5 + 3×15 + 1×25)/(2+3+1) = 80/6 ≈ 13.33."],
["Median and mode","Use cumulative frequencies to locate the class containing the middle observation. The modal class is the interval with the greatest frequency. Grouped-data estimates may not give the exact original median or mode."],
["Graphical representation","A histogram represents grouped data using adjoining bars. A frequency polygon joins points plotted at class midpoints. Superposed frequency polygons allow distributions to be compared. Pie charts can also represent grouped categories."],
["Learning activity","Collect a set of measurements, group them into suitable intervals, construct a frequency and cumulative frequency table, identify the modal and median classes, estimate the mean and draw a histogram and frequency polygon."],
["Summary","You should be able to group observations, construct frequency tables, calculate cumulative frequencies, estimate mean and median, identify modal classes and interpret histograms and frequency polygons."]
]},
{
unit:11, slug:"s2-unit-11-tree-and-venn-diagrams", title:"Tree and Venn Diagrams in Probability", minutes:30,
content:[
["Introduction","Tree diagrams and Venn diagrams are ways to organise information about events. They help count outcomes and calculate probabilities."],
["Tree diagrams","A tree diagram shows possible outcomes through branches. Each branch represents a possible result at a stage of an experiment. The complete paths show the possible combined outcomes."],
["Multiplying along branches","For successive independent stages, multiply the probabilities along a path to find the probability of that sequence. Add the probabilities of separate paths when they represent the event being considered."],
["Mutually exclusive events","Two events are mutually exclusive if they cannot happen at the same time. For mutually exclusive events A and B, P(A or B) = P(A) + P(B)."],
["Independent events","Two events are independent when the occurrence of one does not change the probability of the other. For independent events, P(A and B) = P(A) × P(B)."],
["Venn diagrams","A Venn diagram uses overlapping regions to show relationships between sets or events. The overlap represents the intersection, while the combined regions represent the union. The outside region represents outcomes not in the sets."],
["Worked example","A fair coin is tossed twice. The four equally likely outcomes are HH, HT, TH and TT. The probability of two heads is 1/4. The probability of at least one head is 3/4."],
["Learning activity","Construct a tree diagram for two successive coin tosses. Then use a Venn diagram to represent two overlapping groups. Identify whether selected events are mutually exclusive, independent, both or neither, and explain your reasoning."],
["Summary","You should be able to construct and interpret tree and Venn diagrams, count outcomes, distinguish mutually exclusive from independent events and calculate probabilities using these diagrams."]
]}
];

async function main() {
  const fs = require("fs");
  const sourcePath = "research/rwanda-olevel/curriculum/mathematics/all_mathematics_units_source_extract.txt";
  if (!fs.existsSync(sourcePath)) throw new Error(`Official REB source extract missing: ${sourcePath}`);
  const source = fs.readFileSync(sourcePath, "utf8");

  const exam = await prisma.exam.findUnique({ where: { slug: "rwanda-o-level" } });
  if (!exam) throw new Error("Rwanda O-Level exam not found.");

  const subject = await prisma.subject.findFirst({
    where: { examId: exam.id, slug: "mathematics" }
  });
  if (!subject) throw new Error("Rwanda Mathematics subject not found.");

  let created = 0;
  let preserved = 0;

  for (const item of lessons) {
    const sourceHeading = new RegExp(`S2 UNIT ${item.unit}:`, "i");
    if (!sourceHeading.test(source)) {
      throw new Error(`S2 Unit ${item.unit} is not present in the official REB source extract.`);
    }

    const topic = await prisma.topic.findFirst({
      where: { subjectId: subject.id, slug: item.slug }
    });
    if (!topic) throw new Error(`Topic not found: ${item.slug}`);

    const existing = await prisma.lesson.findFirst({
      where: { topicId: topic.id, title: item.title },
      select: { id: true, isPublished: true }
    });

    if (existing) {
      preserved++;
      console.log(`Preserved: ${item.title} (published: ${existing.isPublished})`);
      continue;
    }

    await prisma.lesson.create({
      data: {
        topicId: topic.id,
        title: item.title,
        order: 0,
        estimatedMinutes: item.minutes,
        content: JSON.stringify(item.content.map(([type, text]) => ({ type, text }))),
        isPublished: true
      }
    });

    created++;
    console.log(`Published: ${item.title} (${item.content.length} steps)`);
  }

  const total = await prisma.lesson.count({ where: { topic: { subjectId: subject.id } } });
  const s2Total = await prisma.lesson.count({
    where: { topic: { subjectId: subject.id, slug: { startsWith: "s2-" } } }
  });
  const published = await prisma.lesson.count({
    where: { topic: { subjectId: subject.id }, isPublished: true }
  });

  console.log("\nS2 MATHEMATICS IMPORT COMPLETE");
  console.log(`New lessons published: ${created}`);
  console.log(`Existing lessons preserved: ${preserved}`);
  console.log(`Published S2 lessons: ${s2Total}/11`);
  console.log(`All published Mathematics lessons: ${published}`);
  console.log(`Total Mathematics lessons: ${total}`);
  console.log("No official NESA past-paper questions were fabricated or imported.");
}

main()
  .catch(error => {
    console.error("S2 Mathematics import failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
