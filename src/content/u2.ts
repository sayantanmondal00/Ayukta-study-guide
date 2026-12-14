import type { Unit } from '../lib/types'
import { L, M, N, T } from './h'

export const u2: Unit = {
  id: 'u2',
  n: 2,
  title: 'Compound Interest',
  tagline: 'How money grows when interest earns interest.',
  color: '#ffd93d',
  ink: '#3d2a00',
  sections: [
    {
      title: 'Compound interest',
      modules: [
        {
          id: 'u2m1',
          title: 'Simple vs compound',
          blurb: 'See why compound interest pulls ahead every year.',
          steps: [
            L(
              'Simple interest: same every year',
              'With **simple interest (SI)**, interest is always worked out on the original money (the **principal**, P):\n\n$ SI = (P × R × T) / 100\n\n₹10,000 at 10% earns ₹1,000 every single year.',
              { irl: 'Saving ₹10,000 for a concert trip? At 10% simple interest you get exactly ₹1,000 a year, no matter how long you wait.' },
            ),
            L(
              'Compound interest: interest on interest',
              'With **compound interest (CI)**, each year’s interest is added to the principal, so next year you earn interest on a bigger amount.\n\nYear 1: ₹10,000 → ₹11,000\nYear 2: 10% of ₹11,000 = ₹1,100 → ₹12,100\n\nDrag the sliders and watch the pink bars pull away.',
              { widget: 'cigrowth' },
            ),
            N(
              'u2m1a',
              'Find the simple interest on ₹5,000 at 8% per year for 3 years.',
              1200,
              'Use SI = P × R × T / 100.',
              [
                [400, 'That’s one year’s interest. Multiply by T = 3 years.'],
                [6200, 'That’s the amount (P + SI). The question asks for the interest only.'],
              ],
              ['P = 5000, R = 8, T = 3', 'SI = 5000 × 8 × 3 / 100', '= 1200'],
              { unit: '₹' },
            ),
            M(
              'u2m1b',
              'With compound interest, the interest for year 2 is calculated on…',
              'the principal plus year 1’s interest',
              [
                ['the original principal only', 'That’s simple interest. In CI the principal grows each year.'],
                ['year 1’s interest only', 'Interest is on the whole new balance, not just last year’s interest.'],
                ['half the principal', 'Nothing gets halved. The full new balance earns interest.'],
              ],
              ['At the end of year 1, interest is added to P.', 'That new total is the principal for year 2.', 'So year 2’s interest = rate × (P + year 1 interest).'],
            ),
            T(
              'u2m1c',
              'For exactly 1 year (compounded yearly), simple interest and compound interest are equal.',
              true,
              'In the first year both work on the same principal, so they give the same interest. They only differ from year 2 onwards.',
              ['Year 1 SI = P × R / 100.', 'Year 1 CI also uses P, because nothing has been added yet.', 'Same principal, same rate → same interest. True.'],
            ),
          ],
        },
        {
          id: 'u2m2',
          title: 'CI year by year',
          blurb: 'Work it out one year at a time — no formula needed.',
          steps: [
            L(
              'The year-by-year table',
              '₹8,000 at 10% for 2 years:\n\n**Year 1:** interest = 10% of 8,000 = 800 → amount 8,800\n**Year 2:** interest = 10% of 8,800 = 880 → amount 9,680\n\n$ CI = 9,680 − 8,000 = ₹1,680\n\nThe end of each year becomes the start of the next.',
            ),
            N(
              'u2m2a',
              'Find the CI on ₹5,000 at 10% per year for 2 years, compounded yearly.',
              1050,
              'Work it out year by year: year 1 on ₹5,000, year 2 on the new total.',
              [
                [1000, 'That’s simple interest. Year 2’s interest is on ₹5,500, so it’s ₹550, not ₹500.'],
                [6050, 'That’s the amount. CI = amount − principal.'],
              ],
              ['Year 1: 10% of 5000 = 500 → 5500', 'Year 2: 10% of 5500 = 550 → 6050', 'CI = 6050 − 5000 = 1050'],
              { unit: '₹' },
            ),
            N(
              'u2m2b',
              'Find the amount on ₹2,000 at 5% per year for 2 years, compounded yearly.',
              2205,
              'Year 1 interest on ₹2,000, year 2 on the new amount. Add the interest each time.',
              [
                [2200, 'That’s the simple-interest amount. Year 2’s interest is 5% of 2,100 = 105.'],
                [205, 'That’s the interest. The question asks for the amount (P + CI).'],
              ],
              ['Year 1: 5% of 2000 = 100 → 2100', 'Year 2: 5% of 2100 = 105 → 2205', 'Amount = ₹2205'],
              { unit: '₹' },
            ),
            M(
              'u2m2c',
              '₹10,000 is invested at 10% compounded yearly. What is the principal for the **3rd** year?',
              '₹12,100',
              [
                ['₹12,000', 'That uses simple interest. Year 2 interest is ₹1,100, not ₹1,000.'],
                ['₹11,000', 'That’s the principal for year 2.'],
                ['₹13,310', 'That’s the amount at the end of year 3.'],
              ],
              ['End of year 1: 10000 + 1000 = 11000', 'End of year 2: 11000 + 1100 = 12100', 'The 3rd year starts with ₹12,100.'],
            ),
          ],
        },
        {
          id: 'u2m3',
          title: 'The CI formula',
          blurb: 'Jump straight to any year with one formula.',
          steps: [
            L(
              'One formula for everything',
              'Each year multiplies the money by (1 + r/100). After n years:\n\n$ A = P(1 + r/100)ⁿ\n$ CI = A − P\n\nExample: ₹15,000 at 12% for 2 years → 15,000 × 1.12² = ₹18,816, so CI = ₹3,816.',
            ),
            L(
              'Working backwards',
              'Know the amount and want the principal? Divide:\n\n$ P = A ÷ (1 + r/100)ⁿ\n\n₹13,310 after 3 years at 10% → 13,310 ÷ 1.331 = ₹10,000.',
            ),
            N(
              'u2m3a',
              'Find the amount on ₹10,000 at 20% per year for 3 years, compounded yearly.',
              17280,
              'Use A = P(1 + r/100)ⁿ with n = 3.',
              [
                [16000, 'That’s the simple-interest amount. Compound it: 10000 × 1.2 × 1.2 × 1.2.'],
                [7280, 'That’s the CI. The question asks for the amount.'],
              ],
              ['A = 10000 × (1.2)³', '1.2³ = 1.728', 'A = 17280'],
              { unit: '₹' },
            ),
            N(
              'u2m3b',
              'Find the compound interest on ₹8,000 at 5% for 3 years.',
              1261,
              'Find A = 8000 × 1.05³ first, then subtract 8000.',
              [
                [1200, 'That’s simple interest. CI is a bit more because interest compounds.'],
                [9261, 'That’s the amount. Subtract the principal to get CI.'],
              ],
              ['A = 8000 × 1.05³ = 8000 × 1.157625', 'A = 9261', 'CI = 9261 − 8000 = 1261'],
              { unit: '₹' },
            ),
            M(
              'u2m3c',
              'P(1 + r/100)ⁿ gives you the…',
              'amount',
              [
                ['compound interest', 'It gives the total amount. Subtract P to get the CI.'],
                ['principal', 'P is what you start with; the formula gives what you end with.'],
                ['rate', 'The rate r is inside the formula — it’s an input, not the result.'],
              ],
              ['The formula multiplies P by the growth factor each year.', 'So the result is the final total.', 'Amount = P(1 + r/100)ⁿ; CI = amount − P.'],
            ),
            N(
              'u2m3d',
              'A sum becomes ₹13,310 in 3 years at 10% compounded yearly. Find the sum (principal).',
              10000,
              'Divide the amount by (1.1)³ = 1.331.',
              [[13310, 'That’s the amount. Work backwards by dividing by 1.331.']],
              ['13310 = P × (1.1)³', '(1.1)³ = 1.331', 'P = 13310 ÷ 1.331 = 10000'],
              { unit: '₹' },
            ),
          ],
        },
        {
          id: 'u2m4',
          title: 'Half-yearly & changing rates',
          blurb: 'When interest is added twice a year, or the rate changes.',
          steps: [
            L(
              'Half-yearly compounding',
              'If interest is added every 6 months:\n**halve the rate** and **double the number of periods**.\n\n12% p.a. for 2 years, half-yearly → 6% for 4 half-years:\n\n$ A = P(1 + 6/100)⁴',
            ),
            L(
              'Different rate each year',
              'Multiply each year’s growth factor separately:\n\n$ A = P(1 + r₁/100)(1 + r₂/100)\n\n₹5,000 at 10% then 12% → 5,000 × 1.10 × 1.12 = ₹6,160.',
            ),
            N(
              'u2m4a',
              'Find the amount on ₹4,000 at 10% per year for 1 year, compounded **half-yearly**.',
              4410,
              'Half-yearly: rate becomes 5% and there are 2 periods.',
              [
                [4400, 'That’s yearly compounding. Half-yearly uses 5% twice: 4000 × 1.05².'],
                [410, 'That’s the interest. The question asks for the amount.'],
              ],
              ['Rate per half-year = 10 ÷ 2 = 5%', 'Periods = 1 × 2 = 2', 'A = 4000 × 1.05² = 4000 × 1.1025 = 4410'],
              { unit: '₹' },
            ),
            M(
              'u2m4b',
              'For 12% p.a. compounded half-yearly over 2 years, which r and n go in the formula?',
              'r = 6%, n = 4',
              [
                ['r = 12%, n = 2', 'That’s yearly compounding. Half-yearly halves the rate and doubles the periods.'],
                ['r = 6%, n = 2', 'You halved the rate but forgot to double the number of periods.'],
                ['r = 24%, n = 1', 'Doubled the rate instead of halving it.'],
              ],
              ['Half-yearly → rate per period = 12 ÷ 2 = 6%', 'Number of half-years in 2 years = 4', 'So r = 6% and n = 4.'],
            ),
            N(
              'u2m4c',
              '₹5,000 earns 10% in the first year and 12% in the second, compounded yearly. Find the amount.',
              6160,
              'Multiply 5000 by 1.10 and then by 1.12.',
              [
                [6050, 'You used 10% for both years. Year 2 is 12%.'],
                [6100, 'That’s simple interest (10% + 12% of 5000). Compound: 5000 × 1.10 × 1.12.'],
                [6272, 'You used 12% for both years. Year 1 is 10%.'],
              ],
              ['After year 1: 5000 × 1.10 = 5500', 'After year 2: 5500 × 1.12 = 6160', 'Amount = ₹6160'],
              { unit: '₹' },
            ),
          ],
        },
        {
          id: 'u2m5',
          title: 'Growth & depreciation',
          blurb: 'Followers that grow and phones that lose value.',
          steps: [
            L(
              'Growth works like CI',
              'Anything growing by a fixed % each period — followers, population, bacteria — uses the CI formula:\n\n$ Final = Start × (1 + r/100)ⁿ',
              { irl: 'An art account with 5,000 followers growing 20% a month: 5,000 → 6,000 → 7,200 after two months.' },
            ),
            L(
              'Depreciation shrinks',
              'Things that lose a fixed % of their value each year (phones, cars, laptops) **depreciate**:\n\n$ Value = P × (1 − r/100)ⁿ\n\nA ₹20,000 phone losing 10% a year → 20,000 × 0.9² = ₹16,200 after 2 years.',
            ),
            N(
              'u2m5a',
              'A phone worth ₹20,000 depreciates 10% each year. What is it worth after 2 years?',
              16200,
              'Use (1 − r/100)ⁿ: multiply by 0.9 twice.',
              [
                [16000, 'That takes 10% of the original price both times. The second 10% comes off ₹18,000.'],
                [24200, 'That’s growth. Depreciation uses (1 − r/100), not (1 + r/100).'],
              ],
              ['After year 1: 20000 × 0.9 = 18000', 'After year 2: 18000 × 0.9 = 16200', 'Value = ₹16,200'],
              { unit: '₹' },
            ),
            N(
              'u2m5b',
              'An art account has 5,000 followers and grows 20% every month. How many followers after 2 months?',
              7200,
              'Multiply by 1.2 twice.',
              [[7000, 'That adds 20% of 5,000 twice. Month 2’s growth is 20% of 6,000 = 1,200.']],
              ['Month 1: 5000 × 1.2 = 6000', 'Month 2: 6000 × 1.2 = 7200', '7,200 followers'],
            ),
            M(
              'u2m5c',
              'Which factor gives the value after n years of r% depreciation?',
              '(1 − r/100)ⁿ',
              [
                ['(1 + r/100)ⁿ', 'That’s growth. Depreciation makes the value smaller each year.'],
                ['(1 − rn/100)', 'That’s like simple interest. Depreciation compounds, so use a power.'],
                ['(r/100)ⁿ', 'That would shrink the value almost to zero. Keep the 1 −.'],
              ],
              ['Each year the value keeps (100 − r)% of itself.', 'That’s multiplying by (1 − r/100) once per year.', 'After n years: (1 − r/100)ⁿ.'],
            ),
            T(
              'u2m5d',
              'A price that falls 10% and then rises 10% ends up back where it started.',
              false,
              '₹100 falls to ₹90, and 10% of ₹90 is only ₹9, so it rises to ₹99 — not ₹100.',
              ['Start with 100.', 'Fall 10%: 100 × 0.9 = 90', 'Rise 10%: 90 × 1.1 = 99, which is less than 100. False.'],
            ),
          ],
        },
      ],
    },
  ],
}
