/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-pov',                     // = folder name; lowercase letters, digits and hyphens only
  code: 'MPC-POV',
  name: 'Počítačové vidění',
  description: 'Od světla a optiky přes snímače po segmentaci, měření, 3D, klasifikaci a pohyb. Laboratorní úlohy jako praktické příklady.',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'cvičení 40 b, písemná 49 b (90 min, bez pomůcek), nepovinná ústní 11 b',
    note: 'Ke složení je potřeba aspoň 25 b z písemné části.'
  },
  // the highlighted set of this subject = laboratory topics (no official penzum; engine default name would be "Penzum")
  required: { name: 'Laboratoře', tag: 'laboratoř', dotTitle: 'téma z laboratoří' },
  group: 'vision',
  tags: ['magisterské studium'],
  // MPC-POV accents: teal + violet (optics); neutral tones are the shared defaults.
  colors: {
    acc:  ['#0a7f8c', '#36c3d1'],   // subject teal
    acc2: ['#5b3fc4', '#a18cf0'],   // violet
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
