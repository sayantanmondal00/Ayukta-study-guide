import type { Unit } from '../lib/types'
import { L, M, N, T } from './h'

export const u5: Unit = {
  id: 'u5',
  n: 5,
  title: 'Statistics',
  tagline: 'Collect it, graph it, find the middle.',
  color: '#ffad7a',
  ink: '#4a1f00',
  sections: [
    {
      title: 'Statistics',
      modules: [
        {
          id: 'u5m1',
          title: 'Data & frequency tables',
          blurb: 'Primary vs secondary, class intervals and class marks.',
          steps: [
            L(
              'Where data comes from',
              '**Primary data:** you collect it yourself (your own survey).\n**Secondary data:** someone else collected it (a website, a report).\n\nRaw data gets organised into a **frequency table** — tally marks, then counts.',
              { irl: 'Asking everyone in Section B their favourite café drink is primary data. Copying café sales numbers from a news article is secondary.' },
            ),
            L(
              'Class intervals',
              'For lots of values, group them: 10–20, 20–30, …\nIn **exclusive** intervals, 10–20 includes 10 but **not** 20 (20 goes in the next class).\n\n$ Class mark = (lower + upper) ÷ 2\n$ Range = highest − lowest',
            ),
            M(
              'u5m1a',
              'What is the class mark of the interval 20–30?',
              '25',
              [
                ['10', 'That’s the class width (30 − 20). The class mark is the midpoint.'],
                ['50', 'Add, then halve: (20 + 30) ÷ 2.'],
                ['30', 'That’s the upper limit. The class mark sits in the middle.'],
              ],
              ['Class mark = (lower + upper) ÷ 2', '(20 + 30) ÷ 2', '= 25'],
            ),
            M(
              'u5m1b',
              'You survey your classmates about their favourite café drink. This is…',
              'primary data',
              [
                ['secondary data', 'Secondary data is collected by someone else. You collected this yourself.'],
                ['grouped data', 'Drinks are categories, not numbers in class intervals.'],
                ['continuous data', 'Drink names aren’t measurements on a scale.'],
              ],
              ['Who collected it? You.', 'First-hand data = primary.', 'So it’s primary data.'],
            ),
            N(
              'u5m1c',
              'Find the range of 12, 7, 25, 18, 9.',
              18,
              'Range = highest − lowest.',
              [
                [25, 'That’s the highest value. Subtract the lowest.'],
                [13, 'Use the lowest value, 7, not 12.'],
              ],
              ['Highest = 25, lowest = 7', '25 − 7', '= 18'],
            ),
            T(
              'u5m1d',
              'With exclusive classes 10–20 and 20–30, the value 20 goes in 20–30.',
              true,
              'In exclusive classes the upper limit isn’t included, so 20 belongs to the class that starts at 20.',
              ['Exclusive: lower limit in, upper limit out.', '20 is the upper limit of 10–20 → not in it.', '20 is the lower limit of 20–30 → in it. True.'],
            ),
          ],
        },
        {
          id: 'u5m2',
          title: 'Histograms & frequency polygons',
          blurb: 'Which graph for which data.',
          steps: [
            L(
              'Bar graph vs histogram',
              '**Bar graph:** separate categories (favourite K-pop group). Bars have gaps.\n**Histogram:** continuous class intervals (heights 140–145, 145–150 cm…). Bars ==touch==, and the width is the class width.',
            ),
            L(
              'Frequency polygon',
              'Plot each class’s frequency at its **class mark**, then join the dots with straight lines. Close it off at the class marks just before the first class and just after the last class, on the x-axis.\n\nOr draw it on top of a histogram by joining the midpoints of the bar tops.',
            ),
            M(
              'u5m2a',
              'What’s the visual difference between a histogram and a bar graph?',
              'Histogram bars touch; bar graph bars have gaps',
              [
                ['Histograms are always horizontal', 'Both can be drawn either way. The difference is touching vs gaps.'],
                ['Bar graphs need class intervals', 'It’s the reverse: histograms use class intervals.'],
                ['There is no difference', 'There is: histograms show continuous data, so bars touch.'],
              ],
              ['Histograms show continuous intervals.', 'Each interval runs straight into the next.', 'So the bars touch, with no gaps.'],
            ),
            M(
              'u5m2b',
              'To draw a frequency polygon, you plot frequency against…',
              'class marks',
              [
                ['lower class limits', 'Use the middle of each class, not its start.'],
                ['upper class limits', 'Use the middle of each class, not its end.'],
                ['class widths', 'Width is the same for every class; you need a different x for each.'],
              ],
              ['Each class is represented by its midpoint.', 'That midpoint is the class mark.', 'Plot (class mark, frequency) and join.'],
            ),
            T(
              'u5m2c',
              'A histogram is the right graph for “favourite K-pop group” data.',
              false,
              'Group names are categories, not continuous intervals, so use a bar graph.',
              ['Is the data numbers in intervals, or named categories?', 'Group names are categories.', 'Categories → bar graph, not histogram. False.'],
            ),
          ],
        },
        {
          id: 'u5m3',
          title: 'Mean & median',
          blurb: 'The average and the true middle.',
          steps: [
            L(
              'Mean',
              '$ Mean = sum of values ÷ number of values\n\nAdd a constant to every value and the mean goes up by that constant.',
              { irl: 'Your art scores: 8, 9, 7, 10, 6 → mean = 40 ÷ 5 = 8.' },
            ),
            L(
              'Median',
              '==Arrange in order first!== Then:\n**Odd count:** the middle value.\n**Even count:** the average of the two middle values.\n\n3, 1, 9 → 1, 3, 9 → median 3.',
            ),
            N(
              'u5m3a',
              'Find the mean of 4, 8, 6, 10, 2.',
              6,
              'Add them, then divide by how many there are.',
              [[30, 'That’s the total. Divide by 5.']],
              ['Sum = 4 + 8 + 6 + 10 + 2 = 30', 'Count = 5', 'Mean = 30 ÷ 5 = 6'],
            ),
            N(
              'u5m3b',
              'Find the median of 7, 3, 9, 1, 5.',
              5,
              'Put them in order before picking the middle.',
              [[9, 'That’s the middle of the unsorted list. Sort first: 1, 3, 5, 7, 9.']],
              ['Sort: 1, 3, 5, 7, 9', '5 values → 3rd is the middle', 'Median = 5'],
            ),
            N(
              'u5m3c',
              'Find the median of 2, 4, 6, 8, 10, 12.',
              7,
              'Even count: average the two middle values.',
              [
                [6, 'With 6 values there are two middles, 6 and 8. Average them.'],
                [8, 'Average the two middle values, 6 and 8.'],
              ],
              ['6 values → middles are the 3rd and 4th', '6 and 8', '(6 + 8) ÷ 2 = 7'],
            ),
            N(
              'u5m3d',
              'The mean of 5 numbers is 12. One number is removed and the mean of the rest is 10. What number was removed?',
              20,
              'Compare the totals before and after.',
              [[2, 'Compare totals, not means: 60 − 40.']],
              ['Total of 5 = 5 × 12 = 60', 'Total of 4 = 4 × 10 = 40', 'Removed = 60 − 40 = 20'],
            ),
            M(
              'u5m3e',
              'If you add 3 to every value in a list, the mean…',
              'goes up by 3',
              [
                ['is multiplied by 3', 'Adding shifts the mean; multiplying would scale it.'],
                ['stays the same', 'Every value went up, so the average must go up too.'],
                ['goes up by 3 × (number of values)', 'The total goes up by 3n, but you divide by n again.'],
              ],
              ['New total = old total + 3n', 'New mean = (old total + 3n) ÷ n', '= old mean + 3'],
            ),
          ],
        },
      ],
    },
  ],
}

export const u6: Unit = {
  id: 'u6',
  n: 6,
  title: 'Mensuration',
  tagline: 'Areas, perimeters and how much fits inside.',
  color: '#7d5fe0',
  ink: '#ffffff',
  sections: [
    {
      title: 'Mensuration',
      modules: [
        {
          id: 'u6m1',
          title: 'Triangles: area & perimeter',
          blurb: '½ × base × height, and Heron’s formula for when you only know sides.',
          steps: [
            L(
              'Base × height',
              '$ Area = ½ × base × height\n\nThe height must be **perpendicular** to the base.\n\nEquilateral triangle with side a:\n\n$ Area = (√3/4) a²',
            ),
            L(
              'Heron’s formula',
              'Only know the three sides a, b, c? First find the semi-perimeter:\n\n$ s = (a + b + c) ÷ 2\n$ Area = √[s(s − a)(s − b)(s − c)]\n\nSides 13, 14, 15: s = 21 → √(21 × 8 × 7 × 6) = √7056 = ==84==.',
            ),
            N(
              'u6m1a',
              'Find the area of a triangle with sides 13 cm, 14 cm and 15 cm.',
              84,
              'Find s = (13 + 14 + 15) ÷ 2 first, then use Heron’s formula.',
              [
                [42, 'Check s: (13 + 14 + 15) ÷ 2 = 21. Then √(21 × 8 × 7 × 6).'],
                [7056, 'That’s the number under the root. Take √.'],
              ],
              ['s = 42 ÷ 2 = 21', 's − a = 8, s − b = 7, s − c = 6', 'Area = √(21 × 8 × 7 × 6) = √7056 = 84 cm²'],
              { unit: 'cm²', figure: 'heron' },
            ),
            N(
              'u6m1b',
              'A triangle has base 10 cm and height 7 cm. Find its area.',
              35,
              'Area = ½ × base × height.',
              [[70, 'Don’t forget the ½.']],
              ['½ × 10 × 7', '= ½ × 70', '= 35 cm²'],
              { unit: 'cm²' },
            ),
            N(
              'u6m1c',
              'Find the area of an equilateral triangle with side 6 cm (to 1 decimal place).',
              15.6,
              'Use (√3/4) × a², with √3 ≈ 1.732.',
              [
                [36, 'That’s a². Multiply by √3/4.'],
                [18, 'That’s ½ × 6 × 6. The height isn’t 6 — use (√3/4)a².'],
              ],
              ['a² = 36', '(√3/4) × 36 = 9√3', '≈ 9 × 1.732 = 15.6 cm²'],
              { unit: 'cm²', tol: 0.1 },
            ),
            N(
              'u6m1d',
              'Find the perimeter of a triangle with sides 7 cm, 8 cm and 9 cm.',
              24,
              'Perimeter = all the sides added.',
              [[12, 'That’s the semi-perimeter s. The perimeter is the full sum.']],
              ['7 + 8 + 9', '= 24 cm'],
              { unit: 'cm' },
            ),
          ],
        },
        {
          id: 'u6m2',
          title: 'Circles',
          blurb: 'Circumference, area and semicircles.',
          steps: [
            L(
              'Two formulas',
              '$ Circumference = 2πr\n$ Area = πr²\n\nUse π = 22/7 when the radius is a multiple of 7.\n\nIf the radius doubles, the area becomes ==4 times== bigger (because r is squared).',
              { irl: 'A round tart of radius 14 cm has 616 cm² of top to decorate — and a crust edge 88 cm long.' },
            ),
            L(
              'Semicircles',
              'Perimeter of a semicircle = curved part + straight diameter:\n\n$ πr + 2r\n\nThe area is just half: ½πr².',
            ),
            N(
              'u6m2a',
              'Find the circumference of a circle of radius 7 cm (π = 22/7).',
              44,
              'C = 2πr.',
              [
                [154, 'That’s the area πr². Circumference is 2πr.'],
                [22, 'That’s πr. Circumference is 2πr.'],
              ],
              ['C = 2 × 22/7 × 7', '= 2 × 22', '= 44 cm'],
              { unit: 'cm' },
            ),
            N(
              'u6m2b',
              'Find the area of a circle of radius 14 cm (π = 22/7).',
              616,
              'A = πr².',
              [
                [88, 'That’s the circumference 2πr. Area is πr².'],
                [44, 'Square the radius: 14² = 196.'],
              ],
              ['r² = 196', 'A = 22/7 × 196', '= 22 × 28 = 616 cm²'],
              { unit: 'cm²' },
            ),
            N(
              'u6m2c',
              'Find the perimeter of a semicircle with diameter 14 cm (π = 22/7).',
              36,
              'Curved part πr plus the straight diameter.',
              [
                [22, 'That’s only the curved part. Add the diameter.'],
                [44, 'That’s a full circle’s circumference. A semicircle is half, plus the diameter.'],
              ],
              ['r = 7', 'Curved = πr = 22/7 × 7 = 22', 'Perimeter = 22 + 14 = 36 cm'],
              { unit: 'cm' },
            ),
            M(
              'u6m2d',
              'If a circle’s radius doubles, its area becomes…',
              '4 times as big',
              [
                ['2 times as big', 'Area uses r², so doubling r multiplies the area by 2² = 4.'],
                ['8 times as big', '8 = 2³ would be for volume. Area is r².'],
                ['unchanged', 'A bigger radius always gives a bigger area.'],
              ],
              ['A = πr²', 'New A = π(2r)² = π × 4r²', '= 4 × old area'],
            ),
          ],
        },
        {
          id: 'u6m3',
          title: 'Cubes & cuboids',
          blurb: 'Volume, surface area and the diagonal.',
          steps: [
            L(
              'Cuboid',
              'Length l, breadth b, height h:\n\n$ Volume = l × b × h\n$ Total surface area = 2(lb + bh + hl)\n$ Lateral (4 walls) = 2h(l + b)\n$ Diagonal = √(l² + b² + h²)',
              { irl: 'Wrapping a gift box? The wrapping paper you need is the total surface area.' },
            ),
            L(
              'Cube',
              'All edges equal to a:\n\n$ Volume = a³\n$ Total surface area = 6a²\n$ Diagonal = a√3',
            ),
            N(
              'u6m3a',
              'Find the volume of a cuboid 5 cm × 4 cm × 3 cm.',
              60,
              'Volume = l × b × h.',
              [
                [12, 'You added the edges. Multiply them.'],
                [94, 'That’s the surface area. Volume is l × b × h.'],
              ],
              ['5 × 4 = 20', '20 × 3 = 60', 'Volume = 60 cm³'],
              { unit: 'cm³', figure: 'cuboid' },
            ),
            N(
              'u6m3b',
              'Find the total surface area of the same 5 × 4 × 3 cm cuboid.',
              94,
              'TSA = 2(lb + bh + hl).',
              [
                [47, 'Each face has a matching opposite face, so multiply by 2.'],
                [60, 'That’s the volume. Add the face areas instead.'],
              ],
              ['lb = 20, bh = 12, hl = 15', 'Sum = 47', 'TSA = 2 × 47 = 94 cm²'],
              { unit: 'cm²' },
            ),
            N(
              'u6m3c',
              'A cube has volume 216 cm³. Find its edge.',
              6,
              'a³ = 216, so a = ∛216.',
              [
                [72, 'Volume is a³, not 3a. Take the cube root.'],
                [36, 'That’s a². Take the cube root of 216.'],
              ],
              ['a³ = 216', '6 × 6 × 6 = 216', 'a = 6 cm'],
              { unit: 'cm' },
            ),
            N(
              'u6m3d',
              'A gift box is 10 cm × 8 cm × 5 cm. How much paper covers it exactly (its total surface area)?',
              340,
              'TSA = 2(lb + bh + hl).',
              [
                [170, 'Remember the opposite faces: multiply by 2.'],
                [400, 'That’s the volume. Wrapping needs surface area.'],
              ],
              ['lb = 80, bh = 40, hl = 50', 'Sum = 170', 'TSA = 2 × 170 = 340 cm²'],
              { unit: 'cm²' },
            ),
            M(
              'u6m3e',
              'A cube’s edge is tripled. Its volume becomes…',
              '27 times as big',
              [
                ['3 times as big', 'Volume is a³, so tripling gives 3³ = 27 times.'],
                ['9 times as big', '9 = 3² is how the surface area changes. Volume uses 3³.'],
                ['6 times as big', 'Volume scales by the cube of the factor: 3 × 3 × 3.'],
              ],
              ['V = a³', 'New V = (3a)³ = 27a³', '27 times as big'],
            ),
          ],
        },
      ],
    },
  ],
}
