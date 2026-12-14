import type { Unit } from '../lib/types'
import { L, M, N, T } from './h'

export const u3: Unit = {
  id: 'u3',
  n: 3,
  title: 'Algebra',
  tagline: 'Expansions, factorising, equations, indices and logs.',
  color: '#ff3ea5',
  ink: '#ffffff',
  sections: [
    {
      title: 'Expansions',
      modules: [
        {
          id: 'u3m1',
          title: '(a ± b)² and (a + b)(a − b)',
          blurb: 'See the square split into tiles — and stop forgetting 2ab.',
          steps: [
            L(
              'The square, in tiles',
              'A square of side (a + b) splits into four tiles: one a², one b² and **two** ab’s.\n\n$ (a + b)² = a² + 2ab + b²\n\nDrag the sliders — the two lilac tiles never disappear.',
              { widget: 'squaretiles' },
            ),
            L(
              'Its two cousins',
              '$ (a − b)² = a² − 2ab + b²\n$ (a + b)(a − b) = a² − b²\n\nThe last one is a mental-maths cheat code:\n49 × 51 = (50 − 1)(50 + 1) = 2500 − 1 = ==2499==.',
            ),
            M(
              'u3m1a',
              'Expand (x + 5)².',
              'x² + 10x + 25',
              [
                ['x² + 25', 'You skipped the middle term. (a + b)² always has + 2ab = 2 × x × 5 = 10x.'],
                ['x² + 5x + 25', 'The middle term is 2ab = 2 × x × 5 = 10x, not 5x.'],
                ['x² + 10x + 10', 'The last term is 5² = 25, not 2 × 5.'],
              ],
              ['Use (a + b)² = a² + 2ab + b² with a = x, b = 5.', 'a² = x², 2ab = 10x, b² = 25', 'x² + 10x + 25'],
            ),
            M(
              'u3m1b',
              'Expand (2a − 3b)².',
              '4a² − 12ab + 9b²',
              [
                ['4a² − 9b²', 'That’s (2a − 3b)(2a + 3b). A square needs the middle term −2 × 2a × 3b.'],
                ['4a² + 12ab + 9b²', 'With a minus inside, the middle term is negative: −12ab.'],
                ['2a² − 12ab + 3b²', 'Square the coefficients too: (2a)² = 4a² and (3b)² = 9b².'],
              ],
              ['(x − y)² = x² − 2xy + y² with x = 2a, y = 3b', 'x² = 4a², 2xy = 12ab, y² = 9b²', '4a² − 12ab + 9b²'],
            ),
            N(
              'u3m1c',
              'Use (100 + 2)² to find 102².',
              10404,
              'Expand with a = 100 and b = 2: a² + 2ab + b².',
              [
                [10004, 'You forgot 2ab = 2 × 100 × 2 = 400.'],
                [10204, '2ab = 2 × 100 × 2 = 400, not 200.'],
              ],
              ['a² = 10000', '2ab = 2 × 100 × 2 = 400', 'b² = 4', '10000 + 400 + 4 = 10404'],
            ),
            N(
              'u3m1d',
              'Use (50 − 1)(50 + 1) to find 49 × 51.',
              2499,
              'This is (a − b)(a + b) = a² − b².',
              [[2501, 'It’s a² − b², so subtract: 2500 − 1.']],
              ['(50 − 1)(50 + 1) = 50² − 1²', '= 2500 − 1', '= 2499'],
            ),
          ],
        },
        {
          id: 'u3m2',
          title: 'Cubes and x + 1/x tricks',
          blurb: '(a ± b)³, (a + b + c)² and the famous “subtract 2” move.',
          steps: [
            L(
              'Cubes',
              '$ (a + b)³ = a³ + b³ + 3ab(a + b)\n$ (a − b)³ = a³ − b³ − 3ab(a − b)\n\nSo (x + 2)³ = x³ + 8 + 6x(x + 2) = x³ + 6x² + 12x + 8.',
            ),
            L(
              'The x + 1/x trick',
              'Square x + 1/x and the middle term is 2 × x × 1/x = **2**:\n\n$ (x + 1/x)² = x² + 1/x² + 2\n\nSo if x + 1/x = 3, then x² + 1/x² = 9 − ==2== = 7.\n\nSame idea: a² + b² = (a + b)² − 2ab, and\na² + b² + c² = (a + b + c)² − 2(ab + bc + ca).',
            ),
            M(
              'u3m2a',
              'Expand (x + 2)³.',
              'x³ + 6x² + 12x + 8',
              [
                ['x³ + 8', 'Cubes have middle terms too: + 3ab(a + b) = 6x(x + 2).'],
                ['x³ + 3x² + 3x + 8', 'The 3ab(a + b) part is 3 × x × 2 × (x + 2) = 6x² + 12x.'],
                ['x³ + 6x² + 6x + 8', '3ab × b = 3 × x × 2 × 2 = 12x, not 6x.'],
              ],
              ['a³ = x³, b³ = 8', '3ab(a + b) = 6x(x + 2) = 6x² + 12x', 'Total: x³ + 6x² + 12x + 8'],
            ),
            N(
              'u3m2b',
              'If x + 1/x = 4, find x² + 1/x².',
              14,
              'Square both sides, then remove the 2 that comes from the middle term.',
              [
                [16, 'You squared 4 but forgot (x + 1/x)² has a + 2 in it. Subtract it.'],
                [18, 'Subtract the 2, don’t add it.'],
              ],
              ['(x + 1/x)² = x² + 1/x² + 2', '16 = x² + 1/x² + 2', 'x² + 1/x² = 14'],
            ),
            N(
              'u3m2c',
              'If a + b = 5 and ab = 6, find a² + b².',
              13,
              'Use a² + b² = (a + b)² − 2ab.',
              [
                [25, 'That’s (a + b)². Remove 2ab = 12.'],
                [37, 'Subtract 2ab, don’t add it.'],
                [19, 'It’s 2ab = 12, not ab = 6.'],
              ],
              ['(a + b)² = a² + b² + 2ab', '25 = a² + b² + 12', 'a² + b² = 13'],
            ),
            N(
              'u3m2d',
              'If a + b + c = 10 and ab + bc + ca = 31, find a² + b² + c².',
              38,
              'Use (a + b + c)² = a² + b² + c² + 2(ab + bc + ca).',
              [
                [69, 'Subtract 2(ab + bc + ca) = 62, not just 31.'],
                [162, 'Subtract the 62, don’t add it.'],
              ],
              ['(a + b + c)² = 100', '2(ab + bc + ca) = 62', 'a² + b² + c² = 100 − 62 = 38'],
            ),
            N(
              'u3m2e',
              'If x − 1/x = 3, find x³ − 1/x³.',
              36,
              'Use (a − b)³ = a³ − b³ − 3ab(a − b) with a = x, b = 1/x, so ab = 1.',
              [
                [27, 'That’s just 3³. Add back 3ab(a − b) = 3 × 1 × 3 = 9.'],
                [18, 'Add 9 to 27, don’t subtract it.'],
              ],
              ['(x − 1/x)³ = x³ − 1/x³ − 3(x − 1/x)', '27 = x³ − 1/x³ − 9', 'x³ − 1/x³ = 36'],
            ),
          ],
        },
      ],
    },
    {
      title: 'Factorisation',
      modules: [
        {
          id: 'u3m3',
          title: 'Common factors & grouping',
          blurb: 'Take out the HCF, then group pairs that match.',
          steps: [
            L(
              'Take out the HCF',
              'Factorising undoes expanding. Start by pulling out everything common to every term:\n\n$ 6x²y − 9xy² = 3xy(2x − 3y)\n\nCheck by expanding back — you should get the original.',
            ),
            L(
              'Grouping in pairs',
              'Four terms? Group them in twos so a bracket repeats:\n\nab + ac + 2b + 2c\n= a(b + c) + 2(b + c)\n= ==(a + 2)(b + c)==',
            ),
            M(
              'u3m3a',
              'Factorise 6x²y − 9xy².',
              '3xy(2x − 3y)',
              [
                ['3(2x²y − 3xy²)', 'Not fully factorised — xy is also common to both terms.'],
                ['3xy(2x − 9y)', '9xy² ÷ 3xy = 3y, not 9y.'],
                ['xy(6x − 9y)', 'The 3 is common too: 6 and 9 share 3.'],
              ],
              ['HCF of 6 and 9 is 3; both terms have x and y.', 'HCF = 3xy', '6x²y ÷ 3xy = 2x and 9xy² ÷ 3xy = 3y → 3xy(2x − 3y)'],
            ),
            M(
              'u3m3b',
              'Factorise ab + ac + 2b + 2c.',
              '(a + 2)(b + c)',
              [
                ['(a + b)(2 + c)', 'Expanding gives 2a + ac + 2b + bc — not the same. Group as a(b + c) + 2(b + c).'],
                ['a(b + c) + 2(b + c)', 'Nearly! Now take out the repeating (b + c) to finish.'],
                ['(a + 2)(b + 2c)', 'Expanding gives 2ac terms that aren’t there. Check by multiplying back.'],
              ],
              ['Group: (ab + ac) + (2b + 2c)', '= a(b + c) + 2(b + c)', '= (a + 2)(b + c)'],
            ),
            T(
              'u3m3c',
              'x² + 4 can be factorised as (x + 2)(x + 2).',
              false,
              '(x + 2)(x + 2) = x² + 4x + 4, not x² + 4. A sum of two squares doesn’t factorise this way.',
              ['Expand (x + 2)(x + 2).', '= x² + 2x + 2x + 4 = x² + 4x + 4', 'That has an extra 4x, so it isn’t x² + 4. False.'],
            ),
          ],
        },
        {
          id: 'u3m4',
          title: 'Difference of squares & splitting',
          blurb: 'a² − b², and the product-sum hunt for quadratics.',
          steps: [
            L(
              'Difference of squares',
              '$ a² − b² = (a + b)(a − b)\n\nSpot two perfect squares with a minus between them:\n49x² − 16 = (7x)² − 4² = (7x + 4)(7x − 4).',
            ),
            L(
              'Splitting the middle term',
              'For x² + 5x + 6, find two numbers that **multiply to 6** and **add to 5** → 2 and 3:\n\n$ x² + 5x + 6 = (x + 2)(x + 3)\n\nWith a number in front, like 2x² + 7x + 3: multiply 2 × 3 = 6, find numbers multiplying to 6 and adding to 7 → 6 and 1. Split: 2x² + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3).',
              { irl: 'It’s a matching game: product on one side, sum on the other. Like finding two earrings that match both by colour and size.' },
            ),
            M(
              'u3m4a',
              'Factorise 49x² − 16.',
              '(7x + 4)(7x − 4)',
              [
                ['(7x − 4)²', '(7x − 4)² = 49x² − 56x + 16. A difference of squares gives one + bracket and one − bracket.'],
                ['(7x + 16)(7x − 16)', '16 = 4², so the bracket uses 4, not 16.'],
                ['(49x + 16)(x − 1)', 'Spot the squares first: 49x² = (7x)² and 16 = 4².'],
              ],
              ['49x² = (7x)² and 16 = 4²', 'a² − b² = (a + b)(a − b)', '(7x + 4)(7x − 4)'],
            ),
            M(
              'u3m4b',
              'Factorise x² − 7x + 12.',
              '(x − 3)(x − 4)',
              [
                ['(x + 3)(x + 4)', 'That gives +7x. You need two numbers adding to −7, so both negative.'],
                ['(x − 6)(x − 2)', '−6 and −2 multiply to 12 but add to −8, not −7.'],
                ['(x − 12)(x + 1)', 'Those multiply to −12. You need a product of +12.'],
              ],
              ['Need numbers with product +12 and sum −7.', '−3 × −4 = 12 and −3 + (−4) = −7', 'x² − 7x + 12 = (x − 3)(x − 4)'],
            ),
            M(
              'u3m4c',
              'Factorise 2x² + 7x + 3.',
              '(2x + 1)(x + 3)',
              [
                ['(2x + 3)(x + 1)', 'Expanding gives 2x² + 5x + 3. The middle term must be 7x.'],
                ['(x + 1)(x + 3)', 'That gives x², not 2x². One bracket needs 2x.'],
                ['(2x + 1)(2x + 3)', 'That gives 4x². Only one bracket gets the 2x.'],
              ],
              ['a × c = 2 × 3 = 6. Numbers multiplying to 6 and adding to 7: 6 and 1.', '2x² + 6x + x + 3', '= 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3)'],
            ),
            N(
              'u3m4d',
              'Use a² − b² to find 87² − 13².',
              7400,
              '87² − 13² = (87 + 13)(87 − 13).',
              [[5476, 'That’s 74². Multiply (87 + 13) by (87 − 13) instead: 100 × 74.']],
              ['a² − b² = (a + b)(a − b)', '(87 + 13)(87 − 13) = 100 × 74', '= 7400'],
            ),
          ],
        },
        {
          id: 'u3m5',
          title: 'Sum & difference of cubes',
          blurb: 'The two cube patterns and their sneaky signs.',
          steps: [
            L(
              'The two patterns',
              '$ a³ + b³ = (a + b)(a² − ab + b²)\n$ a³ − b³ = (a − b)(a² + ab + b²)\n\nSign rule: the first bracket copies the sign; the middle of the second bracket takes the ==opposite== sign; the last is always +.',
            ),
            M(
              'u3m5a',
              'Factorise x³ + 27.',
              '(x + 3)(x² − 3x + 9)',
              [
                ['(x + 3)³', '(x + 3)³ = x³ + 9x² + 27x + 27. Use the sum-of-cubes pattern.'],
                ['(x + 3)(x² + 3x + 9)', 'For a sum of cubes the middle sign flips to minus: −ab = −3x.'],
                ['(x + 3)(x² − 6x + 9)', 'The middle term is ab = 3x, not 2ab.'],
              ],
              ['27 = 3³, so a = x, b = 3.', 'a³ + b³ = (a + b)(a² − ab + b²)', '(x + 3)(x² − 3x + 9)'],
            ),
            M(
              'u3m5b',
              'Factorise 8a³ − 1.',
              '(2a − 1)(4a² + 2a + 1)',
              [
                ['(2a − 1)(4a² − 2a + 1)', 'For a difference of cubes the middle sign is +.'],
                ['(2a − 1)³', '(2a − 1)³ has extra middle terms. Use the difference-of-cubes pattern.'],
                ['(8a − 1)(a² + a + 1)', '8a³ = (2a)³, so the bracket starts with 2a.'],
              ],
              ['8a³ = (2a)³ and 1 = 1³', 'a³ − b³ = (a − b)(a² + ab + b²) with a → 2a, b → 1', '(2a − 1)(4a² + 2a + 1)'],
            ),
          ],
        },
      ],
    },
    {
      title: 'Simultaneous equations',
      modules: [
        {
          id: 'u3m6',
          title: 'Substitution method',
          blurb: 'Get one letter alone, then plug it in.',
          steps: [
            L(
              'Two clues, two unknowns',
              'Two equations, two unknowns. **Substitution**: rearrange one equation for one letter, then put it into the other.\n\nx + y = 10 and x − y = 2\nFrom the second: x = y + 2\nSubstitute: (y + 2) + y = 10 → 2y = 8 → ==y = 4==, so x = 6.',
            ),
            N(
              'u3m6a',
              'Solve x + y = 12 and x − y = 4. What is x?',
              8,
              'From x − y = 4, x = y + 4. Substitute into the first equation.',
              [[4, 'That’s y. Now find x = y + 4.']],
              ['x = y + 4', '(y + 4) + y = 12 → 2y = 8 → y = 4', 'x = 4 + 4 = 8'],
            ),
            N(
              'u3m6b',
              'If y = 2x and x + y = 15, find y.',
              10,
              'Replace y with 2x in the second equation.',
              [[5, 'That’s x. y = 2x = 10.']],
              ['x + 2x = 15', '3x = 15 → x = 5', 'y = 2 × 5 = 10'],
            ),
            M(
              'u3m6c',
              'Solve 2x + y = 7 and x − y = 2.',
              'x = 3, y = 1',
              [
                ['x = 1, y = 5', 'Check the second equation: 1 − 5 = −4, not 2.'],
                ['x = 2, y = 3', 'Check: 2 − 3 = −1, not 2.'],
                ['x = 3, y = −1', 'Check: 2(3) + (−1) = 5, not 7.'],
              ],
              ['From x − y = 2: x = y + 2', '2(y + 2) + y = 7 → 3y = 3 → y = 1', 'x = 3. Check: 6 + 1 = 7 ✓'],
            ),
          ],
        },
        {
          id: 'u3m7',
          title: 'Elimination method',
          blurb: 'Make one letter cancel out by adding or subtracting.',
          steps: [
            L(
              'Make a letter disappear',
              'Line up the equations and add or subtract so one letter cancels:\n\n3x + 2y = 12\n5x − 2y = 4\nAdd: 8x = 16 → ==x = 2==, then y = 3.\n\nIf no coefficients match, multiply first: to cancel y in 2x + 3y = 13 and 5x − 2y = 4, multiply by 2 and 3 to get +6y and −6y.',
            ),
            N(
              'u3m7a',
              'Solve 3x + 2y = 12 and 5x − 2y = 4. What is y?',
              3,
              'Add the equations to get rid of y, find x, then substitute back.',
              [[2, 'That’s x. Put x = 2 back into 3x + 2y = 12.']],
              ['Add: 8x = 16 → x = 2', '3(2) + 2y = 12 → 2y = 6', 'y = 3'],
            ),
            M(
              'u3m7b',
              'To eliminate y from 2x + 3y = 13 and 5x − 2y = 4, you should…',
              'multiply the first by 2, the second by 3, then add',
              [
                ['multiply the first by 3, the second by 2, then add', 'That makes the x terms 6x and 10x and the y terms 9y and −4y — nothing cancels.'],
                ['multiply both by 2, then subtract', 'That gives 6y and −4y. You need equal sizes, 6y and −6y.'],
                ['multiply the first by 2, the second by 3, then subtract', 'You get +6y and −6y. Subtracting gives 12y — add them instead.'],
              ],
              ['Make the y coefficients the same size: LCM of 3 and 2 is 6.', 'First × 2: 4x + 6y = 26; second × 3: 15x − 6y = 12', 'Add: 19x = 38 → x = 2, and the y’s are gone.'],
            ),
            N(
              'u3m7c',
              'Solve 4x − 3y = 6 and 2x + 3y = 12. What is x?',
              3,
              'The y terms are already −3y and +3y. Add the equations.',
              [[2, 'That’s y. Adding gives 6x = 18.']],
              ['Add: 6x = 18', 'x = 3', 'Check: 2(3) + 3y = 12 → y = 2'],
            ),
          ],
        },
        {
          id: 'u3m8',
          title: 'Cross-multiplication & word problems',
          blurb: 'A formula method, and turning stories into equations.',
          steps: [
            L(
              'Cross-multiplication',
              'For a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0:\n\n$ x/(b₁c₂ − b₂c₁) = y/(c₁a₂ − c₂a₁) = 1/(a₁b₂ − a₂b₁)\n\nWrite the coefficients in a criss-cross pattern and you rarely need to rearrange anything.',
            ),
            L(
              'Stories → equations',
              'Name the unknowns, turn each sentence into an equation, then solve.\n\nTwo bubble teas and three croissants cost ₹380. Three bubble teas and two croissants cost ₹420.\nLet t = tea, c = croissant:\n2t + 3c = 380\n3t + 2c = 420\nAdd: 5t + 5c = 800 → t + c = 160\nSubtract: t − c = 40\nSo ==t = ₹100, c = ₹60==.',
              { irl: 'This is exactly how you’d work out prices from two café receipts with the same items.' },
            ),
            N(
              'u3m8a',
              '2 bubble teas + 3 croissants = ₹380 and 3 bubble teas + 2 croissants = ₹420. Price of one bubble tea?',
              100,
              'Add the equations to get t + c, subtract to get t − c.',
              [
                [60, 'That’s the croissant. The tea is ₹40 more.'],
                [160, 'That’s one tea plus one croissant together.'],
              ],
              ['Add: 5t + 5c = 800 → t + c = 160', 'Subtract: t − c = 40', '2t = 200 → t = 100'],
              { unit: '₹' },
            ),
            N(
              'u3m8b',
              'Concert tickets: 3 floor + 2 balcony cost ₹5,500, and 1 floor + 4 balcony cost ₹6,000. Price of one balcony ticket?',
              1250,
              'From the second equation, f = 6000 − 4b. Substitute into the first.',
              [[1000, 'That’s the floor ticket. Find b.']],
              ['f = 6000 − 4b', '3(6000 − 4b) + 2b = 5500 → 18000 − 10b = 5500', '10b = 12500 → b = 1250'],
              { unit: '₹' },
            ),
            M(
              'u3m8c',
              '“The sum of two numbers is 30 and their difference is 6.” Which equations fit?',
              'x + y = 30 and x − y = 6',
              [
                ['x + y = 6 and x − y = 30', 'Swapped: the sum is 30 and the difference is 6.'],
                ['xy = 30 and x − y = 6', '“Sum” means add, not multiply.'],
                ['2x = 30 and 2y = 6', 'Each sentence connects both numbers, so each equation needs x and y.'],
              ],
              ['Sum → add: x + y = 30', 'Difference → subtract: x − y = 6', 'Solve: x = 18, y = 12'],
            ),
            M(
              'u3m8d',
              'For 2x + 3y − 8 = 0 and 4x + 5y − 14 = 0, what is a₁b₂ − a₂b₁?',
              '−2',
              [
                ['22', 'It’s a₁b₂ minus a₂b₁: 10 − 12, not 10 + 12.'],
                ['2', 'Order matters: a₁b₂ − a₂b₁ = 2×5 − 4×3 = −2.'],
                ['−14', 'That’s c₂. Use only the a and b coefficients here.'],
              ],
              ['a₁ = 2, b₁ = 3, a₂ = 4, b₂ = 5', 'a₁b₂ = 10, a₂b₁ = 12', '10 − 12 = −2'],
            ),
          ],
        },
      ],
    },
    {
      title: 'Indices',
      modules: [
        {
          id: 'u3m9',
          title: 'Laws of indices',
          blurb: 'Multiply, divide, power, zero, negative and fractional powers.',
          steps: [
            L(
              'The core laws',
              '$ aᵐ × aⁿ = aᵐ⁺ⁿ\n$ aᵐ ÷ aⁿ = aᵐ⁻ⁿ\n$ (aᵐ)ⁿ = aᵐⁿ\n\nSame base → add or subtract powers. Power of a power → multiply.',
            ),
            L(
              'Zero, negative, fractional',
              '**a⁰ = 1** (any non-zero a)\n**a⁻ⁿ = 1/aⁿ** — negative means flip, not negative! 3⁻² = 1/9.\n**a^(1/n) = ⁿ√a** and **a^(m/n) = (ⁿ√a)ᵐ**\n\n$ 8^(2/3) = (∛8)² = 2² = 4',
            ),
            M(
              'u3m9a',
              '2³ × 2⁴ = ?',
              '2⁷',
              [
                ['2¹²', 'When you multiply same bases you add the powers (3 + 4), not multiply them.'],
                ['4⁷', 'The base stays 2. Only the powers combine.'],
                ['4¹²', 'Keep the base 2 and add the powers.'],
              ],
              ['Same base, multiplying → add powers.', '3 + 4 = 7', '2³ × 2⁴ = 2⁷ = 128'],
            ),
            N(
              'u3m9b',
              'Find 8^(2/3).',
              4,
              'Take the cube root first, then square it.',
              [
                [64, 'You squared 8 but didn’t take the cube root.'],
                [2, 'That’s just the cube root. Now square it.'],
                [5.33, 'Fractional powers mean roots, not multiplying by 2/3.'],
              ],
              ['8^(2/3) = (∛8)²', '∛8 = 2', '2² = 4'],
              { tol: 0.01 },
            ),
            N(
              'u3m9c',
              'Find 3⁻². (A fraction like 1/9 is fine.)',
              1 / 9,
              'A negative power means 1 over the positive power.',
              [
                [-9, 'Negative power means reciprocal, not a negative number: 3⁻² = 1/3².'],
                [-6, 'That multiplies 3 by −2. Powers don’t work like that.'],
                [9, 'Close — now flip it: 3⁻² = 1/9.'],
              ],
              ['a⁻ⁿ = 1/aⁿ', '3⁻² = 1/3²', '= 1/9'],
              { tol: 0.002 },
            ),
            M(
              'u3m9d',
              'Simplify (x²)³ ÷ x⁴.',
              'x²',
              [
                ['x', '(x²)³ = x⁶ (multiply the powers), not x⁵.'],
                ['x¹⁰', 'Dividing means subtract powers: 6 − 4, not 6 + 4.'],
                ['x^1.5', 'Divide by subtracting powers, not dividing them.'],
              ],
              ['(x²)³ = x²ˣ³ = x⁶', 'x⁶ ÷ x⁴ = x⁶⁻⁴', '= x²'],
            ),
            N(
              'u3m9e',
              'Find 16^(−1/2).',
              0.25,
              'Negative → flip; power 1/2 → square root.',
              [
                [-4, 'Negative power means reciprocal, not negative.'],
                [4, 'That’s √16. Now flip it because of the minus sign.'],
                [-8, 'Powers aren’t multiplication: 16^(−1/2) = 1/√16.'],
              ],
              ['16^(−1/2) = 1/16^(1/2)', '16^(1/2) = √16 = 4', '= 1/4 = 0.25'],
            ),
          ],
        },
        {
          id: 'u3m10',
          title: 'Exponential equations',
          blurb: 'Make the bases match, then equate the powers.',
          steps: [
            L(
              'Same base → same power',
              'If aˣ = aʸ then x = y. Rewrite both sides with the same base:\n\n2ˣ = 32 → 2ˣ = 2⁵ → x = 5\n4ˣ = 8 → 2²ˣ = 2³ → 2x = 3 → ==x = 3/2==',
            ),
            N(
              'u3m10a',
              'Solve 2^(x − 1) = 16.',
              5,
              'Write 16 as a power of 2, then set the powers equal.',
              [[4, 'That’s x − 1. Add 1 to get x.']],
              ['16 = 2⁴', 'x − 1 = 4', 'x = 5'],
            ),
            N(
              'u3m10b',
              'Solve 9ˣ = 27.',
              1.5,
              'Write both as powers of 3: 9 = 3² and 27 = 3³.',
              [
                [3, 'Rewrite 9 as 3² first: (3²)ˣ = 3²ˣ.'],
                [2, 'Set 2x = 3, so x = 3/2.'],
              ],
              ['9ˣ = (3²)ˣ = 3²ˣ', '27 = 3³', '2x = 3 → x = 1.5'],
            ),
            M(
              'u3m10c',
              'If 5^(2x − 1) = 125, then x = ?',
              '2',
              [
                ['1.5', 'You set 2x = 3 and forgot the −1. It’s 2x − 1 = 3.'],
                ['3', 'That’s the power 2x − 1. Solve 2x − 1 = 3 for x.'],
                ['62', 'Powers don’t divide out like that. Write 125 = 5³.'],
              ],
              ['125 = 5³', '2x − 1 = 3', '2x = 4 → x = 2'],
            ),
          ],
        },
      ],
    },
    {
      title: 'Logarithms',
      modules: [
        {
          id: 'u3m11',
          title: 'What a log actually is',
          blurb: 'A log is just a question: “what power?”',
          steps: [
            L(
              'Logs ask for the power',
              'log₂ 8 asks: **2 to what power gives 8?** Answer: 3.\n\n$ logₐ N = x  ⟺  aˣ = N\n\nUseful facts: logₐ 1 = 0 and logₐ a = 1.\n“log” with no base means base 10: log 100 = 2.',
              { irl: 'If a song’s streams go ×10 every month, log₁₀ tells you how many months it took to get from 1 thousand to 1 million: 3.' },
            ),
            N(
              'u3m11a',
              'Find log₂ 32.',
              5,
              'Ask: 2 to what power is 32?',
              [[16, 'A log asks for the power, not 32 ÷ 2. 2⁵ = 32.']],
              ['log₂ 32 = x means 2ˣ = 32', '32 = 2⁵', 'x = 5'],
            ),
            N(
              'u3m11b',
              'Find log₁₀ 0.01.',
              -2,
              'Write 0.01 as a power of 10.',
              [[2, '0.01 = 1/100 = 10⁻², so the power is negative.']],
              ['0.01 = 1/100', '= 10⁻²', 'log₁₀ 0.01 = −2'],
            ),
            M(
              'u3m11c',
              'If log₃ x = 4, then x = ?',
              '81',
              [
                ['12', 'That’s 3 × 4. A log means a power: x = 3⁴.'],
                ['64', 'That’s 4³ — the base is 3, so it’s 3⁴.'],
                ['7', 'That’s 3 + 4. Convert to power form: x = 3⁴.'],
              ],
              ['log₃ x = 4 means 3⁴ = x', '3⁴ = 3 × 3 × 3 × 3', 'x = 81'],
            ),
          ],
        },
        {
          id: 'u3m12',
          title: 'Laws of logarithms',
          blurb: 'Products become sums, powers jump to the front.',
          steps: [
            L(
              'Three laws',
              '$ log(mn) = log m + log n\n$ log(m/n) = log m − log n\n$ log mⁿ = n log m\n\nSo log 2 + log 5 = log 10 = 1, and log 8 = log 2³ = 3 log 2.',
            ),
            L(
              'The classic trap',
              '==log(m + n) is NOT log m + log n.== The laws only work for multiplying and dividing inside the log.\n\nAnd log 8 ÷ log 2 is **not** log 4 — it’s 3 log 2 ÷ log 2 = 3.',
            ),
            M(
              'u3m12a',
              'log 2 + log 5 = ?',
              '1',
              [
                ['log 7', 'log m + log n = log(mn), not log(m + n). So it’s log 10.'],
                ['(log 2)(log 5)', 'Adding logs multiplies the numbers inside: log(2 × 5).'],
                ['0', 'log 2 + log 5 = log 10, and log 10 = 1.'],
              ],
              ['log 2 + log 5 = log(2 × 5)', '= log 10', '= 1'],
            ),
            N(
              'u3m12b',
              'Find log 8 ÷ log 2.',
              3,
              'Write log 8 as log 2³ = 3 log 2.',
              [[4, 'log 8 ÷ log 2 is not log(8 ÷ 2). Write log 8 = 3 log 2.']],
              ['log 8 = log 2³ = 3 log 2', '3 log 2 ÷ log 2', '= 3'],
            ),
            M(
              'u3m12c',
              'Write 2 log 3 + log 4 as a single log.',
              'log 36',
              [
                ['log 24', '2 log 3 = log 3² = log 9, not log 6.'],
                ['log 13', 'Adding logs multiplies: log 9 + log 4 = log(9 × 4).'],
                ['log 10', 'Move the 2 up as a power first: log 9.'],
              ],
              ['2 log 3 = log 3² = log 9', 'log 9 + log 4 = log(9 × 4)', '= log 36'],
            ),
            N(
              'u3m12d',
              'If log 2 = 0.301, find log 8.',
              0.903,
              'log 8 = log 2³.',
              [[2.408, 'log 8 = 3 log 2, not 8 log 2.']],
              ['log 8 = log 2³', '= 3 log 2', '= 3 × 0.301 = 0.903'],
              { tol: 0.001 },
            ),
          ],
        },
        {
          id: 'u3m13',
          title: 'Solving log equations',
          blurb: 'Combine the logs, then drop them.',
          steps: [
            L(
              'Combine, then compare',
              'Squash both sides into a single log, then the insides must be equal:\n\nlog x + log 4 = log 20\nlog 4x = log 20 → 4x = 20 → ==x = 5==\n\nOr switch to power form: logₓ 49 = 2 → x² = 49 → x = 7.',
            ),
            N(
              'u3m13a',
              'Solve log x + log 3 = log 21.',
              7,
              'log x + log 3 = log 3x.',
              [[18, 'Adding logs multiplies: 3x = 21, not x + 3 = 21.']],
              ['log x + log 3 = log 3x', 'log 3x = log 21 → 3x = 21', 'x = 7'],
            ),
            N(
              'u3m13b',
              'Solve log₅ (x + 1) = 2.',
              24,
              'Power form: 5² = x + 1.',
              [
                [25, 'That’s x + 1. Subtract 1.'],
                [9, '5² = 25, not 10. Then x + 1 = 25.'],
              ],
              ['log₅(x + 1) = 2 → 5² = x + 1', '25 = x + 1', 'x = 24'],
            ),
            N(
              'u3m13c',
              'If logₓ 64 = 3, find x.',
              4,
              'Power form: x³ = 64.',
              [[21.33, 'A log is a power, not a division: x³ = 64, so x = ∛64.']],
              ['logₓ 64 = 3 → x³ = 64', '64 = 4³', 'x = 4'],
              { tol: 0.01 },
            ),
          ],
        },
      ],
    },
  ],
}
