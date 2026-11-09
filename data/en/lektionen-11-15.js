/* Englische Fassung der Web-Lektionen 11–15 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "l11": {
  "en": true,
  "warum": "Selectors are the foundation of CSS. When a style “doesn’t apply”, the selector is to blame in most cases. If you can read selectors confidently, you solve half of all CSS problems in seconds.",
  "bezug": "In lesson 6 you gave elements classes like `class=\"sonne\"`. With `.sonne { ... }` you target them in CSS – a **class selector**. And from lesson 6 you know parents, children and descendants. CSS uses exactly these relationships to find elements.",
  "erklaerung": [
   {
    "titel": "How a CSS rule is built",
    "text": "A CSS rule consists of a **selector** and a **declaration block** in curly braces. Every **declaration** is a pair of **property** and **value**, separated by a colon and ended with a semicolon.",
    "code": "h1 {\n  color: navy;\n  font-size: 32px;\n}",
    "codeTitel": "Selector h1 · two declarations",
    "analogie": "A CSS rule is like a work order: **Who?** (selector: “all first-level headings”) – **What?** (declarations: “colour them dark blue, make them 32 pixels big”).",
    "achtung": "Don’t forget the semicolon `;` after each declaration. If it’s missing, the next line is read as part of the value – and **both** declarations are ignored."
   },
   {
    "titel": "Where does CSS go?",
    "text": "There are three places:\n\n- **External file** `style.css`, linked with `<link>` (lesson 9) – the normal case.\n- A `<style>` element in the `<head>` – for small tests.\n- The `style` attribute directly on the element: `<p style=\"color: red\">` – avoid it if you can, because it is hard to maintain.\n\nIn the code lab you write CSS in the `style.css` tab. The lab connects it to your HTML automatically."
   },
   {
    "titel": "The most important selectors",
    "text": "- `p` – **element selector**: all `<p>`\n- `.card` – **class selector**: all elements with `class=\"card\"`\n- `#header` – **id selector**: the one element with `id=\"header\"`\n- `nav a` – **descendant selector** (space): all `<a>` anywhere inside `<nav>`\n- `ul > li` – **child selector**: only `<li>` that sit *directly* in a `<ul>`\n- `h1, h2` – **grouping** (comma): the same styles for both\n- `p.hint` – **combination**: only `<p>` with the class `hint` (no space!)\n- `*` – **universal selector**: all elements",
    "achtung": "`.card p` (with a space) means: “`<p>` inside `.card`”. `p.card` (without a space) means: “a `<p>` that itself has the class `card`”. A single space changes the meaning completely."
   },
   {
    "titel": "Who wins? Cascade and specificity",
    "text": "When two rules set the same property for the same element, this decides:\n\n1. **Specificity** – how precise the selector is: id selector > class selector > element selector.\n2. With equal specificity, the **later** rule in the code wins.\n\nThe “C” in CSS stands for *cascading*: styles flow from top to bottom like a waterfall, and more precise rules win.",
    "code": "p { color: gray; }\n.hint { color: orange; }   /* beats p */\n#important { color: red; }      /* beats .hint */"
   }
  ],
  "andersErklaert": "Imagine you are a teacher and want to give instructions to your class:\n\n- `p { ... }` → “**All students**: please stand up.” (element selector)\n- `.glasses { ... }` → “**Everyone with glasses**: please stand up.” (class – several possible)\n- `#anna { ... }` → “**Anna**: please stand up.” (id – exactly one person)\n- `.row1 .glasses` → “Everyone with glasses **in row 1**.” (descendant)\n\nIf you first say “Everyone sit down” and then “Anna stays standing”, the more precise instruction applies to Anna. That is specificity.",
  "beispiele": [
   {
    "titel": "Selectors in action",
    "html": "<nav>\n  <a href=\"#\">Home</a>\n  <a href=\"#\">Planets</a>\n</nav>\n<h1>Planets</h1>\n<p>Introduction</p>\n<ul class=\"list\">\n  <li>Mercury</li>\n  <li class=\"home\">Earth</li>\n</ul>\n<p class=\"hint\">Pluto is no longer a planet.</p>\n<p id=\"source\">Source: NASA</p>",
    "code": "p {\n  color: #555;\n}\n\n.hint {\n  color: darkorange;\n}\n\n#source {\n  font-size: 12px;\n}\n\nnav a {\n  margin-right: 12px;\n}\n\n.list > li {\n  color: steelblue;\n}\n\nli.home {\n  font-weight: bold;\n}\n\nh1, h2 {\n  font-family: Georgia, serif;\n}",
    "zeilen": {
     "1": "**Element selector**: all paragraphs turn grey.",
     "5": "**Class selector**: the hint paragraph turns orange. It beats `p` because a class is more specific.",
     "9": "**id selector**: only the element with `id=\"source\"`.",
     "13": "**Descendant selector** (space): only links *inside* the navigation.",
     "17": "**Child selector** (`>`): only `<li>` that sit directly in `.list`.",
     "21": "**Combination** without a space: an `<li>` that itself has the class `home`.",
     "25": "**Grouping** (comma): the same font for h1 and h2."
    },
    "variante": {
     "titel": "Variant: one space too many",
     "code": "p {\n  color: #555;\n}\n\n.hint {\n  color: darkorange;\n}\n\n#source {\n  font-size: 12px;\n}\n\nnav a {\n  margin-right: 12px;\n}\n\n.list > li {\n  color: steelblue;\n}\n\nli .home {\n  font-weight: bold;\n}\n\nh1, h2 {\n  font-family: Georgia, serif;\n}",
     "erklaerung": "`li .home` (with a space) looks for an element with the class `home` **inside** an `<li>`. There is none – “Earth” is no longer bold. A classic mistake that produces no error message."
    },
    "fehler": [
     {
      "titel": "Dot forgotten",
      "code": "hint {\n  color: orange;\n}",
      "erklaerung": "Without the dot, CSS looks for an **element** called `<hint>` – there is none. Classes always need the dot `.`, ids the hash `#`."
     },
     {
      "titel": "Colon or semicolon missing",
      "erklaerung": "Line 2: the colon is missing. Line 3: the semicolon is missing, so `margin: 0` is read as part of the font-size value. The lab shows you both mistakes."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Style the planet list",
   "text": "The HTML is finished – you only write CSS. For every requirement, use the **fitting** selector. Don’t change the HTML.",
   "anforderungen": [
    "All paragraphs `<p>` get the text colour `dimgray`.",
    "Headings `h1` and `h2` together (with **one** rule) get the colour `midnightblue`.",
    "All elements with the class `planet` get the font weight `bold`.",
    "The element with the id `sonne` (sun) gets the colour `orange`.",
    "Only links **in the navigation** get the colour `teal`.",
    "Only `<li>` that sit **directly** in `.liste` (list) get `font-size: 18px`."
   ],
   "erlaubt": [
    "Element, class, id, descendant and child selectors, grouping",
    "The properties `color`, `font-weight`, `font-size`"
   ],
   "start": {
    "html": "<nav>\n  <a href=\"#\">Home</a>\n  <a href=\"#\">Planets</a>\n</nav>\n<h1>Our solar system</h1>\n<p>At the centre is the <span id=\"sonne\">sun</span>.</p>\n<h2>The planets</h2>\n<ul class=\"liste\">\n  <li class=\"planet\">Mercury</li>\n  <li class=\"planet\">Venus</li>\n  <li class=\"planet\">Earth\n    <ul>\n      <li>Moon</li>\n    </ul>\n  </li>\n</ul>\n<p>More on <a href=\"#\">this page</a>.</p>",
    "css": "/* Write your rules here */\n"
   },
   "checks": [
    {
     "label": "`p` → colour `dimgray`"
    },
    {
     "label": "`h1, h2` grouped → colour `midnightblue`",
     "tipp": "Grouping means: both selectors separated by a comma in front of **one** block."
    },
    {
     "label": "`.planet` → `font-weight: bold`"
    },
    {
     "label": "`#sonne` → colour `orange`"
    },
    {
     "label": "`nav a` → colour `teal`"
    },
    {
     "label": "`.liste > li` → `font-size: 18px`"
    },
    {
     "label": "No CSS errors (colons, semicolons, braces)"
    }
   ],
   "hilfen": [
    "Turn every requirement into a question: whom do I want to hit – all of one type, all of a group, exactly one, or only those in a certain place? That tells you the kind of selector.",
    "Type → `p`. Group (class) → `.planet`. Exactly one (id) → `#sonne`. In a place → descendant with a space `nav a`. Only direct children → `.liste > li`. Two elements with one rule → comma `h1, h2`.",
    {
     "text": "Skeleton:",
     "code": "p {\n  color: ___;\n}\n\n___, ___ {\n  color: midnightblue;\n}\n\n.___ {\n  font-weight: bold;\n}\n\n___sonne {\n  color: orange;\n}\n\nnav ___ {\n  color: teal;\n}\n\n.liste ___ li {\n  font-size: 18px;\n}"
    },
    {
     "text": "A comparable example with other elements:",
     "code": "/* all quotes */\nblockquote { color: gray; }\n\n/* two elements, one rule */\nh3, h4 { color: darkgreen; }\n\n/* only images in the footer */\nfooter img { width: 40px; }\n\n/* only direct children of the table */\n.table > tr { background: #eee; }",
     "erklaerung": "The selector always describes **whom** and **where**. Space = anywhere inside, `>` = directly inside, comma = both."
    }
   ],
   "loesung": {
    "erklaerung": "Every rule uses the selector that hits exactly the desired elements. Note `.liste > li`: the “Moon” sits in an inner list and is **not** a direct child of `.liste` – it only gets the 18px indirectly, by inheriting the font size from its parent `<li>`. The link in the last paragraph stays uncoloured because it isn’t inside `<nav>`."
   }
  },
  "zusatzaufgabe": {
   "titel": "Translating selectors",
   "text": "For every selector in the starter code, write a comment in **your own words** saying which elements it hits. Example: `/* all links inside nav */`. Check your guess by giving a rule a striking colour.",
   "start": {
    "html": "<nav><a href=\"#\">A</a></nav>\n<div class=\"box\"><p>One</p><p class=\"x\">Two</p></div>\n<p class=\"x\">Three</p>"
   }
  },
  "quiz": [
   {
    "frage": "Which selector hits **all** elements with `class=\"card\"`?",
    "optionen": [
     "`card`",
     "`#card`",
     "`.card`",
     "`*card`"
    ],
    "erklaerung": "Classes are targeted with a dot: `.card`. `#card` would be an id, `card` without a character an element called `<card>`."
   },
   {
    "art": "Prediction",
    "frage": "What colour is the text?",
    "code": "<p class=\"info\" id=\"one\">Hello</p>\n\np { color: black; }\n#one { color: red; }\n.info { color: blue; }",
    "optionen": [
     "black",
     "red",
     "blue",
     "The browser mixes the colours"
    ],
    "erklaerung": "The id selector `#one` is the most specific and wins – even though `.info` comes later in the code. The order only decides when specificity is **equal**."
   },
   {
    "frage": "What is the difference between `.menu a` and `.menu > a`?",
    "optionen": [
     "None",
     "`.menu a` hits all links inside (even deeply nested), `.menu > a` only direct children",
     "`>` means “greater than”",
     "`.menu > a` hits links outside .menu"
    ],
    "erklaerung": "Space = descendant (any depth). `>` = direct child (exactly one level)."
   },
   {
    "art": "Find the bug",
    "frage": "Why doesn’t the text turn red?",
    "code": "p {\n  color red;\n}",
    "optionen": [
     "`p` is not a valid selector",
     "The colon between property and value is missing",
     "`red` is not a valid colour",
     "A dot before p is missing"
    ],
    "erklaerung": "A declaration always needs `property: value;`. Without the colon the browser doesn’t understand the line and ignores it."
   },
   {
    "art": "Practice",
    "frage": "Write a rule that colours all links `<a>` inside `<footer>` grey (`gray`).",
    "erklaerung": "The descendant selector `footer a` hits all links anywhere inside the footer.",
    "tipp": "Descendant = two selectors with a space in between."
   }
  ],
  "abschluss": {
   "gelernt": [
    "A CSS rule: selector { property: value; }",
    "Element, class (`.`), id (`#`), descendant (space), child (`>`) selectors and grouping (`,`).",
    "Specificity: id > class > element; on a tie the later rule wins.",
    "A single space in a selector can change its meaning completely."
   ],
   "begriffe": [
    {
     "begriff": "Selector",
     "erklaerung": "Decides which elements a rule hits."
    },
    {
     "begriff": "Declaration",
     "erklaerung": "A pair of property and value: `color: red;`"
    },
    {
     "begriff": "Descendant selector",
     "erklaerung": "`a b` – b anywhere inside a."
    },
    {
     "begriff": "Child selector",
     "erklaerung": "`a > b` – b directly inside a."
    },
    {
     "begriff": "Specificity",
     "erklaerung": "The weight of a selector: id > class > element."
    },
    {
     "begriff": "Cascade",
     "erklaerung": "The rules that resolve contradicting styles."
    }
   ],
   "wiederholen": [
    "Explaining `.a b` vs. `a.b` vs. `.a > b`.",
    "Predicting which of two rules wins."
   ],
   "bonus": "Find out what the selectors `li:first-child` and `a[href^=\"https\"]` hit (tip: pseudo-classes and attribute selectors). Try both in the lab. Pseudo-classes are the topic of lesson 20.",
   "vorschau": "**Lesson 12** is about colour and type: colours in hex, RGB and HSL, font families with fallbacks and good readability through line height and contrast."
  }
 },
 "l12": {
  "en": true,
  "warum": "Typography and colour decide whether an application looks professional and readable. And colour codes like `#2dd4bf` meet you in every design tool, every style guide handover and every conversation with designers.",
  "bezug": "In lesson 11 you set colours with names like `orange`. Today you learn which other formats exist and why `rgba()` is so handy for glow effects – such as a glowing sun.",
  "erklaerung": [
   {
    "titel": "Colour formats",
    "text": "- **Name**: `red`, `teal`, `midnightblue` – quick but limited (about 140 names).\n- **Hex**: `#ff8800` – two characters each for red, green, blue, from `00` (nothing) to `ff` (full). Short form: `#f80`.\n- **RGB**: `rgb(255, 136, 0)` – the same parts as numbers from 0 to 255.\n- **HSL**: `hsl(32, 100%, 50%)` – hue (0–360° on the colour wheel), saturation, lightness. Good for variations: change the lightness = lighter/darker version.\n- **Transparency**: `rgba(0, 0, 0, 0.5)` or `hsl(32 100% 50% / 0.5)` – the last value is the opacity (0 = invisible, 1 = full).",
    "analogie": "RGB is like **mixing light** with three torches (red, green, blue). All three full = white, all off = black. HSL is like a **colour wheel with two sliders**: first pick the hue, then set the strength and the lightness."
   },
   {
    "titel": "Fonts with fallbacks",
    "text": "`font-family` takes a **list** of fonts. The browser uses the first one that is available on the device. At the end there is always a **generic family** as the last lifeline: `serif` (with little feet), `sans-serif` (without), `monospace` (equally wide characters, for code) or `system-ui` (the system font).",
    "code": "body {\n  font-family: \"Segoe UI\", Arial, sans-serif;\n}",
    "achtung": "Font names with spaces belong in quotation marks: `\"Segoe UI\"`. Generic families like `sans-serif` **never** go in quotation marks – otherwise the browser looks for a font literally called “sans-serif”."
   },
   {
    "titel": "Size, weight, line height",
    "text": "- `font-size` – font size. `16px` is the default. With `rem` you give sizes relative to the base size: `2rem` = twice as big (more in lesson 15).\n- `font-weight` – stroke weight: `normal` (400), `bold` (700), or numbers from 100 to 900.\n- `line-height` – line height. Give it **without a unit** (e.g. `1.6`): then it is always 1.6 times the font size. For running text, values between 1.4 and 1.7 read well.\n- `text-align` – alignment: `left`, `center`, `right`, `justify`.\n- `letter-spacing`, `text-transform: uppercase` – for small labels."
   },
   {
    "titel": "Contrast and inheritance",
    "text": "Text must stand out clearly from the background. Light grey on white looks elegant but is hard to read for many people. Guideline for running text: a contrast ratio of at least **4.5 : 1** (you can check it with the developer tools).\n\nGood to know: font and colour properties are **inherited**. If you set `font-family` and `color` on the `body`, all elements inside take over these values – as long as they don’t set something else themselves."
   }
  ],
  "andersErklaert": "Think of designing an **invitation card**:\n\n- At the print shop you choose the colour by name (“royal blue”), by colour number (hex) or by describing the mix (RGB).\n- For the font you say: “Segoe UI if possible. If you don’t have it, Arial. And if nothing works, any font without little feet.” – that’s the fallback list.\n- The line height is the space between the lines: too tight looks squashed, too wide falls apart.\n\nAnd inheritance: if you tell the whole card “write everything in blue”, you don’t have to tell every sentence separately.",
  "beispiele": [
   {
    "titel": "A readable article",
    "html": "<article>\n  <p class=\"label\">Astronomy</p>\n  <h1>Why does the sun shine?</h1>\n  <p>In its core, hydrogen nuclei fuse into helium. This releases an enormous amount of energy – as light and heat.</p>\n  <p class=\"note\">Never look directly into the sun.</p>\n</article>",
    "code": "body {\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 18px;\n  line-height: 1.6;\n  color: #333333;\n  background: #fdfcf8;\n}\n\nh1 {\n  font-family: system-ui, sans-serif;\n  font-weight: 800;\n  color: hsl(220, 60%, 25%);\n}\n\n.label {\n  font-family: system-ui, sans-serif;\n  font-size: 0.75rem;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: rgb(13, 148, 136);\n}\n\n.note {\n  background: rgba(255, 140, 0, 0.15);\n  padding: 8px;\n}",
    "zeilen": {
     "2": "Font list: Georgia, otherwise Times New Roman, otherwise any serif font. Names with spaces in quotation marks.",
     "4": "Line height **without a unit**: 1.6 times the font size.",
     "5": "Hex colour for the text. Almost-black is more pleasant than pure `#000`.",
     "12": "**HSL**: hue 220° (blue), 60 % saturation, 25 % lightness → dark blue.",
     "16": "`rem` = relative to the document’s base font size.",
     "17": "Letter spacing in `em` – grows with the font size.",
     "18": "Upper case via CSS – in the HTML the text stays written normally.",
     "19": "**RGB**: the same teal colour as `#0d9488`.",
     "23": "**RGBA**: orange with only 15 % opacity – a subtle background."
    },
    "variante": {
     "titel": "Variant: hard to read",
     "code": "body {\n  font-family: Georgia, \"Times New Roman\", serif;\n  font-size: 13px;\n  line-height: 1;\n  color: #cccccc;\n  background: #fdfcf8;\n}\n\nh1 {\n  font-family: system-ui, sans-serif;\n  font-weight: 800;\n  color: hsl(220, 60%, 25%);\n}\n\n.label {\n  font-family: system-ui, sans-serif;\n  font-size: 0.75rem;\n  letter-spacing: 0.1em;\n  text-transform: uppercase;\n  color: rgb(13, 148, 136);\n}\n\n.note {\n  background: rgba(255, 140, 0, 0.15);\n  padding: 8px;\n}",
     "erklaerung": "Three small changes make the text hard to read: a font that is too small, line height 1 (the lines stick together) and light grey on white (far too little contrast). Open both versions in the lab and compare."
    },
    "fehler": [
     {
      "titel": "Generic font in quotation marks",
      "erklaerung": "`\"sans-serif\"` in quotation marks is searched for as a font with exactly this name – there is none. Write generic families without quotation marks."
     },
     {
      "titel": "Hex colour without the hash",
      "erklaerung": "Without `#` the value is invalid, and the browser ignores the line. The lab reports: “The value is invalid for color”."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Typography for your learning book",
   "text": "Style the given article so it looks readable and harmonious. Deliberately use **different colour formats**.",
   "anforderungen": [
    "`body`: a font list that ends with a **generic family** (`serif`, `sans-serif`, `system-ui` …).",
    "`body`: a line height **without a unit** between 1.4 and 1.8.",
    "`body`: a text colour as a **hex value**.",
    "`h1`: a font size in `rem`.",
    "`h1`: a colour as `rgb()` or `hsl()`.",
    "`.merke` (German for “remember”): a semi-transparent background with `rgba()` or `hsl(... / ...)`."
   ],
   "erlaubt": [
    "`font-family`, `font-size`, `font-weight`, `line-height`, `color`, `background`, `text-align`, `letter-spacing`, `padding`"
   ],
   "start": {
    "html": "<article>\n  <h1>My learning book: week 2</h1>\n  <p>This week I learned how to structure pages with HTML. Now comes styling with CSS.</p>\n  <p class=\"merke\">Remember: font and colour settings are inherited by child elements.</p>\n  <p>Next I’ll get to know the box model.</p>\n</article>",
    "css": "/* Style body, h1 and .merke */\n"
   },
   "checks": [
    {
     "label": "`body`: font list ends with a generic family",
     "tipp": "Put the generic family without quotation marks at the end of the list."
    },
    {
     "label": "`body`: `line-height` without a unit, 1.4 to 1.8"
    },
    {
     "label": "`body`: text colour as a hex value"
    },
    {
     "label": "`h1`: font size in `rem`"
    },
    {
     "label": "`h1`: colour with `rgb()` or `hsl()`"
    },
    {
     "label": "`.merke`: semi-transparent background"
    },
    {
     "label": "No CSS errors"
    }
   ],
   "hilfen": [
    "Start with the `body`: everything you set there is inherited by the other elements. After that, `h1` and `.merke` only need their differences.",
    "Font list: `font-family: \"Segoe UI\", Arial, sans-serif;`. Line height as a plain number, e.g. `1.6`. Hex: `#` plus 3 or 6 characters. rem: e.g. `2.2rem`. RGB: `rgb(red, green, blue)`. Transparency: `rgba(red, green, blue, 0.2)`.",
    {
     "text": "Skeleton:",
     "code": "body {\n  font-family: ___, ___;\n  line-height: ___;\n  color: #___;\n}\n\nh1 {\n  font-size: ___rem;\n  color: rgb(___, ___, ___);\n}\n\n.merke {\n  background: rgba(___, ___, ___, ___);\n  padding: 10px;\n}"
    },
    {
     "text": "A comparable example for a **menu card**:",
     "code": "body {\n  font-family: Garamond, Georgia, serif;\n  line-height: 1.5;\n  color: #2b2b2b;\n}\n\nh1 {\n  font-size: 2.5rem;\n  color: hsl(10, 70%, 35%);\n}\n\n.dish-of-the-day {\n  background: rgba(200, 160, 40, 0.2);\n}",
     "erklaerung": "The body sets the foundation, h1 and the highlight deviate deliberately. The transparency in the last block keeps the background subtle."
    }
   ],
   "loesung": {
    "erklaerung": "The font list ends with `sans-serif` as the lifeline. The line height 1.6 without a unit adapts to every font size. Hex for the running text, HSL for the heading, RGBA for the subtle note box. `max-width` and `margin: 0 auto` (a preview of lessons 13 and 15) limit the line length – that improves readability too."
   }
  },
  "zusatzaufgabe": {
   "titel": "One colour, four spellings",
   "text": "Give the four paragraphs in the starter code the same colour – once as a name, once as hex, once as RGB, once as HSL. When all four look the same, you’ve done it. Tip: `teal` is `#008080`."
  },
  "quiz": [
   {
    "frage": "What does the last value in `rgba(0, 0, 0, 0.3)` mean?",
    "optionen": [
     "Lightness",
     "Opacity: 30 % visible",
     "Amount of blue",
     "Font size"
    ],
    "erklaerung": "The fourth value (alpha) is the opacity from 0 (invisible) to 1 (full). 0.3 = 30 % opaque – ideal for shadows and subtle backgrounds."
   },
   {
    "frage": "Why does `font-family` usually end with `sans-serif` or `serif`?",
    "optionen": [
     "Because otherwise the browser shows an error",
     "As a lifeline in case none of the named fonts is available",
     "Because it’s the most beautiful font",
     "To make the font bold"
    ],
    "erklaerung": "Not every device has every font. The generic family makes sure that at least a fitting kind of font is used."
   },
   {
    "art": "Prediction",
    "frage": "What colour is the text in the `<span>`?",
    "code": "<p class=\"intro\">Hello <span>world</span></p>\n\n.intro { color: darkgreen; }",
    "optionen": [
     "black (default)",
     "dark green – the colour is inherited",
     "The span stays invisible",
     "blue like a link"
    ],
    "erklaerung": "`color` is **inherited**: the `<span>` takes over the colour of its parent, as long as no rule of its own says otherwise."
   },
   {
    "frage": "Why is `line-height` best given **without a unit** (e.g. `1.6`)?",
    "optionen": [
     "Because units are forbidden",
     "Because the line height is then always calculated relative to the font size in question – for child elements too",
     "Because it’s shorter",
     "Because otherwise the text disappears"
    ],
    "erklaerung": "A value without a unit is inherited as a factor. A big heading automatically gets a correspondingly bigger line height. With `px`, a fixed value would be inherited that is too tight for big text."
   },
   {
    "frage": "A designer delivers light grey text (#bbbbbb) on a white background. What do you point out?",
    "muster": "The **contrast** is too low. Many people – for example with poor eyesight, on a phone in the sun or on a bad screen – find the text hard to read. For running text the contrast ratio should be at least 4.5 : 1. I would suggest choosing a clearly darker colour and measuring the contrast with a checking tool (e.g. in the developer tools)."
   }
  ],
  "abschluss": {
   "gelernt": [
    "Colours as name, hex, RGB, HSL – with transparency via rgba/hsl.",
    "Font lists end with a generic family.",
    "line-height without a unit, readable between 1.4 and 1.7.",
    "Font and colour are inherited; contrast is a must for readability."
   ],
   "begriffe": [
    {
     "begriff": "Hex colour",
     "erklaerung": "`#rrggbb` – red, green, blue as hexadecimal numbers."
    },
    {
     "begriff": "RGB / RGBA",
     "erklaerung": "A colour from red, green, blue (0–255), optionally with opacity."
    },
    {
     "begriff": "HSL",
     "erklaerung": "Hue, saturation, lightness."
    },
    {
     "begriff": "Generic font family",
     "erklaerung": "`serif`, `sans-serif`, `monospace` – the last lifeline."
    },
    {
     "begriff": "line-height",
     "erklaerung": "Line height; without a unit = a factor of the font size."
    },
    {
     "begriff": "Inheritance",
     "erklaerung": "Child elements take over certain values from their parent."
    },
    {
     "begriff": "Contrast",
     "erklaerung": "The difference in lightness between text and background."
    }
   ],
   "wiederholen": [
    "Reading a colour in hex, RGB and HSL.",
    "Explaining why the font list ends with a generic family."
   ],
   "bonus": "Include a Google Font: pick a font on fonts.google.com and add the offered `<link>` to your HTML (the lab allows Google Fonts). Use it for the heading. Careful: external fonts send the IP address to Google when loading – that’s why real projects in the EU often host fonts locally. Note that in your knowledge base.",
   "vorschau": "In **lesson 13** you get to know spacing: `margin`, `padding` and `border` – the three tools you use to give elements room and borders."
  }
 },
 "l13": {
  "en": true,
  "warum": "Spacing makes the difference between “somehow glued together” and “professionally designed”. You’ll write hardly any CSS property more often.",
  "bezug": "Until now your elements stuck directly to each other. Today you meet borders – including `border-radius`, which turns a square into a round planet – and the two kinds of spacing around them.",
  "erklaerung": [
   {
    "titel": "Three layers around the content",
    "text": "- `padding` – **inner spacing** between content and border. The element’s background reaches into the padding.\n- `border` – the **border**.\n- `margin` – **outer spacing** to other elements. It is always transparent.",
    "analogie": "A **picture in a picture frame**: the photo is the content. The mount (the white card around the photo) is the **padding**. The wooden frame is the **border**. The distance to the next picture on the wall is the **margin**."
   },
   {
    "titel": "Shorthand: 1 to 4 values",
    "text": "Margin and padding exist for every side separately (`padding-top`, `-right`, `-bottom`, `-left`) – or short:\n\n- `padding: 10px;` – all four sides\n- `padding: 10px 20px;` – top/bottom 10, left/right 20\n- `padding: 10px 20px 30px;` – top 10, left/right 20, bottom 30\n- `padding: 10px 20px 30px 40px;` – top, right, bottom, left\n\nMemory aid for four values: **clockwise from 12 o’clock** (top, right, bottom, left).",
    "code": ".card {\n  padding: 16px 24px;     /* top/bottom 16, left/right 24 */\n  margin: 0 0 20px;       /* only bottom 20 */\n}"
   },
   {
    "titel": "Borders and corners",
    "text": "`border` combines three values: **width, style, colour** – e.g. `border: 2px solid #ccc;`. Styles include `solid`, `dashed`, `dotted`. Single sides are possible too: `border-left: 4px solid teal;`.\n\n`border-radius` rounds the corners. `50%` turns a square into a circle – just like your planets.",
    "achtung": "`border: 2px #ccc;` without a style shows **nothing**, because the default style is `none`. The style (`solid`) is required."
   },
   {
    "titel": "Centring with margin: 0 auto",
    "text": "A block element with a fixed or maximum width can be centred horizontally by setting `auto` as the outer spacing on the left and right. The browser then distributes the free space evenly.\n\nExtra knowledge: when two vertical margins meet, they are not added up – the larger one wins (*margin collapsing*). So don’t be surprised if 20px + 20px gives only 20px of space.",
    "code": ".content {\n  max-width: 600px;\n  margin: 0 auto;\n}"
   }
  ],
  "andersErklaert": "Think of a **parcel**:\n\n- The content is what you are sending.\n- **padding** is the padding material in the box – it protects the content and belongs to the parcel.\n- **border** is the cardboard wall.\n- **margin** is the space you leave between two parcels on the shelf. It doesn’t belong to the parcel itself.\n\nIf you paint the parcel in colour (background), the box gets colourful – including the padding material, but not the space on the shelf (margin).",
  "beispiele": [
   {
    "titel": "An info card",
    "html": "<div class=\"card\">\n  <h2>Mars</h2>\n  <p>The red planet has two small moons.</p>\n  <a class=\"button\" href=\"#\">Learn more</a>\n</div>\n<div class=\"card\">\n  <h2>Venus</h2>\n  <p>The hottest planet in the solar system.</p>\n</div>",
    "code": "body {\n  font-family: system-ui, sans-serif;\n  background: #f1f5f9;\n}\n\n.card {\n  max-width: 360px;\n  margin: 0 auto 20px;\n  padding: 20px 24px;\n  background: white;\n  border: 1px solid #d0d7e2;\n  border-left: 5px solid tomato;\n  border-radius: 10px;\n}\n\n.card h2 {\n  margin: 0 0 8px;\n}\n\n.button {\n  display: inline-block;\n  padding: 8px 16px;\n  border-radius: 999px;\n  background: tomato;\n  color: white;\n}",
    "zeilen": {
     "8": "A limited width – a requirement for centring.",
     "9": "Top 0, left/right `auto` (centred), bottom 20px of space to the next card.",
     "10": "Inner spacing: top/bottom 20px, left/right 24px.",
     "12": "A border on all sides: width, style, colour.",
     "13": "The left side is then **overridden** with a thicker coloured border (the later rule wins).",
     "14": "Rounded corners.",
     "18": "Browsers give headings a default margin. Here it is removed at the top.",
     "22": "Links are inline elements. `inline-block` lets vertical padding take up space.",
     "24": "A very large radius gives a “pill shape”."
    },
    "variante": {
     "titel": "Variant: margin instead of padding",
     "code": "body {\n  font-family: system-ui, sans-serif;\n  background: #f1f5f9;\n}\n\n.card {\n  max-width: 360px;\n  margin: 20px auto 20px;\n  padding: 0;\n  background: white;\n  border: 1px solid #d0d7e2;\n  border-left: 5px solid tomato;\n  border-radius: 10px;\n}\n\n.card h2 {\n  margin: 0 0 8px;\n}\n\n.button {\n  display: inline-block;\n  padding: 8px 16px;\n  border-radius: 999px;\n  background: tomato;\n  color: white;\n}",
     "erklaerung": "Without padding the text sticks directly to the border – it immediately looks squashed. Space **inside** a card is padding, space **between** cards is margin."
    },
    "fehler": [
     {
      "titel": "Border without a style",
      "erklaerung": "Without a style (`solid`, `dashed` …) no border is drawn."
     },
     {
      "titel": "Centring without a width",
      "erklaerung": "A block element is as wide as possible by default – there is no free space to distribute. `margin: 0 auto` only works with `width` or `max-width`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "A quote box",
   "text": "Style the quote box (class `zitat`, German for “quote”) and the button (class `knopf`) in the starter code. Use the shorthands.",
   "anforderungen": [
    "`.zitat` has a `max-width` and is centred horizontally with `margin` (left and right `auto`).",
    "`.zitat` has an inner spacing with **two** values (top/bottom and left/right different).",
    "`.zitat` has a left border with width, style and colour (`border-left`).",
    "`.zitat` has rounded corners.",
    "`.knopf` has inner spacing and rounded corners."
   ],
   "erlaubt": [
    "`margin`, `padding`, `border`, `border-left`, `border-radius`, `max-width`, `background`, `color`, `display`"
   ],
   "start": {
    "html": "<blockquote class=\"zitat\">\n  <p>First make it work, then make it nice, then make it fast.</p>\n  <a class=\"knopf\" href=\"#\">More quotes</a>\n</blockquote>"
   },
   "checks": [
    {
     "label": "`.zitat` has a `max-width`"
    },
    {
     "label": "`.zitat`: `margin` left and right `auto`"
    },
    {
     "label": "`.zitat`: `padding` with two values"
    },
    {
     "label": "`.zitat`: left border with a style"
    },
    {
     "label": "`.zitat`: left border with a width"
    },
    {
     "label": "`.zitat`: rounded corners"
    },
    {
     "label": "`.knopf`: inner spacing"
    },
    {
     "label": "`.knopf`: rounded corners"
    }
   ],
   "hilfen": [
    "For each requirement think: is it about space **inside** the box, the **edge** or space **outside**? That decides whether you need padding, border or margin.",
    "Centring: `max-width` plus `margin: 0 auto;`. Two values for padding: `padding: 16px 24px;`. Left border: `border-left: 4px solid colour;`. Corners: `border-radius: 8px;`.",
    {
     "text": "Skeleton:",
     "code": ".zitat {\n  background: white;\n  max-width: ___px;\n  margin: ___ ___;\n  padding: ___ ___;\n  border-left: ___ ___ ___;\n  border-radius: ___;\n}\n\n.knopf {\n  display: inline-block;\n  background: #0f766e;\n  color: white;\n  padding: ___;\n  border-radius: ___;\n}"
    },
    {
     "text": "The info card in section C is a directly comparable example. Look especially at lines 8–14 and 21–25 there (with “Show explanation”)."
    }
   ],
   "loesung": {
    "erklaerung": "`max-width` plus `margin: 40px auto` centres the box and gives it room at the top and bottom. The padding with two values gives more room at the sides than at the top/bottom. `border-left` sets width, style and colour in one line."
   }
  },
  "zusatzaufgabe": {
   "titel": "Making the box visible with colours",
   "text": "In the starter code every element has a coloured background. Change the box’s `padding`, `border` and `margin` one after the other and watch which colour appears where. Then write as a comment: which spacing takes on the box’s background colour, and which doesn’t?"
  },
  "quiz": [
   {
    "frage": "What does `margin: 10px 20px;` mean?",
    "optionen": [
     "top 10, bottom 20",
     "top/bottom 10, left/right 20",
     "left 10, right 20",
     "all sides 30"
    ],
    "erklaerung": "Two values: the first applies to top and bottom, the second to left and right."
   },
   {
    "frage": "Which spacing takes on the element’s **background colour**?",
    "optionen": [
     "margin",
     "padding",
     "both",
     "neither"
    ],
    "erklaerung": "The background covers the content and the padding, up to under the border. The margin is always transparent."
   },
   {
    "art": "Find the bug",
    "frage": "Why can’t you see a border?",
    "code": ".box {\n  border: 3px blue;\n}",
    "optionen": [
     "3px is too thin",
     "The border style (e.g. `solid`) is missing",
     "`blue` is invalid",
     "border always needs border-radius"
    ],
    "erklaerung": "Without a style the border is `none`. Correct: `border: 3px solid blue;`."
   },
   {
    "art": "Prediction",
    "frage": "Two paragraphs sit one below the other. The first has `margin-bottom: 30px`, the second `margin-top: 20px`. How big is the space between them?",
    "optionen": [
     "50px",
     "30px",
     "20px",
     "10px"
    ],
    "erklaerung": "Vertical margins **collapse** (margin collapsing): the larger value wins. That surprises many people – remember it for debugging."
   },
   {
    "art": "Practice",
    "frage": "Write the declaration that gives an element 0 inner spacing at the top, 8px on the right, 16px at the bottom and 24px on the left – in one line.",
    "erklaerung": "Four values clockwise: top, right, bottom, left.",
    "tipp": "Clockwise from 12 o’clock."
   }
  ],
  "abschluss": {
   "gelernt": [
    "padding = inside, border = edge, margin = outside.",
    "Shorthand with 1–4 values (clockwise).",
    "`border` needs width, style and colour; `border-radius` rounds corners.",
    "`max-width` + `margin: 0 auto` centres blocks; vertical margins collapse."
   ],
   "begriffe": [
    {
     "begriff": "padding",
     "erklaerung": "Inner spacing between content and border."
    },
    {
     "begriff": "margin",
     "erklaerung": "Outer spacing to other elements (transparent)."
    },
    {
     "begriff": "border",
     "erklaerung": "Border: width, style, colour."
    },
    {
     "begriff": "border-radius",
     "erklaerung": "Rounded corners; 50 % gives a circle."
    },
    {
     "begriff": "margin: 0 auto",
     "erklaerung": "Centres a block element with a limited width."
    },
    {
     "begriff": "Margin collapsing",
     "erklaerung": "Vertical margins collapse; the larger one applies."
    }
   ],
   "wiederholen": [
    "Explaining the shorthand with three values.",
    "Justifying when padding fits and when margin does."
   ],
   "bonus": "Build three buttons: one with `border: 2px solid`, one with `border: 2px dashed` and a “ghost button” (transparent background, only a border). All three should be the same size. What do you have to do so that the button without a border isn’t smaller than the others? (Tip: lesson 14.)",
   "vorschau": "In **lesson 14** we put content, padding, border and margin together into the **box model** – and solve the mystery of why an element with `width: 300px` is sometimes 350px wide."
  }
 },
 "l14": {
  "en": true,
  "warum": "“Why is my element wider than I set it?” and “Why don’t these fit side by side?” are among the most common CSS questions. With the box model you can answer them yourself.",
  "bezug": "In lesson 13 you met padding, border and margin one by one. The box model shows how they decide the actual size together with `width` and `height`.",
  "erklaerung": [
   {
    "titel": "Every element is a box",
    "text": "For the browser, **every** element is a rectangle made of four layers, from the inside out:\n\n1. **Content** – the content (text, image)\n2. **Padding**\n3. **Border**\n4. **Margin**\n\nThis applies to round planets too: `border-radius` only rounds the display, the box stays rectangular."
   },
   {
    "titel": "The mystery of the extra width",
    "text": "By default `box-sizing: content-box` applies: `width` sets **only the width of the content**. Padding and border are added **on top**.",
    "code": ".box {\n  width: 300px;\n  padding: 20px;\n  border: 5px solid;\n}\n/* visible width: 300 + 2·20 + 2·5 = 350px */",
    "analogie": "Like buying furniture: you order a shelf with “300 cm inside width”. The side panels come on top – so on the wall it needs more than 300 cm."
   },
   {
    "titel": "The solution: box-sizing: border-box",
    "text": "With `box-sizing: border-box`, `width` applies to the box **including** padding and border. The content gets narrower accordingly. 300px stays 300px – no matter how much padding you add.\n\nThis is so much more intuitive that almost every modern project starts with this rule:",
    "code": "*, *::before, *::after {\n  box-sizing: border-box;\n}",
    "achtung": "margin **never** counts towards the width – not with border-box either. It is always extra space outside."
   },
   {
    "titel": "The box model in the developer tools",
    "text": "Right-click an element → “Inspect” → the **Computed** tab. There you see a coloured diagram with content (blue), padding (green), border (yellow) and margin (orange) and the real pixel values. When you hover over an element in the DOM tree, its box is highlighted in colour on the page."
   }
  ],
  "andersErklaert": "Picture an **onion**: the core is the content. Around it lie layers: padding, border, margin.\n\nWith `content-box` you say: “The **core** should be 300px big” – the layers make the onion bigger.\n\nWith `border-box` you say: “The **whole onion up to the border layer** should be 300px big” – the thicker the layers, the smaller the core.",
  "beispiele": [
   {
    "titel": "content-box and border-box compared",
    "html": "<div class=\"box a\">content-box</div>\n<div class=\"box b\">border-box</div>\n<div class=\"ruler\"></div>",
    "code": ".box {\n  width: 300px;\n  padding: 20px;\n  border: 5px solid #0f766e;\n  margin-bottom: 10px;\n  background: #ccfbf1;\n}\n\n.a {\n  box-sizing: content-box;\n}\n\n.b {\n  box-sizing: border-box;\n}\n\n.ruler {\n  width: 300px;\n  height: 6px;\n  background: crimson;\n}",
    "zeilen": {
     "2": "Both boxes have the same width of 300px …",
     "3": "… and the same 20px of padding …",
     "4": "… and the same 5px border.",
     "10": "**content-box** (default): 350px wide visibly – see the ruler.",
     "14": "**border-box**: exactly 300px wide visibly, like the red ruler.",
     "18": "A 300px wide ruler for comparison."
    },
    "variante": {
     "titel": "Variant: border-box for everything",
     "code": "*, *::before, *::after {\n  box-sizing: border-box;\n}\n\n.box {\n  width: 300px;\n  padding: 20px;\n  border: 5px solid #0f766e;\n  margin-bottom: 10px;\n  background: #ccfbf1;\n}\n\n.a {\n  box-sizing: content-box;\n}\n\n.b {\n  box-sizing: border-box;\n}\n\n.ruler {\n  width: 300px;\n  height: 6px;\n  background: crimson;\n}",
     "erklaerung": "The global rule at the start sets border-box for all elements. The class `.a` still overrides it here – in real projects you would simply leave `.a` out."
    }
   }
  ],
  "aufgabe": {
   "titel": "Two columns that fit side by side",
   "text": "In the starter code, two columns (class `spalte`, German for “column”) should fit **side by side** in a 600px wide container (50 % each). But they slide below each other. Use the box model to find out why and repair it – **without** removing padding or border and without changing the width of 50 %.",
   "anforderungen": [
    "A rule for all elements (`*`) sets `box-sizing: border-box`.",
    "`.spalte` keeps `width: 50%`, `padding: 20px` and the border.",
    "In a CSS comment `/* ... */`, write down the calculation of why it didn’t fit before."
   ],
   "erlaubt": [
    "`box-sizing`",
    "CSS comments"
   ],
   "start": {
    "html": "<div class=\"container\">\n  <div class=\"spalte\">Left column</div>\n  <div class=\"spalte\">Right column</div>\n</div>",
    "css": ".container {\n  width: 600px;\n  background: #e2e8f0;\n}\n\n.spalte {\n  display: inline-block;\n  vertical-align: top;\n  width: 50%;\n  padding: 20px;\n  border: 2px solid #334155;\n  background: white;\n  /* The negative margin makes up for the small gap that appears between\n     inline-block elements because of the line break in the HTML. */\n  margin-right: -4px;\n}\n"
   },
   "checks": [
    {
     "label": "`* { box-sizing: border-box; }`"
    },
    {
     "label": "`.spalte` still has `width: 50%`"
    },
    {
     "label": "`.spalte` still has `padding: 20px`"
    },
    {
     "label": "`.spalte` still has the border"
    },
    {
     "label": "A comment with your calculation"
    }
   ],
   "erfolgExtra": "Also check in the preview: do the two columns sit side by side now?",
   "hilfen": [
    "Do the maths: how wide is **one** column really when you add up width, padding and border? And do two of them fit into 600px?",
    "50 % of 600px = 300px of content. On top come 20px of padding and 2px of border on the left and the right. The property that makes width mean the box **including** padding and border is called `box-sizing`.",
    {
     "text": "Skeleton – at the top of the CSS file:",
     "code": "* {\n  box-sizing: ___;\n}\n\n/* Before: 300 + ___ + ___ = ___px per column,\n   two columns = ___px > 600px */"
    },
    {
     "text": "A comparable calculation with other numbers:",
     "code": "/* Container: 900px, three cards with width: 33.33% */\n/* Content: 300px + padding 2·15 + border 2·1 = 332px */\n/* 3 · 332 = 996px > 900px  → doesn’t fit */\n\n* {\n  box-sizing: border-box;\n}\n/* now: 300px including padding and border → 3 · 300 = 900 */",
     "erklaerung": "With border-box the width counts the layers too. The percentage becomes the real visible width."
    }
   ],
   "loesung": {
    "css": "* {\n  box-sizing: border-box;\n}\n\n/* Before (content-box): 300px content + 2·20px padding + 2·2px border = 344px per column.\n   Two columns = 688px – that doesn’t fit into 600px. */\n\n.container {\n  width: 600px;\n  background: #e2e8f0;\n}\n\n.spalte {\n  display: inline-block;\n  vertical-align: top;\n  width: 50%;\n  padding: 20px;\n  border: 2px solid #334155;\n  background: white;\n  margin-right: -4px;\n}",
    "erklaerung": "With `border-box`, the 50 % (300px) are the whole visible width – padding and border are counted inwards. Two columns give exactly 600px. The comment documents the cause: that’s exactly how you work with bugs in real projects too."
   }
  },
  "zusatzaufgabe": {
   "titel": "Checking with the developer tools",
   "text": "Load the starter code, open it as a real file in the browser (or inspect the box in the developer tools) and compare the width shown with your own calculation. Then change `box-sizing` and calculate again.",
   "start": {
    "html": "<div class=\"box\">Measure me</div>"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "How wide is the box **visibly** (without margin)?",
    "optionen": [
     "200px",
     "215px",
     "230px",
     "290px"
    ],
    "erklaerung": "content-box (default): 200 + 2·10 (padding) + 2·5 (border) = 230px. The margin comes on top outside, but doesn’t count towards the visible box."
   },
   {
    "art": "Prediction",
    "frage": "The same box, but with `box-sizing: border-box`. How wide is it visibly now?",
    "optionen": [
     "170px",
     "200px",
     "230px",
     "260px"
    ],
    "erklaerung": "With border-box, the width is the width including padding and border: 200px. The content is then only 200 − 20 − 10 = 170px wide."
   },
   {
    "frage": "With `box-sizing: border-box`, does `margin` count towards the width?",
    "optionen": [
     "Yes",
     "No, margin is always extra on the outside",
     "Only at the top and bottom",
     "Only for images"
    ],
    "erklaerung": "Neither with content-box nor with border-box does the margin count towards the width. It is always the space **around** the box."
   },
   {
    "frage": "Why do many projects start with `* { box-sizing: border-box; }`?",
    "muster": "Because then width sets the **actually visible** width of an element. Padding and border are counted inwards and don’t make the element unexpectedly wider. That makes layouts with percentages (e.g. two columns at 50 % each) predictable and stops elements from wrapping or sticking out."
   }
  ],
  "abschluss": {
   "gelernt": [
    "Every element is a box: content, padding, border, margin.",
    "content-box (default): width = content only, padding/border come on top.",
    "border-box: width = including padding and border.",
    "margin never counts towards the width. The developer tools show the box model."
   ],
   "begriffe": [
    {
     "begriff": "Box model",
     "erklaerung": "Content, padding, border, margin – from the inside out."
    },
    {
     "begriff": "content-box",
     "erklaerung": "width refers to the content only (default)."
    },
    {
     "begriff": "border-box",
     "erklaerung": "width includes padding and border."
    },
    {
     "begriff": "box-sizing",
     "erklaerung": "The property that chooses the calculation model."
    }
   ],
   "wiederholen": [
    "Calculating the visible width of a box from given values.",
    "Explaining the difference between content-box and border-box in one sentence."
   ],
   "bonus": "Use the developer tools (F12 → Computed) to examine three elements on a real website of your choice. Note for each: width, padding, border, margin and whether the page uses border-box. How many pages set `box-sizing: border-box` globally?",
   "vorschau": "In **lesson 15** you get to know the different size units: `px`, `%`, `em`, `rem`, `vw`, `vh` – and why `max-width` is often better than `width`."
  }
 },
 "l15": {
  "en": true,
  "warum": "Web pages run on phones, tablets and huge monitors. Fixed pixel widths break there quickly. The right unit is the foundation of responsive design (lessons 23–24).",
  "bezug": "So far you have mostly used fixed pixel sizes. In lesson 14 you saw how `width: 50%` works. Today you learn when which unit makes sense – for example how a space scene fills the whole screen with `100vh`.",
  "erklaerung": [
   {
    "titel": "Absolute and relative units",
    "text": "- `px` – **pixels**, a fixed value. Good for borders, small gaps, shadows.\n- `%` – **percent of the parent element**. `width: 50%` = half as wide as the container.\n- `rem` – relative to the **font size of the root element** (`<html>`, usually 16px). `2rem` = 32px. Ideal for font sizes and spacing: anyone who sets a bigger font in the browser gets everything proportionally bigger.\n- `em` – relative to the **font size of the element itself**. Handy for spacing that should match the text (e.g. a button’s padding).\n- `vw` / `vh` – **1 % of the width/height of the browser window** (*viewport width/height*). `100vh` = the full window height.",
    "analogie": "`px` is like a measurement in centimetres. `%` is “half the table”. `rem` is “twice as big as the normal text”. `vw`/`vh` are “a quarter of the wall” – no matter how big the room is."
   },
   {
    "titel": "max-width instead of width",
    "text": "`width: 800px` is too wide on a 375px phone – a horizontal scroll bar appears. `max-width: 800px` on the other hand means: **at most** 800px, but narrower if there is less room.\n\nIn the same way there are `min-width`, `min-height` (at least this high, but allowed to grow) and `max-height`.\n\nFor images this rule is almost a must:",
    "code": "img {\n  max-width: 100%;\n  height: auto;\n}",
    "achtung": "Fixed heights (`height: 200px`) are dangerous with text content: if the text is longer, it runs over the edge. Use `min-height` instead."
   },
   {
    "titel": "What happens with too much content? overflow",
    "text": "If the content doesn’t fit into a box with a fixed size, `overflow` decides:\n\n- `visible` (default) – content sticks out visibly\n- `hidden` – the part that sticks out is cut off\n- `auto` – scroll bars appear only when needed\n- `scroll` – scroll bars always"
   }
  ],
  "andersErklaert": "Imagine furnishing a **room**:\n\n- `px`: “The rug is 2 metres wide” – no matter how big the room is. In a small room it doesn’t fit.\n- `%`: “The rug is half as wide as the room” – always fits.\n- `max-width`: “The rug is as wide as the room, but at most 3 metres” – it fits in the small room, and in the hall it doesn’t become absurdly big.\n- `vh`: “The curtain is as high as the wall”.\n- `rem`: “The picture frames are twice as big as a standard frame” – if you want bigger pictures everywhere, you only change the standard.",
  "beispiele": [
   {
    "titel": "A flexible page layout",
    "html": "<header class=\"hero\">\n  <h1>Space</h1>\n  <p>Infinite expanses – on every screen.</p>\n</header>\n<main class=\"page\">\n  <img src=\"https://placehold.co/1200x400?text=Galaxy\" alt=\"Placeholder for a galaxy image\">\n  <p>This area is never wider than 70 characters – pleasant to read.</p>\n  <a class=\"button\" href=\"#\">More</a>\n</main>",
    "code": "html {\n  font-size: 16px;\n}\n\nbody {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n}\n\n.hero {\n  min-height: 60vh;\n  padding: 2rem;\n  background: #0b1020;\n  color: white;\n}\n\n.hero h1 {\n  font-size: 3rem;\n}\n\n.page {\n  max-width: 70ch;\n  margin: 0 auto;\n  padding: 1rem;\n}\n\nimg {\n  max-width: 100%;\n  height: auto;\n}\n\n.button {\n  display: inline-block;\n  font-size: 1.25rem;\n  padding: 0.5em 1em;\n  background: teal;\n  color: white;\n}",
    "zeilen": {
     "2": "The base size for `rem`: 1rem = 16px.",
     "11": "At least 60 % of the window height – but allowed to grow if the content needs more.",
     "12": "2rem = 32px of inner spacing.",
     "18": "3rem = 48px.",
     "22": "`ch` = the width of the digit “0”. 70ch give a readable line length.",
     "27": "The image is never wider than its container – it shrinks along on a phone.",
     "28": "`height: auto` keeps the aspect ratio.",
     "34": "`em` on the button: the padding grows with the button’s font size."
    },
    "variante": {
     "titel": "Variant: everything in fixed pixels",
     "code": "html {\n  font-size: 16px;\n}\n\nbody {\n  margin: 0;\n  font-family: system-ui, sans-serif;\n}\n\n.hero {\n  height: 400px;\n  padding: 32px;\n  background: #0b1020;\n  color: white;\n}\n\n.hero h1 {\n  font-size: 48px;\n}\n\n.page {\n  width: 900px;\n  margin: 0 auto;\n  padding: 16px;\n}\n\nimg {\n  width: 1200px;\n}\n\n.button {\n  display: inline-block;\n  font-size: 20px;\n  padding: 8px 16px;\n  background: teal;\n  color: white;\n}",
     "erklaerung": "On a big screen this looks similar. But on a phone: the page is 900px wide, the image even 1200px – horizontal scrolling. Test it in the lab by making the browser window narrow."
    }
   }
  ],
  "aufgabe": {
   "titel": "A start page for every screen",
   "text": "Make the start page in the starter code flexible. Test your result by making the browser window narrower and wider (or by opening the app on your phone). The class names `hero`, `inhalt` (content) and `kasten` (box) stay as they are – the checks look for them.",
   "anforderungen": [
    "`.hero` fills **at least** half of the window height (unit `vh`, property `min-height`).",
    "The heading in `.hero` has a font size in `rem`.",
    "`.inhalt` is at most 720px wide (`max-width`) and centred.",
    "Images are never wider than their container (`max-width: 100%`) and keep their aspect ratio.",
    "`.kasten` has a fixed height of 120px and shows a scroll bar instead of overflowing when there is too much text."
   ],
   "erlaubt": [
    "`width`, `max-width`, `min-height`, `height`, `overflow`, `font-size`, `margin`, `padding`",
    "Units `px`, `%`, `rem`, `em`, `vw`, `vh`"
   ],
   "start": {
    "html": "<header class=\"hero\">\n  <h1>My solar system</h1>\n</header>\n<main class=\"inhalt\">\n  <img src=\"https://placehold.co/1400x500?text=Solar+system\" alt=\"Placeholder for an image of the solar system\">\n  <div class=\"kasten\">\n    <p>Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune. The four inner planets are made of rock, the four outer ones are gas and ice giants. Between Mars and Jupiter lies the asteroid belt. Far out follow the Kuiper belt and the Oort cloud.</p>\n  </div>\n</main>"
   },
   "checks": [
    {
     "label": "`.hero`: `min-height` at least 50vh"
    },
    {
     "label": "Heading: font size in `rem`"
    },
    {
     "label": "`.inhalt`: `max-width: 720px`"
    },
    {
     "label": "`.inhalt`: centred horizontally"
    },
    {
     "label": "Images: `max-width: 100%`"
    },
    {
     "label": "Images: `height: auto`"
    },
    {
     "label": "`.kasten`: `height: 120px`"
    },
    {
     "label": "`.kasten`: scroll bar on overflow"
    }
   ],
   "hilfen": [
    "For every size ask yourself: should it be **fixed**, follow the **container**, the **font size** or the **window**? And should it be a lower or an upper limit?",
    "Window height → `vh`, lower limit → `min-height`. Font → `rem`. Upper limit for width → `max-width`, centring → `margin: 0 auto`. Images → `max-width: 100%; height: auto;`. Overflow → `overflow: auto`.",
    {
     "text": "Skeleton:",
     "code": ".hero {\n  min-height: ___vh;\n}\n\n.hero h1 {\n  font-size: ___rem;\n}\n\n.inhalt {\n  max-width: ___;\n  margin: ___ ___;\n}\n\nimg {\n  max-width: ___;\n  height: ___;\n}\n\n.kasten {\n  height: ___;\n  overflow: ___;\n}"
    },
    {
     "text": "The example “A flexible page layout” in section C uses almost all the techniques. Only `overflow` is new for you:",
     "code": ".messages {\n  height: 200px;\n  overflow: auto; /* scroll bars only when needed */\n}",
     "erklaerung": "A fixed height plus `overflow: auto` gives a scrollable area – handy for chat histories or long lists in small boxes."
    }
   ],
   "loesung": {
    "erklaerung": "`min-height: 50vh` fills at least half of the window and grows when needed. `rem` makes the heading scalable. `max-width` + `margin: 0 auto` limit and centre the content. The image shrinks along, and the box gets a scroll bar when there is too much text."
   }
  },
  "zusatzaufgabe": {
   "titel": "Unit experiment",
   "text": "In the starter code, four bars have the widths `300px`, `50%`, `20rem` and `50vw`. Make the browser window wider and narrower. Which bars change, which don’t? Write your observation as a comment."
  },
  "quiz": [
   {
    "frage": "What does `rem` refer to?",
    "optionen": [
     "The width of the window",
     "The font size of the root element `<html>`",
     "The width of the parent element",
     "The screen resolution"
    ],
    "erklaerung": "`rem` = *root em*: a multiple of the font size of `<html>` (usually 16px). If someone changes the base font size in the browser, all rem values scale along."
   },
   {
    "frage": "Why is `max-width: 800px` often better than `width: 800px`?",
    "optionen": [
     "It’s shorter",
     "The element gets narrower on small screens instead of sticking out",
     "It loads faster",
     "It centres automatically"
    ],
    "erklaerung": "`max-width` is an upper limit: at most 800px, but less if the room is missing. `width` forces 800px – on a phone a horizontal scroll bar appears."
   },
   {
    "art": "Prediction",
    "frage": "A box has `height: 100px`, but the text inside needs 200px. What happens without further settings?",
    "optionen": [
     "The box grows to 200px",
     "The text sticks out visibly below the box",
     "The text is cut off",
     "A scroll bar appears"
    ],
    "erklaerung": "The default value `overflow: visible` lets content stick out – often over the next element. Solutions: `min-height` instead of `height`, or `overflow: auto`."
   },
   {
    "frage": "Which unit do you use so that an area fills **exactly the whole window height**?",
    "optionen": [
     "`100%`",
     "`100vh`",
     "`100rem`",
     "`100px`"
    ],
    "erklaerung": "`vh` refers to the browser window (viewport height). `100%` refers to the parent element – and its height is often undefined."
   },
   {
    "frage": "A solar system should fill the whole screen and the sun should always be in the middle – on a phone and on a big monitor. Which units would you choose for the space and for the size of the sun? Give reasons.",
    "muster": "For the space `width: 100vw` (or 100 %) and `height: 100vh`, so that it always fills exactly the window. For the sun a relative unit, e.g. `vmin` or `vw`, so that it shrinks along on small screens – or a fixed size in `px` with `max-width` if it should keep a fixed size. It is centred with flexbox (lesson 17), so the middle is right regardless of the window size."
   }
  ],
  "abschluss": {
   "gelernt": [
    "px fixed, % relative to the parent, rem to the base font, em to the element’s own font, vw/vh to the window.",
    "max-width and min-height are more flexible than fixed widths and heights.",
    "Images: `max-width: 100%; height: auto;`",
    "overflow decides what happens to content that sticks out."
   ],
   "begriffe": [
    {
     "begriff": "px",
     "erklaerung": "A fixed unit (pixels)."
    },
    {
     "begriff": "%",
     "erklaerung": "Percent of the parent element."
    },
    {
     "begriff": "rem",
     "erklaerung": "A multiple of the font size of `<html>`."
    },
    {
     "begriff": "em",
     "erklaerung": "A multiple of the element’s own font size."
    },
    {
     "begriff": "vw / vh",
     "erklaerung": "1 % of the window width / height."
    },
    {
     "begriff": "max-width",
     "erklaerung": "An upper limit for the width."
    },
    {
     "begriff": "overflow",
     "erklaerung": "Behaviour with too much content: visible, hidden, auto, scroll."
    }
   ],
   "wiederholen": [
    "Choosing the right unit for five situations.",
    "Explaining why fixed heights are dangerous with text."
   ],
   "bonus": "Find out what the CSS function `clamp()` does and use it for a heading that grows with the window but never gets smaller than 1.5rem or bigger than 4rem: `font-size: clamp(1.5rem, 5vw, 4rem);`. Test it by resizing the window.",
   "vorschau": "**Lesson 16** is about positioning – `position: relative` and `absolute`, exactly what you needed for the sun, earth and moon."
  }
 }
});
