import type { Unit } from '../lib/types'
import { L, M, N, T } from './h'

export const u1: Unit = {
  id: 'u1',
  n: 1,
  title: 'Rational & Irrational',
  tagline: 'Which numbers can be fractions — and which never can.',
  color: '#b49cff',
  ink: '#22104a',
  sections: [
    {
      title: 'Rational numbers',
      modules: [
        {
          id: 'u1m1',
          title: 'What makes a number rational',
          blurb: 'The p/q test, and why some decimals stop while others repeat.',
          steps: [
            L(
              'Rational = can be a fraction',
              'A number is **rational** if you can write it as ==p/q==, where p and q are integers and **q ≠ 0**.\n\nSo 3 = 3/1, −0.25 = −1/4 and 0.333… = 1/3 are all rational. Every integer is rational too.',
              { irl: 'Splitting a ₹450 café bill between 4 friends gives ₹112.50 each — that’s 225/2, a rational number.' },
            ),
            L(
              'Decimals that stop or repeat',
              'Turn a fraction into a decimal and one of two things happens:\n**Terminating** — it stops: 3/8 = 0.375\n**Recurring** — a block repeats forever: 5/11 = 0.4545…\n\nBoth kinds are rational.\n\nQuick test: in **lowest terms**, a fraction terminates only if the denominator’s prime factors are just ==2s and 5s==.',
            ),
            M(
              'u1m1a',
              'Which of these is **not** rational?',
              '√5',
              [
                ['0.121212…', 'The block “12” repeats, so it’s a recurring decimal — and every recurring decimal is rational (it equals 4/33).'],
                ['−7', 'Every integer is rational: −7 = −7/1.'],
                ['22/7', '22/7 is an integer over an integer, so it is rational. It’s only an approximation of π, not π itself.'],
              ],
              ['A rational number can be written as p/q with integers p, q and q ≠ 0.', '0.121212… = 12/99 = 4/33, −7 = −7/1 and 22/7 are all already in that form.', '5 is not a perfect square, so √5 = 2.2360679… never stops or repeats. It is irrational.'],
            ),
            M(
              'u1m1b',
              'Which fraction gives a **non-terminating, recurring** decimal?',
              '5/12',
              [
                ['3/8', '8 = 2³ — only 2s — so 3/8 stops: 0.375.'],
                ['7/25', '25 = 5² — only 5s — so 7/25 stops: 0.28.'],
                ['9/20', '20 = 2² × 5 — only 2s and 5s — so 9/20 stops: 0.45.'],
              ],
              ['Check each fraction is in lowest terms, then factorise the denominator.', '8 = 2³, 25 = 5², 20 = 2²×5 → only 2s and 5s → these terminate.', '12 = 2² × 3. The 3 means 5/12 = 0.41666… keeps going → recurring.'],
            ),
            T(
              'u1m1c',
              '7/40 has a terminating decimal.',
              true,
              '40 = 2³ × 5 has only 2s and 5s as prime factors, so the decimal must stop. (It’s 0.175.)',
              ['7/40 is already in lowest terms.', '40 = 2 × 2 × 2 × 5 — only 2s and 5s.', 'So it terminates: 7 ÷ 40 = 0.175. True.'],
            ),
            M(
              'u1m1d',
              'Write 0.875 as a fraction in lowest terms.',
              '7/8',
              [
                ['875/100', '0.875 has three decimal places, so it’s 875 over 1000, not 100.'],
                ['35/40', 'Same value, but not lowest terms — 35 and 40 still share a factor of 5.'],
                ['8/7', 'Flipped! 8/7 is bigger than 1, but 0.875 is less than 1.'],
              ],
              ['Three decimal places → 0.875 = 875/1000.', 'HCF of 875 and 1000 is 125.', '875 ÷ 125 = 7 and 1000 ÷ 125 = 8, so 0.875 = 7/8.'],
            ),
          ],
        },
        {
          id: 'u1m2',
          title: 'Recurring decimals → fractions',
          blurb: 'The 10x trick that turns 0.777… into a neat fraction.',
          steps: [
            L(
              'The 10x trick',
              'Let x = 0.777…\nMultiply so the repeating part lines up: 10x = 7.777…\nSubtract: 10x − x = 7.777… − 0.777…\n\n$ 9x = 7, so x = 7/9\n\nOne repeating digit → multiply by 10. Two repeating digits → multiply by 100.',
            ),
            L(
              'When only part repeats',
              'x = 0.2333… (only the 3 repeats)\n10x = 2.333…\n100x = 23.333…\nSubtract: 90x = 21, so x = 21/90 = ==7/30==\n\nShortcut for a pure repeat: 0.ababab… = ab/99, e.g. 0.4545… = 45/99 = 5/11.',
            ),
            M(
              'u1m2a',
              '0.555… = ?',
              '5/9',
              [
                ['5/10', '5/10 = 0.5, which stops. A repeating single digit always goes over 9.'],
                ['5/99', '5/99 = 0.050505… For one repeating digit use 9, not 99.'],
                ['1/2', '1/2 = 0.5 exactly — it doesn’t keep going.'],
              ],
              ['Let x = 0.555…', '10x = 5.555…', 'Subtract: 9x = 5, so x = 5/9.'],
            ),
            M(
              'u1m2b',
              '0.4545… = ?',
              '5/11',
              [
                ['45/100', '45/100 = 0.45, which stops. A repeating two-digit block goes over 99.'],
                ['4/9', '4/9 = 0.444… — only the 4 repeats there, not “45”.'],
                ['9/20', '9/20 = 0.45 exactly; it doesn’t repeat.'],
              ],
              ['Two digits repeat, so multiply by 100.', '100x = 45.4545…, x = 0.4545…', '99x = 45, so x = 45/99 = 5/11.'],
            ),
            M(
              'u1m2c',
              '0.1666… (only the 6 repeats) = ?',
              '1/6',
              [
                ['16/99', '16/99 = 0.161616… — that’s when “16” repeats. Here only the 6 repeats.'],
                ['16/90', 'Close! You need to subtract the non-repeating part: (16 − 1)/90 = 15/90.'],
                ['1/60', '1/60 = 0.01666…, one place too far right.'],
              ],
              ['Let x = 0.1666…', '10x = 1.666… and 100x = 16.666…', '100x − 10x = 90x = 15', 'x = 15/90 = 1/6.'],
            ),
            T(
              'u1m2d',
              'Every recurring decimal is a rational number.',
              true,
              'Any repeating decimal can be turned into p/q with the 10x trick, so it is always rational.',
              ['Take any recurring decimal and call it x.', 'Multiply by a power of 10 so the repeating parts line up, then subtract.', 'You always end with (integer) × x = integer, so x = p/q. True.'],
            ),
          ],
        },
      ],
    },
    {
      title: 'Irrational numbers & surds',
      modules: [
        {
          id: 'u1m3',
          title: 'Meet the irrationals',
          blurb: 'Numbers whose decimals never stop and never repeat.',
          steps: [
            L(
              'Never stops, never repeats',
              'An **irrational** number can’t be written as p/q. Its decimal goes on forever with **no repeating block**.\n\nFamous ones: √2, √3, √5, π.\nBut careful: √4 = 2 and √(9/4) = 3/2 are rational — square roots of perfect squares come out neat.',
              { widget: 'numberline' },
            ),
            L(
              'Why √2 can’t be a fraction',
              'Proof by contradiction — ICSE loves this one:\n1. Suppose √2 = p/q in **lowest terms** (no common factor).\n2. Square: 2 = p²/q², so p² = 2q² → p² is even → p is even.\n3. Write p = 2k: 4k² = 2q² → q² = 2k² → q is even too.\n4. Both even means they share 2 — but we said lowest terms. ==Contradiction!== So √2 is irrational.',
            ),
            L(
              'Mixing rational and irrational',
              '**rational + irrational = irrational** (3 + √2)\n**non-zero rational × irrational = irrational** (5√3)\n\nBut two irrationals can cancel into a rational:\n√2 × √2 = 2, and √2 + (−√2) = 0.',
            ),
            M(
              'u1m3a',
              'Which of these is irrational?',
              '√12',
              [
                ['√16', '√16 = 4 exactly — a perfect square, so it’s rational.'],
                ['0.101010…', 'The block “10” repeats, so it’s recurring and therefore rational (10/99).'],
                ['√(9/4)', '√(9/4) = 3/2 — both 9 and 4 are perfect squares.'],
              ],
              ['Check which numbers are perfect squares or recurring.', '√16 = 4, √(9/4) = 3/2, 0.1010… = 10/99 — all rational.', '12 isn’t a perfect square: √12 = 2√3 ≈ 3.4641016…, irrational.'],
            ),
            M(
              'u1m3b',
              '3 + √2 is…',
              'irrational',
              [
                ['rational', 'Rational + irrational is always irrational. If 3 + √2 were p/q, then √2 = p/q − 3 would be rational — impossible.'],
                ['an integer', '√2 ≈ 1.414…, so 3 + √2 ≈ 4.414… — not a whole number.'],
                ['impossible to tell', 'You can tell: rational + irrational is always irrational.'],
              ],
              ['3 is rational, √2 is irrational.', 'Suppose 3 + √2 = r (rational). Then √2 = r − 3, which would be rational.', 'That contradicts √2 being irrational, so 3 + √2 is irrational.'],
            ),
            T(
              'u1m3c',
              '√2 × √2 is irrational.',
              false,
              '√2 × √2 = (√2)² = 2, which is rational. Two irrationals can multiply to a rational.',
              ['√a × √a = a.', 'So √2 × √2 = 2.', '2 = 2/1 is rational, so the statement is false.'],
            ),
            M(
              'u1m3d',
              'In the √2 proof we find p and q are **both even**. Why is that a contradiction?',
              'We assumed p/q was in lowest terms, but both even means they share a factor 2',
              [
                ['Even numbers can’t be squared', 'Even numbers square just fine (4² = 16). The problem is the shared factor.'],
                ['Because q can’t be 0', 'q ≠ 0 is true, but that isn’t what breaks. The clash is with “lowest terms”.'],
                ['Because 2 is a prime number', '2 being prime helps the steps, but the contradiction is p and q sharing a factor.'],
              ],
              ['We started by assuming √2 = p/q with no common factor.', 'The algebra forced both p and q to be even.', 'Both even → common factor 2 → contradicts “no common factor”.'],
            ),
          ],
        },
        {
          id: 'u1m4',
          title: 'Surds: simplify & add',
          blurb: 'Pull perfect squares out of roots and add like surds.',
          steps: [
            L(
              'Pull out perfect squares',
              'Use √(ab) = √a × √b and look for a perfect-square factor:\n\n$ √50 = √(25 × 2) = 5√2\n$ √72 = √(36 × 2) = 6√2\n\nAlways use the **biggest** perfect square you can find.',
            ),
            L(
              'Add only like surds',
              'Like surds have the same root part — add them like “apples”:\n2√3 + 5√3 = 7√3\n\nUnlike surds stay separate: ==√2 + √3 is NOT √5==.\nSimplify first — √8 = 2√2, so √2 + √8 = 3√2.',
              { irl: 'Like 2 scrunchies + 5 scrunchies = 7 scrunchies. But 2 scrunchies + 3 hair clips isn’t 5 scrunchies.' },
            ),
            M(
              'u1m4a',
              'Simplify √72.',
              '6√2',
              [
                ['2√18', 'Equal in value, but 18 still has a square factor (9). Keep going: 2√18 = 2 × 3√2 = 6√2.'],
                ['36√2', 'You took 36 out, but √36 = 6 comes out, not 36.'],
                ['8√9', '√72 = √8 × √9 = 3√8 — the 9 is the one that leaves the root as 3.'],
              ],
              ['Biggest perfect-square factor of 72 is 36.', '√72 = √36 × √2', '= 6√2'],
            ),
            M(
              'u1m4b',
              '√2 + √8 = ?',
              '3√2',
              [
                ['√10', '√a + √b ≠ √(a + b). You can only add like surds.'],
                ['4', '√2 + √8 ≈ 1.414 + 2.828 = 4.24, not 4. Roots don’t add inside.'],
                ['2√5', 'You can’t combine 2 and 8 under one root. Simplify √8 first.'],
              ],
              ['Simplify √8 = √(4 × 2) = 2√2.', 'Now both are like surds: √2 + 2√2.', '= 3√2'],
            ),
            M(
              'u1m4c',
              '(2√3)² = ?',
              '12',
              [
                ['6', 'You did 2 × 3. Square both parts: 2² × (√3)² = 4 × 3.'],
                ['4√3', 'You squared the 2 but not the √3. (√3)² = 3.'],
                ['36', 'That’s 6². (2√3)² means 4 × 3, not (2 × 3)².'],
              ],
              ['(ab)² = a² × b²', '2² = 4 and (√3)² = 3', '4 × 3 = 12'],
            ),
            N(
              'u1m4d',
              '(√5)² + (√3)² = ?',
              8,
              'Squaring a square root just gives back the number inside.',
              [
                [64, 'You squared the total. Square each part separately: 5 + 3.'],
                [15, 'Those are added, not multiplied: 5 + 3.'],
              ],
              ['(√5)² = 5', '(√3)² = 3', '5 + 3 = 8'],
            ),
          ],
        },
        {
          id: 'u1m5',
          title: 'Rationalising the denominator',
          blurb: 'Kick the root out of the bottom with conjugates.',
          steps: [
            L(
              'Multiply by the root',
              'Maths prefers no roots in the denominator. Multiply top and bottom by the same root:\n\n$ 6/√3 = (6 × √3)/(√3 × √3) = 6√3/3 = 2√3',
            ),
            L(
              'Conjugates for two terms',
              'For a − √b, multiply by its **conjugate** a + √b (flip the sign). Then (a − √b)(a + √b) = a² − b, no root left.\n\n$ 1/(√5 − √2) = (√5 + √2)/(5 − 2) = (√5 + √2)/3',
            ),
            M(
              'u1m5a',
              'Rationalise: 6/√3',
              '2√3',
              [
                ['6√3', 'You multiplied the top by √3 but forgot the bottom becomes 3. Divide: 6√3/3.'],
                ['2', 'That treats √3 as 3. Remember √3 ≈ 1.732.'],
                ['3√2', 'The root stays √3 throughout.'],
              ],
              ['Multiply top and bottom by √3.', '6√3 / (√3 × √3) = 6√3 / 3', '= 2√3'],
            ),
            M(
              'u1m5b',
              'What is the rationalising factor of 3 + √2?',
              '3 − √2',
              [
                ['3 + √2', '(3 + √2)² = 11 + 6√2 still has a root. Flip the sign instead.'],
                ['√2', '√2(3 + √2) = 3√2 + 2, still irrational.'],
                ['3', '3(3 + √2) = 9 + 3√2 keeps the root.'],
              ],
              ['Use the conjugate: same terms, opposite sign.', '(3 + √2)(3 − √2) = 9 − 2', '= 7, a rational number. So the factor is 3 − √2.'],
            ),
            M(
              'u1m5c',
              '1/(√5 − √3) = ?',
              '(√5 + √3)/2',
              [
                ['(√5 + √3)/8', 'The bottom is (√5)² − (√3)² = 5 − 3 = 2. It’s a minus, not a plus.'],
                ['√5 + √3', 'Right top, but you forgot to divide by (5 − 3) = 2.'],
                ['(√5 − √3)/2', 'Multiply by the conjugate — flip the sign to √5 + √3.'],
              ],
              ['Multiply top and bottom by √5 + √3.', 'Bottom: (√5 − √3)(√5 + √3) = 5 − 3 = 2', 'Result: (√5 + √3)/2'],
            ),
            N(
              'u1m5d',
              'Rationalise 1/(√2 + 1) and give its value to 2 decimal places (use √2 ≈ 1.41).',
              0.41,
              'Multiply top and bottom by the conjugate (√2 − 1). The bottom becomes 2 − 1 = 1.',
              [
                [2.41, 'You got √2 + 1. The conjugate flips the sign — the answer is √2 − 1.'],
                [0.71, 'That’s 1/1.41. Rationalise first: the answer is √2 − 1.'],
              ],
              ['Multiply by (√2 − 1)/(√2 − 1).', 'Bottom: (√2)² − 1² = 1', 'So it equals √2 − 1 ≈ 1.41 − 1 = 0.41.'],
              { tol: 0.006 },
            ),
          ],
        },
        {
          id: 'u1m6',
          title: 'Numbers between numbers',
          blurb: 'Squeeze rationals and irrationals into any gap.',
          steps: [
            L(
              'Rationals between a and b',
              'The average (a + b)/2 is always between a and b — and you can keep averaging forever. So there are ==infinitely many== rationals between any two numbers.\n\nBetween 1/3 and 1/2: (1/3 + 1/2)/2 = 5/12.',
            ),
            L(
              'Irrationals between a and b',
              'Between 3 and 4, square both: 9 and 16. Any non-perfect square in between works: √10, √11, … √15.\n\nOr build a never-repeating decimal: between 0.1 and 0.12 → 0.1010010001…',
              { widget: 'numberline' },
            ),
            M(
              'u1m6a',
              'Which is an irrational number between 3 and 4?',
              '√10',
              [
                ['√16', '√16 = 4 — not between 3 and 4, and rational anyway.'],
                ['3.5', '3.5 is between them, but it’s rational (7/2).'],
                ['22/7', '22/7 ≈ 3.14 is between them, but it’s a fraction, so it’s rational.'],
              ],
              ['3 = √9 and 4 = √16.', 'Any √n with 9 < n < 16 lies between them.', '10 isn’t a perfect square, so √10 ≈ 3.16 is irrational.'],
            ),
            M(
              'u1m6b',
              'Which rational number lies between 1/3 and 1/2?',
              '5/12',
              [
                ['2/7', '2/7 ≈ 0.286, which is less than 1/3 ≈ 0.333.'],
                ['3/5', '3/5 = 0.6, which is more than 1/2.'],
                ['1/4', '1/4 = 0.25, below 1/3. Smaller denominator doesn’t mean in between.'],
              ],
              ['Average them: (1/3 + 1/2) ÷ 2', '1/3 + 1/2 = 5/6', '5/6 ÷ 2 = 5/12 ≈ 0.417, between 0.333 and 0.5.'],
            ),
            T(
              'u1m6c',
              'There are infinitely many rational numbers between any two different rational numbers.',
              true,
              'You can always take the average of the two, then the average of that and one end, and so on forever.',
              ['Pick any two rationals a < b.', '(a + b)/2 is rational and lies between them.', 'Repeat with the new pair — it never ends. True.'],
            ),
          ],
        },
      ],
    },
  ],
}
