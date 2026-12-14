/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'mpc-aup',                     // = folder name; lowercase letters, digits and hyphens only
  code: 'MPC-AUP',
  name: 'Automatizace průmyslu',
  description: 'Pyramida řízení, P&ID a elektrická schémata, dávkové řízení ISA-88, MES a ISA-95, BI a OEE, PLM, databáze.',
  exam: {
    scope: 'required',               // 'required' | 'topics' | 'summary'
    format: 'písemná, max. 70 b, minimum 35 b',
    note: 'Neznalost penza = 0 bodů.'
  },
  tags: ['magisterské studium', 'automatizace'],
  // Custom MPC-AUP palette (the guide's original look). Subjects without `colors` use the default VUT red.
  colors: {
    acc:  ['#e3120b', '#ff5a4f'],   // subject red
    acc2: ['#2e6f8e', '#7fb6d1'],   // steel blue
    onAcc: ['#ffffff', '#10191e'], onAcc2: ['#ffffff', '#10191e'],
    bg:   ['#ffffff', '#10191e'], ink: ['#121212', '#e8eef1'], mut: ['#55626b', '#9fb0ba'],
    pan:  ['#e3ecf0', '#182831'], pan2: ['#f3f7f9', '#14222a'], line: ['#c3d0d6', '#2c3e48']
  },
  updated: '2026-12'
});
