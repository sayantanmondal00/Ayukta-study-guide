import type { Unit } from '../lib/types'
import { C, L, M, N, T } from './h'

export const c5: Unit = {
  id: 'c5',
  n: 5,
  title: 'Input in Java',
  tagline: 'Scanner, errors and comments.',
  color: '#7d5fe0',
  ink: '#ffffff',
  sections: [
    {
      title: 'Input',
      modules: [
        {
          id: 'c5m1',
          title: 'Scanner, errors & comments',
          blurb: 'Read what the user types, and know your three error types.',
          steps: [
            L(
              'Reading input with Scanner',
              'Import `java.util.*`, make a Scanner on `System.in`, then call the method for the type you want.',
              {
                code: 'import java.util.*;\n\nclass Order {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print("Your name: ");\n        String name = sc.nextLine();   // whole line\n        System.out.print("Cupcakes: ");\n        int n = sc.nextInt();\n        System.out.println(name + " ordered " + n);\n    }\n}',
              },
            ),
            L(
              'Which method?',
              '`nextInt()` `nextLong()` `nextShort()` → whole numbers\n`nextFloat()` `nextDouble()` → decimals\n`next()` → **one word** (stops at a space)\n`nextLine()` → the **whole line**, spaces included\n`next().charAt(0)` → a single character',
            ),
            L(
              'Three kinds of errors',
              '**Syntax error:** breaks Java’s grammar (missing `;`) — caught when compiling.\n**Runtime error:** compiles, then crashes while running (int divide by zero, typing letters into nextInt()).\n**Logical error:** runs fine but gives the **wrong answer** (using + instead of *).\n\nComments are ignored by Java: `// one line` and `/* many lines */`.',
            ),
            M(
              'c5m1a',
              'To read a full name like “Ayukta Sen” with the space, use…',
              'nextLine()',
              [
                ['next()', 'next() stops at the first space, so you’d only get “Ayukta”.'],
                ['nextInt()', 'nextInt() reads a whole number, not text.'],
                ['next().charAt(0)', 'That reads just one character.'],
              ],
              ['next() reads up to a space.', 'nextLine() reads the whole line.', 'For a full name with spaces, use nextLine().'],
            ),
            C(
              'int a = 10, b = 0;\nint c = a / b;',
              M(
                'c5m1b',
                'This code compiles. What happens when it runs?',
                'A runtime error (dividing by zero)',
                [
                  ['A syntax error', 'The grammar is fine, so it compiles. It crashes only while running.'],
                  ['A logical error', 'A logical error gives a wrong answer silently; this one crashes.'],
                  ['It prints 0', 'Integer division by zero throws an ArithmeticException.'],
                ],
                ['Syntax is correct → compiles.', 'At run time, 10 / 0 with ints can’t be done.', 'Java throws an ArithmeticException → runtime error.'],
              ),
            ),
            M(
              'c5m1c',
              'Your program for the area of a rectangle runs, but you wrote `area = l + b;`. This is a…',
              'logical error',
              [
                ['syntax error', 'The code is valid Java, so it compiles.'],
                ['runtime error', 'Nothing crashes; it just gives the wrong answer.'],
                ['not an error', 'The answer is wrong, so it is an error — a logical one.'],
              ],
              ['It compiles ✓ and runs ✓', 'But the formula is wrong (+ instead of *).', 'Wrong output with no crash = logical error.'],
            ),
            M(
              'c5m1d',
              'The Scanner class belongs to which package?',
              'java.util',
              [
                ['java.lang', 'java.lang is imported automatically, but Scanner lives in java.util.'],
                ['java.io', 'java.io handles streams and files; Scanner is in java.util.'],
                ['java.math', 'java.math has BigInteger and BigDecimal, not Scanner.'],
              ],
              ['import java.util.*;', 'That gives you Scanner.'],
            ),
            T(
              'c5m1e',
              'Comments in a Java program are executed by the JVM.',
              false,
              'The compiler ignores comments; they never become bytecode, so they don’t run.',
              ['Comments are notes for humans.', 'The compiler skips them.', 'Nothing to execute. False.'],
            ),
          ],
        },
      ],
    },
  ],
}

export const c6: Unit = {
  id: 'c6',
  n: 6,
  title: 'Math Library',
  tagline: 'pow, sqrt, round, ceil, floor and friends.',
  color: '#ffd93d',
  ink: '#3d2a00',
  sections: [
    {
      title: 'Math class',
      modules: [
        {
          id: 'c6m1',
          title: 'Methods of the Math class',
          blurb: 'Know what each returns — especially round, ceil and floor.',
          steps: [
            L(
              'The Math toolbox',
              'The `Math` class is in `java.lang` (imported by default).\n\n`Math.pow(a, b)` → aᵇ (returns a **double**)\n`Math.sqrt(x)` square root · `Math.cbrt(x)` cube root\n`Math.abs(x)` absolute value\n`Math.max(a, b)` · `Math.min(a, b)`\n`Math.random()` → a double from 0.0 up to (not including) 1.0',
            ),
            L(
              'Rounding three ways',
              '`Math.ceil(x)` → smallest whole number **≥ x** (rounds up): ceil(4.2) = 5.0, ceil(−3.5) = −3.0\n`Math.floor(x)` → largest whole number **≤ x** (rounds down): floor(4.8) = 4.0, floor(−3.5) = ==−4.0==\n`Math.round(x)` → nearest whole number; a .5 goes **up**: round(2.5) = 3, round(−2.5) = ==−2==',
              { irl: 'Ordering pizza for 17 people at 4 slices each? You need Math.ceil(17 / 4.0) = 5 pizzas, not 4.' },
            ),
            N(
              'c6m1a',
              'What does `Math.ceil(4.2)` return?',
              5,
              'ceil always goes up to the next whole number.',
              [[4, 'That’s floor. ceil rounds up.']],
              ['ceil → smallest whole number ≥ 4.2', '= 5.0'],
            ),
            N(
              'c6m1b',
              'What does `Math.floor(-3.5)` return?',
              -4,
              'floor goes down — and for negatives, down means more negative.',
              [[-3, 'Going “down” from −3.5 on the number line reaches −4, not −3.']],
              ['floor → largest whole number ≤ −3.5', 'On the number line, below −3.5 is −4', '= −4.0'],
            ),
            N(
              'c6m1c',
              'What does `Math.round(-2.5)` return?',
              -2,
              'Math.round adds 0.5 and then takes the floor.',
              [[-3, 'Java rounds .5 towards positive infinity: floor(−2.5 + 0.5) = floor(−2.0) = −2.']],
              ['Math.round(x) = floor(x + 0.5)', '−2.5 + 0.5 = −2.0', 'floor(−2.0) = −2'],
            ),
            M(
              'c6m1d',
              'What does `Math.pow(2, 3)` return?',
              '8.0',
              [
                ['8', 'Math.pow always returns a double, so it’s 8.0.'],
                ['6.0', 'pow is a power (2 × 2 × 2), not 2 × 3.'],
                ['9.0', 'That’s 3². pow(2, 3) is 2³.'],
              ],
              ['pow(a, b) = aᵇ', '2³ = 8', 'Returned as a double → 8.0'],
            ),
            N(
              'c6m1e',
              'What is `Math.abs(-7) + Math.max(3, 9)`?',
              16,
              'abs removes the sign; max picks the larger.',
              [
                [2, 'Math.abs(−7) is 7, not −7.'],
                [10, 'Math.max(3, 9) is 9, not 3.'],
              ],
              ['Math.abs(−7) = 7', 'Math.max(3, 9) = 9', '7 + 9 = 16'],
            ),
            M(
              'c6m1f',
              'Which Java expression gives √(a² + b²)?',
              'Math.sqrt(a*a + b*b)',
              [
                ['Math.sqrt(a*a) + b*b', 'The square root must cover the whole sum, so b*b goes inside the brackets.'],
                ['sqrt(a^2 + b^2)', 'In Java ^ is XOR, not a power, and sqrt needs Math. in front.'],
                ['Math.pow(a + b, 2)', 'That’s (a + b)², not √(a² + b²).'],
              ],
              ['a² → a*a (or Math.pow(a, 2))', 'Add inside: a*a + b*b', 'Wrap it all: Math.sqrt(a*a + b*b)'],
            ),
          ],
        },
      ],
    },
  ],
}

export const c7: Unit = {
  id: 'c7',
  n: 7,
  title: 'Conditional Constructs',
  tagline: 'if, else-if ladders and switch.',
  color: '#ff6b8b',
  ink: '#ffffff',
  sections: [
    {
      title: 'Making decisions',
      modules: [
        {
          id: 'c7m1',
          title: 'if, else and else-if',
          blurb: 'Make the program choose.',
          steps: [
            L(
              'if / else',
              'Run a block only when a condition is true. `else` runs otherwise. Use braces `{ }` for more than one statement.',
              { code: 'int age = 15;\nif (age >= 18) {\n    System.out.println("Can vote");\n} else {\n    System.out.println("Not yet");\n}' },
            ),
            L(
              'The else-if ladder',
              'Checks conditions **top to bottom** and runs the **first** one that’s true, then skips the rest.',
              { code: 'int marks = 72;\nif (marks >= 90)\n    System.out.println("A");\nelse if (marks >= 70)\n    System.out.println("B");\nelse if (marks >= 50)\n    System.out.println("C");\nelse\n    System.out.println("Try again");' },
            ),
            C(
              'int marks = 72;\nif (marks >= 90)\n    System.out.println("A");\nelse if (marks >= 70)\n    System.out.println("B");\nelse if (marks >= 50)\n    System.out.println("C");\nelse\n    System.out.println("Try again");',
              M(
                'c7m1a',
                'What does this print?',
                'B',
                [
                  ['B and C', 'An else-if ladder runs only the first true branch. Once B prints, the rest are skipped.'],
                  ['C', '72 >= 70 is true first, so it never reaches the C check.'],
                  ['A', '72 is not >= 90.'],
                ],
                ['72 >= 90? false', '72 >= 70? true → print B', 'Rest of the ladder is skipped.'],
              ),
            ),
            C(
              'int n = 7;\nif (n % 2 == 0)\n    System.out.println("Even");\nelse\n    System.out.println("Odd");',
              M(
                'c7m1b',
                'What does this print?',
                'Odd',
                [
                  ['Even', '7 % 2 is 1, not 0, so the if-condition is false.'],
                  ['Even and Odd', 'if/else runs exactly one branch.'],
                  ['Nothing', 'The else branch runs when the if is false.'],
                ],
                ['7 % 2 = 1', '1 == 0 is false', 'else runs → Odd'],
              ),
            ),
            C(
              'int x = 5;\nif (x > 10)\n    System.out.println("Big");\n    System.out.println("Done");',
              M(
                'c7m1c',
                'What does this print? (Look closely at the braces.)',
                'Done',
                [
                  ['Nothing', 'Without braces, only the first line belongs to the if. "Done" always prints.'],
                  ['Big and Done', 'x > 10 is false, so "Big" doesn’t print.'],
                  ['Big', '5 > 10 is false.'],
                ],
                ['No braces → the if controls only the next statement.', 'x > 10 is false → skip "Big".', '"Done" isn’t part of the if → it prints.'],
              ),
            ),
          ],
        },
        {
          id: 'c7m2',
          title: 'switch-case',
          blurb: 'Menus, break, default and fall-through.',
          steps: [
            L(
              'switch for exact matches',
              '`switch` compares one value against fixed `case` labels (int, char or String). `break` stops it; `default` runs when nothing matches and is optional.\n\nPerfect for **menu-driven programs**. `System.exit(0)` ends the program.',
              { code: 'int choice = 2;\nswitch (choice) {\n    case 1: System.out.println("Bubble tea"); break;\n    case 2: System.out.println("Cold coffee"); break;\n    default: System.out.println("Water");\n}' },
            ),
            L(
              'Fall-through',
              'Forget a `break` and Java **falls through** into the next case and keeps running until it hits a break.\n\n`switch` can only test **exact values** — not ranges like `marks > 90` (use if-else for those).',
            ),
            C(
              'int d = 2;\nswitch (d) {\n    case 1: System.out.print("Mon ");\n    case 2: System.out.print("Tue ");\n    case 3: System.out.print("Wed ");\n            break;\n    default: System.out.print("Other");\n}',
              M(
                'c7m2a',
                'What does this print?',
                'Tue Wed',
                [
                  ['Tue', 'There’s no break after case 2, so it falls through into case 3.'],
                  ['Tue Wed Other', 'The break after case 3 stops it before default.'],
                  ['Mon Tue Wed', 'It starts at the matching case (2), not at case 1.'],
                ],
                ['d = 2 → jump to case 2 → print "Tue "', 'No break → fall into case 3 → print "Wed "', 'break → leave the switch'],
              ),
            ),
            M(
              'c7m2b',
              'Which of these can a switch NOT test directly?',
              'A range, like marks > 90',
              [
                ['An int value like 3', 'switch handles exact int values.'],
                ['A char like \'y\'', 'char cases are allowed.'],
                ['A String like "menu"', 'String cases are allowed (since Java 7).'],
              ],
              ['case labels must be fixed values.', 'switch checks equality only.', 'Ranges need if / else-if.'],
            ),
            T(
              'c7m2c',
              'The default case in a switch is optional.',
              true,
              'A switch works without default — then nothing runs if no case matches.',
              ['default handles “no match”.', 'Leaving it out is allowed.', 'True.'],
            ),
            M(
              'c7m2d',
              'What does `System.exit(0)` do?',
              'Ends the program',
              [
                ['Exits only the current case', 'That’s what break does.'],
                ['Prints 0', 'It doesn’t print anything.'],
                ['Restarts the program', 'It stops the program completely.'],
              ],
              ['System.exit(0) terminates the JVM.', '0 means “ended normally”.'],
            ),
          ],
        },
      ],
    },
  ],
}

export const c8: Unit = {
  id: 'c8',
  n: 8,
  title: 'Iterative Constructs',
  tagline: 'for, while, do-while, break and continue.',
  color: '#3a7bff',
  ink: '#ffffff',
  sections: [
    {
      title: 'Loops',
      modules: [
        {
          id: 'c8m1',
          title: 'for, while & do-while',
          blurb: 'Entry-controlled vs exit-controlled loops.',
          steps: [
            L(
              'Why loops?',
              'A loop repeats a block. A `for` loop has three parts: **start; condition; update**.\n\nStep through this one:',
              { widget: 'looptrace' },
            ),
            L(
              'Entry vs exit controlled',
              '`for` and `while` are **entry-controlled**: the condition is checked first, so the body may run **0 times**.\n`do-while` is **exit-controlled**: the body runs first, then the condition is checked, so it runs ==at least once==.',
              { code: 'int i = 1;\nwhile (i <= 3) {\n    System.out.println(i);\n    i++;\n}\n\nint j = 10;\ndo {\n    System.out.println(j);   // prints 10 once\n} while (j < 5);' },
            ),
            C(
              'for (int i = 1; i <= 5; i++) {\n    System.out.println("slay");\n}',
              N(
                'c8m1a',
                'How many times is "slay" printed?',
                5,
                'Count i = 1, 2, 3, 4, 5.',
                [
                  [4, 'i <= 5 includes 5, so i = 1 to 5 is 5 times.'],
                  [6, 'The condition is checked 6 times, but the body runs only 5.'],
                ],
                ['i takes 1, 2, 3, 4, 5', 'When i = 6, i <= 5 is false → stop', 'Body ran 5 times'],
              ),
            ),
            C(
              'int sum = 0;\nfor (int i = 1; i <= 5; i++)\n    sum += i;\nSystem.out.println(sum);',
              N(
                'c8m1b',
                'What is printed?',
                15,
                'Add 1 + 2 + 3 + 4 + 5.',
                [
                  [5, 'sum += i adds i each time, not 1.'],
                  [10, 'Don’t forget i = 5: 1 + 2 + 3 + 4 + 5.'],
                ],
                ['sum = 1, 3, 6, 10, 15', 'Prints 15'],
              ),
            ),
            M(
              'c8m1c',
              'Which loop always runs its body at least once?',
              'do-while',
              [
                ['while', 'while checks first; if the condition is false at the start, the body never runs.'],
                ['for', 'for also checks before running.'],
                ['None of them', 'do-while checks at the end, so it runs once first.'],
              ],
              ['do-while = do first, check later.', 'So the body runs once even if the condition is false.'],
            ),
            C(
              'int i = 10;\nwhile (i < 5) {\n    i++;\n}',
              N(
                'c8m1d',
                'How many times does the loop body run?',
                0,
                'Check the condition before the first run.',
                [[1, 'That would be a do-while. while checks first: 10 < 5 is false.']],
                ['i = 10', '10 < 5 is false at the very start', 'Body runs 0 times'],
              ),
            ),
            C(
              'for (int i = 0; i < 10; i += 3)\n    System.out.print(i + " ");',
              N(
                'c8m1e',
                'How many numbers are printed?',
                4,
                'List the values of i.',
                [[3, 'Start counting from i = 0: 0, 3, 6, 9.']],
                ['i = 0, 3, 6, 9', 'Next i = 12 → 12 < 10 is false', '4 numbers printed'],
              ),
            ),
          ],
        },
        {
          id: 'c8m2',
          title: 'break, continue & infinite loops',
          blurb: 'Jump out, skip ahead, or never stop.',
          steps: [
            L(
              'Jump statements',
              '`break` — leave the loop **immediately**.\n`continue` — skip the rest of **this** round and go to the next one.',
              { code: 'for (int i = 1; i <= 10; i++) {\n    if (i == 4) break;\n    System.out.print(i + " ");\n}\n// 1 2 3' },
            ),
            L(
              'Infinite & delay loops',
              'A loop whose condition never becomes false runs forever: `while (true) { }` or `for (;;) { }`. Use `break` to get out.\n\nA **delay loop** has an empty body and only wastes time: `for (int i = 0; i < 100000; i++);`',
            ),
            C(
              'for (int i = 1; i <= 10; i++) {\n    if (i == 4) break;\n    System.out.print(i + " ");\n}',
              M(
                'c8m2a',
                'What does this print?',
                '1 2 3',
                [
                  ['1 2 3 4', 'The break happens before 4 is printed.'],
                  ['1 2 3 5 6 7 8 9 10', 'That’s what continue would do. break ends the loop completely.'],
                  ['4', 'Numbers before 4 are printed first.'],
                ],
                ['i = 1, 2, 3 → printed', 'i = 4 → break before printing', 'Loop ends'],
              ),
            ),
            C(
              'for (int i = 1; i <= 5; i++) {\n    if (i == 3) continue;\n    System.out.print(i + " ");\n}',
              M(
                'c8m2b',
                'What does this print?',
                '1 2 4 5',
                [
                  ['1 2', 'continue doesn’t end the loop — that’s break.'],
                  ['1 2 3 4 5', 'When i == 3, continue skips the print for that round.'],
                  ['3', 'continue skips 3; the others print.'],
                ],
                ['i = 3 → continue skips the print', 'Every other i prints', '1 2 4 5'],
              ),
            ),
            T(
              'c8m2c',
              '`while (true) { }` with no break inside is an infinite loop.',
              true,
              'The condition is always true and nothing breaks out, so it never stops.',
              ['Condition = true forever.', 'No break inside.', 'It never ends. True.'],
            ),
          ],
        },
      ],
    },
  ],
}

export const c9: Unit = {
  id: 'c9',
  n: 9,
  title: 'Nested Loops',
  tagline: 'Patterns and number programs.',
  color: '#b8f25c',
  ink: '#1d3600',
  sections: [
    {
      title: 'Nested loops',
      modules: [
        {
          id: 'c9m1',
          title: 'Patterns',
          blurb: 'Outer loop = rows, inner loop = columns.',
          steps: [
            L(
              'Loops inside loops',
              'The **outer** loop picks the row; the **inner** loop prints that row. For each outer round, the inner loop runs **completely**.',
              { code: 'for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++)\n        System.out.print(j + " ");\n    System.out.println();\n}\n// 1\n// 1 2\n// 1 2 3' },
            ),
            L(
              'Counting the prints',
              'Rectangle: rows × columns prints.\nRight triangle with i items on row i: 1 + 2 + … + n.\n\nA `break` in the inner loop only exits the ==inner== loop; the outer one carries on.',
              { irl: 'A Pinterest grid of 3 rows × 4 pins is a nested loop: for each row, place 4 pins.' },
            ),
            C(
              'for (int i = 1; i <= 3; i++)\n    for (int j = 1; j <= 4; j++)\n        System.out.print("*");',
              N(
                'c9m1a',
                'How many stars are printed?',
                12,
                'Outer runs 3 times; each time inner runs 4 times.',
                [[7, 'Multiply, don’t add: 3 rows × 4 stars.']],
                ['Outer: 3 rounds', 'Inner: 4 stars each round', '3 × 4 = 12'],
              ),
            ),
            C(
              'for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= i; j++)\n        System.out.print("*");\n    System.out.println();\n}',
              M(
                'c9m1b',
                'Which pattern is printed?',
                '*  /  **  /  ***  (growing triangle)',
                [
                  ['***  /  **  /  *  (shrinking triangle)', 'The inner loop goes up to i, and i grows, so the rows get longer.'],
                  ['***  /  ***  /  ***  (square)', 'That needs j <= 3 every time. Here it’s j <= i.'],
                  ['*  *  *  on one line', 'println() after the inner loop starts a new row each time.'],
                ],
                ['Row 1: j up to 1 → *', 'Row 2: j up to 2 → **', 'Row 3: j up to 3 → ***'],
              ),
            ),
            N(
              'c9m1c',
              'A right-triangle pattern has 5 rows with i stars on row i. How many stars in total?',
              15,
              'Add 1 + 2 + 3 + 4 + 5.',
              [[25, 'That’s a 5 × 5 square. A triangle is 1 + 2 + 3 + 4 + 5.']],
              ['1 + 2 + 3 + 4 + 5', '= 15'],
            ),
            M(
              'c9m1d',
              'A `break` inside the inner loop of a nested loop exits…',
              'only the inner loop',
              [
                ['both loops', 'break leaves only the loop it’s directly inside.'],
                ['the whole program', 'That’s System.exit(0).'],
                ['only the outer loop', 'It’s in the inner loop, so that’s the one it leaves.'],
              ],
              ['break exits the nearest enclosing loop.', 'That’s the inner loop.', 'The outer loop continues with its next round.'],
            ),
          ],
        },
        {
          id: 'c9m2',
          title: 'Number programs',
          blurb: 'Digits, primes, perfect, Armstrong and spy numbers.',
          steps: [
            L(
              'Pulling digits apart',
              '`n % 10` gives the **last digit**; `n / 10` drops it. Loop until n becomes 0.',
              { code: 'int n = 123, rev = 0;\nwhile (n > 0) {\n    int d = n % 10;   // last digit\n    rev = rev * 10 + d;\n    n = n / 10;       // drop last digit\n}\nSystem.out.println(rev);   // 321' },
            ),
            L(
              'Famous number types',
              '**Prime:** exactly 2 factors (1 and itself).\n**Perfect:** sum of factors (excluding itself) = the number. 6 = 1 + 2 + 3.\n**Armstrong:** sum of each digit cubed (for 3 digits) = the number. 153 = 1³ + 5³ + 3³.\n**Palindrome:** reads the same reversed (121).\n**Spy:** sum of digits = product of digits (1124: 1+1+2+4 = 8 = 1×1×2×4).\n**Niven:** divisible by the sum of its digits (18: 1 + 8 = 9, and 18 % 9 == 0).',
            ),
            N(
              'c9m2a',
              'What does `4789 % 10` give?',
              9,
              '% 10 gives the last digit.',
              [[478, 'That’s 4789 / 10 (drops the last digit). % gives the remainder.']],
              ['4789 = 478 × 10 + 9', 'Remainder = 9'],
            ),
            C(
              'int n = 123, rev = 0;\nwhile (n > 0) {\n    rev = rev * 10 + n % 10;\n    n = n / 10;\n}\nSystem.out.println(rev);',
              N(
                'c9m2b',
                'What is printed?',
                321,
                'Trace rev after each round.',
                [
                  [6, 'That’s the digit sum. This code builds the reversed number.'],
                  [123, 'Each round adds the last digit to the end of rev, so the order flips.'],
                ],
                ['Round 1: rev = 3, n = 12', 'Round 2: rev = 32, n = 1', 'Round 3: rev = 321, n = 0 → stop'],
              ),
            ),
            M(
              'c9m2c',
              'Which of these is an Armstrong number?',
              '153',
              [
                ['123', '1 + 8 + 27 = 36, not 123.'],
                ['121', '121 is a palindrome, but 1 + 8 + 1 = 10.'],
                ['100', '1 + 0 + 0 = 1, not 100.'],
              ],
              ['Cube each digit of 153: 1, 125, 27', 'Sum = 153', 'Equals the number → Armstrong'],
            ),
            M(
              'c9m2d',
              'Which of these is a perfect number?',
              '28',
              [
                ['12', 'Factors 1 + 2 + 3 + 4 + 6 = 16, not 12.'],
                ['10', '1 + 2 + 5 = 8, not 10.'],
                ['7', '7 is prime: only factor (excluding itself) is 1.'],
              ],
              ['Factors of 28 (excluding 28): 1, 2, 4, 7, 14', 'Sum = 28', 'Perfect!'],
            ),
            T(
              'c9m2e',
              'A number is prime if it has exactly two factors.',
              true,
              'A prime has only 1 and itself as factors — exactly two. (So 1 is not prime.)',
              ['Count the factors in a loop.', 'Prime ↔ count == 2.', 'True.'],
            ),
          ],
        },
      ],
    },
  ],
}

export const c10: Unit = {
  id: 'c10',
  n: 10,
  title: 'Computing & Ethics',
  tagline: 'Staying safe, legal and kind online.',
  color: '#b49cff',
  ink: '#22104a',
  sections: [
    {
      title: 'Ethics',
      modules: [
        {
          id: 'c10m1',
          title: 'Ethics, IPR & cyber safety',
          blurb: 'Copyright, piracy, phishing, malware and netiquette.',
          steps: [
            L(
              'Intellectual property',
              'Creative and inventive work is protected:\n**Copyright** — art, music, writing, photos, software code.\n**Patent** — a new invention.\n**Trademark** — a brand’s name or logo.\n\n**Software piracy** = copying or sharing paid software without a licence.\n**Plagiarism** = passing off someone else’s work as yours.',
              { irl: 'Using an artist’s Pinterest drawing in your project? Credit them, or ask first — it’s their copyright.' },
            ),
            L(
              'Cyber threats',
              '**Phishing** — fake messages pretending to be a bank or brand to steal passwords or OTPs.\n**Spam** — bulk unwanted messages.\n**Hacking** — breaking into systems without permission.\n**Malware:** a **virus** attaches to files; a **worm** spreads by itself across networks; a **Trojan horse** pretends to be useful software.\n\nProtect privacy: strong passwords, never share OTPs, think before posting personal details.',
            ),
            M(
              'c10m1a',
              'Copying a paid editing app and sharing it with friends is…',
              'software piracy',
              [
                ['phishing', 'Phishing is tricking people into giving up their details.'],
                ['hacking', 'Hacking is breaking into a system without permission.'],
                ['fair use', 'Sharing full copies of paid software isn’t fair use.'],
              ],
              ['The software is paid and licensed.', 'Copying and sharing it without a licence…', '…is software piracy.'],
            ),
            M(
              'c10m1b',
              'An email that looks like it’s from your bank asks for your OTP. This is…',
              'phishing',
              [
                ['spam', 'Spam is bulk junk mail. This one is trying to steal your details by pretending to be your bank.'],
                ['a worm', 'A worm is malware that spreads by itself.'],
                ['a firewall', 'A firewall protects you; it doesn’t send emails.'],
              ],
              ['It pretends to be a trusted source.', 'It wants your secret details (OTP).', 'That’s phishing.'],
            ),
            M(
              'c10m1c',
              'Which protects a brand’s logo?',
              'Trademark',
              [
                ['Copyright', 'Copyright protects creative works like art, songs and code.'],
                ['Patent', 'Patents protect inventions.'],
                ['Licence', 'A licence is permission to use something, not the protection of a brand.'],
              ],
              ['Brand names and logos identify a company.', 'They’re protected by trademarks.'],
            ),
            T(
              'c10m1d',
              'It’s fine to use any artwork found online in your project without credit, because it’s public.',
              false,
              'Being online doesn’t remove copyright. Credit the creator, or get permission.',
              ['Online ≠ free to use.', 'The creator still owns the copyright.', 'Credit or ask permission. False.'],
            ),
            M(
              'c10m1e',
              'Malware disguised as a useful free game is called a…',
              'Trojan horse',
              [
                ['worm', 'A worm spreads by itself; it doesn’t need to look useful.'],
                ['virus', 'A virus attaches itself to other files.'],
                ['spam', 'Spam is unwanted messages, not malware.'],
              ],
              ['It pretends to be something you want.', 'Like the wooden horse of Troy.', 'Trojan horse.'],
            ),
          ],
        },
      ],
    },
  ],
}
