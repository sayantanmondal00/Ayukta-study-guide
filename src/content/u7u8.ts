import type { Unit } from '../lib/types'
import { L, M, N, T } from './h'

export const u7: Unit = {
  id: 'u7',
  n: 7,
  title: 'Trigonometry',
  tagline: 'Angles meet sides: sin, cos and tan.',
  color: '#ff6b8b',
  ink: '#ffffff',
  sections: [
    {
      title: 'Trigonometry',
      modules: [
        {
          id: 'u7m1',
          title: 'Sin, cos & tan',
          blurb: 'Three ratios of a right triangle, from one angle.',
          steps: [
            L(
              'Name the sides from the angle',
              'Stand at angle θ in a right triangle:\n**Hypotenuse** — the longest side, opposite the right angle\n**Opposite** — the side facing θ\n**Adjacent** — the side next to θ (not the hypotenuse)\n\n$ sin θ = opp/hyp\n$ cos θ = adj/hyp\n$ tan θ = opp/adj\n\nMemory trick: ==SOH CAH TOA==.',
              { widget: 'trig' },
            ),
            L(
              'The three flipped ones',
              'Each ratio has a reciprocal:\n\n$ cosec θ = 1/sin θ\n$ sec θ = 1/cos θ\n$ cot θ = 1/tan θ\n\nAlso tan θ = sin θ ÷ cos θ.',
            ),
            M(
              'u7m1a',
              'In the triangle, the side opposite θ is 3, adjacent is 4 and the hypotenuse is 5. Find sin θ.',
              '3/5',
              [
                ['4/5', 'That’s cos θ (adjacent/hypotenuse). Sin uses the opposite side.'],
                ['3/4', 'That’s tan θ (opposite/adjacent).'],
                ['5/3', 'That’s cosec θ — flipped. Sin = opp/hyp.'],
              ],
              ['SOH: sin = opposite/hypotenuse', 'Opposite = 3, hypotenuse = 5', 'sin θ = 3/5'],
              'trig345',
            ),
            M(
              'u7m1b',
              'Same triangle (opp 3, adj 4, hyp 5). Find cos θ.',
              '4/5',
              [
                ['3/5', 'That’s sin θ. Cos uses the adjacent side.'],
                ['4/3', 'That’s cot θ. Cos = adjacent/hypotenuse.'],
                ['5/4', 'That’s sec θ — flipped.'],
              ],
              ['CAH: cos = adjacent/hypotenuse', 'Adjacent = 4, hypotenuse = 5', 'cos θ = 4/5'],
              'trig345',
            ),
            N(
              'u7m1c',
              'If sin θ = 0.6, find cosec θ (to 2 decimal places).',
              1.67,
              'cosec θ = 1 ÷ sin θ.',
              [
                [0.4, 'That’s 1 − 0.6. Cosec is the reciprocal: 1 ÷ 0.6.'],
                [0.8, 'That’s cos θ here. Cosec = 1/sin.'],
              ],
              ['cosec θ = 1/sin θ', '= 1 ÷ 0.6', '≈ 1.67'],
              { tol: 0.01 },
            ),
            T(
              'u7m1d',
              'tan θ = sin θ ÷ cos θ',
              true,
              'sin θ ÷ cos θ = (opp/hyp) ÷ (adj/hyp) = opp/adj, which is tan θ.',
              ['sin θ ÷ cos θ = (opp/hyp) ÷ (adj/hyp)', 'The hyp cancels', '= opp/adj = tan θ. True.'],
            ),
          ],
        },
        {
          id: 'u7m2',
          title: 'Standard angles',
          blurb: 'The 0°, 30°, 45°, 60°, 90° table — and a trick to never forget it.',
          steps: [
            L(
              'The √n/2 trick',
              'For **sin** at 0°, 30°, 45°, 60°, 90°, write √0, √1, √2, √3, √4 — all over 2:\n\n$ sin: 0, 1/2, 1/√2, √3/2, 1\n\n**cos** is the same list backwards:\n\n$ cos: 1, √3/2, 1/√2, 1/2, 0\n\n**tan** = sin/cos:\n\n$ tan: 0, 1/√3, 1, √3, not defined',
            ),
            L(
              'Try them live',
              'Tap 30°, 45° and 60° and compare with the table. Notice sin 30° = cos 60° — that’s not a coincidence, it’s the next lesson.',
              { widget: 'trig' },
            ),
            M(
              'u7m2a',
              'sin 30° = ?',
              '1/2',
              [
                ['√3/2', 'That’s sin 60° (or cos 30°).'],
                ['1/√2', 'That’s sin 45°.'],
                ['1', 'That’s sin 90°.'],
              ],
              ['sin list: √0/2, √1/2, √2/2, √3/2, √4/2', '30° is the 2nd entry: √1/2', '= 1/2'],
            ),
            N(
              'u7m2b',
              'Find sin² 45° + cos² 45°.',
              1,
              'sin 45° = cos 45° = 1/√2. Square each.',
              [
                [2, '(1/√2)² = 1/2, not 1. Then 1/2 + 1/2.'],
                [0.5, 'Add both squares: 1/2 + 1/2.'],
              ],
              ['sin 45° = cos 45° = 1/√2', 'Each squared = 1/2', '1/2 + 1/2 = 1'],
            ),
            N(
              'u7m2c',
              'Find tan 45° + cos 60°.',
              1.5,
              'tan 45° = 1 and cos 60° = 1/2.',
              [
                [1.87, 'cos 60° = 1/2, not √3/2.'],
                [2, 'cos 60° is 1/2, not 1.'],
              ],
              ['tan 45° = 1', 'cos 60° = 1/2', '1 + 1/2 = 1.5'],
            ),
            M(
              'u7m2d',
              'tan 60° = ?',
              '√3',
              [
                ['1/√3', 'That’s tan 30°.'],
                ['1', 'That’s tan 45°.'],
                ['√3/2', 'That’s sin 60°. tan 60° = (√3/2) ÷ (1/2).'],
              ],
              ['tan 60° = sin 60° ÷ cos 60°', '= (√3/2) ÷ (1/2)', '= √3'],
            ),
            N(
              'u7m2e',
              'Find 2 sin 30° cos 60°.',
              0.5,
              'sin 30° = 1/2 and cos 60° = 1/2.',
              [[1, '2 × 1/2 × 1/2 = 1/2. Don’t forget both halves.']],
              ['sin 30° = 1/2, cos 60° = 1/2', '2 × 1/2 × 1/2', '= 1/2'],
            ),
          ],
        },
        {
          id: 'u7m3',
          title: 'Solving right triangles',
          blurb: 'Kites, ladders and ramps: find the missing side.',
          steps: [
            L(
              'Pick the ratio that links what you know',
              'Know an angle and one side? Choose the ratio that uses that side **and** the side you want:\n• hyp known, want opp → **sin**\n• hyp known, want adj → **cos**\n• adj known, want opp → **tan**',
              { irl: 'A kite on a 100 m string makes 30° with the ground. Height = 100 × sin 30° = 50 m.' },
            ),
            N(
              'u7m3a',
              'A right triangle has hypotenuse 20 cm and one angle 30°. Find the side opposite the 30° angle.',
              10,
              'opp = hyp × sin 30°.',
              [
                [17.32, 'That’s hyp × cos 30° (the adjacent side). Opposite uses sin.'],
                [40, 'Multiply by sin 30° = 1/2, don’t divide.'],
              ],
              ['sin 30° = opp/hyp', 'opp = 20 × 1/2', '= 10 cm'],
              { unit: 'cm', tol: 0.05 },
            ),
            N(
              'u7m3b',
              'A kite string is 100 m long and makes 60° with the ground. How high is the kite? (√3 ≈ 1.732, 1 decimal place)',
              86.6,
              'Height is opposite the 60° angle; the string is the hypotenuse.',
              [
                [50, 'That uses sin 30°. The angle is 60°: 100 × sin 60°.'],
                [173.2, 'sin 60° = √3/2, so halve: 100 × 0.866.'],
              ],
              ['height = 100 × sin 60°', '= 100 × √3/2 = 50√3', '≈ 86.6 m'],
              { unit: 'm', tol: 0.15 },
            ),
            N(
              'u7m3c',
              'In a right triangle tan θ = 1 and the side adjacent to θ is 7 cm. Find the opposite side.',
              7,
              'tan θ = opp/adj.',
              [[1, 'tan θ = 1 is the ratio, not the side. opp = 1 × 7.']],
              ['tan θ = opp/adj', '1 = opp/7', 'opp = 7 cm'],
              { unit: 'cm' },
            ),
            M(
              'u7m3d',
              'You know an angle and the adjacent side, and want the opposite side. Which ratio?',
              'tan',
              [
                ['sin', 'sin needs the hypotenuse, which you don’t have.'],
                ['cos', 'cos links adjacent and hypotenuse — no opposite.'],
                ['Pythagoras only', 'Pythagoras needs two sides; you only have one plus an angle.'],
              ],
              ['Known: adjacent. Want: opposite.', 'tan = opposite/adjacent links exactly those two.', 'So use tan.'],
            ),
          ],
        },
        {
          id: 'u7m4',
          title: 'Complementary angles',
          blurb: 'sin of one angle = cos of the other.',
          steps: [
            L(
              'Partners that add to 90°',
              'In a right triangle the two acute angles add to 90°. The opposite side of one is the adjacent side of the other, so:\n\n$ sin(90° − θ) = cos θ\n$ cos(90° − θ) = sin θ\n$ tan(90° − θ) = cot θ\n$ sec(90° − θ) = cosec θ\n\nSo sin 35° = cos 55°, and tan 65° = cot 25°.',
            ),
            N(
              'u7m4a',
              'Find sin 35° ÷ cos 55°.',
              1,
              '35° + 55° = 90°, so sin 35° = cos 55°.',
              [[0, 'They’re equal, so dividing gives 1, not 0.']],
              ['35 + 55 = 90', 'sin 35° = cos(90° − 35°) = cos 55°', 'So the ratio = 1'],
            ),
            M(
              'u7m4b',
              'tan 65° equals…',
              'cot 25°',
              [
                ['cot 65°', 'Swap to the complementary angle: 90 − 65 = 25.'],
                ['tan 25°', 'Change the ratio too: tan ↔ cot.'],
                ['cos 25°', 'tan pairs with cot, not cos.'],
              ],
              ['tan(90° − θ) = cot θ', 'tan 65° = tan(90° − 25°)', '= cot 25°'],
            ),
            N(
              'u7m4c',
              'If sin 3θ = cos(θ − 6°), with both angles acute, find θ.',
              24,
              'sin A = cos B means A + B = 90°.',
              [[21, 'Careful with the −6: 3θ + θ − 6 = 90 gives 4θ = 96.']],
              ['sin 3θ = cos(θ − 6°) → 3θ + (θ − 6) = 90', '4θ − 6 = 90 → 4θ = 96', 'θ = 24°'],
              { unit: 'degrees' },
            ),
            T(
              'u7m4d',
              'cos 48° − sin 42° = 0',
              true,
              '48° + 42° = 90°, so cos 48° = sin 42° and their difference is 0.',
              ['48 + 42 = 90', 'cos 48° = sin(90° − 48°) = sin 42°', 'Difference = 0. True.'],
            ),
          ],
        },
      ],
    },
  ],
}

export const u8: Unit = {
  id: 'u8',
  n: 8,
  title: 'Coordinate Geometry',
  tagline: 'Points, lines and distances on a grid.',
  color: '#b8f25c',
  ink: '#1d3600',
  sections: [
    {
      title: 'Coordinate geometry',
      modules: [
        {
          id: 'u8m1',
          title: 'Plotting points',
          blurb: 'x first, then y — and the four quadrants.',
          steps: [
            L(
              'Address of a point',
              'Every point has an address (x, y):\n**x (abscissa):** how far right (+) or left (−)\n**y (ordinate):** how far up (+) or down (−)\n\n==x first, always.== (2, 5) and (5, 2) are different points.\n\nTap the grid to drop points.',
              { widget: 'coordgrid' },
            ),
            L(
              'Quadrants & axes',
              'Quadrant I (+, +) top right\nQuadrant II (−, +) top left\nQuadrant III (−, −) bottom left\nQuadrant IV (+, −) bottom right\n\nOn the **x-axis**, y = 0. On the **y-axis**, x = 0.',
            ),
            M(
              'u8m1a',
              'In which quadrant does (−3, 5) lie?',
              'Quadrant II',
              [
                ['Quadrant I', 'Quadrant I needs a positive x. Here x = −3.'],
                ['Quadrant III', 'Quadrant III needs a negative y. Here y = 5.'],
                ['Quadrant IV', 'Quadrant IV is (+, −). This point is (−, +).'],
              ],
              ['x = −3 → left of the y-axis', 'y = 5 → above the x-axis', 'Left and up → Quadrant II'],
            ),
            M(
              'u8m1b',
              'Every point on the y-axis has…',
              'x = 0',
              [
                ['y = 0', 'y = 0 is the x-axis. On the y-axis you haven’t moved left or right.'],
                ['x = y', 'That’s a diagonal line through the origin.'],
                ['x = 0 and y = 0', 'That’s only the origin. The y-axis has many points, like (0, 4).'],
              ],
              ['The y-axis is the vertical line through the origin.', 'Points on it haven’t moved sideways.', 'So x = 0.'],
            ),
            T(
              'u8m1c',
              '(4, −2) and (−2, 4) are the same point.',
              false,
              'Order matters: (4, −2) is right 4, down 2; (−2, 4) is left 2, up 4.',
              ['(4, −2): x = 4, y = −2 → Quadrant IV', '(−2, 4): x = −2, y = 4 → Quadrant II', 'Different places. False.'],
            ),
            N(
              'u8m1d',
              'What is the abscissa of the point (−7, 3)?',
              -7,
              'The abscissa is the x-coordinate.',
              [[3, 'That’s the ordinate (y). The abscissa is x.']],
              ['Abscissa = x-coordinate', '(−7, 3) → x = −7'],
            ),
          ],
        },
        {
          id: 'u8m2',
          title: 'Solving equations with graphs',
          blurb: 'Two lines cross at the answer.',
          steps: [
            L(
              'Each equation is a line',
              'A linear equation like x + y = 5 is a straight line. Make a small table of values, plot the points and join them:\nx = 0 → y = 5\nx = 1 → y = 4\nx = 5 → y = 0\n\nTwo equations → two lines. Where they **cross** is the solution, because that point satisfies both.',
            ),
            L(
              'Three possibilities',
              'Lines cross once → ==one solution==\nLines are parallel → **no solution**\nLines lie on top of each other → **infinitely many** solutions',
            ),
            M(
              'u8m2a',
              'Where do x + y = 5 and x − y = 1 cross?',
              '(3, 2)',
              [
                ['(2, 3)', 'Check x − y: 2 − 3 = −1, not 1. x comes first.'],
                ['(5, 0)', 'That’s on x + y = 5, but 5 − 0 = 5, not 1.'],
                ['(1, 0)', 'That’s on x − y = 1, but 1 + 0 isn’t 5.'],
              ],
              ['The crossing point satisfies both.', 'Add the equations: 2x = 6 → x = 3', 'y = 5 − 3 = 2 → (3, 2)'],
            ),
            M(
              'u8m2b',
              'Which point lies on the line y = 2x?',
              '(0, 0)',
              [
                ['(2, 1)', 'For x = 2, y should be 4. x comes first.'],
                ['(1, 3)', 'For x = 1, y should be 2.'],
                ['(0, 2)', 'For x = 0, y should be 0.'],
              ],
              ['Substitute each x into y = 2x.', 'x = 0 → y = 0', '(0, 0) works.'],
            ),
            M(
              'u8m2c',
              'If the graphs of two linear equations are parallel lines, the equations have…',
              'no solution',
              [
                ['exactly one solution', 'One solution needs the lines to cross. Parallel lines never meet.'],
                ['infinitely many solutions', 'That’s when the lines lie on top of each other.'],
                ['two solutions', 'Two straight lines can never cross exactly twice.'],
              ],
              ['Solutions are crossing points.', 'Parallel lines never cross.', 'So there’s no solution.'],
            ),
            N(
              'u8m2d',
              'For the line y = 3x − 2, find y when x = 2.',
              4,
              'Substitute x = 2.',
              [[8, 'Subtract 2 after multiplying: 3 × 2 − 2.']],
              ['y = 3(2) − 2', '= 6 − 2', '= 4'],
            ),
          ],
        },
        {
          id: 'u8m3',
          title: 'Distance formula',
          blurb: 'Pythagoras, hidden inside the grid.',
          steps: [
            L(
              'Pythagoras on a grid',
              'Join two points and draw a right triangle under the line. Its sides are the change in x and the change in y:\n\n$ d = √[(x₂ − x₁)² + (y₂ − y₁)²]\n\nFrom the origin to (x, y): d = √(x² + y²).',
              { widget: 'coordgrid', irl: 'Two cafés on a city grid at (1, 2) and (4, 6) km are 5 km apart as the crow flies — a 3-4-5 triangle.' },
            ),
            N(
              'u8m3a',
              'Find the distance between (1, 2) and (4, 6).',
              5,
              'Find the change in x and in y, square, add, then square root.',
              [
                [7, 'You added the changes (3 + 4). Square them first: 9 + 16.'],
                [25, 'That’s d². Take the square root.'],
              ],
              ['Δx = 4 − 1 = 3, Δy = 6 − 2 = 4', 'd² = 9 + 16 = 25', 'd = 5'],
            ),
            N(
              'u8m3b',
              'How far is (−6, 8) from the origin?',
              10,
              'd = √(x² + y²).',
              [
                [2, 'Square before adding: (−6)² = 36, not −6.'],
                [14, 'Don’t add the coordinates. Use √(36 + 64).'],
              ],
              ['d² = (−6)² + 8²', '= 36 + 64 = 100', 'd = 10'],
            ),
            N(
              'u8m3c',
              'The points (2, a) and (5, 7) are 5 units apart, and a < 7. Find a.',
              3,
              '3² + (7 − a)² = 25.',
              [[11, 'That’s the other solution, but the question says a < 7.']],
              ['(5 − 2)² + (7 − a)² = 25', '9 + (7 − a)² = 25 → (7 − a)² = 16', '7 − a = 4 → a = 3 (since a < 7)'],
            ),
            M(
              'u8m3d',
              'The distance from (0, 0) to (a, b) is…',
              '√(a² + b²)',
              [
                ['a + b', 'Distances don’t add like that — it’s the hypotenuse of a right triangle.'],
                ['√(a + b)', 'Square each coordinate before adding.'],
                ['a² + b²', 'That’s the distance squared. Take the square root.'],
              ],
              ['Δx = a, Δy = b', 'd² = a² + b²', 'd = √(a² + b²)'],
            ),
          ],
        },
      ],
    },
  ],
}
