/* Subject metadata – shown on the hub and in the subject header. */
Studovna.defineSubject({
  id: 'bpc-ppa',                     // = folder name; lowercase letters, digits and hyphens only
  code: 'BPC-PPA',
  name: 'Prostředky průmyslové automatizace',
  description: 'Snímače a jejich výstupy, relé a stykače, DC, krokové a asynchronní motory, pneumatika, průmyslové sítě, PLC, HMI, MES a ERP, funkční bezpečnost.',
  exam: {
    scope: 'required',               // 'required' | 'topics' | 'summary'
    format: 'písemná, max. 50 b, minimum 25 b; nepovinná ústní až 10 b',
    note: 'Neuspokojivá odpověď na otázku z penza = celá zkouška 0 bodů.'
  },
  group: 'industrial-automation',
  study: { level: 'bc', semester: 'winter' },
  tags: ['pohony', 'pneumatika', 'průmyslové sítě'],
  // BPC-PPA accents: amber (industrial) + green; neutral tones are the shared defaults.
  colors: {
    acc:  ['#b45309', '#e8862a'],   // subject amber
    acc2: ['#17785a', '#3cbf8c'],   // green
    onAcc2: ['#ffffff', '#10191e']
  },
  updated: '2026-12'
});
