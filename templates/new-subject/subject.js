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
  tags: ['bakalářské studium'],
  // Subject colours (optional). Without them: acc = VUT red, acc2 = FEKT blue – the recommended default.
  // A single colour or a pair [light mode, dark mode]. Keys: acc, acc2, onAcc, onAcc2 (text on an accent),
  // bg, ink, mut, pan, pan2, line (neutral tones – normally left at the shared bluish-black defaults).
  // To give a subject its own look, set both accents (with acc alone, buttons stay FEKT blue),
  // pick hues no other subject uses, and set dark text (onAcc/onAcc2) for accents that are light in dark mode.
  // colors: { acc: ['#0a7d55', '#2fbf8a'], acc2: ['#7a4fb0', '#b99cf0'], onAcc2: ['#ffffff', '#10191e'] },
  // Custom formula macros (optional):
  // texMacros: { '\\Kp': 'K_\\mathrm{p}' },
  updated: '2026-12'
});
