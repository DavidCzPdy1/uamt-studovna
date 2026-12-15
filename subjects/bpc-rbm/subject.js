/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-rbm',                     // = folder name; lowercase letters, digits and hyphens only
  code: 'BPC-RBM',
  name: 'Robotika a manipulátory',
  description: 'Souřadnicové systémy a transformace, manipulátory a jejich kinematika, mobilní roboti, senzory, komunikace a ROS 2, algoritmy lokalizace a plánování.',
  exam: {
    scope: 'topics',                 // 'required' | 'topics' | 'summary'
    format: 'písemná, max. 60 b, minimum 25 b; cvičení až 40 b',
    note: '6 rozsáhlejších otázek, z každé oblasti jedna – znalosti se mají použít, ne jen vybavit.'
  },
  // no official penzum; the highlighted set = topics of the 4 laboratory exercises
  required: { name: 'Cvičení', tag: 'cvičení', dotTitle: 'téma ze cvičení' },
  group: 'robotics',
  study: { level: 'bc', semester: 'winter' },
  tags: [],
  // BPC-RBM accents: olive + sky blue (distinct from the other subjects); neutral tones are the shared defaults.
  colors: {
    acc:  ['#5f7f10', '#b5d955'],   // subject olive
    acc2: ['#0369a1', '#56b4e9'],   // sky blue
    onAcc: ['#ffffff', '#10191e'],
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
