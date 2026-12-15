"""Generates engine/components.html – the living reference of all components (demos + code to copy).

Edit this file, never the generated HTML:  python tools/build_components.py
Each item() = one component: title, demo HTML and/or JS, note. New engine features (a symbol, a block type,
a new kind of visual) get their demo here, so every subject can copy it.
"""
import html,textwrap
E=lambda s:html.escape(textwrap.dedent(s).strip('\n'))
sections=[]
def sec(id,title,intro): sections.append({'id':id,'title':title,'intro':intro,'items':[]})
def item(title,demo='',js='',note='',snippet=None,lang='html'):
    sections[-1]['items'].append(dict(title=title,demo=textwrap.dedent(demo).strip('\n'),js=textwrap.dedent(js).strip('\n'),note=note,snippet=snippet,lang=lang))

# ---------------------------------------------------------------- zásady
sec('zasady','Zásady pro všechny předměty','''
<p>Tahle stránka je <b>závazný vzor</b>. Než do příručky nebo drillu přidáš vzorec, graf, kód, obrázek nebo simulaci, najdi tu odpovídající komponentu a zkopíruj ukázku. Díky tomu vypadají všechny předměty stejně, fungují ve světlém i tmavém režimu a slovníček nesahá tam, kam nemá.</p>
<table class="formulas"><thead><tr><th>Oblast</th><th>Konvence</th></tr></thead><tbody>
<tr><td>Čísla</td><td>Desetinná <b>čárka</b> (0,5 s), mezera mezi číslem a jednotkou (10 kΩ), znaménko minus „−“, krát „·“. Ve vzorcích čárka jako <code>0{,}5</code>.</td></tr>
<tr><td>Jednotky</td><td>SI, kolmo (nekurzívou): <code>\\unit{rad/s}</code>. Úhly ve stupních jen pro fázi a natočení kloubů ve výkladu, ve výpočtech radiány.</td></tr>
<tr><td>Osy grafů</td><td>„veličina [jednotka]“ – <code>t [s]</code>, <code>ω [rad/s]</code>, <code>|F| [dB]</code>, <code>φ [°]</code>. Frekvence na log ose.</td></tr>
<tr><td>Řízení</td><td>Obecný přenos <code>F(p)</code>, Laplaceova proměnná <code>p</code> (ne <code>G(s)</code>): \\( F(p) = \\dfrac{Y(p)}{U(p)} \\), frekvenční přenos \\( F(\\j\\omega) \\), póly a nuly v rovině <code>p</code>. Členy smyčky s indexem: \\( F_R(p) \\) regulátor, \\( F_S(p) \\) soustava.</td></tr>
<tr><td>Proměnné</td><td>Kurzívou (v KaTeXu samo), vektory tučně <code>\\vb{x}</code>, matice tučně kolmo <code>\\mat{A}</code>, imaginární jednotka <code>\\j</code>, Eulerovo číslo <code>\\e</code>.</td></tr>
<tr><td>Barvy</td><td>Jen tokeny (<code>var(--ink)</code>, <code>var(--acc)</code>, <code>var(--c1)</code> … <code>var(--c6)</code>). Žádné pevné <code>#hex</code> v obsahu – rozbije to tmavý režim.</td></tr>
<tr><td>Paleta</td><td>Společná pro celou studovnu: červená VUT, modrá FEKT, namodrale černý tmavý režim (výchozí). Předmět smí v <code>subject.js</code> změnit jen akcenty.</td></tr>
<tr><td>Popisky v obrázcích</td><td>Text se vejde do svého tvaru (box, elipsa) s okrajem, neleží na čáře ani na šipce a nevyčnívá z <code>viewBox</code>. Popisek, který musí křížit čáru nebo křivku, dostane třídu <code>halo</code> (u <code>Studovna.plot</code> a blokových schémat je automaticky); na jiném pozadí než <code>--bg</code> nastav <code>--halo</code>. Čáry končí přesně na hraně tvaru. <code>engine/check.html</code> hlásí překryvy a vyčnívání.</td></tr>
<tr><td>Navigace</td><td>Kapitoly = odkazy v <code>nav.sec</code> na <code>id</code> sekcí; úvodní <code>&lt;header id="top"&gt;</code> se v levém panelu sám stane „Úvodem“. Ovládání režimu a celé obrazovky přes <code>data-theme-toggle</code> / <code>data-fs-toggle</code>.</td></tr>
<tr><td>Souřadnice</td><td>Pravotočivé, osa <i>x</i> červená, <i>y</i> zelená, <i>z</i> modrá (RGB = XYZ). V 3D je <i>z</i> nahoru.</td></tr>
<tr><td>Obrázky</td><td>Jen vlastní nebo s licencí, která to dovoluje (CC BY, CC0) – vždy se zdrojem. Žádné snímky ze skript a slajdů.</td></tr>
<tr><td>Jazyk</td><td>Česky, odborné termíny i v angličtině v závorce při prvním výskytu: přenos (transfer function).</td></tr>
</tbody></table>
<div class="box note"><p>Komponenty se načítají samy: stačí, aby stránka měla <code>content.css</code> a na konci <code>&lt;body&gt;</code> skripty <code>content.js</code>, <code>plot.js</code>, <code>sim.js</code> – <b>před</b> slovníčkem. Šablona předmětu to už má. KaTeX a zvýraznění kódu se stáhnou jen na stránkách, které je opravdu použijí.</p></div>
''')

# ---------------------------------------------------------------- matematika
sec('matematika','Matematika','<p>Sazba přes KaTeX (podmnožina LaTeXu). V HTML příručky se píše přímo do textu, oddělovače jsou <code>\\( … \\)</code> v řádku a <code>\\[ … \\]</code> na samostatném řádku. Jednodolarové <code>$ … $</code> se schválně <b>nepoužívá</b> (koliduje s cenami a kódem).</p>')
item('Vzorec v řádku a na samostatném řádku',r'''
<p>Přenos systému druhého řádu je \( F(p) = \dfrac{\omega_n^2}{p^2 + 2\zeta\omega_n p + \omega_n^2} \), kde \(\zeta\) je poměrné tlumení.</p>
\[ M_p = \e^{-\pi\zeta/\sqrt{1-\zeta^2}} \cdot 100 \unit{\%} \tag{1} \]
''')
item('Odvození na více řádků (zarovnání)',r'''
\[ \begin{aligned}
 \Lap\{\dot x(t)\} &= p X(p) - x(0) \\
 m p^2 X(p) + b p X(p) + k X(p) &= U(p) \\
 F(p) = \frac{X(p)}{U(p)} &= \frac{1}{m p^2 + b p + k}
\end{aligned} \]
''')
item('Matice, vektory, stavový popis',r'''
\[ \dot{\vb{x}} = \mat{A}\vb{x} + \mat{B}u, \qquad
   \mat{A} = \begin{bmatrix} 0 & 1 \\ -\frac{k}{m} & -\frac{b}{m} \end{bmatrix}, \quad
   \vb{x} = \begin{bmatrix} x \\ \dot x \end{bmatrix} \]
''')
item('Chemie (mhchem) a jednotky',r'''
<p>\( \ce{2H2 + O2 -> 2H2O} \), tlak \( p = 101{,}3 \unit{kPa} \), útlum \( -20 \dB/\text{dek} \).</p>
''')
item('Společná makra','''
<table class="formulas"><thead><tr><th>Zápis</th><th>Výsledek</th><th>Použití</th></tr></thead><tbody>
<tr><td><code>\\j \\e \\dd</code></td><td>\\( \\j\\ \\e\\ \\dd t \\)</td><td>imaginární jednotka, Eulerovo číslo, diferenciál (kolmo)</td></tr>
<tr><td><code>\\Lap \\Ztr \\Fou</code></td><td>\\( \\Lap\\{f\\}\\ \\Ztr\\{f\\}\\ \\Fou\\{f\\} \\)</td><td>Laplaceova, Z a Fourierova transformace</td></tr>
<tr><td><code>\\vb{x} \\mat{A} \\T</code></td><td>\\( \\vb{x}\\ \\mat{A}\\T \\)</td><td>vektor, matice, transpozice</td></tr>
<tr><td><code>\\tg \\cotg \\arctg \\sgn</code></td><td>\\( \\tg\\varphi\\ \\arctg x\\ \\sgn x \\)</td><td>české názvy funkcí</td></tr>
<tr><td><code>\\unit{m/s} \\dB</code></td><td>\\( 5\\unit{m/s},\\ 20\\dB \\)</td><td>jednotky kolmo s mezerou</td></tr>
<tr><td><code>\\abs{x} \\norm{x}</code></td><td>\\( \\abs{x}\\ \\norm{\\vb{x}} \\)</td><td>absolutní hodnota, norma</td></tr>
<tr><td><code>\\R \\C \\N \\Z</code></td><td>\\( \\R\\ \\C\\ \\N\\ \\Z \\)</td><td>číselné obory</td></tr>
</tbody></table>
''',note='Vlastní makra předmětu patří do <code>subject.js</code>: <code>texMacros: { "\\\\Kp": "K_\\\\mathrm{p}" }</code>.',snippet=False)
item('Tabulka vzorců',r'''
<table class="formulas"><thead><tr><th>Vzorec</th><th>Význam</th><th>Jednotka</th></tr></thead><tbody>
<tr><td>\( \omega_d = \omega_n\sqrt{1-\zeta^2} \)</td><td>tlumená vlastní frekvence</td><td class="u">rad/s</td></tr>
<tr><td>\( t_p = \pi / \omega_d \)</td><td>doba do prvního maxima</td><td class="u">s</td></tr>
<tr><td>\( t_{s,2\%} \approx 4 / (\zeta\omega_n) \)</td><td>doba regulace (±2 %)</td><td class="u">s</td></tr>
</tbody></table>
''')
item('V drillu a v JavaScriptu',js='',snippet=r'''// questions.js – double the backslashes in a plain JS string ('\\(x\\)'),
// single ones are enough in String.raw`…`. Numbers in formulas via texn() (decimal comma).
add('tema', 0, 3, 'druhy-rad', () => {
  const z = pick([0.2, 0.4, 0.7]);
  return NU(String.raw`Systém má poměrné tlumení \( \zeta = ${texn(z)} \). Jaký je překmit odezvy na skok?`,
    Math.exp(-Math.PI * z / Math.sqrt(1 - z * z)) * 100, 1, '%',
    String.raw`\( M_p = \e^{-\pi\zeta/\sqrt{1-\zeta^2}} \)`,
    { fig: plotFig('step', '1', `1 ${2 * z} 1`) });      // plot for the question
});''',lang='javascript',note='Drill vysází matematiku i grafy sám (otázku, možnosti, obrázek i řešení). Matematika nejde do pravé strany otázek „přiřaď“ – je v rozbalovacím seznamu. <code>engine/check.html</code> hlásí chyby v zápisu vzorců v otázkách i v příručce.')

# ---------------------------------------------------------------- boxy
sec('boxy','Boxy, odvození, struktura textu','<p>Pro text, který má jasnou roli. Nadpis boxu se doplní sám, upřesnění dej do <code>data-t</code>.</p>')
item('Definice, věta, příklad',r'''
<div class="box def" data-t="BIBO stabilita"><p>Systém je BIBO stabilní, když na každý omezený vstup odpoví omezeným výstupem.</p></div>
<div class="box theorem" data-t="Hurwitz"><p>Lineární spojitý systém je asymptoticky stabilní, právě když všechny póly leží v levé polorovině, \( \operatorname{Re} p_i < 0 \).</p></div>
<div class="box example"><p>\( F(p) = \frac{1}{p+2} \) má pól \( p = -2 \), je tedy stabilní.</p></div>
''')
item('Pozor, tip, poznámka',r'''
<div class="box warning"><p>Integrátor \( \frac{1}{s} \) není asymptoticky stabilní – odezva na skok roste nade všechny meze.</p></div>
<div class="box tip"><p>Při ručním kreslení Bodeho diagramu začni asymptotami.</p></div>
<div class="box note"><p>U PLC se časovače typu TON počítají v násobcích periody cyklu.</p></div>
''')
item('Odvození krok za krokem (sbalené)',r'''
<details class="deriv"><summary>Odvození doby do prvního maxima</summary>
<ol class="steps">
<li>Odezva na skok: \( h(t) = 1 - \frac{\e^{-\zeta\omega_n t}}{\sqrt{1-\zeta^2}} \sin(\omega_d t + \varphi) \).</li>
<li>Maximum je tam, kde \( \dot h(t) = 0 \), tedy \( \sin(\omega_d t) = 0 \).</li>
<li>První nenulové řešení: \( t_p = \pi / \omega_d \).</li>
</ol></details>
''')

# ---------------------------------------------------------------- kód
sec('kod','Kód','<p>Vždy <code>&lt;pre&gt;&lt;code class="language-…"&gt;</code>, jazyk se neodhaduje. Volitelně <code>data-file</code> s názvem souboru. Zvýraznění i tlačítko Kopírovat se doplní samo. V HTML nahraď <code>&lt;</code> za <code>&amp;lt;</code> a <code>&amp;</code> za <code>&amp;amp;</code>.</p><p>Jazyky: <code>c</code>, <code>cpp</code>, <code>csharp</code>, <code>python</code>, <code>matlab</code>, <code>st</code> (Structured Text IEC 61131-3), <code>vhdl</code>, <code>verilog</code>, <code>arduino</code>, <code>armasm</code>, <code>x86asm</code>, <code>bash</code>, <code>json</code>, <code>sql</code>, <code>latex</code>, <code>plaintext</code> a další z výchozí sady highlight.js.</p>')
item('C – diskrétní PI regulátor','''
<pre><code class="language-c" data-file="pi.c">typedef struct { float kp, ki, ts, integ, umin, umax; } pi_t;

float pi_step(pi_t *r, float w, float y) {
    float e = w - y;
    float u = r-&gt;kp * e + r-&gt;integ;
    if (u &gt; r-&gt;umin &amp;&amp; u &lt; r-&gt;umax)      /* anti-windup: integrate only outside saturation */
        r-&gt;integ += r-&gt;ki * r-&gt;ts * e;
    return u &lt; r-&gt;umin ? r-&gt;umin : (u &gt; r-&gt;umax ? r-&gt;umax : u);
}</code></pre>
''')
item('Python, MATLAB','''
<pre><code class="language-python" data-file="odezva.py">import control as ct
F = ct.tf([1], [1, 0.6, 1])
t, y = ct.step_response(F)
print(f"překmit: {ct.step_info(F)['Overshoot']:.1f} %")</code></pre>
<pre><code class="language-matlab">F = tf(1, [1 0.6 1]);
step(F); grid on
margin(feedback(10*tf(1,[1 1 0]), 1))</code></pre>
''')
item('C++ a C#','''
<pre><code class="language-cpp">template &lt;typename T&gt;
T clamp(T x, T lo, T hi) { return std::min(std::max(x, lo), hi); }</code></pre>
<pre><code class="language-csharp">public record Measurement(DateTime Time, double Value);
var avg = data.Where(m =&gt; m.Value &gt; 0).Average(m =&gt; m.Value);</code></pre>
''')
item('PLC – Structured Text (IEC 61131-3)','''
<pre><code class="language-st" data-file="Plneni.st">PROGRAM Plneni
VAR
    Start AT %IX0.0 : BOOL;
    Ventil AT %QX0.0 : BOOL;
    tPlneni : TON;   (* zpožděné vypnutí *)
END_VAR
tPlneni(IN := Start, PT := T#5s);
Ventil := Start AND NOT tPlneni.Q;
END_PROGRAM</code></pre>
''')

# ---------------------------------------------------------------- obrázky
sec('obrazky','Obrázky a fotky','''<p>Soubory do <code>subjects/&lt;id&gt;/img/</code>, názvy malými písmeny bez diakritiky (<code>bode-druhy-rad.svg</code>). Schémata a kresby jako <b>SVG</b>, fotky jako <b>WebP</b> nebo JPEG, šířka do 1600 px a velikost do ~200 kB. Vždy <code>alt</code> (co je na obrázku) a <code>width</code>/<code>height</code> (stránka pak neposkakuje). Kliknutím se obrázek zvětší.</p>''')
item('Fotka s popiskem a zdrojem','''
<figure class="fig">
  <img src="img/sample-photo.webp" alt="Ukázková fotka: stroj s ozubeným kolem" width="960" height="540">
  <figcaption>Popisek říká, co má čtenář na obrázku vidět. <span class="src">Zdroj: vlastní, CC BY 4.0</span></figcaption>
</figure>
''')
item('Kresba černé na bílém: .paper a .inv','''
<div class="figs">
<figure class="fig paper"><img src="img/sample-drawing.svg" alt="Schéma: zdroj, rezistor a motor" width="420" height="200">
  <figcaption><code>.paper</code> – v tmavém režimu zůstane bílý podklad (skeny, kresby s barvami).</figcaption></figure>
<figure class="fig inv"><img src="img/sample-drawing.svg" alt="Schéma: zdroj, rezistor a motor" width="420" height="200">
  <figcaption><code>.inv</code> – v tmavém režimu se invertuje (jen černobílé čárové kresby).</figcaption></figure>
</div>
''',note='Další třídy: <code>.small</code> (užší obrázek), <code>.wide</code> (na celou šířku), <code>.nozoom</code> (bez zvětšení). Víc obrázků vedle sebe obal do <code>&lt;div class="figs"&gt;</code>. Video nevkládej, dej odkaz.')

# ---------------------------------------------------------------- schémata
sec('schemata','Schémata','<p>Čtyři cesty podle druhu: <b>blokové schéma</b> (regulační smyčky, toky signálů), <b>časový diagram</b> (logické signály, PLC), <b>elektrické schéma</b> se sdílenou knihovnou značek a <b>vlastní SVG</b> pro vše ostatní (P&amp;ID, mechanika). Vždy vektorově, nikdy screenshot.</p>')
item('Blokové schéma – regulační smyčka',js=r'''
Studovna.blocks(document.getElementById('bl1'), {
  w: 660, h: 190,
  nodes: {
    w: { x: 30,  y: 70, t: 'io', label: 'w' },
    s: { x: 100, y: 70, t: 'sum' },
    R: { x: 220, y: 70, label: 'F_R(p)' },
    S: { x: 400, y: 70, label: 'F_S(p)' },
    b: { x: 530, y: 70, t: 'pt' },
    y: { x: 630, y: 70, t: 'io', label: 'y', side: 'right' },
    M: { x: 310, y: 150, label: 'F_M(p)' }
  },
  edges: [
    ['w', 's', { sign: '+' }], ['s', 'R', { label: 'e' }], ['R', 'S', { label: 'u' }],
    ['S', 'b'], ['b', 'y'],
    ['b', 'M', { via: [[530, 150]] }], ['M', 's', { via: [[100, 150]], sign: '−' }]
  ]
});''',demo='<div id="bl1"></div>',note='Uzly: <code>blk</code> (blok, výchozí), <code>sum</code> (součtový člen), <code>pt</code> (rozbočení), <code>io</code> (vstup/výstup). V popiscích funguje <code>F_R</code>, <code>x^2</code> a <code>\\omega</code>. Bez JavaScriptu: <code>&lt;div data-blocks=\'{…stejný objekt jako JSON…}\'&gt;&lt;/div&gt;</code>.')
item('Blokové schéma – bloky jako v Simulinku',js=r'''
Studovna.blocks(document.getElementById('bl2'), {
  w: 700, h: 210,
  nodes: {
    w:   { x: 40,  y: 70, t: 'step', label: 'w' },
    s:   { x: 105, y: 70, t: 'sum' },
    K:   { x: 170, y: 70, t: 'gain', k: 'K_p' },
    u:   { x: 250, y: 70, t: 'sat', label: 'omezení' },
    S:   { x: 365, y: 70, t: 'tf', num: '2', den: 'p^2+3p+2', label: 'soustava' },
    d:   { x: 475, y: 70, t: 'delay' },
    b:   { x: 545, y: 70, t: 'pt' },
    y:   { x: 625, y: 70, t: 'scope', label: 'y' },
    M:   { x: 330, y: 165, t: 'gain', k: 'k_m', dir: 'left' }
  },
  edges: [
    ['w', 's', { sign: '+' }], ['s', 'K', { label: 'e' }], ['K', 'u'], ['u', 'S', { label: 'u' }],
    ['S', 'd'], ['d', 'b'], ['b', 'y'],
    ['b', 'M', { via: [[545, 165]] }], ['M', 's', { via: [[105, 165]], sign: '−' }]
  ]
});''',demo='<div id="bl2"></div>',note='Další typy uzlů: <code>int</code> integrátor 1/p, <code>der</code> derivace p, <code>tf</code> přenos (<code>num</code>, <code>den</code>), <code>gain</code> zesílení (<code>k</code>, <code>dir</code>: right/left/up/down), <code>sat</code> saturace, <code>dz</code> pásmo necitlivosti, <code>relay</code> relé s hysterezí, <code>step</code> skok, <code>const</code> konstanta (<code>text</code>), <code>scope</code> osciloskop, <code>mul</code> násobení, <code>delay</code> dopravní zpoždění (<code>text</code>, výchozí e<sup>−τp</sup>), <code>zoh</code> tvarovač 0. řádu. <code>label</code> je u nich popisek nad blokem. Rozměry jdou přepsat přes <code>w</code>, <code>h</code>.')
item('Paleta bloků',js=r'''
const T = ['int', 'der', 'tf', 'gain', 'sat', 'dz', 'relay', 'step', 'const', 'scope', 'mul', 'delay', 'zoh'];
const N = {};
T.forEach((t, i) => { N[t] = { x: 50 + (i % 7) * 95, y: 55 + Math.floor(i / 7) * 95, t, label: t }; });
Studovna.blocks(document.getElementById('bl3'), { w: 680, h: 200, nodes: N, edges: [] });''',demo='<div id="bl3"></div>')
item('Časový diagram – časovač TON',js=r'''
Studovna.wave(document.getElementById('wv1'), {
  tick: 't [s]', every: 2,
  signals: [
    { name: 'IN', d: '0111111100111100' },
    { name: 'Q',  d: '0000011100000000', c: 2 },
    { name: 'ET', d: '==.=.=..==.=.=..', data: ['0', '0', '1', '2', '3', '0', '0', '1', '2', '3'], c: 3 }
  ]
});''',demo='<div id="wv1"></div>',note='Znaky: <code>0</code>/<code>1</code> úroveň, <code>x</code> neznámá hodnota, <code>=</code> nová hodnota sběrnice (popisky v <code>data</code>), <code>.</code> pokračuje předchozí.')
item('Vlastní SVG s třídami pro oba režimy','''
<svg class="dg" viewBox="0 0 360 120" role="img" aria-label="Nádrž s výtokem">
  <rect class="dg-fill" x="40" y="45" width="90" height="55"/>
  <path class="dg-wire" d="M40 20 V100 H130 V20"/>
  <path class="dg-acc2" d="M130 90 H220"/>
  <circle class="dg-blk" cx="250" cy="90" r="22"/>
  <text class="dg-txt" x="250" y="96" text-anchor="middle">FT</text>
  <text class="dg-lbl" x="44" y="40">h(t)</text>
</svg>
''',note='Třídy: <code>dg-wire</code> čára, <code>dg-blk</code> rámeček s výplní, <code>dg-fill</code> plocha, <code>dg-txt</code> text, <code>dg-lbl</code> popisek, <code>dg-acc</code> / <code>dg-acc2</code> zvýraznění, <code>dg-dot</code> bod. Nikdy nepiš <code>stroke="#000"</code>.')
item('Elektrické schéma – knihovna značek','''
<svg class="sch" viewBox="0 0 520 220" role="img" aria-label="Samodržný obvod start/stop">
  <path class="sch-w" d="M70 30H480M70 200H480"/>
  <text x="64" y="34" text-anchor="end">+24V</text><text x="64" y="204" text-anchor="end">0V</text>
  <!-- column 1: stop (NC) → start (NO) ∥ self-holding contact -KM1 → coil -KM1 -->
  <path class="sch-w" d="M150 30V40M150 80V90M150 130V150M150 190V200M150 90H230M230 130V140H150"/>
  <use href="#sch-btn-nc" x="150" y="40"/><text class="sch-tag" x="166" y="56">-S1</text><text class="sch-note" x="166" y="70">stop</text>
  <use href="#sch-btn-no" x="150" y="90"/><text class="sch-tag" x="160" y="108">-S2</text><text class="sch-note" x="160" y="122">start</text>
  <use href="#sch-no" x="230" y="90"/><text class="sch-tag" x="240" y="108">-KM1</text><text class="sch-note" x="240" y="122">13-14</text>
  <use href="#sch-coil" x="150" y="150"/><text class="sch-tag" x="168" y="166">-KM1</text><text class="sch-note" x="168" y="180">A1-A2</text>
  <!-- column 2: contact -KM1 → lamp -H1 -->
  <path class="sch-w" d="M360 30V90M360 130V150M360 190V200"/>
  <use href="#sch-no" x="360" y="90"/><text class="sch-tag" x="370" y="108">-KM1</text><text class="sch-note" x="370" y="122">23-24</text>
  <use href="#sch-lamp" x="360" y="150"/><text class="sch-tag" x="376" y="166">-H1</text><text class="sch-note" x="376" y="180">chod</text>
  <g class="sch-n"><circle cx="150" cy="30" r="2.6"/><circle cx="150" cy="90" r="2.6"/><circle cx="150" cy="140" r="2.6"/><circle cx="360" cy="30" r="2.6"/><circle cx="150" cy="200" r="2.6"/><circle cx="360" cy="200" r="2.6"/></g>
</svg>
''',note='<code>&lt;svg class="sch"&gt;</code> a značky <code>&lt;use href="#sch-…" x y&gt;</code> (ČSN EN 60617): každá je svislá, 40 jednotek dlouhá, horní vývod v bodě <code>x, y</code>, spodní o 40 níž; vodorovnou natoč přes <code>transform="rotate(90 x y)"</code>. Vodiče <code>sch-w</code> (<code>pe</code> čerchovaně, <code>bus</code> silněji, <code>sig</code> signál), uzly <code>sch-n</code>, těla přístrojů (motor, karta PLC) <code>sch-f</code>. Texty: <code>sch-tag</code> označení podle EN 81346 (-KM1), <code>sch-note</code> svorky a poznámky, <code>sch-ref</code> křížové odkazy, <code>sch-col</code> čísla sloupců. Zvýraznění dráhy: třída <code>hot</code> na <code>use</code> nebo <code>sch-w</code>. Zvyklosti: napájení nahoře, návrat dole, kontakty v klidovém stavu, popisky vpravo od značky.')
item('Přehled značek','''
<svg class="sch" viewBox="0 0 660 346" role="img" aria-label="Knihovna elektrotechnických značek">
<use href="#sch-no" x="50" y="24"/><text class="sch-note" x="50" y="86" text-anchor="middle">kontakt NO</text><text class="sch-pin" x="50" y="100" text-anchor="middle">sch-no</text>
<use href="#sch-nc" x="142" y="24"/><text class="sch-note" x="142" y="86" text-anchor="middle">kontakt NC</text><text class="sch-pin" x="142" y="100" text-anchor="middle">sch-nc</text>
<use href="#sch-btn-no" x="234" y="24"/><text class="sch-note" x="234" y="86" text-anchor="middle">tlačítko NO</text><text class="sch-pin" x="234" y="100" text-anchor="middle">sch-btn-no</text>
<use href="#sch-btn-nc" x="326" y="24"/><text class="sch-note" x="326" y="86" text-anchor="middle">tlačítko NC</text><text class="sch-pin" x="326" y="100" text-anchor="middle">sch-btn-nc</text>
<use href="#sch-coil" x="418" y="24"/><text class="sch-note" x="418" y="86" text-anchor="middle">cívka relé</text><text class="sch-pin" x="418" y="100" text-anchor="middle">sch-coil</text>
<use href="#sch-fuse" x="510" y="24"/><text class="sch-note" x="510" y="86" text-anchor="middle">pojistka</text><text class="sch-pin" x="510" y="100" text-anchor="middle">sch-fuse</text>
<use href="#sch-ol" x="602" y="24"/><text class="sch-note" x="602" y="86" text-anchor="middle">tepelné relé</text><text class="sch-pin" x="602" y="100" text-anchor="middle">sch-ol</text>
<use href="#sch-lamp" x="50" y="134"/><text class="sch-note" x="50" y="196" text-anchor="middle">signálka</text><text class="sch-pin" x="50" y="210" text-anchor="middle">sch-lamp</text>
<use href="#sch-res" x="142" y="134"/><text class="sch-note" x="142" y="196" text-anchor="middle">rezistor</text><text class="sch-pin" x="142" y="210" text-anchor="middle">sch-res</text>
<use href="#sch-cap" x="234" y="134"/><text class="sch-note" x="234" y="196" text-anchor="middle">kondenzátor</text><text class="sch-pin" x="234" y="210" text-anchor="middle">sch-cap</text>
<use href="#sch-diode" x="326" y="134"/><text class="sch-note" x="326" y="196" text-anchor="middle">dioda</text><text class="sch-pin" x="326" y="210" text-anchor="middle">sch-diode</text>
<use href="#sch-motor" x="418" y="134"/><text class="sch-note" x="418" y="196" text-anchor="middle">motor (+ text M)</text><text class="sch-pin" x="418" y="210" text-anchor="middle">sch-motor</text>
<use href="#sch-gnd" x="510" y="134"/><text class="sch-note" x="510" y="196" text-anchor="middle">uzemnění</text><text class="sch-pin" x="510" y="210" text-anchor="middle">sch-gnd</text>
<use href="#sch-term" x="602" y="134"/><text class="sch-note" x="602" y="196" text-anchor="middle">svorka</text><text class="sch-pin" x="602" y="210" text-anchor="middle">sch-term</text>
<use href="#sch-breaker" x="50" y="244"/><text class="sch-note" x="50" y="306" text-anchor="middle">jistič</text><text class="sch-pin" x="50" y="320" text-anchor="middle">sch-breaker</text>
<use href="#sch-limit-no" x="142" y="244"/><text class="sch-note" x="142" y="306" text-anchor="middle">koncový sp. NO</text><text class="sch-pin" x="142" y="320" text-anchor="middle">sch-limit-no</text>
<use href="#sch-limit-nc" x="234" y="244"/><text class="sch-note" x="234" y="306" text-anchor="middle">koncový sp. NC</text><text class="sch-pin" x="234" y="320" text-anchor="middle">sch-limit-nc</text>
<use href="#sch-prox-no" x="336" y="244"/><text class="sch-note" x="326" y="306" text-anchor="middle">bezdotykový NO</text><text class="sch-pin" x="326" y="320" text-anchor="middle">sch-prox-no</text>
</svg>
''',note='Chybí značka? Přidej ji do <code>SCH</code> v <code>engine/content.js</code> (stejná pravidla: svisle, vývody v 0 a 40, barvy z <code>&lt;use&gt;</code>) a sem do přehledu.')
item('Pneumatické schéma – knihovna značek','''
<svg class="sch" viewBox="0 0 520 300" role="img" aria-label="Dvojčinný válec ovládaný ventilem 5/2 se škrcením odtoku">
  <use href="#pn-cyl2" x="200" y="70"/><text class="sch-tag" x="330" y="48">1A1</text>
  <path class="sch-w" d="M200 70V90M280 70V90M200 130V145H212V160M280 130V145H238V160M208 220V232M242 220V232M225 220V250"/>
  <use href="#pn-throttle" x="200" y="90"/><use href="#pn-throttle" x="280" y="90"/>
  <text class="sch-tag" x="176" y="114" text-anchor="end">1V2</text><text class="sch-tag" x="322" y="114">1V3</text>
  <use href="#pn-v52" x="150" y="170"/><use href="#pn-sol" x="150" y="170"/><use href="#pn-spring" x="-250" y="170" transform="scale(-1 1)"/>
  <text class="sch-tag" x="282" y="194">1V1</text><text class="sch-tag" x="132" y="164" text-anchor="end">1Y1</text>
  <text class="sch-pin" x="207" y="157" text-anchor="end">4</text><text class="sch-pin" x="243" y="157">2</text>
  <text class="sch-pin" x="212" y="231">5</text><text class="sch-pin" x="229" y="231">1</text><text class="sch-pin" x="246" y="231">3</text>
  <use href="#pn-exh" x="208" y="232"/><use href="#pn-exh" x="242" y="232"/><use href="#pn-src" x="225" y="250"/>
</svg>
''',note='Pneumatické značky (ISO 1219-1) jsou ve stejné knihovně a kreslí se do <code>&lt;svg class="sch"&gt;</code>; vedení <code>sch-w</code>, ovládací (pilotní) vedení <code>sch-w sig</code>. Nejsou svislé jako elektrické – kotvy jsou v přehledu níže. Ovladač ventilu (<code>pn-sol</code>, <code>pn-spring</code>, <code>pn-btn</code>, <code>pn-roller</code>) se dává do stejného bodu jako ventil a kreslí se doleva; na pravou stranu ho zrcadli: <code>&lt;use href="#pn-spring" x="-X" y="Y" transform="scale(-1 1)"&gt;</code>, kde X je pravá hrana ventilu. Ventil se kreslí v klidové poloze: přípoje jsou u čtverce u pružiny.')
item('Přehled pneumatických značek','''
<svg class="sch" viewBox="0 0 700 250" role="img" aria-label="Knihovna pneumatických značek">
<use href="#pn-cyl2" x="60" y="70"/><text class="sch-note" x="100" y="92" text-anchor="middle">dvojčinný válec</text><text class="sch-pin" x="100" y="106" text-anchor="middle">pn-cyl2</text>
<use href="#pn-cyl1" x="320" y="70"/><text class="sch-note" x="360" y="92" text-anchor="middle">jednočinný s pružinou</text><text class="sch-pin" x="360" y="106" text-anchor="middle">pn-cyl1</text>
<use href="#pn-src" x="610" y="30"/><text class="sch-note" x="610" y="92" text-anchor="middle">zdroj tlaku</text><text class="sch-pin" x="610" y="106" text-anchor="middle">pn-src</text>
<use href="#pn-v32" x="60" y="150"/><use href="#pn-sol" x="60" y="150"/><use href="#pn-spring" x="-140" y="150" transform="scale(-1 1)"/><text class="sch-note" x="100" y="222" text-anchor="middle">ventil 3/2</text><text class="sch-pin" x="100" y="236" text-anchor="middle">pn-v32 + pn-sol + pn-spring</text>
<use href="#pn-v52" x="270" y="150"/><use href="#pn-btn" x="270" y="150"/><use href="#pn-spring" x="-370" y="150" transform="scale(-1 1)"/><text class="sch-note" x="320" y="222" text-anchor="middle">ventil 5/2</text><text class="sch-pin" x="320" y="236" text-anchor="middle">pn-v52 + pn-btn + pn-spring</text>
<use href="#pn-throttle" x="480" y="150"/><text class="sch-note" x="489" y="222" text-anchor="middle">škrticí se zpětným</text><text class="sch-pin" x="489" y="236" text-anchor="middle">pn-throttle</text>
<use href="#pn-exh" x="580" y="160"/><text class="sch-note" x="580" y="200" text-anchor="middle">odfuk</text><text class="sch-pin" x="580" y="214" text-anchor="middle">pn-exh</text>
<rect class="sch-f" x="650" y="150" width="30" height="40"/><use href="#pn-roller" x="650" y="160"/><text class="sch-pin" x="658" y="214" text-anchor="middle">pn-roller</text>
</svg>
''',note='Kotvy (bod <code>x, y</code> v <code>&lt;use&gt;</code>): <code>pn-cyl2</code> levý přípoj, pravý je o 80 dál; <code>pn-cyl1</code> přípoj; <code>pn-v32</code> levý horní roh tělesa, vývody 2 (60, −10), 1 (52, 50), 3 (68, 50); <code>pn-v52</code> levý horní roh, vývody 4 (62, −10), 2 (88, −10), 5 (58, 50), 1 (75, 50), 3 (92, 50); <code>pn-throttle</code>, <code>pn-src</code>, <code>pn-exh</code> horní vývod (škrticí ventil má spodní o 40 níž). Ovladače: <code>pn-sol</code> elektromagnet, <code>pn-spring</code> pružina, <code>pn-btn</code> tlačítko, <code>pn-roller</code> kladka (koncový ventil). Vývody ventilů podle ISO 5599: 1 tlak, 2 a 4 výstupy, 3 a 5 odfuky.')

# ---------------------------------------------------------------- grafy
sec('grafy','Grafy a teorie řízení','<p><code>Studovna.plot</code> kreslí obecné grafy, <code>Studovna.ctrl</code> grafy z teorie řízení. Přenosy se zadávají jako v MATLABu: čitatel a jmenovatel, koeficienty od nejvyšší mocniny <i>s</i>. Najetím myši se zobrazí hodnoty.</p>')
item('Bodeho diagram s bezpečnostmi a asymptotami','''
<div class="ctrl" data-plot="bode" data-num="2" data-den="1 3 2 0" data-margins data-asym></div>
''',note='Bez JavaScriptu, funguje i v otázkách drillu. Atributy: <code>data-margins</code>, <code>data-asym</code>, <code>data-hz</code> (osa ve Hz), <code>data-w="0.01 100"</code> (rozsah).')
item('Odezva na skok – porovnání systémů','''
<div class="ctrl" data-plot="step" data-num="1; 1; 1" data-den="1 0.4 1; 1 1 1; 1 2 1" data-labels="ζ = 0,2; ζ = 0,5; ζ = 1"></div>
''',note='U jednoho systému se pod grafem vypíše ustálená hodnota, překmit, doba náběhu a doba regulace. <code>data-feedback</code> uzavře zápornou jednotkovou zpětnou vazbu.')
item('Nyquistova křivka, póly a nuly, geometrické místo kořenů','''
<div class="g2">
<div class="ctrl" data-plot="nyquist" data-num="2" data-den="1 2 2 1"></div>
<div class="ctrl" data-plot="pz" data-num="1 2" data-den="1 2 5 4"></div>
</div>
<div class="ctrl" data-plot="rlocus" data-num="1" data-den="1 6 8 0" data-k="10"></div>
''')
item('Interaktivně: posuvníky + přenos + graf',js=r'''
const C = Studovna.ctrl, box = document.getElementById('i2');
const [ctl, tex, st, pz] = ['div', 'p', 'div', 'div'].map(t => box.appendChild(document.createElement(t)));
let pl;
function draw(p) {
  const wn = p.wn, F = C.tf([wn * wn], [1, 2 * p.z * wn, wn * wn]);
  tex.innerHTML = '\\( F(p) = ' + C.tex(F) + ' \\)'; Studovna.typeset(tex);
  C.step(st, F, { t: 20 });
  C.pzmap(pz, F);
}
const p = Studovna.ui.controls(ctl, [
  { id: 'z',  label: 'Poměrné tlumení \\(\\zeta\\)', min: 0.05, max: 1.5, step: 0.05, value: 0.3 },
  { id: 'wn', label: 'Vlastní frekvence \\(\\omega_n\\)', min: 0.2, max: 3, step: 0.1, value: 1, unit: 'rad/s' }
], draw);
draw(p);''',demo='<div id="i2" ></div>',note='Vzor pro vlastní widgety: <code>Studovna.ui.controls</code> vrací aktuální hodnoty a při změně volá funkci, která graf překreslí.')
item('Obecný graf',js=r'''
Studovna.plot(document.getElementById('pl1'), {
  x: { label: 't [s]', min: 0, max: 10 },
  y: { label: 'u [V]' },
  series: [
    { fn: t => 5 * (1 - Math.exp(-t / 2)), label: 'nabíjení', c: 1 },
    { fn: t => 5 * Math.exp(-t / 2), label: 'vybíjení', c: 2, dash: 'dash' }
  ],
  lines: [{ x: 2, label: 'τ = 2 s', c: 3 }],
  marks: [{ x: 2, y: 5 * (1 - Math.exp(-1)), shape: 'dot', c: 1, label: '63 %' }]
});''',demo='<div id="pl1"></div>',note='Řady: <code>data:[[x,y],…]</code> nebo <code>fn</code>; <code>c</code> barva 1–6, <code>dash</code>, <code>area</code>, <code>step</code> (schodovitě, pro diskrétní signály). Osa <code>log:true</code>. <code>equal:true</code> drží stejné měřítko os.')

# ---------------------------------------------------------------- simulace
sec('simulace','Simulace a 3D','<p><code>Studovna.sim</code> pro 2D (mechanika, robotika v rovině, regulační smyčky v čase), <code>Studovna.view3d</code> pro prostorové zobrazení (manipulátory, souřadné systémy). Souřadnice světa, osa <i>y</i> (2D) resp. <i>z</i> (3D) nahoru. Animace se spouští tlačítkem, nikdy sama.</p>')
item('2D: hmotnost – pružina – tlumič s průběhem v čase',js=r'''
Studovna.sim(document.getElementById('sm1'), {
  world: [-0.3, 2.3, -0.5, 0.6],
  controls: [
    { id: 'm', label: 'Hmotnost \\(m\\)', min: 0.2, max: 5, step: 0.1, value: 1, unit: 'kg' },
    { id: 'k', label: 'Tuhost \\(k\\)', min: 1, max: 40, step: 1, value: 10, unit: 'N/m' },
    { id: 'b', label: 'Tlumení \\(b\\)', min: 0, max: 8, step: 0.1, value: 0.8, unit: 'N·s/m' }
  ],
  init: () => ({ x: 0.4, v: 0 }),
  step(s, dt, p) { const a = (-p.k * s.x - p.b * s.v) / p.m; s.v += a * dt; s.x += s.v * dt; },
  draw(g, s) {
    const X = 1.2 + s.x;
    g.ground(-0.2, 2.2, -0.25);
    g.line(0, -0.25, 0, 0.45, { w: 3 });
    g.spring(0, 0.18, X - 0.2, 0.18, { coils: 9 });
    g.damper(0, -0.05, X - 0.2, -0.05);
    g.rect(X - 0.2, -0.25, 0.4, 0.5, { fill: 'pan', c: 'ink' });
    g.text(X, 0, 'm', { serif: true, size: 18, align: 'center' });
    g.arrow(1.2, 0.42, X, 0.42, { c: 'acc2' }); g.text(X, 0.52, 'x', { c: 'acc2', serif: true, align: 'center' });
  },
  trace: { label: 'x [m]', window: 10, min: -0.5, max: 0.5, y: [{ label: 'x', f: s => s.x }] }
});''',demo='<div id="sm1"></div>',note='<code>step</code> mění stav (Euler stačí pro ukázky, přesněji RK4 nebo menší <code>dt</code>), <code>draw</code> kreslí. <code>trace</code> přidá graf průběhu. Bez <code>step</code> je to statický nákres překreslovaný posuvníky.')
item('2D: rovinný manipulátor 2R (statický nákres)',js=r'''
Studovna.sim(document.getElementById('sm2'), {
  world: [-2.2, 2.2, -0.6, 2.2],
  controls: [
    { id: 't1', label: '\\(\\theta_1\\)', min: -180, max: 180, value: 40, unit: '°' },
    { id: 't2', label: '\\(\\theta_2\\)', min: -170, max: 170, value: 50, unit: '°' }
  ],
  draw(g, s, p) {
    const r = Math.PI / 180, l1 = 1, l2 = 0.8, a1 = p.t1 * r, a2 = a1 + p.t2 * r;
    const x1 = l1 * Math.cos(a1), y1 = l1 * Math.sin(a1), x2 = x1 + l2 * Math.cos(a2), y2 = y1 + l2 * Math.sin(a2);
    g.grid(0.5);
    g.frame(0, 0, 0, 0.5, { label: '0' });
    g.line(0, 0, x1, y1, { w: 8, c: 'acc2' }); g.line(x1, y1, x2, y2, { w: 6, c: 'acc2' });
    g.circle(0, 0, 0.07, { fill: 'bg' }); g.circle(x1, y1, 0.06, { fill: 'bg' });
    g.frame(x2, y2, a2, 0.35, { label: 'E' });
    g.text(x2, y2, ` (${Studovna.fmt(x2, 3)}; ${Studovna.fmt(y2, 3)}) m`, { dx: 10, dy: -16, c: 'mut', size: 13 });
  }
});''',demo='<div id="sm2"></div>')
item('3D: manipulátor podle Denavitových–Hartenbergových parametrů',js=r'''
const M = Studovna.m3;
Studovna.view3d(document.getElementById('v1'), {
  grid: 1, axes: 0.3, view: { az: -40, el: 22, dist: 4 }, target: [0, 0, 0.5],
  controls: [
    { id: 'q1', label: '\\(\\theta_1\\)', min: -180, max: 180, value: 30, unit: '°' },
    { id: 'q2', label: '\\(\\theta_2\\)', min: -90, max: 90, value: 35, unit: '°' },
    { id: 'q3', label: '\\(\\theta_3\\)', min: -150, max: 150, value: -60, unit: '°' },
    { id: 'fr', label: 'Souřadné systémy kloubů', type: 'check', value: true }
  ],
  draw(g, p) {
    const d = M.deg;
    // DH table: θ, d, a, α
    const dh = [[d(p.q1), 0.5, 0, d(90)], [d(p.q2), 0, 0.7, 0], [d(p.q3), 0, 0.6, 0]];
    let T = M.I(); const P = [M.pos(T)];
    g.cyl(M.I(), 0.12, 0.5, { fill: 'pan' });
    dh.forEach((r, i) => { T = M.mul(T, M.dh(...r)); P.push(M.pos(T)); if (p.fr) g.frame(T, 0.22, String(i + 1)); });
    for (let i = 0; i < P.length - 1; i++) g.line(P[i], P[i + 1], { c: 'acc2', w: 7 });
    P.forEach(q => g.point(q, { c: 'ink', size: 5 }));
  }
});''',demo='<div id="v1"></div>',note='Matice 4×4 v <code>Studovna.m3</code>: <code>rotX/Y/Z</code>, <code>trans</code>, <code>mul</code>, <code>dh(θ, d, a, α)</code>, <code>pos</code>. Prvky: <code>line</code>, <code>poly</code>, <code>point</code>, <code>frame</code>, <code>box</code>, <code>cyl</code>, <code>arrow</code>, <code>text</code>. Ovládání: táhnutí, kolečko, šipky, dvojklik = výchozí pohled.')

# ---------------------------------------------------------------- ostatní
sec('dalsi','Další pravidla','''
<ul>
<li><b>Interaktivní prvky</b> předmětu patří do jeho <code>guide.js</code>, každý do vlastního bloku <code>{ … }</code>, prvek v HTML má <code>id</code>. Používej komponenty z této stránky, ne vlastní kreslení grafů.</li>
<li><b>Výpočty a kalkulačky</b>: vstupy přes <code>Studovna.ui.controls</code>, výsledky formátuj <code>Studovna.fmt(x, 3)</code> (desetinná čárka, znak minus).</li>
<li><b>Tabulky</b> na mobilu: třída <code>stack</code>; široké obsahy obal do <code>.scroll</code>.</li>
<li><b>Video a externí simulátory</b> nevkládej do stránky (soukromí, rychlost) – dej odkaz.</li>
<li><b>Knihovny třetích stran</b> nepřidávej do předmětu. Když něco chybí všem, patří to do <code>engine/</code> (samostatný PR).</li>
<li><b>Přístupnost</b>: <code>alt</code> u obrázků, <code>aria-label</code> u SVG, nic jen barvou (doplň tvar nebo popisek).</li>
</ul>
''')

# ---------------------------------------------------------------- výstup
nav=''.join(f'<a href="#{s["id"]}">{s["title"].split(" ")[0] if s["id"]!="dalsi" else "Další"}</a>' for s in sections)
navnames={'zasady':'Zásady','matematika':'Matematika','boxy':'Boxy','kod':'Kód','obrazky':'Obrázky','schemata':'Schémata','grafy':'Grafy','simulace':'Simulace a 3D','dalsi':'Další'}
nav='<a href="#top">Úvod</a>'+''.join(f'<a href="#{s["id"]}">{navnames[s["id"]]}</a>' for s in sections)
body=[]
scripts=[]
for s in sections:
    h=[f'<section id="{s["id"]}" class="band"><div class="in"><h2>{s["title"]}</h2>{s["intro"]}']
    for it in s['items']:
        h.append(f'<div class="cmp"><h3>{it["title"]}</h3>')
        if it['demo']: h.append(f'<div class="cmp-demo">{it["demo"]}</div>')
        if it['js']:
            scripts.append('{\n'+it['js']+'\n}')
        if it['note']: h.append(f'<p class="cmp-note">{it["note"]}</p>')
        snip=it['snippet']
        if snip is None:
            parts=[]
            if it['demo'] and not it['js']: parts.append(('html',it['demo']))
            if it['js']:
                if it['demo']: parts.append(('html',it['demo']))
                parts.append(('javascript',it['js']))
            for lang,code in parts:
                h.append(f'<details class="cmp-src"{" open" if lang=="javascript" else ""}><summary>Kód ({"HTML" if lang=="html" else "JavaScript – guide.js předmětu"})</summary><pre><code class="language-{lang}">{html.escape(code)}</code></pre></details>')
        elif snip:
            h.append(f'<pre><code class="language-{it["lang"]}">{html.escape(snip)}</code></pre>')
        h.append('</div>')
    h.append('</div></section>')
    body.append(''.join(h))
page=f'''<!DOCTYPE html>
<!-- generated by tools/build_components.py – edit that file, not this one -->
<!-- Live component examples. Update this page whenever a component in engine/ changes. -->
<html lang="cs" data-page="components">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>UAMT studovna: konvence a komponenty</title>
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="guide.css">
<link rel="stylesheet" href="content.css">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&display=swap" rel="stylesheet">
<script src="core.js"></script>
<style>
.cmp{{border-top:1px solid var(--line);padding:22px 0 6px}}
.cmp h3{{font-size:20px;margin:0 0 10px}}
.cmp-demo{{background:var(--bg);margin:0 0 8px}}
.cmp-note{{font-size:14.5px;color:var(--mut)}}
.cmp-note code{{font-size:13px}}
details.cmp-src{{background:none;border:0;margin:4px 0}}
details.cmp-src>summary{{cursor:pointer;font-size:14px;font-weight:600;color:var(--acc2);padding:6px 0}}
.cmp-page{{display:grid;grid-template-columns:260px minmax(0,1fr)}}
.cside{{position:sticky;top:0;height:100vh;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;padding:14px 12px 10px;background:var(--pan2);border-right:1px solid var(--line)}}
.cside a.back{{align-self:flex-start;font:600 14px/1 Inter,sans-serif;color:var(--acc2);text-decoration:none;padding:6px 4px}}
.cside .brand{{font-size:13px;align-self:flex-start}}
.cside-t{{font:600 20px/1.2 "Source Serif 4",Georgia,serif;margin:-2px 0 4px}}
.cside nav.sec{{position:relative;top:auto;flex:1;min-height:0;flex-direction:column;gap:1px;overflow-x:hidden;overflow-y:auto;padding:0;border:0;background:none;scrollbar-width:thin}}
.cside nav.sec a{{white-space:normal;padding:8px 10px;border-left:3px solid transparent;border-radius:0 7px 7px 0;font-weight:500}}
.cside nav.sec a.on{{box-shadow:none;border-left-color:var(--acc);font-weight:700}}
.cside nav.sec .sec-search{{margin:0 0 8px}}
.cside-f{{display:flex;gap:8px;border-top:1px solid var(--line);padding-top:10px}}
@media(max-width:900px){{.cmp-page{{display:block}}.cside{{position:static;height:auto}}.cside nav.sec{{flex-direction:row;overflow-x:auto;overflow-y:hidden}}.cside nav.sec a{{white-space:nowrap}}}}
#top h1{{margin:.2em 0 .3em}}
</style>
</head>
<body class="cmp-page">
<aside class="cside" aria-label="Konvence a komponenty">
<a class="back" href="../index.html">← Předměty</a>
<span class="brand"><i></i><b>UAMT studovna:</b></span>
<div class="cside-t">Konvence a komponenty</div>
<nav class="sec" aria-label="Kapitoly">{nav}</nav>
<div class="cside-f"><button type="button" class="theme-btn" data-theme-toggle></button><button type="button" class="theme-btn" data-fs-toggle></button></div>
</aside>
<div class="cmain">
<header id="top" class="band" style="padding-bottom:12px"><div class="in">
<h1>Jak psát obsah, aby vypadal všude stejně</h1>
<p style="font-size:18px;max-width:72ch">Živé ukázky všech komponent pro příručky a drill: matematika, kód, obrázky, schémata, grafy z teorie řízení, simulace a 3D. Pod každou ukázkou je kód ke zkopírování. Vyzkoušej i přepínač světlého a tmavého režimu.</p>
</div></header>
{''.join(body)}
<footer class="band" style="border-top:1px solid var(--line)"><div class="in"><p class="src">Pravidla jsou shrnutá i v CONTRIBUTING.md v kapitole „Konvence obsahu“. Knihovny: KaTeX (MIT), highlight.js (BSD-3-Clause), viz engine/vendor/README.txt.</p></div></footer>
</div>
<script src="content.js"></script>
<script src="plot.js"></script>
<script src="sim.js"></script>
<script src="guide.js"></script>
<script src="search.js"></script>
<script>
{chr(10).join(scripts)}
</script>
</body>
</html>
'''
import os
out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','engine','components.html')
open(out,'w',encoding='utf-8',newline='\n').write(page)
print('written',os.path.normpath(out),len(page),'chars')
print(len(page))
