# UAMT studovna

Interaktivní přehled a příprava ke zkouškám, předmět po předmětu. U každého předmětu je vidět, co se ke zkoušce chce (povinné penzum, přibližné okruhy, nebo souhrn látky), a k tomu:

- **příručku** – celý předmět na jedné stránce: hlavní myšlenka každého tématu, rozbalovací detaily, interaktivní diagramy, kalkulačky, penzum jako checklist, otázky ke zkoušce s odkazy na výklad, kartičky a slovníček zkratek po najetí myší;
- **drill** – vždy jedna náhodně vygenerovaná otázka (vyber jednu / více, přiřaď, seřaď, pravda–nepravda, výpočet), po odpovědi řešení, vysvětlení a odkaz přímo na místo v příručce;
- **studovnu** – obojí v jednom okně s levým panelem (kapitoly příručky, v drillu témata k procvičení; na mobilu v menu ☰), přepínání bez ztráty pozice a rozpracované otázky;
- **hledání** – Ctrl+K (⌘K) nebo „/“ prohledá celou příručku i slovníček, bez ohledu na diakritiku a koncovky.

Pokrok (statistika drillu, penzum, pozice v příručce) se ukládá jen v prohlížeči uživatele. Vzhled drží barvy VUT / FEKT s namodrale černým tmavým režimem (výchozí); přepínač režimu a celá obrazovka jsou na rozcestníku vpravo nahoře a v předmětu dole v panelu.

Jde o studentský projekt, nikoli o oficiální stránky ústavu.

## Spuštění

**Online:** GitHub Pages – *Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`*. Web běží na **https://uamt-studenti.github.io/uamt-studovna/** (fork běží na `https://<uživatel>.github.io/<název-repozitáře>/`).

**Lokálně:** stačí otevřít `index.html` v prohlížeči (funguje i z disku). Kontrola kotev v `engine/check.html` potřebuje lokální server:

```
python -m http.server 8000
```

a pak `http://localhost:8000/`.

Nic se nekompiluje, žádné závislosti – čisté HTML, CSS a JavaScript.

## Struktura

```
index.html                 rozcestník předmětů
subject.html?p=<id>        studovna (příručka + drill, levý panel); z rozcestníku se otevírá jako index.html#<id>
engine/                    společný kód – stejný pro všechny předměty
  tokens.css               barvy VUT / FEKT, světlý a tmavý režim
  guide.css, guide.js      příručka: styly, penzum, otázky, kartičky, skoky na kotvy
  drill.html, drill.js     drill (engine)
  drill-api.js             stavebnice pro psaní otázek
  glossary.js              slovníček po najetí myší
  search.js                hledání v příručce (Ctrl+K)
  content.js, content.css  vzorce (KaTeX), kód, obrázky, boxy, blokové a časové diagramy
  plot.js                  grafy a teorie řízení (Bode, Nyquist, odezvy, póly, GMK)
  sim.js                   2D simulace, 3D zobrazení, ovládací prvky
  components.html          konvence obsahu a živé ukázky všech komponent
  vendor/                  KaTeX a highlight.js (načítají se jen tam, kde jsou potřeba)
  core.js                  úložiště podle předmětu, zprávy mezi oknem a stránkami, načítání
  check.html?p=<id>     automatická kontrola otázek a kotev předmětu
subjects/
  registry.js              seznam předmětů v rozcestníku
  <id>/
    subject.js             název, kód, popis, informace o zkoušce
    guide.html             obsah příručky
    guide.js               data příručky (penzum, otázky, kartičky) + interaktivní prvky
    questions.js           otázky do drillu
    glossary.js            slovníček zkratek
templates/new-subject/    šablona pro nový předmět
tools/new_subject.py       založí předmět ze šablony a zapíše ho do registru
tools/build_components.py  vygeneruje stránku komponent engine/components.html
tools/pdf_to_text.py       převede PDF z materials/<id>/ na text pro agenta
AGENTS.md, CLAUDE.md       pokyny pro AI agenty (co číst, postup, kdy je hotovo)
```

Princip: **engine = jak to funguje, subjects = co se učí.** Předmět obsahuje jen svůj obsah; vzhled a chování jsou společné, takže všechny předměty vypadají a ovládají se stejně a oprava v enginu se projeví všude.

## Přidání předmětu

S AI agentem (Claude Code, Codex…) stačí napsat, že chceš přidat předmět – agent si přečte `AGENTS.md`, zeptá se na potřebné údaje a postupuje podle něj.

Viz [CONTRIBUTING.md](CONTRIBUTING.md). Zkráceně: `python tools/new_subject.py <id> "<KÓD>" "<Název>"` (nebo zkopírovat `templates/new-subject` do `subjects/<id>`), vyplnit (klidně zatím jen popis, obsah se doplní později), přidat id do `subjects/registry.js` (skript to udělá sám), ověřit v `engine/check.html?p=<id>` a poslat pull request.

### Podklady pro agenta (slajdy, skripta, otázky)

Dej je do složky `materials/<id>/` v kořeni repozitáře, např. `materials/mpc-pov/`. Git ji (i všechna PDF) ignoruje, takže se nikdy nedostane do commitu. Doporučené členění:

```
materials/<id>/
  prednasky/      slajdy z přednášek
  cviceni/        zadání a návody
  zkouska/        otázky ke zkoušce, vzorové písemky, penzum
  poznamky.md     tvoje priority: co je penzum, co vyučující zdůrazňoval, co vynechat
```

Nejvíc pomůžou `poznamky.md` a otázky ke zkoušce – podle nich agent ví, čemu dát váhu. PDF si agent sám jednou převede na text (`python tools/pdf_to_text.py <id>` → `materials/<id>/text/`) a dál čte jen ten, což šetří limity. Velký předmět dělá po kapitolách podle plánu v `materials/<id>/plan.md`.

## Předměty

| Kód | Předmět | Stav |
|---|---|---|
| MPC-AUP | Automatizace procesů | příručka i drill |
| MPC-POV | Počítačové vidění | příručka i drill |
| BPC-PPA | Prostředky průmyslové automatizace | příručka i drill |
| BPC-UIN | Umělá inteligence | příručka i drill |
| BPC-RBM | Robotika a manipulátory | příručka i drill |
