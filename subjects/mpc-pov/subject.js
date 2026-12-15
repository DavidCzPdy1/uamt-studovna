/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-pov',                     // = folder name; lowercase letters, digits and hyphens only
  code: 'MPC-POV',
  name: 'Počítačové vidění',
  description: 'Pořizování a digitální zpracování obrazových dat: technické vybavení (optika, elektronika, kamery) a algoritmy a metody zpracování obrazu.',
  exam: {
    scope: 'summary',                // 'required' | 'topics' | 'summary'
    format: 'cvičení 40 b, písemná 49 b (90 min, bez pomůcek), nepovinná ústní 11 b',
    note: 'Ke zkoušce je potřeba zápočet (všechna cvičení, aspoň 50 % bodů); ke složení aspoň 50 % bodů z písemné části.'
  },
  tags: ['magisterské studium', 'počítačové vidění'],
  // MPC-POV accents: teal + violet (optics); neutral tones are the shared defaults.
  colors: {
    acc:  ['#0a7f8c', '#36c3d1'],   // subject teal
    acc2: ['#5b3fc4', '#a18cf0'],   // violet
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
