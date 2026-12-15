/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'new-subject',               // = folder name in subjects/; lowercase letters, digits and hyphens only
  code: 'KOD-PREDMETU',
  name: 'Název předmětu',
  description: 'Jedna až dvě věty: hlavní témata předmětu.',
  exam: {
    scope: 'topics',               // 'required' = mandatory minimum (penzum) | 'topics' = approximate topics | 'summary' = scope not specified
    format: 'písemná / ústní, body, minimum',
    note: 'Co je dobré vědět (např. co se stane bez penza, povolené pomůcky).'
  },
  group: 'control',               // 'industrial-automation' | 'control' | 'vision' | 'measurement' | 'robotics' (shown as a chip)
  // Study attributes (optional, each field on its own; leave out what is not known yet):
  // study: {
  //   level: 'bc',              // 'bc' = bakalářské | 'mgr' = magisterské studium
  //   year: 2,                  // ročník: 1–3
  //   semester: 'winter',       // 'winter' = zimní | 'summer' = letní semestr
  //   kind: 'required',         // 'required' = povinný | 'elective-required' = povinně volitelný | 'elective' = volitelný
  //   state: true               // státnicový předmět
  // },
  tags: ['regulace'],            // free topic tags; study level etc. belong to study above
  // Subject colours (optional). Without them: acc = VUT red, acc2 = FEKT blue – the recommended default.
  // A single colour or a pair [light mode, dark mode]. Keys: acc, acc2, onAcc, onAcc2 (text on an accent),
  // bg, ink, mut, pan, pan2, line (neutral tones – normally left at the shared bluish-black defaults).
  // To give a subject its own look, set both accents (with acc alone, buttons stay FEKT blue),
  // pick hues no other subject uses, and set dark text (onAcc/onAcc2) for accents that are light in dark mode.
  // colors: { acc: ['#0a7d55', '#2fbf8a'], acc2: ['#7a4fb0', '#b99cf0'], onAcc2: ['#ffffff', '#10191e'] },
  // Name of the must-know set (optional, default 'Penzum'), e.g. when the subject has no penzum but lab topics everyone must know:
  // required: { name: 'Laboratoře', tag: 'laboratoř', dotTitle: 'téma z laboratoří' },
  // required: false,         // no highlighted set at all (no penzum, nothing meaningful to highlight) – hides the „Jen …“ filters; never highlight „what was in a sample exam“
  // Custom formula macros (optional):
  // texMacros: { '\\Kp': 'K_\\mathrm{p}' },
  updated: '2026-12'
});
