import type { Unit } from '../lib/types'
import { L, M, N, T } from './h'

export const p5: Unit = {
  id: 'p5',
  n: 5,
  title: 'Heat & Energy',
  tagline: 'Temperature, water’s weird 4 °C trick, and global warming.',
  color: '#ff5c5c',
  ink: '#ffffff',
  sections: [
    {
      title: 'Heat and energy',
      modules: [
        {
          id: 'p5m1',
          title: 'Heat vs temperature',
          blurb: 'Energy in transit vs degree of hotness.',
          steps: [
            L(
              'Not the same thing',
              '**Heat** is energy that flows because of a temperature difference. SI unit: **joule (J)** (also calorie).\n**Temperature** is how hot something is. It decides **which way heat flows**: always from higher to lower temperature.\n\n$ T (K) = t (°C) + 273',
              { irl: 'A bathtub of warm water holds more heat than a cup of boiling tea, but the tea has the higher temperature.' },
            ),
            M(
              'p5m1a',
              'Heat always flows from…',
              'a higher temperature to a lower temperature',
              [
                ['a body with more heat to one with less heat', 'Bodies don’t “store heat”. Temperature decides the direction: a hot cup can warm a cold bathtub.'],
                ['a bigger body to a smaller body', 'Size doesn’t decide it; temperature does.'],
                ['a lower temperature to a higher temperature', 'That’s backwards — heat flows from hot to cold on its own.'],
              ],
              ['Heat flows because of a temperature difference.', 'It goes from hotter to colder until they’re equal.'],
            ),
            N(
              'p5m1b',
              'Convert 27 °C into kelvin.',
              300,
              'Add 273.',
              [[246, 'To go from °C to K, add 273 — don’t subtract.']],
              ['T = t + 273', '= 27 + 273', '= 300 K'],
              { unit: 'K' },
            ),
            M(
              'p5m1c',
              'What is the SI unit of heat?',
              'joule',
              [
                ['kelvin', 'Kelvin is the SI unit of temperature, not heat.'],
                ['calorie', 'The calorie is a common heat unit, but not the SI unit.'],
                ['°C', 'Degrees Celsius measure temperature.'],
              ],
              ['Heat is a form of energy.', 'The SI unit of energy is the joule.'],
            ),
          ],
        },
        {
          id: 'p5m2',
          title: 'Anomalous expansion of water',
          blurb: 'Why lakes freeze from the top and fish survive winter.',
          steps: [
            L(
              'Water breaks the rule',
              'Most things shrink when cooled. Water does too — until **4 °C**. From **4 °C down to 0 °C it expands**.\n\nSo water is ==densest at 4 °C== and ice (less dense) floats.',
            ),
            L(
              'Hope’s experiment',
              'A tall jar of water has a freezing mixture (ice + salt) around its middle, with thermometers at the top and bottom.\n\nThe **lower thermometer** falls to **4 °C** and stays there (dense 4 °C water sinks).\nThe **upper thermometer** then falls to **0 °C** (cooler, lighter water rises).\n\nConsequences: lakes freeze from the top, water at the bottom stays at 4 °C so fish survive, and water pipes can burst in winter.',
            ),
            N(
              'p5m2a',
              'At what temperature is water densest?',
              4,
              'It’s just above freezing.',
              [
                [0, 'At 0 °C water is less dense — that’s why ice floats.'],
                [100, 'Hot water is less dense, not more.'],
              ],
              ['Water contracts as it cools until 4 °C.', 'Below 4 °C it expands.', 'Maximum density at 4 °C.'],
              { unit: '°C' },
            ),
            M(
              'p5m2b',
              'A lake’s surface is frozen. What is the temperature of the water at the bottom?',
              '4 °C',
              [
                ['0 °C', 'The top is 0 °C (ice). The densest water, at 4 °C, sinks to the bottom.'],
                ['−4 °C', 'Liquid water at the bottom can’t be below 0 °C.'],
                ['The same as the air', 'The ice layer insulates the water below from the cold air.'],
              ],
              ['Water at 4 °C is densest.', 'Densest water sinks to the bottom.', 'So the bottom stays at about 4 °C.'],
            ),
            T(
              'p5m2c',
              'Water expands when it is cooled from 4 °C to 0 °C.',
              true,
              'That’s exactly the anomalous expansion: below 4 °C, cooling makes water expand.',
              ['Normal substances contract on cooling.', 'Water does too, but only down to 4 °C.', 'From 4 °C to 0 °C it expands. True.'],
            ),
            M(
              'p5m2d',
              'In Hope’s experiment, which thermometer first settles at 4 °C?',
              'The lower one',
              [
                ['The upper one', 'The upper one ends at 0 °C. Dense 4 °C water sinks to the bottom first.'],
                ['Both at the same time', 'They behave differently — that’s the whole point of the experiment.'],
                ['Neither', 'The lower one settles at 4 °C.'],
              ],
              ['Water cooled to 4 °C is densest and sinks.', 'It collects at the bottom → lower thermometer reads 4 °C.', 'Colder (lighter) water rises → upper thermometer drops to 0 °C.'],
            ),
          ],
        },
        {
          id: 'p5m3',
          title: 'Energy sources & global warming',
          blurb: 'Renewables, food chains and the greenhouse effect.',
          steps: [
            L(
              'Energy flow & sources',
              'Energy flows **one way** in nature: Sun → plants (producers) → herbivores → carnivores. Only about ==10%== passes to each next level.\n\n**Renewable** sources refill naturally: solar, wind, hydro, tidal, geothermal, biomass.\n**Non-renewable** ones run out: coal, petroleum, natural gas, nuclear fuel.',
            ),
            L(
              'Greenhouse effect',
              'Sunlight warms the Earth; the Earth gives off **infrared** heat. Gases like **CO₂, methane and water vapour** trap some of it — the **greenhouse effect**. Without it Earth would be about −18 °C.\n\nBurning fuels adds more of these gases, so too much heat is trapped: **global warming** → melting glaciers, rising seas, extreme weather.',
            ),
            M(
              'p5m3a',
              'Which of these is a renewable energy source?',
              'Solar energy',
              [
                ['Coal', 'Coal took millions of years to form and will run out.'],
                ['Petroleum', 'Petroleum is a fossil fuel — non-renewable.'],
                ['Natural gas', 'Natural gas is also a fossil fuel.'],
              ],
              ['Renewable = naturally replenished.', 'The Sun shines every day.', 'Solar energy is renewable.'],
            ),
            M(
              'p5m3b',
              'Greenhouse gases mainly trap…',
              'infrared radiation',
              [
                ['ultraviolet radiation', 'UV is mostly blocked by the ozone layer. Greenhouse gases trap the infrared heat given off by Earth.'],
                ['visible light', 'Visible sunlight mostly passes through to warm the ground.'],
                ['X-rays', 'X-rays aren’t involved in the greenhouse effect.'],
              ],
              ['Sunlight warms the surface.', 'The warm surface gives off infrared.', 'CO₂ and other gases absorb that infrared.'],
            ),
            T(
              'p5m3c',
              'The greenhouse effect is harmful and should be removed completely.',
              false,
              'Without any greenhouse effect Earth would be about −18 °C. The problem is the extra, human-made warming.',
              ['Natural greenhouse effect keeps Earth livable.', 'Too much (from burning fuels) causes global warming.', 'So removing it completely would be bad. False.'],
            ),
            N(
              'p5m3d',
              'Plants trap 10,000 J of energy. Using the 10% law, how much reaches the secondary consumers?',
              100,
              'Take 10% at each step: plants → primary consumers → secondary consumers.',
              [[1000, 'That reaches the primary consumers. Take 10% once more for the secondary consumers.']],
              ['Primary consumers: 10% of 10,000 = 1000 J', 'Secondary consumers: 10% of 1000 = 100 J'],
              { unit: 'J' },
            ),
          ],
        },
      ],
    },
  ],
}

export const p6: Unit = {
  id: 'p6',
  n: 6,
  title: 'Light',
  tagline: 'Reflection, plane mirrors and spherical mirrors.',
  color: '#ffd93d',
  ink: '#3d2a00',
  sections: [
    {
      title: 'Reflection',
      modules: [
        {
          id: 'p6m1',
          title: 'Reflection & plane mirrors',
          blurb: 'Laws of reflection and multiple images.',
          steps: [
            L(
              'Laws of reflection',
              '1. **Angle of incidence = angle of reflection** (both measured from the ==normal==, not the mirror).\n2. The incident ray, reflected ray and normal lie in the same plane.',
            ),
            L(
              'Plane mirror images',
              'A plane mirror makes an image that is **virtual, erect, same size, laterally inverted**, and as far behind the mirror as the object is in front.\n\nTwo mirrors at angle θ make\n\n$ n = 360°/θ − 1 images\n\nAt 90° that’s **3**. Parallel mirrors give **infinitely many**.',
              { irl: 'Changing-room mirrors set at angles show you several copies of your outfit at once.' },
            ),
            N(
              'p6m1a',
              'A ray hits a plane mirror with an angle of incidence of 35°. Find the angle of reflection.',
              35,
              'The two angles are equal.',
              [[55, '55° is the angle with the mirror surface. Both angles are measured from the normal.']],
              ['∠i = ∠r', '∠r = 35°'],
              { unit: 'degrees' },
            ),
            N(
              'p6m1b',
              'How many images are formed by two plane mirrors placed at 90° to each other?',
              3,
              'n = 360/θ − 1.',
              [[4, 'Subtract 1: 360/90 − 1 = 3.']],
              ['n = 360 ÷ 90 − 1', '= 4 − 1', '= 3'],
            ),
            M(
              'p6m1c',
              'Two plane mirrors face each other, parallel. How many images do you see of an object between them?',
              'Infinitely many',
              [
                ['2', 'Each image reflects again in the other mirror, so it keeps going.'],
                ['1', 'Two facing mirrors keep reflecting each other’s images.'],
                ['0', 'There are images — endlessly many.'],
              ],
              ['θ = 0° for parallel mirrors.', '360/0 → no limit.', 'Infinitely many images (getting fainter).'],
            ),
            N(
              'p6m1d',
              'You stand 2 m in front of a plane mirror. How far are you from your image?',
              4,
              'The image is as far behind the mirror as you are in front.',
              [[2, 'That’s the distance to the mirror. Your image is another 2 m behind it.']],
              ['You → mirror = 2 m', 'Mirror → image = 2 m', 'You → image = 4 m'],
              { unit: 'm' },
            ),
          ],
        },
        {
          id: 'p6m2',
          title: 'Spherical mirrors',
          blurb: 'Concave and convex mirrors and their images.',
          steps: [
            L(
              'Parts of a curved mirror',
              '**Concave** mirror: curves inward (like the inside of a spoon). **Convex**: bulges outward.\n\nP = pole, C = centre of curvature, F = focus.\n\n$ R = 2f  (focal length is half the radius)',
            ),
            L(
              'Where does the image form?',
              'Pick an object position and watch the rays.\n\nConcave: beyond F → **real, inverted**; between F and P → **virtual, erect, magnified**.\nConvex: always **virtual, erect, diminished**.',
              { widget: 'mirror' },
            ),
            L(
              'Uses',
              '**Concave:** shaving and make-up mirrors (magnified face), dentist’s mirror, torch and headlight reflectors, solar cookers.\n**Convex:** rear-view mirrors and shop security mirrors — a ==wide field of view== with upright images.',
            ),
            M(
              'p6m2a',
              'An object is placed between F and P of a concave mirror. The image is…',
              'virtual, erect and magnified',
              [
                ['real, inverted and magnified', 'That happens when the object is between C and F.'],
                ['real, inverted and diminished', 'That’s for an object beyond C.'],
                ['virtual, erect and diminished', 'That’s what a convex mirror always gives.'],
              ],
              ['Object inside the focus of a concave mirror.', 'Reflected rays spread out; they only meet behind the mirror.', 'Virtual, erect, magnified — like a make-up mirror.'],
            ),
            M(
              'p6m2b',
              'Which mirror is used as a rear-view mirror in vehicles?',
              'Convex',
              [
                ['Concave', 'Concave mirrors give inverted images for distant objects and a narrow view.'],
                ['Plane', 'A plane mirror shows a much smaller area behind you.'],
                ['Any curved mirror', 'Only convex gives upright images over a wide field.'],
              ],
              ['Drivers need a wide view behind.', 'Convex mirrors always give erect, diminished images.', 'So they fit more into the mirror.'],
            ),
            N(
              'p6m2c',
              'A concave mirror has a radius of curvature of 30 cm. Find its focal length.',
              15,
              'f = R ÷ 2.',
              [[60, 'f is half of R, not double.']],
              ['f = R/2', '= 30/2', '= 15 cm'],
              { unit: 'cm' },
            ),
            M(
              'p6m2d',
              'An object is placed at C of a concave mirror. Where is the image?',
              'At C — real, inverted, same size',
              [
                ['At F — real and tiny', 'That’s when the object is very far away (at infinity).'],
                ['Behind the mirror', 'Images form behind a concave mirror only when the object is between F and P.'],
                ['At infinity', 'That’s when the object is at F.'],
              ],
              ['Object at C (distance 2f).', 'Rays retrace to meet at C again.', 'Image at C: real, inverted, same size.'],
            ),
          ],
        },
      ],
    },
  ],
}

export const p7: Unit = {
  id: 'p7',
  n: 7,
  title: 'Sound',
  tagline: 'Vibrations, echoes, bats and ultrasound.',
  color: '#b49cff',
  ink: '#22104a',
  sections: [
    {
      title: 'Sound',
      modules: [
        {
          id: 'p7m1',
          title: 'Nature of sound',
          blurb: 'Vibrations that need a medium.',
          steps: [
            L(
              'Sound needs something to travel through',
              'Sound is made by **vibrations** and travels as a **mechanical (longitudinal) wave** — particles push on their neighbours.\n\nSo it needs a **medium**. Bell-jar experiment: pump out the air and the ringing bell goes silent.\n\nSpeed: ==solids > liquids > gases==. Air ≈ 340 m/s, water ≈ 1500 m/s, steel ≈ 5000 m/s.',
              { irl: 'At a concert, people at the back see the drummer hit a beat a moment before they hear it.' },
            ),
            L(
              'Sound vs light',
              'Light is far faster: 3 × 10⁸ m/s. That’s why you see lightning before you hear thunder.\n\n$ distance = speed of sound × time gap\n$ v = f × λ   (speed = frequency × wavelength)',
            ),
            M(
              'p7m1a',
              'Sound cannot travel through…',
              'a vacuum',
              [
                ['steel', 'Sound travels very fast through solids like steel.'],
                ['water', 'Whales and dolphins communicate with sound through water.'],
                ['air', 'Air is how sound normally reaches your ears.'],
              ],
              ['Sound is a mechanical wave.', 'It needs particles to pass vibrations along.', 'A vacuum has no particles → no sound.'],
            ),
            N(
              'p7m1b',
              'Thunder is heard 3 s after the lightning. How far away is the storm? (speed of sound = 340 m/s)',
              1020,
              'distance = speed × time.',
              [[340, 'Multiply by the 3 s gap.']],
              ['d = 340 × 3', '= 1020 m'],
              { unit: 'm' },
            ),
            N(
              'p7m1c',
              'A sound wave has speed 340 m/s and frequency 170 Hz. Find its wavelength.',
              2,
              'λ = v ÷ f.',
              [
                [57800, 'Divide speed by frequency, don’t multiply.'],
                [0.5, 'Flip it: λ = v/f = 340/170.'],
              ],
              ['λ = v / f', '= 340 / 170', '= 2 m'],
              { unit: 'm' },
            ),
            M(
              'p7m1d',
              'In which medium does sound travel fastest?',
              'Steel',
              [
                ['Water', 'Liquids are faster than gases but slower than solids.'],
                ['Air', 'Gases are the slowest of the three.'],
                ['Vacuum', 'Sound can’t travel in a vacuum at all.'],
              ],
              ['Speed: solids > liquids > gases.', 'Steel is a solid.', 'Fastest in steel.'],
            ),
          ],
        },
        {
          id: 'p7m2',
          title: 'Infrasonic, audible, ultrasonic',
          blurb: 'Frequencies we can and can’t hear.',
          steps: [
            L(
              'Three bands',
              '**Infrasonic:** below 20 Hz — earthquakes, elephants, whales.\n**Audible:** 20 Hz to 20 kHz — what humans hear.\n**Ultrasonic:** above 20 kHz — bats, dolphins.\n\nSlide through the frequencies:',
              { widget: 'soundband' },
            ),
            L(
              'Uses of ultrasound',
              '**SONAR** sends ultrasound down from ships and times the echo:\n\n$ depth = (speed × time) ÷ 2\n\n(Divide by 2 because the sound goes down **and** back up.)\n\nAlso: ultrasound scans in hospitals, cleaning jewellery and tiny parts, and bats finding their way in the dark.',
            ),
            M(
              'p7m2a',
              'A sound of 50 kHz is…',
              'ultrasonic',
              [
                ['audible', 'Humans hear only up to 20 kHz.'],
                ['infrasonic', 'Infrasonic is below 20 Hz — 50 kHz is far above that.'],
                ['impossible', 'Ultrasound well above 50 kHz is used all the time in medicine.'],
              ],
              ['50 kHz = 50,000 Hz', 'That’s above 20,000 Hz.', 'So it’s ultrasonic.'],
            ),
            N(
              'p7m2b',
              'A ship’s SONAR echo returns after 2 s. Sound travels at 1500 m/s in sea water. How deep is the sea?',
              1500,
              'Depth = speed × time ÷ 2.',
              [[3000, 'That’s the round trip. Divide by 2 for the depth.']],
              ['Total path = 1500 × 2 = 3000 m', 'Down and back, so depth = 3000 ÷ 2', '= 1500 m'],
              { unit: 'm' },
            ),
            M(
              'p7m2c',
              'Bats find their way in the dark using…',
              'ultrasonic echoes',
              [
                ['infrasonic waves', 'Infrasound is low-pitched and used by elephants and whales, not bats.'],
                ['light', 'Bats hunt in the dark — they use sound, not sight.'],
                ['the Earth’s magnetism', 'Bats navigate by echolocation with ultrasound.'],
              ],
              ['Bats send out very high-pitched squeaks.', 'The echoes bounce back from obstacles and insects.', 'That’s ultrasonic echolocation.'],
            ),
            T(
              'p7m2d',
              'Humans can hear a sound of 10 Hz.',
              false,
              '10 Hz is below 20 Hz, so it’s infrasonic — too low for human ears.',
              ['Human range: 20 Hz to 20 kHz.', '10 Hz is below 20 Hz.', 'We can’t hear it. False.'],
            ),
          ],
        },
      ],
    },
  ],
}

export const p8: Unit = {
  id: 'p8',
  n: 8,
  title: 'Electricity & Magnetism',
  tagline: 'Current, voltage, magnets and electromagnets.',
  color: '#8a5cff',
  ink: '#ffffff',
  sections: [
    {
      title: 'Electricity and magnetism',
      modules: [
        {
          id: 'p8m1',
          title: 'Current & potential difference',
          blurb: 'Charge on the move, and what pushes it.',
          steps: [
            L(
              'Current',
              'Electric **current** is the rate of flow of charge:\n\n$ I = Q ÷ t\n\nUnit: **ampere (A)** = 1 coulomb per second.\n\nIn a wire, **electrons** flow from the **negative** terminal to the **positive**. **Conventional current** is shown the other way, from + to −.',
            ),
            L(
              'Potential difference & circuits',
              '**Potential difference** = work done to move a unit charge between two points:\n\n$ V = W ÷ Q   (volt = joule per coulomb)\n\nA **closed circuit** has a complete path, so current flows. An **open circuit** has a gap, so no current flows.\n**Conductors** (copper, aluminium, graphite) let current through; **insulators** (rubber, plastic, glass) don’t.',
              { irl: 'Fairy lights only glow when the switch closes the loop. Open the switch and the whole string goes dark.' },
            ),
            N(
              'p8m1a',
              '10 C of charge flows through a bulb in 5 s. Find the current.',
              2,
              'I = Q ÷ t.',
              [
                [50, 'Divide charge by time, don’t multiply.'],
                [0.5, 'Flip it: I = Q/t = 10/5.'],
              ],
              ['I = Q / t', '= 10 / 5', '= 2 A'],
              { unit: 'A' },
            ),
            M(
              'p8m1b',
              'In a wire connected to a cell, electrons flow…',
              'from the negative terminal to the positive terminal',
              [
                ['from the positive terminal to the negative terminal', 'That’s the direction of conventional current. Electrons, being negative, go the other way.'],
                ['both ways equally', 'There’s a steady drift in one direction.'],
                ['only inside the cell', 'They flow around the whole external circuit.'],
              ],
              ['Electrons are negatively charged.', 'They’re pushed away from − and pulled towards +.', 'So outside the cell they flow from − to +.'],
            ),
            M(
              'p8m1c',
              'Which of these is an insulator?',
              'Rubber',
              [
                ['Copper', 'Copper is one of the best conductors — that’s why wires use it.'],
                ['Aluminium', 'Aluminium conducts well; it’s used in power lines.'],
                ['Graphite', 'Graphite is a non-metal that does conduct electricity (pencil-lead circuits work).'],
              ],
              ['Insulators don’t let current pass.', 'Rubber has no free electrons.', 'So rubber is an insulator.'],
            ),
            T(
              'p8m1d',
              'In an open circuit, the bulb glows dimly.',
              false,
              'An open circuit has a gap, so no current flows at all and the bulb doesn’t glow.',
              ['Current needs a complete loop.', 'Open circuit → break in the loop.', 'No current → bulb is off. False.'],
            ),
            N(
              'p8m1e',
              '12 J of work moves 3 C of charge between two points. Find the potential difference.',
              4,
              'V = W ÷ Q.',
              [[36, 'Divide work by charge, don’t multiply.']],
              ['V = W / Q', '= 12 / 3', '= 4 V'],
              { unit: 'V' },
            ),
          ],
        },
        {
          id: 'p8m2',
          title: 'Magnetism & electromagnets',
          blurb: 'Induced magnetism, Earth’s field and electromagnets.',
          steps: [
            L(
              'Induced magnetism',
              'Bring a magnet near an iron nail and the nail **becomes a magnet** too. The end nearest the magnet gets the ==opposite pole==, so they attract.\n\n**Soft iron** magnetises and demagnetises easily → used for temporary magnets. **Steel** keeps its magnetism → permanent magnets.',
            ),
            L(
              'Earth’s magnetic field & neutral points',
              'The Earth acts like a giant bar magnet. Its **geographic North** is near its **magnetic south pole** — that’s why a compass’s N end points north.\n\n**Neutral points** are where a magnet’s field and the Earth’s field cancel, so a compass needle rests in any direction.\n• Magnet with its N pole pointing **north** → neutral points on the **equatorial** line.\n• Magnet with its N pole pointing **south** → neutral points on the **axial** line.',
            ),
            L(
              'Electromagnets',
              'A coil of wire around a **soft iron** core becomes a magnet only while current flows.\n\nMake it stronger: **more current**, **more turns**, a soft iron core.\nUses: electric bells, cranes lifting scrap iron, MRI machines, relays, speakers.',
              { irl: 'Many speakers and earphones use an electromagnet to push the cone in and out — that’s the music you hear.' },
            ),
            M(
              'p8m2a',
              'The N pole of a magnet is brought near an iron nail. The end of the nail nearest the magnet becomes…',
              'a south pole',
              [
                ['a north pole', 'Then they’d repel. Induced magnetism gives the near end the opposite pole, so they attract.'],
                ['no pole at all', 'The nail does get magnetised — that’s induced magnetism.'],
                ['both poles', 'Each end gets one pole; the near end is S.'],
              ],
              ['Induced magnetism gives the near end the opposite pole.', 'Opposite of N is S.', 'S attracts N, so the nail is pulled in.'],
            ),
            M(
              'p8m2b',
              'Why is the core of an electromagnet made of soft iron?',
              'It loses its magnetism as soon as the current stops',
              [
                ['It keeps its magnetism for a long time', 'That’s steel, used for permanent magnets. An electromagnet must switch off.'],
                ['It doesn’t conduct electricity', 'Iron does conduct; the core isn’t chosen for that.'],
                ['It is the cheapest metal', 'It’s chosen for how easily it magnetises and demagnetises.'],
              ],
              ['An electromagnet should switch on and off.', 'Soft iron magnetises easily and loses it quickly.', 'Perfect for a temporary magnet.'],
            ),
            M(
              'p8m2c',
              'A bar magnet is placed with its N pole pointing geographic north. Where are the neutral points?',
              'On its equatorial line',
              [
                ['On its axial line', 'That happens when the N pole points south.'],
                ['At its poles', 'The magnet’s own field is strongest near the poles, so it can’t cancel there.'],
                ['There are none', 'There are two, where the magnet’s field cancels the Earth’s.'],
              ],
              ['On the equatorial line, the magnet’s field points from its N end to its S end, i.e. southwards here.', 'Earth’s horizontal field points north.', 'They cancel there → neutral points on the equatorial line.'],
            ),
            T(
              'p8m2d',
              'The Earth’s geographic North Pole is near its magnetic south pole.',
              true,
              'A compass’s N pole is attracted north, and opposite poles attract — so magnetic south is up north.',
              ['A compass N pole points north.', 'Opposites attract.', 'So the magnetic pole up north is a south pole. True.'],
            ),
            M(
              'p8m2e',
              'How can you make an electromagnet stronger?',
              'Increase the current',
              [
                ['Use fewer turns of wire', 'More turns make it stronger, not fewer.'],
                ['Replace the iron core with plastic', 'An iron core concentrates the field; plastic makes it much weaker.'],
                ['Switch the current off', 'With no current an electromagnet isn’t a magnet at all.'],
              ],
              ['Strength grows with current and number of turns.', 'A soft iron core boosts it too.', 'So increase the current.'],
            ),
          ],
        },
      ],
    },
  ],
}
