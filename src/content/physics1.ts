import type { Unit } from '../lib/types'
import { L, M, N, T } from './h'

export const p1: Unit = {
  id: 'p1',
  n: 1,
  title: 'Measurements',
  tagline: 'SI units, vernier callipers, screw gauge and pendulums.',
  color: '#6ec6ff',
  ink: '#062a40',
  sections: [
    {
      title: 'Units & instruments',
      modules: [
        {
          id: 'p1m1',
          title: 'SI units & other systems',
          blurb: 'The 7 base units, prefixes, and how to write units properly.',
          steps: [
            L(
              'One language for measuring',
              'Scientists everywhere use the **SI system**. Its 7 base units:\nlength — **metre (m)**\nmass — **kilogram (kg)**\ntime — **second (s)**\ncurrent — ampere (A)\ntemperature — kelvin (K)\nluminous intensity — candela (cd)\namount of substance — mole (mol)\n\nOlder systems: **cgs** (centimetre, gram, second) and **fps** (foot, pound, second).',
              { irl: 'A skincare bottle labelled 50 ml and 1.7 fl oz is the same amount, just in two systems.' },
            ),
            L(
              'Prefixes & writing rules',
              'Prefixes scale a unit: mega (M) = 10⁶, kilo (k) = 10³, centi (c) = 10⁻², milli (m) = 10⁻³, micro (μ) = 10⁻⁶.\n\nRules: symbols are **never plural** and have **no full stop** — write 5 kg, not 5 kgs. A unit named after a person has a capital symbol (N for newton, J for joule) but a lowercase name.\n\nHandy conversions: 1 N = ==10⁵ dyne==, 1 J = ==10⁷ erg==.',
            ),
            M(
              'p1m1a',
              'What is the SI unit of mass?',
              'kilogram',
              [
                ['gram', 'The gram is the cgs unit. SI uses the kilogram.'],
                ['pound', 'The pound belongs to the fps system.'],
                ['newton', 'Newton is the unit of force (and weight), not mass.'],
              ],
              ['SI base unit of length is the metre, of time the second…', '…and of mass the kilogram (kg).'],
            ),
            T(
              'p1m1b',
              '“5 Kgs.” is the correct way to write 5 kilograms.',
              false,
              'Unit symbols take no plural “s”, no full stop, and kilogram’s symbol is lowercase: 5 kg.',
              ['Symbols never take a plural: kg, not kgs.', 'No full stop after a symbol.', 'k for kilo is lowercase → 5 kg. So the statement is false.'],
            ),
            N(
              'p1m1c',
              'Convert 2.5 km into metres.',
              2500,
              'kilo means 1000.',
              [
                [250, '1 km = 1000 m, so multiply by 1000, not 100.'],
                [25000, 'Multiply by 1000: 2.5 × 1000.'],
              ],
              ['1 km = 1000 m', '2.5 × 1000', '= 2500 m'],
              { unit: 'm' },
            ),
            M(
              'p1m1d',
              '1 newton equals how many dyne?',
              '10⁵',
              [
                ['10⁷', '10⁷ is the joule-to-erg conversion. For force: 1 N = 1 kg × 1 m/s² = 1000 g × 100 cm/s² = 10⁵ dyne.'],
                ['10³', 'You converted kg to g but forgot metres to centimetres (another ×100).'],
                ['10²', 'You converted m to cm but forgot kg to g (another ×1000).'],
              ],
              ['1 N = 1 kg × 1 m/s²', '= 1000 g × 100 cm/s²', '= 10⁵ g cm/s² = 10⁵ dyne'],
            ),
          ],
        },
        {
          id: 'p1m2',
          title: 'Vernier callipers',
          blurb: 'Least count, readings and zero error.',
          steps: [
            L(
              'Least count',
              'A metre rule reads to 1 mm. A **vernier callipers** reads to **0.1 mm** using a sliding vernier scale.\n\nUsually 10 vernier divisions = 9 main-scale divisions, so:\n\n$ Least count = 1 MSD − 1 VSD = 1 mm − 0.9 mm = 0.1 mm\n\nOr: least count = value of 1 MSD ÷ number of vernier divisions.',
            ),
            L(
              'Taking a reading',
              '$ Reading = main scale reading + (vernier division that lines up × least count)\n\nSlide the jaws and watch which vernier line matches a main-scale line exactly.',
              { widget: 'vernier' },
            ),
            L(
              'Zero error',
              'Close the jaws. If the vernier zero sits **right** of the main zero → **positive** zero error. **Left** → **negative**.\n\n$ Correct reading = observed reading − zero error\n\n(So subtract a positive error, add a negative one.)',
            ),
            N(
              'p1m2a',
              'A main-scale division is 1 mm and 10 vernier divisions equal 9 main-scale divisions. Find the least count in **cm**.',
              0.01,
              'LC = 1 MSD − 1 VSD, then convert mm to cm.',
              [
                [0.1, 'That’s 0.1 mm. In cm it’s 0.01 cm.'],
                [0.9, 'That’s one vernier division. LC = 1 − 0.9 mm.'],
              ],
              ['1 VSD = 9/10 mm = 0.9 mm', 'LC = 1 − 0.9 = 0.1 mm', '0.1 mm = 0.01 cm'],
              { unit: 'cm', tol: 0.0001 },
            ),
            N(
              'p1m2b',
              'Main scale reading = 2.3 cm. The 6th vernier division lines up. Least count = 0.01 cm. Find the reading.',
              2.36,
              'Reading = MSR + VSC × LC.',
              [
                [2.9, 'Multiply the vernier division by the least count: 6 × 0.01 = 0.06.'],
                [8.3, 'Don’t add 6 directly. It’s 6 × 0.01 cm.'],
              ],
              ['VSC × LC = 6 × 0.01 = 0.06 cm', 'Reading = 2.3 + 0.06', '= 2.36 cm'],
              { unit: 'cm', tol: 0.001 },
            ),
            N(
              'p1m2c',
              'A vernier has a positive zero error of 0.03 cm. The observed reading is 3.56 cm. Find the correct reading.',
              3.53,
              'Correct = observed − zero error.',
              [[3.59, 'A positive zero error means it reads too much. Subtract it.']],
              ['Correct = observed − zero error', '= 3.56 − 0.03', '= 3.53 cm'],
              { unit: 'cm', tol: 0.001 },
            ),
            M(
              'p1m2d',
              'With the jaws closed, the vernier zero is to the **right** of the main-scale zero. This is…',
              'a positive zero error',
              [
                ['a negative zero error', 'Negative is when the vernier zero is to the left of the main zero.'],
                ['no error', 'If the zeros don’t line up when closed, there’s an error.'],
                ['backlash error', 'Backlash error belongs to the screw gauge, not the vernier.'],
              ],
              ['Jaws closed should read 0.', 'Vernier zero to the right → it already reads a bit more than 0.', 'That extra is a positive zero error.'],
            ),
          ],
        },
        {
          id: 'p1m3',
          title: 'Screw gauge',
          blurb: 'Pitch, least count and backlash.',
          steps: [
            L(
              'Pitch & least count',
              '**Pitch** = how far the screw moves in one full turn (often 1 mm or 0.5 mm).\n\n$ Least count = pitch ÷ number of circular-scale divisions\n\nPitch 1 mm, 100 divisions → LC = ==0.01 mm==. That’s 10× finer than a vernier.',
            ),
            L(
              'Reading & backlash',
              '$ Reading = pitch scale reading + (circular division on the line × LC)\n\n**Backlash error**: a worn screw slips a little when you change direction. Always turn it **one way only**. Use the ratchet so you don’t squeeze the object.',
              { irl: 'Measuring the thickness of one strand of your hair or a thin wire needs a screw gauge, not a ruler.' },
            ),
            N(
              'p1m3a',
              'A screw gauge has pitch 1 mm and 100 circular divisions. Find its least count in mm.',
              0.01,
              'LC = pitch ÷ number of divisions.',
              [
                [100, 'Divide the pitch by the divisions: 1 ÷ 100.'],
                [0.1, '1 ÷ 100 = 0.01, not 0.1.'],
              ],
              ['LC = pitch ÷ divisions', '= 1 mm ÷ 100', '= 0.01 mm'],
              { unit: 'mm', tol: 0.0001 },
            ),
            N(
              'p1m3b',
              'Pitch scale reading = 4 mm, the 35th circular division is on the line, LC = 0.01 mm. Find the reading.',
              4.35,
              'Reading = PSR + CSR × LC.',
              [
                [39, 'Multiply 35 by the least count first: 35 × 0.01 = 0.35.'],
                [4.035, '35 × 0.01 = 0.35, not 0.035.'],
              ],
              ['CSR × LC = 35 × 0.01 = 0.35 mm', 'Reading = 4 + 0.35', '= 4.35 mm'],
              { unit: 'mm', tol: 0.001 },
            ),
            T(
              'p1m3c',
              'Turning the screw in one direction only avoids backlash error.',
              true,
              'Backlash comes from changing direction, so always turning one way avoids it.',
              ['Backlash = slack between screw and nut.', 'It shows up when you reverse direction.', 'One direction only → no backlash. True.'],
            ),
            M(
              'p1m3d',
              'Which instrument measures the diameter of a thin wire most accurately?',
              'Screw gauge',
              [
                ['Vernier callipers', 'A vernier’s least count is 0.1 mm; a screw gauge reaches 0.01 mm.'],
                ['Metre rule', 'A metre rule only reads to 1 mm — far too coarse for a thin wire.'],
                ['Measuring tape', 'Tapes are for long lengths, not tiny diameters.'],
              ],
              ['Smaller least count → more accurate.', 'Metre rule 1 mm, vernier 0.1 mm, screw gauge 0.01 mm.', 'So the screw gauge wins.'],
            ),
          ],
        },
        {
          id: 'p1m4',
          title: 'Simple pendulum',
          blurb: 'Time period, length and the seconds pendulum.',
          steps: [
            L(
              'What controls the swing',
              'One **oscillation** = there and back again. Its time is the **time period T**:\n\n$ T = 2π √(l / g)\n\nSo T depends only on **length l** and **g**. Not on the bob’s mass, and not on the amplitude (for small swings).\n\nT ∝ √l, so a T² vs l graph is a straight line.',
              { irl: 'A swing with longer ropes goes back and forth more slowly, whoever is sitting on it.' },
            ),
            L(
              'Doing the experiment',
              '**Effective length** = string length + radius of the bob.\n\nTime **20 oscillations** and divide by 20, to cut down reaction-time error.\n\nA **seconds pendulum** has T = ==2 s== (one second each way). On Earth its length is about 1 m.',
            ),
            M(
              'p1m4a',
              'If a pendulum’s length is made 4 times longer, its time period becomes…',
              '2 times',
              [
                ['4 times', 'T ∝ √l, not l. √4 = 2.'],
                ['16 times', 'That’s squaring. T grows with the square root of l.'],
                ['half', 'A longer pendulum swings more slowly, so T increases.'],
              ],
              ['T ∝ √l', 'New T ∝ √(4l) = 2√l', 'So T doubles.'],
            ),
            N(
              'p1m4b',
              'A pendulum makes 20 oscillations in 40 s. Find its time period.',
              2,
              'T = total time ÷ number of oscillations.',
              [
                [0.5, 'That’s oscillations per second (frequency). Divide time by oscillations.'],
                [800, 'Divide, don’t multiply.'],
              ],
              ['T = 40 ÷ 20', '= 2 s'],
              { unit: 's' },
            ),
            T(
              'p1m4c',
              'A heavier bob makes a pendulum swing more slowly.',
              false,
              'T = 2π√(l/g) has no mass in it. A heavier bob of the same length keeps the same time period.',
              ['T = 2π√(l/g)', 'Mass doesn’t appear in the formula.', 'Same length → same T. False.'],
            ),
            N(
              'p1m4d',
              'The string is 98 cm long and the bob’s diameter is 4 cm. Find the effective length.',
              100,
              'Effective length = string + radius of bob.',
              [
                [102, 'Add the radius (2 cm), not the diameter.'],
                [98, 'Measure to the centre of the bob: add its radius.'],
              ],
              ['Radius = 4 ÷ 2 = 2 cm', 'Effective length = 98 + 2', '= 100 cm'],
              { unit: 'cm' },
            ),
          ],
        },
      ],
    },
  ],
}

export const p2: Unit = {
  id: 'p2',
  n: 2,
  title: 'Motion in One Dimension',
  tagline: 'Speed, velocity, acceleration and the three equations.',
  color: '#3a7bff',
  ink: '#ffffff',
  sections: [
    {
      title: 'Motion',
      modules: [
        {
          id: 'p2m1',
          title: 'Distance, displacement, speed, velocity',
          blurb: 'Scalars vs vectors, and average speed done right.',
          steps: [
            L(
              'Scalars and vectors',
              'A **scalar** has size only: distance, speed, mass, time.\nA **vector** has size **and direction**: displacement, velocity, acceleration, force.\n\n**Distance** = total path covered.\n**Displacement** = shortest straight line from start to finish, with direction.',
              { irl: 'Walk 300 m to the café and 300 m back home: distance 600 m, displacement 0.' },
            ),
            L(
              'Speed and velocity',
              '$ speed = distance ÷ time\n$ velocity = displacement ÷ time\n\n**Average speed = total distance ÷ total time** — not the average of the speeds!\n\nTo convert: km/h → m/s, multiply by ==5/18==.',
            ),
            M(
              'p2m1a',
              'Which of these is a vector?',
              'Displacement',
              [
                ['Distance', 'Distance has only size. Its directional partner is displacement.'],
                ['Speed', 'Speed is the scalar version of velocity.'],
                ['Time', 'Time has no direction.'],
              ],
              ['A vector needs a direction.', 'Displacement says how far and which way.', 'So displacement is a vector.'],
            ),
            N(
              'p2m1b',
              'You walk 300 m east and then 300 m west. What is your displacement?',
              0,
              'Displacement is from start to finish in a straight line.',
              [[600, 'That’s the distance. You ended where you started, so displacement is 0.']],
              ['Start and finish are the same point.', 'Straight-line gap between them = 0', 'Displacement = 0 m'],
              { unit: 'm' },
            ),
            N(
              'p2m1c',
              'A bus covers 60 km in 1 h, then another 60 km in 2 h. Find its average speed.',
              40,
              'Total distance ÷ total time.',
              [[45, 'Don’t average the two speeds (60 and 30). Use total distance ÷ total time.']],
              ['Total distance = 120 km', 'Total time = 3 h', 'Average speed = 120 ÷ 3 = 40 km/h'],
              { unit: 'km/h' },
            ),
            N(
              'p2m1d',
              'Convert 72 km/h into m/s.',
              20,
              'Multiply by 5/18.',
              [
                [259.2, 'You multiplied by 3.6. Going from km/h to m/s you divide by 3.6.'],
                [72, 'The number changes with the unit: × 5/18.'],
              ],
              ['72 × 5/18', '= 4 × 5', '= 20 m/s'],
              { unit: 'm/s' },
            ),
          ],
        },
        {
          id: 'p2m2',
          title: 'Acceleration & graphs',
          blurb: 'Slopes and areas tell the whole story.',
          steps: [
            L(
              'Acceleration',
              '$ a = (v − u) ÷ t\n\nu = starting velocity, v = final velocity. Unit: m/s².\nNegative acceleration (slowing down) is called **retardation**.',
            ),
            L(
              'Reading graphs',
              '**Distance–time graph:** slope = speed. A flat line = at rest.\n**Velocity–time graph:** slope = acceleration; ==area under it = distance (displacement)==.\n\nPlay with u, a and t below.',
              { widget: 'motiongraph' },
            ),
            N(
              'p2m2a',
              'A car speeds up from 10 m/s to 30 m/s in 5 s. Find its acceleration.',
              4,
              'a = (v − u) ÷ t.',
              [
                [6, 'Use the change in velocity (30 − 10), not the final velocity.'],
                [8, '(30 + 10) ÷ 5 adds the speeds — subtract instead.'],
              ],
              ['v − u = 30 − 10 = 20 m/s', 'a = 20 ÷ 5', '= 4 m/s²'],
              { unit: 'm/s²' },
            ),
            M(
              'p2m2b',
              'The slope of a velocity–time graph gives…',
              'acceleration',
              [
                ['displacement', 'Displacement is the area under a v–t graph, not its slope.'],
                ['speed', 'Speed is the slope of a distance–time graph.'],
                ['time', 'Time is on the x-axis; slope is change in v ÷ change in t.'],
              ],
              ['Slope = rise ÷ run = Δv ÷ Δt', 'Δv ÷ Δt is acceleration.'],
            ),
            N(
              'p2m2c',
              'A scooter speeds up from rest to 20 m/s in 4 s, then moves steadily at 20 m/s until t = 10 s. How far does it go in total?',
              160,
              'Find the area under the v–t graph: a triangle plus a rectangle.',
              [
                [200, 'That treats the whole 10 s at 20 m/s. The first 4 s is a triangle: ½ × 4 × 20.'],
                [120, 'That’s only the steady part. Add the triangle for the first 4 s.'],
              ],
              ['Triangle (0–4 s): ½ × 4 × 20 = 40 m', 'Rectangle (4–10 s): 6 × 20 = 120 m', 'Total = 160 m'],
              { unit: 'm', figure: 'vtgraph' },
            ),
            T(
              'p2m2d',
              'A horizontal line on a distance–time graph means the body moves at constant speed.',
              false,
              'A flat distance–time line means distance isn’t changing — the body is at rest. Constant speed is a straight sloping line.',
              ['Slope of a d–t graph = speed.', 'Horizontal line → slope 0.', 'Speed 0 → at rest. False.'],
            ),
          ],
        },
        {
          id: 'p2m3',
          title: 'Equations of motion',
          blurb: 'Three equations for uniform acceleration.',
          steps: [
            L(
              'The three equations',
              'For uniform acceleration:\n\n$ v = u + at\n$ s = ut + ½at²\n$ v² = u² + 2as\n\nPick the one with the three things you know and the one you want.',
            ),
            L(
              'Where they come from',
              'On a v–t graph:\n• **slope** = a → gives v = u + at\n• **area** (rectangle ut + triangle ½ × t × at) → gives s = ut + ½at²\n• combine the two to remove t → v² = u² + 2as\n\nFor objects dropped from rest, use a = g ≈ ==10 m/s²== (9.8 m/s²).',
            ),
            N(
              'p2m3a',
              'A body starts from rest with acceleration 2 m/s². Find its velocity after 5 s.',
              10,
              'v = u + at, with u = 0.',
              [[7, 'Multiply a by t: 2 × 5, don’t add.']],
              ['v = u + at', '= 0 + 2 × 5', '= 10 m/s'],
              { unit: 'm/s' },
            ),
            N(
              'p2m3b',
              'Same body (from rest, a = 2 m/s²). How far does it go in 5 s?',
              25,
              's = ut + ½at².',
              [
                [50, 'You forgot the ½ in ½at².'],
                [10, 'That’s the velocity. Use s = ut + ½at² for distance.'],
              ],
              ['s = 0 × 5 + ½ × 2 × 5²', '= ½ × 2 × 25', '= 25 m'],
              { unit: 'm' },
            ),
            N(
              'p2m3c',
              'A car moving at 20 m/s brakes with a retardation of 5 m/s². How far does it travel before stopping?',
              40,
              'Use v² = u² + 2as with v = 0 and a = −5.',
              [
                [80, 'v² = u² + 2as has a 2: 0 = 400 − 10s, so s = 40.'],
                [4, 'That’s the time to stop. The question asks for distance.'],
              ],
              ['0 = 20² + 2(−5)s', '0 = 400 − 10s', 's = 40 m'],
              { unit: 'm' },
            ),
            N(
              'p2m3d',
              'A stone is dropped from rest and falls for 2 s (g = 10 m/s²). How far does it fall?',
              20,
              's = ut + ½gt² with u = 0.',
              [
                [40, 'Remember the ½: ½ × 10 × 2².'],
                [10, 'You used t, not t². It’s ½ × 10 × 4.'],
              ],
              ['s = ½ g t²', '= ½ × 10 × 4', '= 20 m'],
              { unit: 'm' },
            ),
            M(
              'p2m3e',
              'Deriving s = ut + ½at² from a v–t graph uses…',
              'the area under the graph',
              [
                ['the slope of the graph', 'The slope gives v = u + at. Distance comes from area.'],
                ['the y-intercept only', 'The intercept is u, just one part of the formula.'],
                ['the length of the line', 'Length of the line has no physical meaning here.'],
              ],
              ['Area under v–t = distance.', 'Rectangle u × t + triangle ½ × t × at', '= ut + ½at²'],
            ),
          ],
        },
      ],
    },
  ],
}

export const p3: Unit = {
  id: 'p3',
  n: 3,
  title: 'Laws of Motion',
  tagline: 'Inertia, F = ma, action–reaction and gravity.',
  color: '#ff8a3d',
  ink: '#3d1600',
  sections: [
    {
      title: 'Laws of motion',
      modules: [
        {
          id: 'p3m1',
          title: 'Forces & the first law',
          blurb: 'Contact vs non-contact forces, and inertia.',
          steps: [
            L(
              'Pushes and pulls',
              '**Contact forces** need touching: friction, normal reaction, tension, muscular force.\n**Non-contact forces** act across a gap: gravitational, magnetic, electrostatic.\n\nSI unit of force: **newton (N)**. cgs unit: dyne.',
            ),
            L(
              'Newton’s first law: inertia',
              'A body stays at rest, or keeps moving in a straight line at steady speed, **unless a force acts on it**.\n\nThat “laziness to change” is **inertia**. More mass = more inertia.\n• Inertia of rest: you fall back when a bus starts suddenly.\n• Inertia of motion: you lurch forward when it brakes.\n• Inertia of direction: you slide outwards on a sharp turn.',
              { irl: 'Pull a tablecloth fast and the cups stay put — inertia of rest.' },
            ),
            M(
              'p3m1a',
              'Which of these is a non-contact force?',
              'Magnetic force',
              [
                ['Friction', 'Friction needs two surfaces touching.'],
                ['Tension', 'Tension acts through a string you’re attached to — contact.'],
                ['Normal reaction', 'The push from a surface you’re touching — contact.'],
              ],
              ['Non-contact forces act across a gap.', 'A magnet pulls a pin without touching it.', 'So magnetic force is non-contact.'],
            ),
            M(
              'p3m1b',
              'Passengers lurch forward when a bus brakes suddenly. Why?',
              'Inertia of motion',
              [
                ['Inertia of rest', 'That’s when a bus starts suddenly and you fall back.'],
                ['Newton’s third law', 'Third law is about action–reaction pairs; this is your body resisting a change in motion.'],
                ['Gravity pulls them forward', 'Gravity pulls down, not forward.'],
              ],
              ['Your body was moving with the bus.', 'The bus stops; your body tends to keep moving.', 'That’s inertia of motion.'],
            ),
            T(
              'p3m1c',
              'A heavier body has more inertia than a lighter one.',
              true,
              'Mass is the measure of inertia, so more mass means more inertia.',
              ['Inertia = resistance to change in motion.', 'It’s measured by mass.', 'Heavier → more inertia. True.'],
            ),
          ],
        },
        {
          id: 'p3m2',
          title: 'Second law: F = ma',
          blurb: 'Momentum, force, and why mass ≠ weight.',
          steps: [
            L(
              'Momentum and force',
              '**Momentum** p = m × v (kg m/s).\n\nNewton’s second law: force = rate of change of momentum, which for constant mass becomes\n\n$ F = m × a\n\n1 N = the force that gives 1 kg an acceleration of 1 m/s².',
            ),
            L(
              'Mass vs weight',
              '**Mass** (kg) = amount of matter. Same everywhere.\n**Weight** (N) = the pull of gravity on it:\n\n$ W = m × g\n\nOn the Moon g is about 1/6 of Earth’s, so your ==weight== drops to 1/6 but your ==mass== stays the same.',
            ),
            N(
              'p3m2a',
              'What force gives a 5 kg box an acceleration of 4 m/s²?',
              20,
              'F = ma.',
              [
                [1.25, 'Multiply, don’t divide: F = m × a.'],
                [9, 'Multiply 5 × 4, don’t add.'],
              ],
              ['F = m × a', '= 5 × 4', '= 20 N'],
              { unit: 'N' },
            ),
            N(
              'p3m2b',
              'Find the weight of a girl of mass 50 kg (g = 10 m/s²).',
              500,
              'W = mg.',
              [
                [50, 'That’s her mass in kg. Weight is a force: m × g.'],
                [5, 'Multiply by g, don’t divide.'],
              ],
              ['W = m × g', '= 50 × 10', '= 500 N'],
              { unit: 'N' },
            ),
            N(
              'p3m2c',
              'Find the momentum of a 2 kg ball moving at 3 m/s.',
              6,
              'p = mv.',
              [[5, 'Multiply mass and velocity, don’t add.']],
              ['p = m × v', '= 2 × 3', '= 6 kg m/s'],
              { unit: 'kg m/s' },
            ),
            M(
              'p3m2d',
              'If you go to the Moon, your mass…',
              'stays the same',
              [
                ['becomes 1/6', 'Your weight becomes about 1/6. Mass is the amount of matter in you, which doesn’t change.'],
                ['becomes zero', 'Even in space you still have mass.'],
                ['becomes 6 times more', 'Nothing about you increases — and mass doesn’t depend on gravity.'],
              ],
              ['Mass = amount of matter.', 'Going to the Moon doesn’t remove any matter.', 'So mass stays the same; only weight changes.'],
            ),
            N(
              'p3m2e',
              'A 1000 kg car goes from rest to 20 m/s in 10 s. Find the force needed.',
              2000,
              'Find a = (v − u)/t first, then F = ma.',
              [
                [20000, 'Find the acceleration first: 20 ÷ 10 = 2 m/s². Then F = 1000 × 2.'],
                [200, 'a = 2 m/s², and 1000 × 2 = 2000.'],
              ],
              ['a = (20 − 0) ÷ 10 = 2 m/s²', 'F = 1000 × 2', '= 2000 N'],
              { unit: 'N' },
            ),
          ],
        },
        {
          id: 'p3m3',
          title: 'Third law & gravitation',
          blurb: 'Action–reaction pairs and the inverse-square law.',
          steps: [
            L(
              'Action and reaction',
              '**Third law:** to every action there is an equal and opposite reaction.\n\nThe two forces act on ==different bodies==, so they don’t cancel.\n\nExamples: you push the ground back, it pushes you forward (walking). A rocket pushes gas down, the gas pushes it up. A swimmer pushes water back.',
              { irl: 'Dancers push off the floor to jump — the floor pushes them up just as hard.' },
            ),
            L(
              'Universal gravitation',
              'Every two masses attract:\n\n$ F = G m₁m₂ / r²\n\nG = 6.67 × 10⁻¹¹ N m²/kg².\nDouble the distance → force becomes ==¼== (inverse square). Double one mass → force doubles.',
            ),
            M(
              'p3m3a',
              'Action and reaction forces…',
              'act on two different bodies',
              [
                ['act on the same body', 'If they acted on the same body they’d cancel and nothing could ever move.'],
                ['are unequal', 'They are always equal in size.'],
                ['happen one after the other', 'They act at the same instant.'],
              ],
              ['Third law pairs are equal and opposite…', '…and always act on two different bodies.', 'That’s why they don’t cancel out.'],
            ),
            M(
              'p3m3b',
              'If the distance between two masses is doubled, the gravitational force becomes…',
              '¼ of before',
              [
                ['½ of before', 'Gravity follows an inverse square: 1/2² = 1/4.'],
                ['2 times', 'More distance means weaker gravity, not stronger.'],
                ['4 times', 'It’s divided by 4, not multiplied.'],
              ],
              ['F ∝ 1/r²', 'r → 2r gives F ∝ 1/(4r²)', 'So F becomes ¼.'],
            ),
            T(
              'p3m3c',
              'When you walk, the ground pushes you forward.',
              true,
              'Your foot pushes the ground backward; by the third law the ground pushes you forward.',
              ['You push the ground backward (action).', 'Ground pushes you forward (reaction).', 'True.'],
            ),
            N(
              'p3m3d',
              'Both masses are doubled while the distance stays the same. By what factor does the gravitational force change?',
              4,
              'F ∝ m₁ × m₂.',
              [[2, 'Both masses double, so the product becomes 2 × 2 = 4 times.']],
              ['F ∝ m₁m₂', '(2m₁)(2m₂) = 4m₁m₂', 'Force becomes 4 times.'],
            ),
          ],
        },
      ],
    },
  ],
}

export const p4: Unit = {
  id: 'p4',
  n: 4,
  title: 'Fluids',
  tagline: 'Pressure, the atmosphere, and why things float.',
  color: '#2ec4b6',
  ink: '#053a35',
  sections: [
    {
      title: 'Pressure',
      modules: [
        {
          id: 'p4m1',
          title: 'Pressure in liquids',
          blurb: 'p = hρg, and Pascal’s law.',
          steps: [
            L(
              'Pressure grows with depth',
              '$ Pressure = force ÷ area   (pascal, Pa = N/m²)\n\nIn a liquid:\n\n$ p = h ρ g\n\nh = depth, ρ = density. So pressure rises with depth and density, acts equally in all directions, and **doesn’t depend on the shape of the vessel**.',
              { widget: 'pressure' },
            ),
            L(
              'Pascal’s law',
              'Pressure applied to an enclosed liquid is passed on **equally in all directions**.\n\nThat’s how a **hydraulic press** or car brake multiplies force:\n\n$ F₁/A₁ = F₂/A₂\n\nA small push on a small piston → a big force on a big piston.',
              { irl: 'Dams are thicker at the bottom because the water pushes hardest at the deepest part.' },
            ),
            N(
              'p4m1a',
              'Find the pressure due to water at a depth of 10 m (ρ = 1000 kg/m³, g = 10 m/s²).',
              100000,
              'p = hρg.',
              [
                [10000, 'Multiply all three: 10 × 1000 × 10 = 100,000.'],
                [1000, 'Don’t forget to multiply by both h and g.'],
              ],
              ['p = h × ρ × g', '= 10 × 1000 × 10', '= 100,000 Pa'],
              { unit: 'Pa' },
            ),
            M(
              'p4m1b',
              'Why are dam walls thicker at the bottom?',
              'Water pressure increases with depth',
              [
                ['Water is heavier at the bottom', 'Water’s density is about the same throughout; it’s the depth h in p = hρg that grows.'],
                ['To store more water', 'Thickness is about strength, not capacity.'],
                ['Pressure is the same at all depths', 'Pressure grows with depth — that’s exactly the reason.'],
              ],
              ['p = hρg', 'Bigger h → bigger pressure.', 'So the base must withstand the most pressure.'],
            ),
            N(
              'p4m1c',
              'In a hydraulic press, a 10 N force acts on a 1 cm² piston. What force acts on the 100 cm² piston?',
              1000,
              'F₁/A₁ = F₂/A₂.',
              [
                [10, 'The pressure is the same, not the force. The bigger piston gets more force.'],
                [0.1, 'Multiply by the area ratio (100), don’t divide.'],
              ],
              ['Pressure = 10 ÷ 1 = 10 N/cm²', 'F₂ = 10 × 100', '= 1000 N'],
              { unit: 'N' },
            ),
            T(
              'p4m1d',
              'A tall thin glass and a wide bowl, both filled with water to the same height, have the same pressure at the bottom.',
              true,
              'Liquid pressure depends only on depth, density and g — not on the shape or width of the vessel.',
              ['p = hρg', 'Same h, same liquid, same g.', 'Same pressure. True.'],
            ),
          ],
        },
        {
          id: 'p4m2',
          title: 'Atmospheric pressure',
          blurb: 'The weight of the air above you.',
          steps: [
            L(
              'An ocean of air',
              'The air above us presses on everything: about ==1.013 × 10⁵ Pa== at sea level, which holds up a **76 cm** column of mercury.\n\nWe measure it with a **barometer** (mercury or aneroid). It **decreases with height**.',
            ),
            L(
              'You use it every day',
              'Drinking straw: you lower the pressure inside the straw, and the atmosphere **pushes** the drink up.\nSyringe and dropper work the same way.\nAt high altitudes, low outside pressure can cause nosebleeds, and fountain pens leak in planes.',
              { irl: 'A sealed chips packet puffs up on a mountain trip — the air outside presses less.' },
            ),
            M(
              'p4m2a',
              'Drinking through a straw works because…',
              'atmospheric pressure pushes the liquid up',
              [
                ['you suck the liquid up', 'Sucking only lowers the pressure inside the straw. The outside air does the pushing.'],
                ['of capillary action', 'Capillary action is tiny and works without you; a straw needs the pressure difference.'],
                ['gravity pulls it up', 'Gravity pulls things down.'],
              ],
              ['Sucking lowers pressure inside the straw.', 'Outside, the atmosphere presses on the drink’s surface.', 'That pressure difference pushes the drink up.'],
            ),
            M(
              'p4m2b',
              'As you climb a mountain, atmospheric pressure…',
              'decreases',
              [
                ['increases', 'There’s less air above you as you go up, so it presses less.'],
                ['stays the same', 'It changes noticeably with height — that’s how altimeters work.'],
                ['doubles', 'It falls, not rises.'],
              ],
              ['Pressure = weight of air above.', 'Higher up → less air above.', 'So pressure decreases.'],
            ),
            N(
              'p4m2c',
              'Normal atmospheric pressure holds up a mercury column of how many **cm**?',
              76,
              'It’s 760 mm.',
              [[760, 'That’s in mm. In cm it’s 76.']],
              ['Normal pressure = 760 mm of Hg', '= 76 cm of Hg'],
              { unit: 'cm' },
            ),
          ],
        },
      ],
    },
    {
      title: 'Buoyancy',
      modules: [
        {
          id: 'p4m3',
          title: 'Upthrust & Archimedes',
          blurb: 'Why ships float and stones sink.',
          steps: [
            L(
              'Upthrust',
              'A liquid pushes up on anything in it. This **upthrust** (buoyant force) makes things feel lighter in water.\n\n**Archimedes’ principle:** upthrust = ==weight of liquid displaced==.\n\n$ Apparent loss of weight = upthrust',
            ),
            L(
              'Float or sink?',
              'If the body’s density is **less** than the liquid’s, it floats. When floating, **weight = upthrust**, and\n\n$ fraction under the surface = ρ(body) ÷ ρ(liquid)\n\nTry it below.',
              { widget: 'buoyancy' },
            ),
            N(
              'p4m3a',
              'A stone weighs 10 N in air and 7 N in water. Find the upthrust.',
              3,
              'Upthrust = loss of weight.',
              [
                [17, 'Upthrust is the loss of weight: subtract.'],
                [7, 'That’s the apparent weight in water. Upthrust is 10 − 7.'],
              ],
              ['Loss of weight = 10 − 7', '= 3 N', 'Upthrust = 3 N'],
              { unit: 'N' },
            ),
            M(
              'p4m3b',
              'Ice (density 0.9 g/cm³) floats in water (1 g/cm³). What fraction of it is under water?',
              '9/10',
              [
                ['1/10', 'That’s the part above the surface.'],
                ['1/2', 'Fraction under = 0.9 ÷ 1 = 9/10.'],
                ['All of it', 'It floats, so some stays above.'],
              ],
              ['Fraction under = ρ(ice) ÷ ρ(water)', '= 0.9 ÷ 1', '= 9/10'],
            ),
            T(
              'p4m3c',
              'A floating ship’s weight equals the upthrust on it.',
              true,
              'That’s the law of floatation: a floating body displaces liquid equal to its own weight.',
              ['Floating → not sinking or rising.', 'So forces balance: weight down = upthrust up.', 'True.'],
            ),
            M(
              'p4m3d',
              'An egg sinks in tap water but floats in very salty water. Why?',
              'Salt water is denser, so the upthrust is bigger',
              [
                ['The egg gets lighter in salt water', 'The egg’s weight doesn’t change — the liquid does.'],
                ['Salt sticks to the egg', 'Nothing sticks; it’s about the liquid’s density.'],
                ['Salt water has less pressure', 'Denser liquid gives more pressure and more upthrust, not less.'],
              ],
              ['Upthrust = weight of liquid displaced.', 'Same volume of salt water weighs more.', 'Bigger upthrust → the egg floats.'],
            ),
          ],
        },
        {
          id: 'p4m4',
          title: 'Relative density',
          blurb: 'How many times denser than water?',
          steps: [
            L(
              'Comparing with water',
              '$ Relative density = density of substance ÷ density of water\n\nIt has **no unit**. Using Archimedes:\n\n$ RD = weight in air ÷ loss of weight in water\n\nDensity in g/cm³ has the same number as RD; in kg/m³ multiply by 1000.',
              { irl: 'Gold’s RD is about 19.3, so a gold ring weighs 19.3 times as much as the same volume of water.' },
            ),
            N(
              'p4m4a',
              'A solid weighs 12 N in air and 8 N in water. Find its relative density.',
              3,
              'RD = weight in air ÷ loss of weight.',
              [
                [1.5, 'Divide by the loss of weight (4 N), not the weight in water.'],
                [0.33, 'Flip it: weight in air on top.'],
              ],
              ['Loss of weight = 12 − 8 = 4 N', 'RD = 12 ÷ 4', '= 3'],
              { tol: 0.01 },
            ),
            N(
              'p4m4b',
              'The relative density of iron is 7.8. Find its density in kg/m³.',
              7800,
              'Water’s density is 1000 kg/m³.',
              [[7.8, 'That’s the density in g/cm³. In kg/m³ multiply by 1000.']],
              ['Density = RD × density of water', '= 7.8 × 1000', '= 7800 kg/m³'],
              { unit: 'kg/m³' },
            ),
            T(
              'p4m4c',
              'Relative density is measured in kg/m³.',
              false,
              'It’s a ratio of two densities, so the units cancel — RD has no unit.',
              ['RD = density ÷ density', 'kg/m³ ÷ kg/m³ cancels.', 'No unit. False.'],
            ),
          ],
        },
      ],
    },
  ],
}
