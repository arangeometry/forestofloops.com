export const site = {
  url: 'https://forestofloops.com',
  name: 'Forest of Loops',
  author: 'Arannya Bhattacherjee',
  description:
    'Arannya Bhattacherjee is a second-year PhD student in mathematics at New Mexico State University, working on chromatic and equivariant homotopy theory.',
  email: 'arannya5@nmsu.edu',
  linkedin: 'https://www.linkedin.com/in/arannya-geometry',
  github: 'https://github.com/arangeometry',
  googleSite: 'https://sites.google.com/view/forestofloops',
  cv: '/arannya-bhattacherjee-cv.pdf',
}

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/research', label: 'Research' },
  { href: '/resources', label: 'Resources' },
  { href: '/curriculum-vitae', label: 'CV' },
  { href: '/teaching', label: 'Teaching' },
  { href: '/explore', label: 'Explore' },
]

export const teaching = [
  { term: 'Fall 2025', items: ['Grader for Calculus III, Instructor: Dr. Prasit Bhattacharya'] },
  {
    term: 'Spring 2026',
    items: [
      'Grader for MATH 2530G (Calculus III), Instructor: Dr. Ernest Barrany',
      'Math Lab Assistant, Tutorial Session, Course: MATH 1250G (Trig and Pre Calc.)',
    ],
  },
  {
    term: 'Summer 2026',
    items: [
      'Math Lab Assistant, Course: MATH 1250G (Trig and Pre Calc.)',
      'Math Lab Assistant, Course: MATH 1430G (Appl. of Calc.)',
      'Tutor for MATH 1250G (Trig and Pre Calc.), MATH 1430G (Appl. of Calc.)',
    ],
  },
  {
    term: 'Fall 2026',
    items: [
      'Grader for MATH 1430G (Appl. of Calc.), Instructor: Dr. Brady Rocks',
      'Tutor for Math Lab, Course: MATH 1250G (Trig and Pre Calc.)',
      'Grader for MATH 1220G (College Algebra), Instructor: Dr. Brady Rocks',
    ],
  },
]

// Explore section
export const pieces = [
  { href: '/explore/chromatic', art: 'chromatic', tag: 'Chromatic', title: 'Homotopy through a prism', body: 'Split stable homotopy by height and watch each layer beat in its own rhythm.' },
  { href: '/explore/symmetry', art: 'symmetry', tag: 'Equivariant', title: 'A sphere with a symmetry', body: 'Flip a sphere three ways, and see why two fixed points refuse to meet.' },
  { href: '/explore/hopf', art: 'hopf', tag: 'Equivariant', title: 'The Hopf map', body: 'A sphere made of linked loops, with multiplication by 2 hiding inside it.' },
  { href: '/explore/forest', art: 'forest', tag: 'Topology', title: 'Plant a loop', body: 'Grow a forest, read off its fundamental group, then give it a symmetry of order two.' },
  { href: '/explore/stems', art: 'stems', tag: 'Stable homotopy', title: 'The stable stems', body: 'The first fifteen stable homotopy groups of spheres, drawn as a skyline.' },
  { href: '/explore/blowing-up', art: 'blowup', tag: 'Algebraic geometry', title: 'Blowing up a point', body: 'Take a curve that crosses itself and pull the crossing apart.' },
]

export const layers = [
  {
    title: 'Commutative algebra',
    body: 'Rings, modules and localization. It describes what a space looks like near a point using only algebra.',
    tags: ['Modules', 'Homological algebra'],
  },
  {
    title: 'Algebraic geometry',
    body: 'Schemes and sheaves put that algebra back together into shapes. My master’s thesis, on blowing up, belongs to this layer.',
    tags: ['Schemes', 'Blowing up'],
  },
  {
    title: 'Algebraic topology',
    body: 'Cohomology turns a shape into a ring you can compute with, as in my notes on real and complex projective space.',
    tags: ['Cohomology rings', 'Poincaré duality'],
  },
  {
    title: 'Homotopy theory',
    body: 'What survives when shapes may bend and stretch freely. My research is here, in its chromatic and equivariant parts.',
    tags: ['Chromatic', 'Equivariant'],
  },
]

export const questions = [
  {
    q: 'Who is Arannya Bhattacherjee?',
    a: 'Arannya Bhattacherjee is a second-year PhD student in mathematics at New Mexico State University, advised by Prasit Bhattacharya, working on chromatic and equivariant homotopy theory.',
  },
  {
    q: 'What is the new preprint about?',
    a: 'It studies the stable homotopy groups of spheres with a symmetry of order two. It works out exactly which part of them mod 2 homology can see, and finds new infinite families that it cannot. The preprint is arXiv:2611.16462, with Mason Adams, Prasit Bhattacharya and Alex Waugh.',
  },
  {
    q: 'Why “Forest of Loops”?',
    a: 'Aranya means forest, and loops are where algebraic topology begins: you learn about a space by asking which loops in it can be pulled tight.',
  },
  {
    q: 'What is chromatic homotopy theory?',
    a: 'The name borrows from light through a prism. Stable homotopy separates into layers, each with its own kind of periodic pattern, and chromatic homotopy theory studies them one layer at a time.',
  },
  {
    q: 'What is equivariant homotopy theory?',
    a: 'It is homotopy theory that keeps track of a symmetry. Instead of a bare space you study a space together with a group acting on it, and only allow maps that respect the action. C₂, the group with two elements, is the smallest interesting case.',
  },
]
