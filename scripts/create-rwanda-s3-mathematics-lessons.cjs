const { PrismaClient } = require("@prisma/client");
const fs = require("fs");
const prisma = new PrismaClient();

const lessons = [
{
 unit:1, slug:"s3-unit-01-problem-sets", title:"Problem Sets and Venn Diagrams", minutes:25,
 content:[
 ["Introduction","A mathematical problem set describes information about groups, categories or collections. Set language and Venn diagrams help organise the information and solve problems."],
 ["Set language","The union A ∪ B contains elements in A, in B, or in both. The intersection A ∩ B contains elements common to both sets. The complement contains elements in the universal set that are not in the specified set."],
 ["Representing information","A Venn diagram uses labelled closed curves to represent sets inside a universal set. The overlapping region represents the intersection. The non-overlapping parts represent elements belonging to only one set."],
 ["Analysing a problem","Identify the universal set, the groups being compared and the information supplied. Determine which values belong in each region before forming equations or answering questions."],
 ["Worked example","In a group of 30 learners, 18 study Mathematics, 14 study Science and 6 study both. Mathematics only = 18 - 6 = 12. Science only = 14 - 6 = 8. At least one = 12 + 6 + 8 = 26. Neither = 30 - 26 = 4."],
 ["Forming equations","If the number in an unknown region is not given, represent it with a variable. Use the total number of elements and the information in the question to form an equation, then solve it."],
 ["Learning activity","Analyse a situation involving two overlapping groups. Draw a Venn diagram, fill in the known regions, use an equation for any unknown value and explain what the final regions mean."],
 ["Summary","You should be able to express problem information using set language, represent it with a Venn diagram, interpret the regions, form equations and solve set problems."]
]},
{
 unit:2, slug:"s3-unit-02-number-bases", title:"Number Bases and Arithmetic", minutes:35,
 content:[
 ["Introduction","A number base determines the digits available and the place value of each position. In base ten, the available digits are 0 to 9. In base two, the available digits are 0 and 1."],
 ["Digits and place value","In base b, the allowed digits are 0 through b-1. A number such as 231 in base four represents 2×4² + 3×4¹ + 1×4⁰. A digit equal to or greater than the base is not allowed."],
 ["Converting to base ten","Expand each digit using its place value and add the results. For example, 1011₂ = 1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 8 + 0 + 2 + 1 = 11₁₀."],
 ["Converting from base ten","Repeatedly divide the decimal number by the target base. Record each remainder and read the remainders from bottom to top. For example, 13 divided repeatedly by 2 gives remainders 1, 0, 1, 1, so 13₁₀ = 1101₂."],
 ["Converting between non-decimal bases","A reliable method is to convert the original number to base ten first, then convert that decimal value into the target base. Check that the final digits are valid in the target base."],
 ["Addition and subtraction","Use the place values of the chosen base. In base two, 1 + 1 = 10₂ because two units in the ones position make one unit in the twos position. In subtraction, regroup using the value of the next place."],
 ["Multiplication and division","Multiplication and division follow place-value arithmetic in the chosen base. Keep all digits valid for that base, carry or regroup when a column reaches the base, and check the answer by converting to base ten."],
 ["Equations involving bases","An unknown base can be found by expressing the digits as place-value sums. For example, 13_b = 1×b + 3. Check the allowed digit range and any restrictions on the base before solving."],
 ["Learning activity","Convert 10110₂ to base ten, convert 19₁₀ to base two, and convert 21₃ to base ten. Practise addition and subtraction in base two and explain each carry or regrouping step."],
 ["Summary","You should be able to identify allowed digits, convert between base ten and other bases, convert between non-decimal bases, perform arithmetic and solve equations involving bases."]
]},
{
 unit:3, slug:"s3-unit-03-algebraic-fractions", title:"Algebraic Fractions and Rational Expressions", minutes:35,
 content:[
 ["Introduction","An algebraic fraction is a fraction whose numerator, denominator or both contain algebraic expressions. It is also called a rational expression when it is a quotient of polynomials."],
 ["Restrictions on variables","A denominator cannot equal zero. For example, in 3/(x-2), x must not equal 2. These restrictions are conditions for the expression to exist and must be stated before simplifying or solving."],
 ["Simplifying algebraic fractions","Factorise the numerator and denominator, then cancel common factors. For example, (x² - 9)/(x - 3) = ((x-3)(x+3))/(x-3) = x+3, provided x is not 3."],
 ["Addition and subtraction","Find a common denominator before adding or subtracting. For example, 1/x + 1/(x+1) = (x+1 + x)/(x(x+1)) = (2x+1)/(x(x+1)), with x not equal to 0 or -1."],
 ["Multiplication","Multiply numerators together and denominators together, then factorise and simplify where possible. For example, (2/x) × (x/3) = 2/3, provided x is not zero."],
 ["Division","To divide by an algebraic fraction, multiply by its reciprocal. For example, (x/2) ÷ (x/4) = (x/2) × (4/x) = 2, subject to x not equal to zero."],
 ["Rational equations","A rational equation contains one or more algebraic fractions. Identify all excluded values first. Multiply both sides by a common denominator, solve the resulting equation and reject any solution that makes an original denominator zero."],
 ["Worked example: rational equation","Solve 1/x + 1/2 = 1 for x. The restriction is x ≠ 0. Multiply by 2x: 2 + x = 2x. Therefore x = 2, which satisfies the restriction."],
 ["Learning activity","State the restrictions for 1/(x-4) and (x+1)/(x²-9). Simplify (x²-4)/(x-2), calculate 1/x + 1/(x+2), and solve a rational equation while checking excluded values."],
 ["Summary","You should be able to define algebraic fractions, state restrictions, simplify expressions, perform the four operations and solve rational equations with linear denominators."]
]},
{
 unit:4, slug:"s3-unit-04-simultaneous-linear-equations-and-inequalities", title:"Graphical Simultaneous Equations and Inequalities", minutes:35,
 content:[
 ["Introduction","Simultaneous linear equations in two unknowns describe two conditions that must hold together. Their graphical solution is found by identifying the point or points that satisfy both conditions."],
 ["Graphical solution of equations","Draw both straight lines on the same coordinate plane. The intersection point gives the values of x and y that satisfy both equations. If the lines are parallel and distinct there is no solution; if they coincide there are infinitely many."],
 ["Worked example","For y = x + 1 and y = 5 - x, set x + 1 = 5 - x. Then 2x = 4, so x = 2 and y = 3. The lines intersect at (2,3)."],
 ["Linear inequalities in two unknowns","An inequality such as y > 2x - 1 describes a region of the coordinate plane. The boundary is the line y = 2x - 1. A strict inequality uses a dashed boundary; an inclusive inequality uses a solid boundary."],
 ["Shading the solution region","Choose a test point that is not on the boundary, often (0,0). Substitute it into the inequality. If it satisfies the inequality, shade the side containing the test point; otherwise shade the opposite side."],
 ["Simultaneous inequalities","The solution to two or more inequalities is the region that satisfies every inequality at the same time. It is the overlapping region of their individual solution regions."],
 ["Word problems","Translate each condition into an equation or inequality. Define the unknowns, form the mathematical model, solve graphically or algebraically, and interpret the result in the context of the question."],
 ["Interpreting graphs","A point in the overlapping shaded region satisfies all the inequalities. A point on a boundary is included only when the inequality allows equality. Read coordinates carefully and check them against the original conditions."],
 ["Learning activity","Graph two simultaneous linear equations and identify their intersection. Then graph two linear inequalities, shade each solution region and identify their common region. Explain what the region represents."],
 ["Summary","You should be able to solve simultaneous equations graphically, interpret solution sets, graph simultaneous inequalities in two unknowns and solve word problems using simultaneous equations."]
]},
{
 unit:5, slug:"s3-unit-05-quadratic-equations", title:"Quadratic Equations and Their Solutions", minutes:40,
 content:[
 ["Introduction","A quadratic equation is an equation that can be written as ax² + bx + c = 0, where a is not zero. Its solutions are the values of x that make the equation true."],
 ["Factorisation","Factorise the quadratic expression and use the zero-product property. For example, x² - 5x + 6 = 0 becomes (x-2)(x-3) = 0, so x = 2 or x = 3."],
 ["Completing the square","Rewrite the quadratic expression as a squared bracket plus or minus a constant. For x² + 6x + 5 = 0, add and subtract 9: (x+3)² - 4 = 0. Thus (x+3)² = 4 and x = -1 or -5."],
 ["Quadratic formula","For ax² + bx + c = 0, the solutions are x = (-b ± √(b² - 4ac))/(2a). The expression b² - 4ac is the discriminant and helps determine the nature of the roots."],
 ["Using the discriminant","If b² - 4ac is positive, there are two distinct real roots. If it is zero, there is one repeated real root. If it is negative, there are no real roots."],
 ["Graphical method","The graph of y = ax² + bx + c is a parabola. The solutions of ax² + bx + c = 0 are the x-coordinates where the graph meets the x-axis. A graph can show approximate solutions."],
 ["Synthetic division and Horner's method","Horner's method organises polynomial evaluation and division using a proposed root. When a value r is a root, division by (x-r) leaves remainder zero. It can support factorisation and solving suitable quadratic equations."],
 ["Equations reducible to quadratic","Some equations can be transformed into quadratic form by substituting a repeated expression with a new variable. Solve the quadratic in the new variable, then return to the original variable and check valid solutions."],
 ["Modelling problems","Define the unknown, translate the information into a quadratic equation, solve using a suitable method and interpret the roots. A negative or otherwise unsuitable mathematical root may not make sense in the real situation."],
 ["Learning activity","Solve x² - 7x + 12 = 0 by factorisation and verify the roots. Solve x² + 4x - 1 = 0 using the quadratic formula. Compare the methods and interpret the graph's x-intercepts."],
 ["Summary","You should be able to define and solve quadratic equations using factorisation, graphs, completing the square, the quadratic formula and Horner's method, and model related problems."]
]},
{
 unit:6, slug:"s3-unit-06-linear-and-quadratic-functions", title:"Linear and Quadratic Functions and Graphs", minutes:40,
 content:[
 ["Introduction","A linear function has a straight-line graph. A quadratic function has a second-degree expression and its graph is a parabola. Both can be used to represent and interpret relationships."],
 ["Cartesian equation of a straight line","A straight line can be written as y = mx + c, where m is the gradient and c is the y-intercept. The gradient describes the change in y for each unit change in x."],
 ["Gradient through two points","For points (x1,y1) and (x2,y2), the gradient is (y2-y1)/(x2-x1), provided x2 is not equal to x1. Substitute a point and the gradient into y = mx + c to find the equation."],
 ["Parallel and perpendicular lines","Parallel non-vertical lines have equal gradients. Perpendicular non-vertical lines have gradients whose product is -1. Use these relationships to determine equations of lines through given points."],
 ["Quadratic functions","A quadratic function has the form y = ax² + bx + c, with a not equal to zero. Its graph is a parabola. If a is positive it opens upward; if a is negative it opens downward."],
 ["Vertex and axis of symmetry","The axis of symmetry is x = -b/(2a). The vertex has x-coordinate -b/(2a); substitute that value into the function to find its y-coordinate. The vertex is the minimum point when a is positive and the maximum point when a is negative."],
 ["Intercepts and tables of values","The y-intercept is found by setting x = 0. The x-intercepts are found by solving ax² + bx + c = 0. A table of selected x-values and corresponding y-values helps plot the parabola accurately."],
 ["Worked example","For y = x² - 4x + 3, the axis is x = 2. Substituting gives y = -1, so the vertex is (2,-1). The y-intercept is 3. Factorising x² - 4x + 3 gives (x-1)(x-3), so the x-intercepts are 1 and 3."],
 ["Interpreting graphs","Use the graph and its key features to describe the relationship. Explain what the slope, intercepts, vertex and direction of opening mean in the mathematical or practical context."],
 ["Learning activity","Find the equation of a line through two points. Determine a parallel and perpendicular line through a specified point. For a quadratic function, calculate its vertex and intercepts, make a table of values and sketch its graph."],
 ["Summary","You should be able to find equations and gradients of straight lines, identify parallel and perpendicular lines, analyse quadratic functions, determine vertices, axes and intercepts, and interpret graphs."]
]},
{
 unit:7, slug:"s3-unit-07-compound-interest-reverse-percentage-and-compound-proportional-change", title:"Compound Interest, Reverse Percentage and Compound Proportional Change", minutes:35,
 content:[
 ["Introduction","Compound interest, reverse percentages and continued proportional change use multipliers to model changes over time or through successive stages."],
 ["Compound interest","Compound interest is calculated on the original principal and on interest already added. For principal P, rate r per period expressed as a decimal and n periods, the amount is A = P(1+r)^n."],
 ["Worked example: compound interest","A deposit of 10,000 earns 5% compound interest per year for two years. A = 10,000 × 1.05² = 11,025. The total interest is 1,025."],
 ["Reverse percentage","A reverse percentage finds the original amount before a percentage increase or decrease. Divide the final amount by the multiplier. If a price after a 20% increase is 120, the original price is 120 ÷ 1.20 = 100."],
 ["Compound proportional change","For successive percentage changes, multiply the multipliers in order. An increase of 10% followed by a decrease of 5% uses 1.10 × 0.95 = 1.045, giving an overall increase of 4.5%."],
 ["Continued proportions and ratios","A proportion expresses equality between ratios. Simplify ratios by dividing each part by their common factor. For a continued proportional change, apply each stage's multiplier to the result of the previous stage."],
 ["Financial interpretation","Compound interest is used in savings and banking calculations. Compare the principal, rate, time and compounding periods carefully. Be clear whether a rate is annual or applies to a different period."],
 ["Learning activity","Calculate the compound amount on a given principal for two periods. Find an original price from a final price after a percentage increase. Compare two successive percentage changes with the equivalent overall multiplier."],
 ["Summary","You should be able to calculate compound interest, reverse percentages, simplify ratios and solve problems involving compound and continued proportional changes."]
]},
{
 unit:8, slug:"s3-unit-08-right-angle-triangles", title:"Right-Angled Triangles and Trigonometric Ratios", minutes:40,
 content:[
 ["Introduction","A right-angled triangle contains one angle of 90 degrees. Its sides and angles are related through Pythagoras' theorem and the trigonometric ratios sine, cosine and tangent."],
 ["Elements of a right triangle","The hypotenuse is opposite the right angle and is the longest side. Relative to an acute angle, the opposite side lies across from the angle and the adjacent side touches the angle but is not the hypotenuse."],
 ["Pythagoras' theorem","For shorter sides a and b and hypotenuse c, a² + b² = c². Use this relationship to calculate a missing side when two sides are known."],
 ["Trigonometric ratios","For an acute angle θ: sin θ = opposite/hypotenuse; cos θ = adjacent/hypotenuse; tan θ = opposite/adjacent. Choose the ratio that connects the known and unknown sides."],
 ["Worked example: tangent","If the side opposite an angle is 6 cm and the adjacent side is 8 cm, tan θ = 6/8 = 0.75. Therefore θ = tan⁻¹(0.75), approximately 36.9 degrees."],
 ["Finding a missing side","If the hypotenuse is 10 cm and the angle is 30 degrees, the opposite side is 10 × sin 30° = 5 cm. Check that the calculator is in degree mode when working in degrees."],
 ["Height and median","A height is a perpendicular segment from a vertex to the opposite side. A median joins a vertex to the midpoint of the opposite side. In a right triangle, these can be studied in relation to the hypotenuse."],
 ["Orthogonal projection on the hypotenuse","The altitude from the right-angle vertex meets the hypotenuse at a right angle and divides it into two segments. The lengths of these projections are related to the lengths of the triangle's sides."],
 ["Learning activity","Draw a right-angled triangle and label its sides relative to an acute angle. Use Pythagoras to find a missing side, then use sine, cosine or tangent to find an angle or another side. Calculate the height and median in a suitable diagram."],
 ["Summary","You should be able to identify the elements of a right triangle, apply Pythagoras' theorem, use trigonometric ratios and solve problems involving heights, medians and projections on the hypotenuse."]
]},
{
 unit:9, slug:"s3-unit-09-circle-theorem", title:"Circle Theorems, Arcs and Sectors", minutes:45,
 content:[
 ["Introduction","A circle is the set of points at a fixed distance from a centre. Circle theorems describe relationships between angles, chords, tangents and other elements."],
 ["Elements of a circle","The centre is the fixed point. A radius joins the centre to the circumference. A diameter passes through the centre and has length twice the radius. A chord joins two points on the circumference. A tangent touches the circle at one point; a secant cuts it at two points."],
 ["Circumference and area","For radius r, circumference C = 2πr and area of the disk = πr². A sector is the region bounded by two radii and an arc."],
 ["Central and circumference angles","The angle at the centre subtended by an arc is twice the angle at the circumference subtended by the same arc."],
 ["Angle in a semicircle","An angle subtended by a diameter at the circumference is a right angle, equal to 90 degrees."],
 ["Angles in the same segment","Angles subtended by the same chord or arc at the circumference are equal, provided they lie in the same segment."],
 ["Cyclic quadrilateral","A cyclic quadrilateral has all four vertices on a circle. Opposite angles in a cyclic quadrilateral add up to 180 degrees."],
 ["Tangents and radius","A tangent is perpendicular to the radius at the point of contact. Tangents drawn from the same external point to a circle have equal lengths."],
 ["Alternate segment theorem","The angle between a tangent and a chord through the point of contact equals the angle in the alternate segment subtended by that chord."],
 ["Perpendicular from centre to chord","A perpendicular drawn from the centre of a circle to a chord bisects the chord. This relationship can be used with Pythagoras' theorem to calculate lengths."],
 ["Arcs and sectors","For a central angle θ in degrees, arc length = (θ/360) × 2πr and sector area = (θ/360) × πr². The major arc and major sector are the remaining portions of the circumference and disk."],
 ["Learning activity","Identify the centre, radius, diameter, chord, tangent, secant and sector in circle diagrams. Use the eight circle theorems to calculate unknown angles and lengths, then calculate minor and major arc lengths and sector areas."],
 ["Summary","You should be able to identify circle elements, apply the angle and tangent theorems, calculate circumference and area, and find arc lengths and sector areas."]
]},
{
 unit:10, slug:"s3-unit-10-collinear-points-and-orthogonal-vectors", title:"Collinear Points and Orthogonal Vectors", minutes:25,
 content:[
 ["Introduction","Collinearity describes points that lie on one straight line. Orthogonality describes vectors that meet at a right angle. Both ideas can be tested using coordinates and vector properties."],
 ["Collinear points","Three or more points are collinear if they lie on the same straight line. Their direction vectors are parallel, or the gradients between pairs of points are equal when the relevant gradients are defined."],
 ["Testing collinearity using gradients","For points A, B and C, calculate the gradient AB and gradient AC. If the gradients are equal, the points lie on the same line, provided the line is not vertical. For vertical lines, compare their x-coordinates."],
 ["Vectors and parallelism","Two non-zero vectors are parallel when one is a scalar multiple of the other. Compare their corresponding components to determine whether a common scalar multiplier exists."],
 ["Orthogonal vectors","Two vectors are orthogonal when their dot product is zero. For u = (a,b) and v = (c,d), u · v = ac + bd. If ac + bd = 0, the vectors are perpendicular."],
 ["Worked example","Let u = (2,3) and v = (3,-2). Their dot product is 2×3 + 3×(-2) = 6 - 6 = 0. Therefore the vectors are orthogonal."],
 ["Applying the properties","Use coordinates to form direction vectors between points. Test whether the vectors are scalar multiples for parallelism or whether their dot product is zero for orthogonality."],
 ["Learning activity","Given three coordinate points, determine whether they are collinear. Given two vectors, calculate their dot product and decide whether they are orthogonal. Explain each conclusion."],
 ["Summary","You should be able to state and apply the conditions for collinearity and orthogonality and solve coordinate and vector problems in two dimensions."]
]},
{
 unit:11, slug:"s3-unit-11-enlargement-and-similarity-in-2d", title:"Enlargement and Similarity in Two Dimensions", minutes:40,
 content:[
 ["Introduction","An enlargement changes the size of a shape using a centre and scale factor. Similar shapes have equal corresponding angles and proportional corresponding side lengths."],
 ["Enlargement and centre","An enlargement is described by a centre and a scale factor. Each image point lies on the line through the centre and its corresponding original point. The scale factor determines the ratio of image distance to original distance."],
 ["Scale factor","A scale factor greater than 1 produces an enlargement. A positive scale factor between 0 and 1 produces a reduction. A negative scale factor places the image on the opposite side of the centre."],
 ["Constructing an enlargement","Draw rays from the centre through each original vertex. Measure the distance from the centre to each vertex and multiply by the scale factor. Mark the image points along the rays and join them in order."],
 ["Similar shapes","Similar shapes have the same corresponding angles and proportional corresponding sides. They may have different sizes but retain the same shape."],
 ["Finding a scale factor","Divide an image side length by its corresponding original side length. Use corresponding sides in the same order. The same ratio should apply to every pair of corresponding sides."],
 ["Lengths, areas and volumes","If the linear scale factor is k, corresponding lengths are multiplied by k, areas by k² and volumes by k³. These relationships apply to similar shapes and solids."],
 ["Thales and similar triangles","Parallel lines can create similar triangles. Use corresponding side ratios to calculate unknown lengths and check that the sides have been matched correctly."],
 ["Composite and inverse enlargement","Composite enlargements apply successive scale factors. Their overall scale factor is the product of the individual scale factors when the transformations share the same centre. The inverse enlargement uses the reciprocal scale factor about the same centre."],
 ["Learning activity","Construct an enlargement from a given centre and scale factor. Identify similar shapes, calculate the linear scale factor and use it to find unknown lengths, areas and volumes. Construct an inverse enlargement."],
 ["Summary","You should be able to define enlargement and similarity, find a centre and scale factor, construct images, calculate lengths, areas and volumes, and apply composite and inverse enlargement."]
]},
{
 unit:12, slug:"s3-unit-12-inverse-and-composite-transformations-in-2d", title:"Inverse and Composite Transformations in Two Dimensions", minutes:35,
 content:[
 ["Introduction","A transformation maps a geometric figure to an image. A composite transformation applies more than one transformation in sequence. An inverse transformation reverses the effect of a given transformation."],
 ["Composite transformations","To apply a composite transformation, perform the first transformation and use its image as the starting figure for the next. Keep the order clear because changing the order can change the final image."],
 ["Composite translations","A translation moves every point by the same vector. Successive translations can be combined by adding their vectors. For example, translating by (2,1) and then by (3,-2) gives an overall translation by (5,-1)."],
 ["Composite reflections","A reflection maps a figure across a mirror line. Applying two reflections produces a transformation whose result depends on the relationship between the mirror lines. Construct each image in the stated order."],
 ["Composite rotations","A rotation turns a figure around a centre through a specified angle and direction. Successive rotations about the same centre can be combined by adding their directed angles."],
 ["Mixed transformations","A mixed composite transformation may combine translations, reflections and rotations. Construct the image after each individual transformation and label intermediate figures to avoid confusion."],
 ["Inverse transformations","The inverse of a transformation returns the image to the original figure. The inverse of a translation uses the opposite vector; the inverse of a rotation uses the same centre and opposite angle; a reflection is its own inverse."],
 ["Constructing and checking images","Use accurate measurements, a ruler, compass and protractor where appropriate. Check corresponding points and verify that applying the inverse returns the original figure."],
 ["Learning activity","Construct an image under a sequence of two transformations. Then identify and apply the inverse sequence in reverse order. Compare the final figure with the original."],
 ["Summary","You should be able to identify, explain and construct composite translations, reflections, rotations, mixed transformations and inverse transformations in two dimensions."]
]},
{
 unit:13, slug:"s3-unit-13-statistics-bivariate-data", title:"Statistics: Bivariate Data and Scatter Diagrams", minutes:30,
 content:[
 ["Introduction","Bivariate data consist of paired observations on two variables. They are collected to investigate whether a relationship may exist between the variables."],
 ["Collecting paired data","Each observation must contain a value for both variables, measured or recorded for the same individual or case. Examples include height and arm span or study time and assessment score."],
 ["Frequency distribution table","Organise paired observations systematically in a table. Keep each pair together so that the relationship between the two variables is not lost."],
 ["Scatter diagrams","A scatter diagram plots each pair as a point on a coordinate plane. One variable is placed on the horizontal axis and the other on the vertical axis. Label both axes and use suitable scales."],
 ["Positive correlation","A positive correlation is suggested when larger values of one variable tend to occur with larger values of the other. The plotted points generally show an upward pattern from left to right."],
 ["Negative correlation","A negative correlation is suggested when larger values of one variable tend to occur with smaller values of the other. The plotted points generally show a downward pattern from left to right."],
 ["Interpreting scatter diagrams","Look at the overall direction and pattern of the points. Describe whether the relationship appears positive or negative. Note whether points cluster closely or are widely scattered."],
 ["Drawing conclusions","Use the observed pattern to make a cautious inference about the variables. A scatter diagram can suggest association, but it does not by itself prove that one variable causes changes in the other."],
 ["Learning activity","Collect paired measurements from a suitable investigation. Organise the observations in a table, draw a scatter diagram, identify any positive or negative correlation and explain what conclusion the data support."],
 ["Summary","You should be able to define bivariate data, organise paired observations, draw scatter diagrams, identify positive and negative correlation and interpret the pattern to make a supported conclusion."]
]}
];

async function main() {
 const sourcePath = "research/rwanda-olevel/curriculum/mathematics/all_mathematics_units_source_extract.txt";
 if (!fs.existsSync(sourcePath)) throw new Error(`Official REB source extract missing: ${sourcePath}`);
 const source = fs.readFileSync(sourcePath, "utf8");

 const exam = await prisma.exam.findUnique({where:{slug:"rwanda-o-level"}});
 if (!exam) throw new Error("Rwanda O-Level exam not found.");
 const subject = await prisma.subject.findFirst({where:{examId:exam.id,slug:"mathematics"}});
 if (!subject) throw new Error("Rwanda Mathematics subject not found.");

 // Validate every source heading and topic before creating any lesson.
 const topics = new Map();
 for (const item of lessons) {
   const heading = new RegExp(`S3 UNIT ${item.unit}:`, "i");
   if (!heading.test(source)) throw new Error(`S3 Unit ${item.unit} missing from official source extract.`);
   const topic = await prisma.topic.findFirst({
     where:{subjectId:subject.id,slug:item.slug}
   });
   if (!topic) throw new Error(`Existing topic not found: ${item.slug}`);
   topics.set(item.unit,topic);
 }

 let created=0, preserved=0;
 for (const item of lessons) {
   const topic=topics.get(item.unit);
   const existing=await prisma.lesson.findFirst({
     where:{topicId:topic.id,title:item.title},
     select:{id:true,isPublished:true}
   });
   if (existing) {
     preserved++;
     console.log(`Preserved: ${item.title} (published: ${existing.isPublished})`);
     continue;
   }
   await prisma.lesson.create({
     data:{
       topicId:topic.id,
       title:item.title,
       order:0,
       estimatedMinutes:item.minutes,
       content:JSON.stringify(item.content.map(([type,text])=>({type,text}))),
       isPublished:true
     }
   });
   created++;
   console.log(`Published: ${item.title} (${item.content.length} steps)`);
 }

 const s3Published=await prisma.lesson.count({
   where:{topic:{subjectId:subject.id,slug:{startsWith:"s3-"}},isPublished:true}
 });
 const s3Total=await prisma.lesson.count({
   where:{topic:{subjectId:subject.id,slug:{startsWith:"s3-"}}}
 });
 const allPublished=await prisma.lesson.count({
   where:{topic:{subjectId:subject.id},isPublished:true}
 });
 const allTotal=await prisma.lesson.count({
   where:{topic:{subjectId:subject.id}}
 });

 console.log("\nS3 MATHEMATICS IMPORT COMPLETE");
 console.log(`New lessons published: ${created}`);
 console.log(`Existing lessons preserved: ${preserved}`);
 console.log(`Published S3 lessons: ${s3Published}/13`);
 console.log(`All published Mathematics lessons: ${allPublished}`);
 console.log(`Total Mathematics lessons: ${allTotal}`);
 console.log("No official NESA past-paper questions were fabricated or imported.");
}

main()
 .catch(error=>{console.error("S3 Mathematics import failed:",error);process.exitCode=1;})
 .finally(async()=>prisma.$disconnect());
