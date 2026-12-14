import type { Unit } from '../lib/types'
import { L, M, N, T } from './h'

export const u4: Unit = {
  id: 'u4',
  n: 4,
  title: 'Geometry',
  tagline: 'Triangles, parallelograms, polygons and circles.',
  color: '#5ee1e6',
  ink: '#073a3e',
  sections: [
    {
      title: 'Triangles',
      modules: [
        {
          id: 'u4m1',
          title: 'Congruent triangles',
          blurb: 'SSS, SAS, ASA/AAS and RHS — and the two fake rules.',
          steps: [
            L(
              'Same shape, same size',
              'Two triangles are **congruent** if one fits exactly on top of the other — every side and angle matches.\n\nYou don’t need to check all six. Any one of these is enough:\n**SSS** — three sides\n**SAS** — two sides and the angle ==between== them\n**ASA / AAS** — two angles and a side\n**RHS** — right angle, hypotenuse and one side',
              { irl: 'Two earrings cut from the same stencil are congruent — flip one over and it still matches perfectly.' },
            ),
            L(
              'The two fake rules',
              '**AAA** doesn’t work: equal angles give the same shape but maybe a different size (a small and a big equilateral triangle).\n\n**SSA** (angle not between the sides) doesn’t work: it can make two different triangles.\n\nWriting congruence: if △ABC ≅ △PQR, then A↔P, B↔Q, C↔R, so AB = PQ, and so on.',
            ),
            M(
              'u4m1a',
              'Two triangles have all three angles equal. Are they congruent?',
              'Not necessarily — AAA is not a congruence rule',
              [
                ['Yes, by AAA', 'Same angles give the same shape but not always the same size. One could be a blown-up copy.'],
                ['Yes, by ASA', 'ASA needs a side to match too. Here no sides are given.'],
                ['Yes, but only if they’re isosceles', 'Being isosceles doesn’t fix the size either.'],
              ],
              ['Congruent means same shape AND same size.', 'Equal angles only fix the shape.', 'Without a matching side the sizes can differ, so: not necessarily.'],
            ),
            M(
              'u4m1b',
              'Two right triangles have equal hypotenuses and one other equal side. Which rule proves them congruent?',
              'RHS',
              [
                ['SAS', 'The right angle isn’t between the hypotenuse and that side, so it’s not SAS.'],
                ['SSS', 'Only two sides are given, not three.'],
                ['AAS', 'Only one angle (the right angle) is known.'],
              ],
              ['Right angle ✓', 'Hypotenuse ✓', 'One side ✓ → RHS'],
            ),
            M(
              'u4m1c',
              'In △ABC and △PQR: AB = PQ, ∠B = ∠Q, BC = QR. Which rule applies?',
              'SAS',
              [
                ['SSA', '∠B sits between AB and BC, so it is the included angle — that’s SAS, which is valid.'],
                ['ASA', 'Only one angle is given.'],
                ['RHS', 'Nothing says there’s a right angle.'],
              ],
              ['Sides AB and BC meet at B.', 'So ∠B is the angle between the two equal sides.', 'Side–included angle–side → SAS'],
            ),
            T(
              'u4m1d',
              'Two sides and a non-included angle (SSA) always prove two triangles congruent.',
              false,
              'SSA can produce two different triangles, so it isn’t a congruence rule (except the special right-angle case, RHS).',
              ['Fix one side and a corner angle.', 'Swing the second side — it can hit the base line in two different places.', 'Two possible triangles → SSA doesn’t prove congruence. False.'],
            ),
          ],
        },
        {
          id: 'u4m2',
          title: 'Isosceles triangles',
          blurb: 'Equal sides ↔ equal angles, both ways round.',
          steps: [
            L(
              'Equal sides, equal angles',
              '**Theorem:** angles opposite equal sides are equal.\n**Converse:** sides opposite equal angles are equal.\n\nIf AB = AC, then ∠B = ∠C. And in an equilateral triangle every angle is ==60°==.\n\nAlways remember: angles in a triangle add to 180°.',
            ),
            N(
              'u4m2a',
              'In △ABC, AB = AC and ∠B = 65°. Find ∠A.',
              50,
              'AB = AC means ∠B = ∠C. Then use the 180° sum.',
              [
                [65, 'That’s ∠C. ∠A is the angle between the equal sides.'],
                [115, 'That’s 180 − 65. Both base angles are 65°, so subtract 130.'],
                [57.5, 'The 65° angles are the base angles. ∠A = 180 − 2 × 65.'],
              ],
              ['AB = AC → ∠C = ∠B = 65°', '∠A = 180 − 65 − 65', '= 50°'],
              { unit: 'degrees', figure: 'iso' },
            ),
            N(
              'u4m2b',
              'An isosceles triangle has a vertex angle of 40°. What is each base angle?',
              70,
              'The two base angles are equal and share 180 − 40.',
              [
                [140, 'That’s both base angles together. Halve it.'],
                [40, 'The vertex angle is 40°. The base angles share what’s left.'],
              ],
              ['180 − 40 = 140', 'Split equally between two base angles', '140 ÷ 2 = 70°'],
              { unit: 'degrees' },
            ),
            T(
              'u4m2c',
              'If two angles of a triangle are equal, the sides opposite them are equal.',
              true,
              'This is the converse of the isosceles theorem, and it’s true.',
              ['Draw the bisector of the third angle.', 'The two smaller triangles are congruent by AAS.', 'So the opposite sides match. True.'],
            ),
            M(
              'u4m2d',
              'In △PQR, PQ = PR, ∠Q = (2x + 10)° and ∠R = 50°. Find x.',
              '20',
              [
                ['25', 'You set 2x = 50 and forgot the +10. Solve 2x + 10 = 50.'],
                ['30', 'Check: 2(30) + 10 = 70, not 50.'],
                ['40', 'Equal sides → equal angles, so 2x + 10 = 50.'],
              ],
              ['PQ = PR → ∠R = ∠Q', '2x + 10 = 50', '2x = 40 → x = 20'],
            ),
          ],
        },
        {
          id: 'u4m3',
          title: 'Triangle inequalities',
          blurb: 'Bigger side faces the bigger angle; two sides beat the third.',
          steps: [
            L(
              'Size rules',
              '**1.** The greater side is opposite the greater angle (and the converse).\n**2.** Any two sides together are **longer** than the third side.\n**3.** Of all lines from a point to a line, the ==perpendicular is the shortest==.\n\nRule 2 tells you if three lengths can even make a triangle: 3, 4, 8 can’t, because 3 + 4 < 8.',
            ),
            M(
              'u4m3a',
              'Can sticks of 4 cm, 5 cm and 10 cm make a triangle?',
              'No — 4 + 5 is less than 10',
              [
                ['Yes — all the lengths are positive', 'Positive isn’t enough. The two short sides must add up to more than the long side.'],
                ['Yes — 10 − 5 is less than 4', 'Check the sum too: 4 + 5 = 9, which is less than 10.'],
                ['No — the sides aren’t equal', 'Triangles don’t need equal sides. The issue is 4 + 5 < 10.'],
              ],
              ['Check the two shortest: 4 + 5 = 9', '9 < 10', 'They can’t reach — no triangle.'],
            ),
            M(
              'u4m3b',
              'In △ABC, ∠A = 50° and ∠B = 60°. Which side is longest?',
              'AB',
              [
                ['BC', 'BC is opposite ∠A = 50°, the smallest angle, so it’s the shortest side.'],
                ['AC', 'AC is opposite ∠B = 60°, the middle angle.'],
                ['Can’t tell', 'You can: find ∠C first, then the longest side faces the biggest angle.'],
              ],
              ['∠C = 180 − 50 − 60 = 70°, the biggest angle.', 'The side opposite C is AB.', 'So AB is the longest.'],
            ),
            N(
              'u4m3c',
              'Two sides of a triangle are 6 cm and 9 cm. The third side must be less than how many cm?',
              15,
              'The third side must be shorter than the other two added together.',
              [[3, 'That’s the lower limit (9 − 6). The upper limit is 6 + 9.']],
              ['Third side < 6 + 9', '= 15 cm', '(It must also be more than 9 − 6 = 3 cm.)'],
              { unit: 'cm' },
            ),
            T(
              'u4m3d',
              'The shortest distance from a point to a straight line is along the perpendicular.',
              true,
              'Any slanted line from the point is the hypotenuse of a right triangle, so it’s longer than the perpendicular.',
              ['Drop the perpendicular from the point to the line.', 'Any other line to the line makes a right triangle.', 'The hypotenuse is always the longest side, so the perpendicular wins. True.'],
            ),
          ],
        },
        {
          id: 'u4m4',
          title: 'Mid-point theorem',
          blurb: 'Join two midpoints and you get half the third side.',
          steps: [
            L(
              'The mid-point theorem',
              'Join the midpoints of two sides of a triangle. That line is:\n• ==parallel== to the third side, and\n• exactly ==half== its length.\n\n$ DE ∥ BC and DE = ½ BC',
            ),
            L(
              'Converse & equal intercepts',
              '**Converse:** a line through the midpoint of one side, parallel to another side, cuts the third side in half.\n\n**Equal intercept theorem:** if three or more parallel lines cut equal pieces on one line, they cut equal pieces on every other line that crosses them.',
              { irl: 'Ruled notebook lines are parallel and equally spaced. Draw a slanted line across them and it gets cut into equal pieces too.' },
            ),
            N(
              'u4m4a',
              'D and E are the midpoints of AB and AC. If BC = 12 cm, find DE.',
              6,
              'The midpoint segment is half the third side.',
              [
                [24, 'DE is half of BC, not double.'],
                [12, 'DE is parallel to BC but only half as long.'],
              ],
              ['Mid-point theorem: DE = ½ BC', '= ½ × 12', '= 6 cm'],
              { unit: 'cm', figure: 'midpoint' },
            ),
            N(
              'u4m4b',
              'D and E are the midpoints of AB and AC, and DE = 7.5 cm. Find BC.',
              15,
              'BC is double DE.',
              [[3.75, 'You halved again. BC is twice DE.']],
              ['DE = ½ BC', 'BC = 2 × DE', '= 15 cm'],
              { unit: 'cm' },
            ),
            M(
              'u4m4c',
              'A line through the midpoint of side AB, parallel to BC, meets AC at F. What can you say about F?',
              'F is the midpoint of AC',
              [
                ['AF is perpendicular to BC', 'The line is parallel to BC, not perpendicular.'],
                ['AF equals BC', 'AF is half of AC, not related to BC’s length that way.'],
                ['△ABC must be isosceles', 'This works for any triangle.'],
              ],
              ['Line through the midpoint of AB, parallel to BC.', 'By the converse of the mid-point theorem it bisects AC.', 'So F is the midpoint of AC.'],
            ),
            N(
              'u4m4d',
              'D, E, F are the midpoints of the sides of △ABC, whose perimeter is 30 cm. Find the perimeter of △DEF.',
              15,
              'Each side of △DEF is half of one side of △ABC.',
              [
                [60, 'The small triangle is half, not double.'],
                [10, 'Each side is half, so the perimeter halves — not a third.'],
              ],
              ['DE = ½BC, EF = ½AB, FD = ½CA', 'Perimeter DEF = ½(AB + BC + CA)', '= ½ × 30 = 15 cm'],
              { unit: 'cm' },
            ),
          ],
        },
        {
          id: 'u4m5',
          title: 'Pythagoras theorem',
          blurb: 'a² + b² = c², the most famous rule in maths.',
          steps: [
            L(
              'Squares on the sides',
              'In a right triangle, the square on the **hypotenuse** (the side opposite the right angle) equals the sum of the squares on the other two sides:\n\n$ a² + b² = c²\n\nPlay with the sliders. 3 & 4 give exactly 5.',
              { widget: 'pythagoras' },
            ),
            L(
              'Converse & triplets',
              '**Converse:** if a² + b² = c², the triangle has a right angle opposite c.\n\nWhole-number sets that work are **Pythagorean triplets**: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25) — and any multiple, like (6, 8, 10).',
              { irl: 'Hanging fairy lights? A 13 m ladder with its foot 5 m from the wall reaches 12 m up — that’s the 5-12-13 triplet.' },
            ),
            N(
              'u4m5a',
              'A right triangle has legs 6 cm and 8 cm. Find the hypotenuse.',
              10,
              'c = √(a² + b²).',
              [
                [14, 'You added the sides. Add their squares: 36 + 64.'],
                [100, 'That’s c². Take the square root.'],
              ],
              ['c² = 6² + 8² = 36 + 64', '= 100', 'c = √100 = 10 cm'],
              { unit: 'cm', figure: 'right68' },
            ),
            N(
              'u4m5b',
              'A 13 m ladder leans against a wall with its foot 5 m from the wall. How high up the wall does it reach?',
              12,
              'The ladder is the hypotenuse: height² = 13² − 5².',
              [
                [18, 'Don’t add lengths. Use squares: 169 − 25.'],
                [8, 'Subtract the squares, not the lengths: 169 − 25 = 144.'],
                [144, 'That’s height². Take the square root.'],
              ],
              ['Ladder = hypotenuse = 13', 'h² = 13² − 5² = 169 − 25 = 144', 'h = 12 m'],
              { unit: 'm', figure: 'ladder' },
            ),
            M(
              'u4m5c',
              'Which side lengths make a right triangle?',
              '7, 24, 25',
              [
                ['4, 5, 6', '16 + 25 = 41, but 6² = 36. Not equal.'],
                ['5, 12, 14', '25 + 144 = 169 = 13², not 14².'],
                ['6, 8, 9', '36 + 64 = 100 = 10², not 9².'],
              ],
              ['Check a² + b² = c² with c as the longest side.', '7² + 24² = 49 + 576 = 625', '25² = 625 ✓'],
            ),
            N(
              'u4m5d',
              'A phone screen is 16 cm tall and 12 cm wide. How long is its diagonal?',
              20,
              'The diagonal is the hypotenuse of a right triangle with sides 16 and 12.',
              [[28, 'Add the squares, not the sides: 256 + 144.']],
              ['d² = 16² + 12² = 256 + 144', '= 400', 'd = 20 cm'],
              { unit: 'cm' },
            ),
          ],
        },
      ],
    },
    {
      title: 'Rectilinear figures',
      modules: [
        {
          id: 'u4m6',
          title: 'Parallelograms & family',
          blurb: 'Rectangles, rhombuses and squares — what each one adds.',
          steps: [
            L(
              'Parallelogram facts',
              'In any parallelogram:\n• opposite sides are equal and parallel\n• opposite angles are equal\n• neighbouring angles add to ==180°==\n• the diagonals **bisect each other** (cut each other in half)',
            ),
            L(
              'The special ones',
              '**Rectangle:** all angles 90°, diagonals ==equal==.\n**Rhombus:** all sides equal, diagonals cross at ==90°==.\n**Square:** both — equal diagonals that cross at 90°.\n\nSo every square is a rectangle and a rhombus, but not the other way round.',
              { irl: 'A tilted Pinterest pin board is a rhombus; straighten it up and it’s a square.' },
            ),
            N(
              'u4m6a',
              'In parallelogram ABCD, ∠A = 70°. Find ∠B.',
              110,
              'Neighbouring angles in a parallelogram add to 180°.',
              [
                [70, '∠C equals ∠A. ∠B is next to ∠A, so they add to 180°.'],
                [290, 'Neighbouring angles add to 180°, not 360°.'],
              ],
              ['∠A and ∠B are neighbouring angles.', '∠A + ∠B = 180°', '∠B = 180 − 70 = 110°'],
              { unit: 'degrees', figure: 'para' },
            ),
            M(
              'u4m6b',
              'A quadrilateral’s diagonals bisect each other at right angles but are not equal. What is it?',
              'Rhombus',
              [
                ['Rectangle', 'Rectangle diagonals are equal and usually don’t meet at 90°.'],
                ['Square', 'A square’s diagonals are also equal — here they aren’t.'],
                ['Trapezium', 'A trapezium’s diagonals don’t bisect each other.'],
              ],
              ['Diagonals bisect each other → parallelogram.', 'Perpendicular diagonals → rhombus (or square).', 'Not equal → not a square. So: rhombus.'],
            ),
            T(
              'u4m6c',
              'The diagonals of every parallelogram are equal.',
              false,
              'Only rectangles (and squares) have equal diagonals. In a slanted parallelogram one diagonal is longer.',
              ['Picture a very slanted parallelogram.', 'One diagonal is long, the other short.', 'So diagonals aren’t always equal. False.'],
            ),
            N(
              'u4m6d',
              'The diagonals of parallelogram ABCD meet at O. If AO = 4.5 cm, find AC.',
              9,
              'Diagonals bisect each other, so O is the midpoint of AC.',
              [
                [4.5, 'That’s AO. O is the middle, so AC is double.'],
                [2.25, 'AC is double AO, not half.'],
              ],
              ['O is the midpoint of AC.', 'AC = 2 × AO', '= 9 cm'],
              { unit: 'cm' },
            ),
          ],
        },
        {
          id: 'u4m7',
          title: 'Polygons & construction',
          blurb: 'Angle sums, regular polygons and what you need to draw them.',
          steps: [
            L(
              'Angle sums',
              'A polygon with n sides splits into (n − 2) triangles, so:\n\n$ Interior angle sum = (n − 2) × 180°\n$ Exterior angles always add to 360°\n\nIn a **regular** polygon every exterior angle = 360°/n, and interior = 180° − exterior.',
              { irl: 'A honeycomb-pattern tile is a regular hexagon: each exterior angle is 60°, each interior angle 120°.' },
            ),
            L(
              'Constructing them',
              'A unique quadrilateral generally needs **5** measurements (4 sides alone can “wobble”).\n\nRegular hexagon trick: draw a circle; its radius equals the side. Step the compass around the circle 6 times and join the points.',
            ),
            N(
              'u4m7a',
              'Find the sum of the interior angles of a hexagon.',
              720,
              'Use (n − 2) × 180 with n = 6.',
              [
                [1080, 'That’s n × 180. Use (n − 2): 4 × 180.'],
                [360, 'That’s the exterior sum (or a quadrilateral). Use (6 − 2) × 180.'],
              ],
              ['n = 6', '(6 − 2) × 180 = 4 × 180', '= 720°'],
              { unit: 'degrees' },
            ),
            N(
              'u4m7b',
              'Find each interior angle of a regular octagon.',
              135,
              'Find the exterior angle 360/8 first, then 180 − that.',
              [
                [45, 'That’s the exterior angle. Interior = 180 − 45.'],
                [1080, 'That’s the total. Divide by 8.'],
              ],
              ['Exterior = 360 ÷ 8 = 45°', 'Interior = 180 − 45', '= 135°'],
              { unit: 'degrees' },
            ),
            N(
              'u4m7c',
              'Each exterior angle of a regular polygon is 30°. How many sides does it have?',
              12,
              'Exterior angles add to 360°.',
              [[6, 'For 30° exterior, divide 360 by 30.']],
              ['n × 30 = 360', 'n = 360 ÷ 30', '= 12 sides'],
            ),
            M(
              'u4m7d',
              'To construct a unique quadrilateral you generally need how many measurements?',
              '5',
              [
                ['4', 'Four sides alone can flex into many shapes. You need one more, like a diagonal or angle.'],
                ['3', 'Three is enough for a triangle, not a quadrilateral.'],
                ['8', 'You don’t need every side and angle — 5 well-chosen ones fix it.'],
              ],
              ['A quadrilateral = 2 triangles sharing a diagonal.', 'Triangle 1 needs 3 measurements; triangle 2 reuses the diagonal and needs 2 more.', '3 + 2 = 5'],
            ),
          ],
        },
        {
          id: 'u4m8',
          title: 'Area theorems',
          blurb: 'Same base, same parallels → same area.',
          steps: [
            L(
              'Same base, same parallels',
              '**1.** Parallelograms on the same base and between the same parallels have **equal area**.\n**2.** A triangle on the same base and between the same parallels as a parallelogram has ==half== its area.\n**3.** Triangles on the same base and between the same parallels have equal area.\n\nWhy? Area = base × height, and “between the same parallels” means same height.',
            ),
            L(
              'Medians & diagonals',
              'A **median** (vertex to midpoint of the opposite side) splits a triangle into two triangles of equal area.\n\nA **diagonal** splits a parallelogram into two congruent triangles — equal area.',
            ),
            N(
              'u4m8a',
              'A parallelogram has area 48 cm². A triangle sits on the same base, between the same parallels. Find the triangle’s area.',
              24,
              'The triangle is half the parallelogram.',
              [
                [48, 'Same base and height, but a triangle is half: ½ × base × height.'],
                [96, 'The triangle is half the parallelogram, not double.'],
              ],
              ['Same base, same height.', 'Triangle = ½ × parallelogram', '= ½ × 48 = 24 cm²'],
              { unit: 'cm²' },
            ),
            M(
              'u4m8b',
              'Triangles on the same base and between the same parallels are…',
              'equal in area',
              [
                ['congruent', 'Equal area doesn’t mean identical shape. One can lean more than the other.'],
                ['similar', 'They can be totally different shapes; only the area must match.'],
                ['equal in perimeter', 'Their slanted sides can be very different lengths.'],
              ],
              ['Same base → same b.', 'Same parallels → same height h.', '½ × b × h is the same for both → equal area.'],
            ),
            N(
              'u4m8c',
              'AD is a median of △ABC, and area of △ABC is 36 cm². Find the area of △ABD.',
              18,
              'A median cuts a triangle into two equal-area halves.',
              [
                [12, 'A median makes two pieces, not three.'],
                [36, 'That’s the whole triangle. △ABD is half.'],
              ],
              ['BD = DC (D is the midpoint).', 'Same height from A.', 'Area ABD = ½ × 36 = 18 cm²'],
              { unit: 'cm²' },
            ),
            T(
              'u4m8d',
              'A diagonal divides a parallelogram into two triangles of equal area.',
              true,
              'The two triangles are congruent (SSS), so they have equal area.',
              ['Diagonal AC splits ABCD into △ABC and △CDA.', 'AB = CD, BC = DA, AC is shared → congruent by SSS.', 'Congruent → equal area. True.'],
            ),
          ],
        },
      ],
    },
    {
      title: 'Circle',
      modules: [
        {
          id: 'u4m9',
          title: 'Chord properties',
          blurb: 'Perpendiculars from the centre cut chords in half.',
          steps: [
            L(
              'Perpendicular bisects the chord',
              'A **chord** joins two points on a circle. The perpendicular from the centre to a chord ==bisects== it (cuts it into two equal halves). The converse is true too.\n\nThat makes a right triangle: radius² = distance² + (half chord)².',
              { widget: 'circlechord' },
            ),
            L(
              'Equal chords',
              'Equal chords are **equidistant** from the centre — and chords at equal distances are equal.\n\nThe longest chord is the **diameter** (distance 0 from the centre).',
            ),
            N(
              'u4m9a',
              'A circle has radius 13 cm. A chord is 5 cm from the centre. Find the chord’s length.',
              24,
              'Half chord = √(13² − 5²). Then double it.',
              [
                [12, 'That’s half the chord. Double it.'],
                [8, 'Use squares: √(169 − 25), not 13 − 5.'],
              ],
              ['Half chord² = 13² − 5² = 169 − 25 = 144', 'Half chord = 12', 'Chord = 24 cm'],
              { unit: 'cm', figure: 'chord' },
            ),
            N(
              'u4m9b',
              'A chord of length 16 cm is in a circle of radius 10 cm. How far is it from the centre?',
              6,
              'Half the chord is 8. Then distance² = 10² − 8².',
              [
                [8, 'That’s half the chord. Use d² = 100 − 64.'],
                [2, 'Use squares: √(100 − 64), not 10 − 8.'],
              ],
              ['Half chord = 8', 'd² = 10² − 8² = 36', 'd = 6 cm'],
              { unit: 'cm' },
            ),
            M(
              'u4m9c',
              'Two chords of the same circle are each 4 cm from the centre. They must be…',
              'equal in length',
              [
                ['parallel', 'They could point in any direction, as long as each is 4 cm away.'],
                ['perpendicular', 'Equal distance says nothing about the angle between them.'],
                ['diameters', 'Diameters pass through the centre (distance 0), not 4 cm away.'],
              ],
              ['Chords equidistant from the centre are equal.', 'Both are 4 cm away.', 'So they are equal in length.'],
            ),
            T(
              'u4m9d',
              'The longest chord of a circle is its diameter.',
              true,
              'A diameter passes through the centre (distance 0), and the closer a chord is to the centre, the longer it is.',
              ['Chord length = 2√(r² − d²).', 'That’s biggest when d = 0.', 'd = 0 means the chord passes through the centre — a diameter. True.'],
            ),
          ],
        },
        {
          id: 'u4m10',
          title: 'Arcs & chords',
          blurb: 'Equal chords, equal arcs, equal angles at the centre.',
          steps: [
            L(
              'Arcs, chords, centre angles',
              'In the same circle (or equal circles), these three always go together:\n• equal **chords**\n• equal **arcs**\n• equal **angles at the centre**\n\nIf one pair is equal, the other two are too.',
              { irl: 'Cut a round cake into equal slices: equal centre angles give equal arcs of icing and equal straight cuts across.' },
            ),
            M(
              'u4m10a',
              'Chords AB and CD of a circle with centre O are equal, and ∠AOB = 70°. Find ∠COD.',
              '70°',
              [
                ['35°', 'Equal chords subtend equal angles at the centre, not half.'],
                ['140°', 'Equal chords give equal centre angles, not double.'],
                ['110°', 'They’re equal, not supplementary.'],
              ],
              ['AB = CD', 'Equal chords subtend equal angles at the centre.', '∠COD = ∠AOB = 70°'],
            ),
            T(
              'u4m10b',
              'Equal arcs of a circle cut off equal chords.',
              true,
              'Equal arcs give equal centre angles, so the triangles made with the centre are congruent (SAS) and the chords match.',
              ['Equal arcs → equal angles at the centre.', 'Both triangles have two radii and the same included angle → SAS.', 'So the chords are equal. True.'],
            ),
            N(
              'u4m10c',
              'A regular hexagon is drawn inside a circle. What angle does each side subtend at the centre?',
              60,
              'Six equal chords share the 360° at the centre.',
              [
                [120, 'That’s the hexagon’s interior angle. The centre angle is 360 ÷ 6.'],
                [30, '360 ÷ 6 = 60, not 30.'],
              ],
              ['6 equal sides → 6 equal centre angles', '360 ÷ 6', '= 60°'],
              { unit: 'degrees' },
            ),
          ],
        },
      ],
    },
  ],
}
