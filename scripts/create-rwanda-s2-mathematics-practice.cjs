const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const SOURCE = "BASIRA_PRACTICE_RWA_OLEVEL_MATHS_V1";

const q = (prompt, options, correct, difficulty, explanation) => ({
  prompt, options, correct, difficulty, explanation,
});

const units = [
  {
    slug: "s2-unit-01-indices-and-surds",
    questions: [
      q("Simplify 2³ × 2⁴.", ["2⁷", "2¹²", "2¹", "2⁴"], 0, "EASY", "When multiplying powers with the same base, add the exponents: 3 + 4 = 7."),
      q("Simplify 5⁶ ÷ 5².", ["5⁸", "5⁴", "5³", "5¹²"], 1, "EASY", "When dividing powers with the same base, subtract the exponents: 6 − 2 = 4."),
      q("Evaluate (3²)³.", ["3⁵", "3⁶", "3⁹", "3¹"], 1, "MEDIUM", "A power raised to another power requires multiplying exponents: 2 × 3 = 6."),
      q("Express 0.00072 in standard form.", ["7.2 × 10⁻⁴", "72 × 10⁻⁴", "7.2 × 10⁴", "0.72 × 10⁻³"], 0, "MEDIUM", "Move the decimal four places to the right to obtain 7.2, giving 7.2 × 10⁻⁴."),
      q("Simplify √72.", ["6√2", "8√2", "3√8", "12√2"], 0, "MEDIUM", "√72 = √(36 × 2) = 6√2."),
      q("Simplify 3√5 + 2√5.", ["5√5", "5√10", "6√5", "√25"], 0, "EASY", "Like surds are added by adding their coefficients: 3 + 2 = 5."),
      q("Rationalise the denominator of 4/√3.", ["4√3/3", "√3/4", "4√3", "3√4"], 0, "MEDIUM", "Multiply numerator and denominator by √3 to obtain 4√3/3."),
      q("What is the conjugate of 5 + √2?", ["5 − √2", "−5 + √2", "5 + 2√2", "√5 − 2"], 0, "EASY", "The conjugate changes the sign between the rational and surd terms."),
      q("Solve 2ˣ = 32.", ["4", "5", "6", "8"], 1, "MEDIUM", "Since 32 = 2⁵, x = 5."),
      q("Simplify (√12 × √3) + √16.", ["10", "8", "12", "6"], 0, "HARD", "√12 × √3 = √36 = 6, and √16 = 4; total = 10."),
    ],
  },
  {
    slug: "s2-unit-02-polynomials",
    questions: [
      q("What is the degree of 7x⁴ − 3x² + 5?", ["2", "3", "4", "5"], 2, "EASY", "The degree is the highest exponent of the variable, which is 4."),
      q("How many terms are in 3x² + 2x − 7?", ["1", "2", "3", "4"], 2, "EASY", "The expression has three terms separated by plus or minus signs."),
      q("Simplify (3x + 2) + (x − 5).", ["4x − 3", "4x + 7", "2x − 3", "3x − 3"], 0, "EASY", "Collect like terms: 3x + x = 4x and 2 − 5 = −3."),
      q("Expand 2x(3x − 4).", ["6x² − 8x", "6x − 8", "5x² − 4x", "6x² − 4"], 0, "EASY", "Multiply 2x by each term inside the bracket."),
      q("Expand (x + 3)(x + 2).", ["x² + 5x + 6", "x² + 6x + 5", "x² + x + 6", "x² + 5"], 0, "MEDIUM", "Expansion gives x² + 2x + 3x + 6 = x² + 5x + 6."),
      q("Factorise 6x + 12.", ["6(x + 2)", "3(x + 4)", "2(3x + 12)", "6(x + 12)"], 0, "EASY", "The highest common factor is 6."),
      q("Factorise x² − 9.", ["(x − 3)(x + 3)", "(x − 9)(x + 1)", "(x − 3)²", "(x + 9)(x − 1)"], 0, "MEDIUM", "This is a difference of two squares: x² − 3²."),
      q("Factorise x² + 7x + 12.", ["(x + 3)(x + 4)", "(x + 2)(x + 6)", "(x − 3)(x − 4)", "(x + 1)(x + 12)"], 0, "MEDIUM", "The two numbers with product 12 and sum 7 are 3 and 4."),
      q("Find the value of 2x² − 3x + 1 when x = 2.", ["3", "5", "7", "9"], 0, "MEDIUM", "Substitute x = 2: 2(4) − 6 + 1 = 3."),
      q("Factorise 2x² + 7x + 3.", ["(2x + 1)(x + 3)", "(2x + 3)(x + 1)", "(x + 1)(x + 3)", "(2x − 1)(x − 3)"], 0, "HARD", "Expanding (2x + 1)(x + 3) gives 2x² + 7x + 3."),
    ],
  },
  {
    slug: "s2-unit-03-simultaneous-linear-equations-and-inequalities",
    questions: [
      q("Solve x + y = 9 and x − y = 3.", ["x = 6, y = 3", "x = 3, y = 6", "x = 5, y = 4", "x = 7, y = 2"], 0, "EASY", "Adding the equations gives 2x = 12, so x = 6 and y = 3."),
      q("Solve 2x + y = 11 and x + y = 7.", ["x = 4, y = 3", "x = 3, y = 4", "x = 5, y = 1", "x = 2, y = 5"], 0, "MEDIUM", "Subtract the second equation from the first: x = 4; then y = 3."),
      q("Which system has no solution?", ["x + y = 4; x + y = 7", "x + y = 4; x − y = 2", "2x + y = 5; x + y = 3", "x = 2; y = 3"], 0, "MEDIUM", "The same left-hand expression cannot equal both 4 and 7."),
      q("Solve 3x − 6 = 0.", ["x = 2", "x = −2", "x = 3", "x = 6"], 0, "EASY", "Add 6 and divide by 3 to obtain x = 2."),
      q("Solve the compound inequality 2 < x + 1 < 6.", ["1 < x < 5", "2 < x < 6", "1 < x < 7", "3 < x < 5"], 0, "MEDIUM", "Subtract 1 from all three parts of the inequality."),
      q("Solve 3x + 2 ≤ 14.", ["x ≤ 4", "x ≥ 4", "x ≤ 5", "x ≥ 5"], 0, "EASY", "Subtract 2, then divide by 3: x ≤ 4."),
      q("Which pair satisfies x + y = 10 and 2x + y = 14?", ["x = 4, y = 6", "x = 6, y = 4", "x = 3, y = 7", "x = 5, y = 5"], 0, "MEDIUM", "Subtracting the first equation from the second gives x = 4, then y = 6."),
      q("A pen and a book cost 900 RWF together. Two pens and one book cost 1,200 RWF. What is the cost of one pen?", ["300 RWF", "400 RWF", "500 RWF", "600 RWF"], 0, "MEDIUM", "Subtract the first total from the second: one additional pen costs 300 RWF."),
      q("What is the solution of x > 2 and x ≤ 5?", ["2 < x ≤ 5", "2 ≤ x ≤ 5", "2 < x < 5", "x ≥ 5"], 0, "MEDIUM", "Both conditions must hold, so x is greater than 2 and no greater than 5."),
      q("The lines y = 2x + 1 and y = 2x − 3 are:", ["Parallel and distinct", "Perpendicular", "The same line", "Intersecting at every point"], 0, "HARD", "They have equal gradients but different intercepts, so they are parallel and distinct."),
    ],
  },
  {
    slug: "s2-unit-04-multiplier-for-proportional-change",
    questions: [
      q("A quantity increases by 20%. What is its multiplier?", ["1.2", "0.2", "0.8", "2.0"], 0, "EASY", "An increase of 20% gives 1 + 0.20 = 1.2."),
      q("A price decreases by 15%. What multiplier is applied?", ["0.85", "1.15", "0.15", "0.95"], 0, "EASY", "A decrease of 15% leaves 85%, giving a multiplier of 0.85."),
      q("Increase 500 by 12%.", ["560", "550", "512", "620"], 0, "EASY", "500 × 1.12 = 560."),
      q("Decrease 800 by 25%.", ["600", "650", "700", "750"], 0, "EASY", "800 × 0.75 = 600."),
      q("A quantity becomes 360 after a 20% increase. What was the original quantity?", ["300", "288", "320", "340"], 0, "MEDIUM", "Original × 1.2 = 360, so original = 360 ÷ 1.2 = 300."),
      q("A value of 640 is reduced by 10%, then increased by 10%. What is the final value?", ["633.6", "640", "646.4", "576"], 0, "HARD", "640 × 0.9 × 1.1 = 633.6; successive percentage changes do not cancel."),
      q("Share 840 in the ratio 3:4. What is the larger share?", ["480", "360", "420", "520"], 0, "MEDIUM", "There are 7 parts; each is 120, so the larger share is 4 × 120 = 480."),
      q("A salary of 150,000 RWF increases by 8%. Find the new salary.", ["162,000 RWF", "158,000 RWF", "160,000 RWF", "168,000 RWF"], 0, "MEDIUM", "150,000 × 1.08 = 162,000 RWF."),
      q("After a 30% decrease, a value is 210. Find the original value.", ["300", "270", "280", "330"], 0, "MEDIUM", "The remaining multiplier is 0.7; 210 ÷ 0.7 = 300."),
      q("A quantity is increased by 10% twice. What single multiplier gives the same result?", ["1.21", "1.20", "1.10", "1.02"], 0, "HARD", "Apply the multiplier twice: 1.1 × 1.1 = 1.21."),
    ],
  },
  {
    slug: "s2-unit-05-thales-theorem",
    questions: [
      q("In triangle ABC, D lies on AB and E lies on AC, with DE parallel to BC. Which relationship follows from Thales' theorem?", ["AD/AB = AE/AC", "AD/DB = AC/AE only", "AB = AC always", "DE = BC always"], 0, "EASY", "A line parallel to one side of a triangle divides the other two sides proportionally."),
      q("If AD = 3 cm, DB = 2 cm and AE = 6 cm, find EC when DE is parallel to BC.", ["4 cm", "3 cm", "5 cm", "6 cm"], 0, "MEDIUM", "AD/DB = AE/EC, so 3/2 = 6/EC and EC = 4 cm."),
      q("A triangle has sides 6 cm, 8 cm and 10 cm. A similar triangle has corresponding shortest side 9 cm. What is its longest side?", ["15 cm", "12 cm", "14 cm", "18 cm"], 0, "MEDIUM", "The scale factor is 9/6 = 1.5; 10 × 1.5 = 15 cm."),
      q("Two corresponding lengths in similar triangles are 4 cm and 10 cm. What is the scale factor from the smaller to the larger triangle?", ["2.5", "2", "4", "6"], 0, "EASY", "Divide the larger corresponding length by the smaller: 10 ÷ 4 = 2.5."),
      q("A triangle has base 8 cm and height 5 cm. A similar triangle has scale factor 3. What is its area?", ["180 cm²", "120 cm²", "60 cm²", "360 cm²"], 0, "HARD", "Original area is 20 cm². Areas scale by 3² = 9, giving 180 cm²."),
      q("In a triangle, a segment joins the midpoints of two sides. How is it related to the third side?", ["It is parallel and half its length", "It is equal and perpendicular", "It is twice its length", "It is always perpendicular"], 0, "EASY", "The midpoint theorem states that the joining segment is parallel to and half the third side."),
      q("If a line divides two sides of a triangle in the same ratio, what can be concluded about the line?", ["It is parallel to the third side", "It is perpendicular to the third side", "It bisects the third side", "It is equal to the third side"], 0, "MEDIUM", "This is the converse of Thales' theorem."),
      q("A parallel segment is 5 cm while the corresponding full side is 15 cm. What is the ratio of their lengths?", ["1:3", "1:2", "2:3", "3:1"], 0, "EASY", "5:15 simplifies to 1:3."),
      q("Two similar triangles have corresponding sides in the ratio 2:5. What is the ratio of their areas?", ["4:25", "2:5", "4:10", "8:125"], 0, "HARD", "The area ratio is the square of the side ratio: 2²:5² = 4:25."),
      q("A vertical pole casts a 4 m shadow. At the same time, a 1.5 m stick casts a 2 m shadow. How tall is the pole?", ["3 m", "2.5 m", "4 m", "5 m"], 0, "MEDIUM", "Similar triangles give pole height/4 = 1.5/2, so the height is 3 m."),
    ],
  },
  {
    slug: "s2-unit-06-pythagoras-s-theorem",
    questions: [
      q("A right triangle has perpendicular sides 3 cm and 4 cm. Find the hypotenuse.", ["5 cm", "6 cm", "7 cm", "4 cm"], 0, "EASY", "√(3² + 4²) = √25 = 5 cm."),
      q("A right triangle has hypotenuse 13 cm and one leg 5 cm. Find the other leg.", ["12 cm", "8 cm", "10 cm", "18 cm"], 0, "MEDIUM", "√(13² − 5²) = √144 = 12 cm."),
      q("Which side is the hypotenuse?", ["The side opposite the right angle", "The shortest side", "Any horizontal side", "The side adjacent to the smallest angle"], 0, "EASY", "The hypotenuse is always opposite the 90° angle and is the longest side."),
      q("A ladder 10 m long rests against a wall. Its foot is 6 m from the wall. How high does it reach?", ["8 m", "6 m", "4 m", "12 m"], 0, "MEDIUM", "Height = √(10² − 6²) = √64 = 8 m."),
      q("Which set of lengths forms a right-angled triangle?", ["6, 8, 10", "4, 5, 6", "5, 6, 8", "7, 8, 9"], 0, "MEDIUM", "6² + 8² = 36 + 64 = 100 = 10²."),
      q("A rectangle is 9 cm long and 12 cm wide. Find its diagonal.", ["15 cm", "18 cm", "21 cm", "10 cm"], 0, "EASY", "The diagonal is √(9² + 12²) = √225 = 15 cm."),
      q("A square has side 6 cm. What is the length of its diagonal?", ["6√2 cm", "12 cm", "3√2 cm", "36 cm"], 0, "MEDIUM", "By Pythagoras, diagonal = √(6² + 6²) = 6√2 cm."),
      q("A right triangle has hypotenuse 17 cm and one leg 8 cm. Find the other leg.", ["15 cm", "9 cm", "12 cm", "16 cm"], 0, "MEDIUM", "√(17² − 8²) = √225 = 15 cm."),
      q("A person walks 5 km east and then 12 km north. How far are they from the starting point?", ["13 km", "17 km", "7 km", "12 km"], 0, "EASY", "The perpendicular route forms a right triangle: √(5² + 12²) = 13 km."),
      q("A rectangular field measures 20 m by 21 m. What is the shortest straight distance between opposite corners?", ["29 m", "28 m", "30 m", "41 m"], 0, "HARD", "Diagonal = √(20² + 21²) = √841 = 29 m."),
    ],
  },
  {
    slug: "s2-unit-07-vectors",
    questions: [
      q("Which notation represents a vector?", ["A quantity with magnitude and direction", "A quantity with magnitude only", "A unit without direction", "A scalar number only"], 0, "EASY", "A vector has both magnitude and direction."),
      q("If a = (2, 3) and b = (4, 1), find a + b.", ["(6, 4)", "(2, 2)", "(8, 3)", "(6, 3)"], 0, "EASY", "Add corresponding components: (2 + 4, 3 + 1) = (6, 4)."),
      q("If a = (7, 5) and b = (2, 3), find a − b.", ["(5, 2)", "(9, 8)", "(5, 8)", "(2, 2)"], 0, "EASY", "Subtract corresponding components: (7 − 2, 5 − 3) = (5, 2)."),
      q("Find the magnitude of vector (3, 4).", ["5", "7", "12", "1"], 0, "EASY", "Magnitude = √(3² + 4²) = 5."),
      q("Find 3(2, −1).", ["(6, −3)", "(5, 2)", "(6, 3)", "(2, −3)"], 0, "EASY", "Multiply each component by 3."),
      q("If position vector OA = (2, 5), what are the coordinates of A?", ["(2, 5)", "(5, 2)", "(−2, −5)", "(0, 5)"], 0, "EASY", "The position vector from the origin gives the point's coordinates."),
      q("If A = (1, 2) and B = (5, 7), find vector AB.", ["(4, 5)", "(6, 9)", "(−4, −5)", "(5, 4)"], 0, "MEDIUM", "AB = B − A = (5 − 1, 7 − 2) = (4, 5)."),
      q("If vector a = (2, 4), which vector is parallel to a?", ["(1, 2)", "(2, 1)", "(4, 1)", "(−2, 4)"], 0, "MEDIUM", "(1, 2) is a scalar multiple of (2, 4)."),
      q("If a = (3, 2) and b = (1, 4), find 2a + b.", ["(7, 8)", "(5, 6)", "(7, 6)", "(8, 7)"], 0, "MEDIUM", "2a = (6, 4); adding b gives (7, 8)."),
      q("A vector has components (−6, 8). Find its magnitude.", ["10", "14", "2", "100"], 0, "HARD", "Magnitude = √(36 + 64) = √100 = 10."),
    ],
  },
  {
    slug: "s2-unit-08-parallel-and-orthogonal-projections",
    questions: [
      q("What is a parallel projection?", ["A projection using parallel projectors", "A projection using circular paths", "A projection that always changes scale", "A projection with no image"], 0, "EASY", "Parallel projection uses projectors that remain parallel to one another."),
      q("In an orthogonal projection, the projectors meet the projection plane at what angle?", ["90°", "45°", "60°", "180°"], 0, "EASY", "Orthogonal projectors are perpendicular to the projection plane."),
      q("Which instrument is useful for constructing accurate geometric projections?", ["Ruler and set square", "Measuring cup", "Thermometer", "Stopwatch"], 0, "EASY", "Geometrical instruments such as rulers and set squares support accurate construction."),
      q("A point is projected orthogonally onto the x-axis. Which coordinate changes to zero?", ["The y-coordinate", "The x-coordinate", "Both coordinates", "Neither coordinate"], 0, "MEDIUM", "The perpendicular projection onto the x-axis is (x, 0)."),
      q("What is the orthogonal projection of (4, 7) onto the x-axis?", ["(4, 0)", "(0, 7)", "(4, 7)", "(0, 0)"], 0, "MEDIUM", "The x-coordinate is retained and the y-coordinate becomes zero."),
      q("What is the orthogonal projection of (−3, 5) onto the y-axis?", ["(0, 5)", "(−3, 0)", "(−3, 5)", "(0, −3)"], 0, "MEDIUM", "The y-coordinate is retained and the x-coordinate becomes zero."),
      q("Which statement describes a parallel projection of a line segment onto a parallel plane?", ["Its image may retain a parallel direction", "It must become a circle", "It always becomes a point", "It must be perpendicular to itself"], 0, "MEDIUM", "Parallel projection preserves the direction of parallel lines under the projection."),
      q("What is the orthogonal projection of a point already on the projection plane?", ["The point itself", "The origin always", "A point outside the plane", "No image"], 0, "EASY", "A point on the plane projects onto itself."),
      q("A vertical object is projected orthogonally onto a horizontal plane. The projectors are:", ["Perpendicular to the plane", "Parallel to the plane", "Curved", "Randomly directed"], 0, "EASY", "Orthogonal means the projectors meet the plane at right angles."),
      q("Why are projections used in technical drawing?", ["To represent three-dimensional objects on drawing surfaces", "To calculate probabilities", "To solve polynomial equations", "To measure temperature"], 0, "MEDIUM", "Projection methods communicate the shape and form of objects in technical and scientific drawing."),
    ],
  },
  {
    slug: "s2-unit-09-isometries",
    questions: [
      q("Which transformation preserves lengths and angles?", ["Isometry", "Enlargement", "Non-uniform scaling", "Shear"], 0, "EASY", "An isometry preserves distances and angle measures."),
      q("A translation moves every point by the same:", ["Vector", "Angle only", "Distance from origin only", "Reflection line"], 0, "EASY", "A translation applies the same displacement vector to every point."),
      q("Under reflection in the x-axis, point (3, 4) maps to:", ["(3, −4)", "(−3, 4)", "(−3, −4)", "(4, 3)"], 0, "EASY", "Reflection in the x-axis changes the sign of the y-coordinate."),
      q("Under reflection in the y-axis, point (−2, 5) maps to:", ["(2, 5)", "(−2, −5)", "(2, −5)", "(5, −2)"], 0, "EASY", "Reflection in the y-axis changes the sign of the x-coordinate."),
      q("A rotation of 90° anticlockwise about the origin maps (x, y) to:", ["(−y, x)", "(y, −x)", "(−x, −y)", "(x, −y)"], 0, "MEDIUM", "A 90° anticlockwise rotation maps (x, y) to (−y, x)."),
      q("A translation by vector (2, −3) maps (4, 5) to:", ["(6, 2)", "(2, 8)", "(6, 8)", "(−2, 2)"], 0, "EASY", "Add the translation vector: (4 + 2, 5 − 3) = (6, 2)."),
      q("What is the image of (2, −1) under central symmetry about the origin?", ["(−2, 1)", "(2, 1)", "(−2, −1)", "(1, −2)"], 0, "MEDIUM", "Central symmetry about the origin maps (x, y) to (−x, −y)."),
      q("A rotation maps a point to another point while keeping its distance from which fixed point unchanged?", ["The centre of rotation", "The x-axis", "The y-axis", "Any vertex"], 0, "MEDIUM", "Every point remains at the same distance from the centre of rotation."),
      q("Which transformation reverses orientation?", ["Reflection", "Translation", "Rotation", "Identity"], 0, "MEDIUM", "Reflection reverses orientation, while translations and rotations preserve it."),
      q("A point is translated by (3, 2), then by (−1, 4). What is the single equivalent translation?", ["(2, 6)", "(4, 2)", "(−3, 6)", "(2, 2)"], 0, "HARD", "Add the vectors: (3 − 1, 2 + 4) = (2, 6)."),
    ],
  },
  {
    slug: "s2-unit-10-statistics-grouped-data",
    questions: [
      q("What is grouped data?", ["Data organised into classes or intervals", "Data with no observations", "Only data written as fractions", "Data arranged randomly without categories"], 0, "EASY", "Grouped data are organised into class intervals with corresponding frequencies."),
      q("What does frequency represent in a grouped frequency table?", ["Number of observations in a class", "The class width only", "The largest observation", "The number of classes squared"], 0, "EASY", "Frequency counts how many observations fall within a class."),
      q("For the class interval 10–19, what is its class width when using continuous boundaries 9.5–19.5?", ["10", "9", "19", "20"], 0, "MEDIUM", "Class width = 19.5 − 9.5 = 10."),
      q("Find the midpoint of the class interval 20–30.", ["25", "20", "30", "50"], 0, "EASY", "Class midpoint = (20 + 30) ÷ 2 = 25."),
      q("A grouped table has frequencies 3, 5, 7 and 5. Find the total frequency.", ["20", "15", "18", "25"], 0, "EASY", "Add all frequencies: 3 + 5 + 7 + 5 = 20."),
      q("Which class is the modal class?", ["The class with the highest frequency", "The class with the lowest frequency", "The first class", "The class with the widest interval"], 0, "EASY", "The modal class is the class interval with the greatest frequency."),
      q("For grouped data, the estimated mean is calculated using:", ["Σ(f × midpoint) ÷ Σf", "Σf ÷ number of classes", "Largest value − smallest value", "Σmidpoint ÷ Σf"], 0, "MEDIUM", "Multiply each class midpoint by its frequency, add the products, then divide by total frequency."),
      q("What is cumulative frequency?", ["Running total of frequencies", "Difference between class limits", "Product of frequencies", "Average of class midpoints"], 0, "EASY", "Cumulative frequency is the running total as classes are accumulated."),
      q("Which graph is commonly used to represent grouped continuous data?", ["Histogram", "Pictogram only", "Venn diagram", "Tree diagram"], 0, "EASY", "A histogram represents grouped continuous data using adjacent bars."),
      q("A grouped distribution has total frequency 40. The estimated mean is 18. What is Σ(f × midpoint)?", ["720", "58", "400", "22"], 0, "MEDIUM", "Mean = Σ(f × midpoint)/Σf, so the sum is 18 × 40 = 720."),
    ],
  },
  {
    slug: "s2-unit-11-tree-and-venn-diagrams",
    questions: [
      q("What does a branch in a probability tree diagram represent?", ["A possible outcome at a stage", "The total sample space only", "A class interval", "A vector"], 0, "EASY", "Each branch represents a possible outcome of an event or stage."),
      q("A fair coin is tossed once. What is the probability of getting a head?", ["1/2", "1/4", "1", "0"], 0, "EASY", "There are two equally likely outcomes, and one is a head."),
      q("A fair coin is tossed twice. What is the probability of two heads?", ["1/4", "1/2", "3/4", "1/3"], 0, "MEDIUM", "The probability is 1/2 × 1/2 = 1/4."),
      q("Two events that cannot happen at the same time are called:", ["Mutually exclusive", "Independent", "Certain", "Complementary only"], 0, "EASY", "Mutually exclusive events have no outcomes in common."),
      q("If P(A) = 0.4 and P(B) = 0.5 for independent events, find P(A and B).", ["0.2", "0.9", "0.1", "0.4"], 0, "MEDIUM", "For independent events, multiply probabilities: 0.4 × 0.5 = 0.2."),
      q("In a class of 30 learners, 18 study French, 12 study English and 5 study both. How many study at least one of the two languages?", ["25", "30", "35", "17"], 0, "MEDIUM", "Use n(F ∪ E) = n(F) + n(E) − n(F ∩ E) = 18 + 12 − 5 = 25."),
      q("If 25 learners study at least one language in a class of 30, how many study neither?", ["5", "10", "15", "25"], 0, "EASY", "Neither = 30 − 25 = 5."),
      q("If P(A) = 0.35, what is the probability of not A?", ["0.65", "0.35", "1.35", "0.50"], 0, "EASY", "The complement probability is 1 − 0.35 = 0.65."),
      q("A bag contains 3 red and 2 blue balls. One ball is chosen and replaced before a second choice. What is the probability of two red balls?", ["9/25", "3/5", "6/25", "3/10"], 0, "MEDIUM", "With replacement, the events are independent: 3/5 × 3/5 = 9/25."),
      q("A Venn diagram shows n(A) = 14, n(B) = 11 and n(A ∩ B) = 4. Find n(A ∪ B).", ["21", "25", "29", "18"], 0, "MEDIUM", "n(A ∪ B) = 14 + 11 − 4 = 21."),
    ],
  },
];

async function main() {
  const exam = await prisma.exam.findUnique({
    where: { slug: "rwanda-o-level" },
  });
  if (!exam) throw new Error("Rwanda O-Level exam not found.");

  const subject = await prisma.subject.findUnique({
    where: { examId_slug: { examId: exam.id, slug: "mathematics" } },
  });
  if (!subject) throw new Error("Rwanda Mathematics subject not found.");

  if (units.length !== 11) throw new Error("Expected exactly 11 S2 units.");

  let created = 0;
  let skipped = 0;

  for (const unit of units) {
    if (unit.questions.length !== 10) {
      throw new Error(`${unit.slug} must contain exactly 10 questions.`);
    }

    const topic = await prisma.topic.findFirst({
      where: { subjectId: subject.id, slug: unit.slug },
    });
    if (!topic) throw new Error(`S2 topic not found: ${unit.slug}`);

    const lesson = await prisma.lesson.findFirst({
      where: { topicId: topic.id, isPublished: true },
    });
    if (!lesson) throw new Error(`No published lesson found for ${unit.slug}`);

    for (const item of unit.questions) {
      if (
        !item.prompt ||
        item.options.length !== 4 ||
        !Number.isInteger(item.correct) ||
        item.correct < 0 ||
        item.correct > 3 ||
        !["EASY", "MEDIUM", "HARD"].includes(item.difficulty) ||
        !item.explanation
      ) {
        throw new Error(`Invalid question in ${unit.slug}: ${item.prompt}`);
      }

      const existing = await prisma.question.findFirst({
        where: {
          topicId: topic.id,
          lessonId: lesson.id,
          source: SOURCE,
          prompt: item.prompt,
        },
        select: { id: true },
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
          prompt: item.prompt,
          difficulty: item.difficulty,
          explanation: item.explanation,
          source: SOURCE,
          isPublished: true,
          options: {
            create: item.options.map((option, index) => ({
              text: option,
              isCorrect: index === item.correct,
              order: index,
            })),
          },
        },
      });

      created++;
    }

    console.log(`Processed ${unit.slug}: 10 questions`);
  }

  console.log("\nS2 MATHEMATICS PRACTICE IMPORT COMPLETE");
  console.log(`Questions created this run: ${created}`);
  console.log(`Existing questions skipped: ${skipped}`);
  console.log(`S2 questions carrying internal provenance: ${created + skipped}`);
  console.log("Expected S2 question count: 110");
}

main()
  .catch((error) => {
    console.error("S2 practice import failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
