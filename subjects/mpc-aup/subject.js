/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-aup',                     // = folder name; lowercase letters, digits and hyphens only
  code: 'MPC-AUP',
  name: 'Automatizace procesů',
  description: 'Pyramida řízení, P&ID a elektrická schémata, dávkové řízení ISA-88, MES a ISA-95, BI a OEE, PLM, databáze.',
  exam: {
    scope: 'required',               // 'required' | 'topics' | 'summary'
    format: 'písemná, max. 70 b, minimum 35 b',
    note: 'Neznalost penza = 0 bodů.'
  },
  group: 'industrial-automation',
  tags: ['magisterské studium'],
  // MPC-AUP accents (the guide's original look); neutral tones are the shared defaults.
  colors: {
    acc:  ['#e3120b', '#ff5a4f'],   // subject red
    acc2: ['#2e6f8e', '#7fb6d1'],   // steel blue
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
