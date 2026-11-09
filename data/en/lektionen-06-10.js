/* Englische Fassung der Web-Lektionen 6–10 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "l06": {
  "en": true,
  "warum": "Almost every layout is made of nested containers. CSS selectors (lesson 11) and JavaScript (phase 3) target elements through exactly these relationships. If you can read nesting confidently, you find layout bugs much faster.",
  "bezug": "You have been nesting since lesson 1: `<title>` sits in `<head>`, `<head>` in `<html>`. Today you learn the technical terms for it and why it matters *where* an element sits – using a solar system that accompanies you through the whole course. Its class names stay German throughout the course: `weltall` (space), `sonne` (sun), `erdbahn` (earth orbit), `erde` (earth), `mondbahn` (moon orbit), `mond` (moon).",
  "erklaerung": [
   {
    "titel": "Nesting: elements in elements",
    "text": "An element can contain other elements. Here the most important rule of HTML applies: **what was opened last is closed first.** Elements must not cross over.",
    "code": "<!-- correct -->\n<p>This is <strong>very <em>important</em></strong>.</p>\n\n<!-- wrong: crossed over -->\n<p>This is <strong>very <em>important</strong></em>.</p>",
    "analogie": "Like Russian nesting dolls: one doll sits completely inside the next. You can’t have a doll “half” inside another one."
   },
   {
    "titel": "Family terms",
    "text": "Nested elements form a **tree** (*DOM tree*). The relationships are named like in a family:\n\n- **Parent**: the element another element sits directly in.\n- **Child**: an element that sits directly in another one.\n- **Siblings**: elements with the same parent.\n- **Descendants**: children, grandchildren, great-grandchildren …",
    "code": "<div class=\"weltall\">        <!-- parent of sonne and bahn -->\n  <div class=\"sonne\"></div>   <!-- child of weltall, sibling of bahn -->\n  <div class=\"bahn\">          <!-- child of weltall -->\n    <div class=\"erde\"></div>  <!-- child of bahn, descendant of weltall -->\n  </div>\n</div>"
   },
   {
    "titel": "div and span: neutral containers",
    "text": "`<div>` and `<span>` have **no meaning of their own**. They are pure containers that you name with `class` so you can style them later with CSS.\n\n- `<div>` is a **block element**: it starts on a new line and takes up the full available width. For areas and groups.\n- `<span>` is an **inline element**: it flows along with the text and is only as wide as its content. For single words or parts of a text.",
    "analogie": "`<div>` is a **moving box** you pack several things into. `<span>` is a **highlighter** you use to mark a few words in a line.",
    "achtung": "A block element (`<div>`) doesn’t belong in an inline element (`<span>`). And: no `<div>` may go inside a paragraph `<p>` – otherwise the browser automatically ends the paragraph before the div, which leads to surprising empty paragraphs."
   },
   {
    "titel": "Indentation makes nesting visible",
    "text": "Indent every child element two spaces further than its parent. Then you see at a glance where an element ends – and forgotten closing tags stand out immediately."
   }
  ],
  "andersErklaert": "Think of your **wardrobe**: the wardrobe (`div.wardrobe`) contains drawers (`div.drawer`), and the drawers contain socks (`div.socks`).\n\n- The drawer is the **parent** of the socks.\n- The socks are **children** of the drawer.\n- Two drawers next to each other are **siblings**.\n\nAnd the rule “opened last, closed first”? You close the drawer first, then the wardrobe door. The other way round, it jams.",
  "beispiele": [
   {
    "titel": "The structure of a solar system",
    "zeilen": {
     "1": "The outermost element: **space** (`weltall`). It is the ancestor of all the others.",
     "2": "**Child** of weltall. The sun is empty – its look comes entirely from CSS later.",
     "3": "An element with **two classes**: `bahn` (all orbits) and `erdbahn` (exactly this one). Sibling of the sun.",
     "4": "The earth sits **inside** its orbit. When the orbit rotates later, the earth rotates with it – that is exactly what the animation in phase 2 uses.",
     "5": "The moon orbit sits inside the **earth**: so the moon circles the earth, not the sun.",
     "7": "Closing happens in **reverse order**: first mondbahn …",
     "8": "… then erde …",
     "9": "… then erdbahn …",
     "10": "… and finally weltall. The indentation shows which closing tag belongs to which opening tag."
    },
    "variante": {
     "titel": "Variant: moon in the wrong place",
     "erklaerung": "Here the moon orbit sits **next to** the earth orbit (as a sibling) instead of **inside** the earth. Visually this can look similar – but when the earth moves, the moon stays put. The nesting decides the behaviour."
    },
    "fehler": [
     {
      "titel": "Closing tag forgotten",
      "erklaerung": "The inner `<div>` is never closed. The `</div>` now closes the earth instead of the orbit – and everything that follows ends up inside the orbit by accident."
     }
    ]
   },
   {
    "titel": "span in text",
    "code": "<p>The sun is <span class=\"zahl\">109 times</span> as big as the earth.</p>\n<div class=\"hinweis\">\n  <p>A div can contain several paragraphs.</p>\n  <p>A span can’t.</p>\n</div>",
    "zeilen": {
     "1": "`<span>` marks only “109 times” – the text keeps flowing normally. The CSS gives it a yellow background.",
     "2": "`<div>` groups two paragraphs into one block that is styled as a whole."
    }
   }
  ],
  "aufgabe": {
   "titel": "The solar system as an HTML tree",
   "text": "Build the **HTML structure** of a small solar system – completely without CSS. It’s only about the right nesting. (The look comes in phase 2.) Afterwards, write a sentence in which one word is marked with `<span>`. Use the German class names exactly as written – the checks look for them.",
   "anforderungen": [
    "An outer `div` container with the class `weltall` (space).",
    "Directly inside it: a `div` with the class `sonne` (sun) and a `div` with the class `erdbahn` (earth orbit).",
    "Inside the earth orbit: a `div` with the class `erde` (earth).",
    "Inside the earth: a `div` with the class `mondbahn` (moon orbit), with a `div` with the class `mond` (moon) inside it.",
    "Below space, a paragraph `<p>` in which one word sits in a `<span class=\"hervorhebung\">` (highlight).",
    "Clean indentation and no error messages below the editor."
   ],
   "erlaubt": [
    "`<div>`, `<span>`, `<p>`",
    "The attribute `class`"
   ],
   "start": {
    "html": "<!-- Build the structure here. Tip: always write the opening AND closing tag first, then the content in between. -->\n"
   },
   "checks": [
    {
     "label": "Container `.weltall`"
    },
    {
     "label": "`.sonne` is a direct child of `.weltall`"
    },
    {
     "label": "`.erdbahn` is a direct child of `.weltall`"
    },
    {
     "label": "`.erde` sits directly in `.erdbahn`"
    },
    {
     "label": "`.mond` sits in `.mondbahn`, which sits in `.erde`"
    },
    {
     "label": "A `<span class=\"hervorhebung\">` in a paragraph"
    },
    {
     "label": "No errors (e.g. forgotten closing tags)"
    }
   ],
   "hilfen": [
    "Draw the tree on paper first: what sits inside what? Start on the outside and work your way in.",
    "Every level is a `<div class=\"...\">`. A child sits **between** the opening and closing tag of its parent. The earth contains the moon orbit, the moon orbit contains the moon. At the end, check whether the number of `<div>` and `</div>` is the same.",
    {
     "text": "Skeleton – fill in the classes and the missing closing tags:",
     "code": "<div class=\"weltall\">\n  <div class=\"___\"></div>\n  <div class=\"___\">\n    <div class=\"___\">\n      <div class=\"___\">\n        <div class=\"mond\"></div>\n      ___\n    ___\n  ___\n</div>\n<p>The earth is <span class=\"___\">blue</span>.</p>"
    },
    {
     "text": "A comparable tree – a **house**:",
     "code": "<div class=\"house\">\n  <div class=\"roof\"></div>\n  <div class=\"floor\">\n    <div class=\"room\">\n      <div class=\"wardrobe\">\n        <div class=\"drawer\"></div>\n      </div>\n    </div>\n  </div>\n</div>",
     "erklaerung": "Every level is indented one step further. The closing tags appear in reverse order at the same indentation as their opening tags – so you see immediately if one is missing."
    }
   ],
   "loesung": {
    "html": "<div class=\"weltall\">\n  <div class=\"sonne\"></div>\n  <div class=\"erdbahn\">\n    <div class=\"erde\">\n      <div class=\"mondbahn\">\n        <div class=\"mond\"></div>\n      </div>\n    </div>\n  </div>\n</div>\n<p>The earth is the only <span class=\"hervorhebung\">blue</span> planet in this model.</p>",
    "erklaerung": "Sun and earth orbit are siblings in space. The earth sits in the earth orbit, the moon orbit in the earth, the moon in the moon orbit. The closing tags appear in reverse order, and the indentation shows the levels. The `<span>` marks a single word in the running text."
   }
  },
  "zusatzaufgabe": {
   "titel": "Naming the relationships",
   "text": "For every line of the starter code, write a comment saying who is **parent**, **child** and **sibling**. Example: `<!-- li is a child of ul, sibling of the second li -->`.",
   "start": {
    "html": "<ul>\n  <li>Earth</li>\n  <li>Mars</li>\n</ul>\n<p>Text with a <span>highlight</span></p>"
   }
  },
  "quiz": [
   {
    "frage": "In `<ul><li>Earth</li></ul>`, what is the **parent** of `<li>`?",
    "optionen": [
     "`<li>` itself",
     "`<ul>`",
     "The text “Earth”",
     "There is none"
    ],
    "erklaerung": "`<li>` sits directly in `<ul>` – so `<ul>` is the parent and `<li>` the child."
   },
   {
    "art": "Find the bug",
    "frage": "What is wrong?",
    "code": "<p>This is <em>very <strong>important</em></strong>.</p>",
    "optionen": [
     "A `<br>` is missing",
     "`<em>` and `<strong>` cross over",
     "`<strong>` must not sit inside `<em>`",
     "Nothing"
    ],
    "erklaerung": "`<strong>` was opened last, so it has to be closed first: `<em>very <strong>important</strong></em>`."
   },
   {
    "frage": "You want to give **one single word** in a sentence a coloured background. Which element fits?",
    "optionen": [
     "`<div>`",
     "`<span>`",
     "`<p>`",
     "`<section>`"
    ],
    "erklaerung": "`<span>` is an inline element and flows along with the text. A `<div>` would tear the sentence into three lines because it is a block element."
   },
   {
    "art": "Prediction",
    "frage": "In the example’s variant, the moon orbit sits **next to** the earth orbit instead of inside the earth. What happens when the earth orbit rotates later?",
    "optionen": [
     "The moon rotates along with the earth",
     "The moon stays where it is, because it doesn’t sit inside the earth",
     "The page shows an error",
     "Earth and moon swap places"
    ],
    "erklaerung": "An element moves with its **parent**. If the moon doesn’t sit in the earth, it doesn’t move with it either. The nesting decides the behaviour."
   },
   {
    "frage": "Explain the difference between a block element and an inline element. Give an example of each.",
    "muster": "A **block element** starts on a new line and takes up the full available width, e.g. `<div>`, `<p>` or `<h1>`. An **inline element** flows along with the text and is only as wide as its content, e.g. `<span>`, `<strong>` or `<a>`."
   }
  ],
  "abschluss": {
   "gelernt": [
    "Elements are nested: opened last, closed first.",
    "Parent, child, sibling, descendants describe the relationships in the DOM tree.",
    "`<div>` = block container, `<span>` = inline marker.",
    "Nesting later decides the behaviour (e.g. what moves along)."
   ],
   "begriffe": [
    {
     "begriff": "DOM tree",
     "erklaerung": "The tree structure of all nested elements of a page."
    },
    {
     "begriff": "Parent",
     "erklaerung": "The element another element sits directly in."
    },
    {
     "begriff": "Child",
     "erklaerung": "An element that sits directly in another one."
    },
    {
     "begriff": "Siblings",
     "erklaerung": "Elements with the same parent."
    },
    {
     "begriff": "Block element",
     "erklaerung": "New line, full width (e.g. `<div>`, `<p>`)."
    },
    {
     "begriff": "Inline element",
     "erklaerung": "Flows in the text, as wide as its content (e.g. `<span>`)."
    }
   ],
   "wiederholen": [
    "Closing a nested tree correctly.",
    "Telling block and inline elements apart."
   ],
   "bonus": "Extend your solar system with **Mars** and its two moons Phobos and Deimos. Make sure both moons sit inside the Mars structure. How many `<div>` does your space have in total now?",
   "vorschau": "In **lesson 7** you meet containers with **meaning**: `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`. They work like `<div>`, but they say *what* the area is."
  }
 },
 "l07": {
  "en": true,
  "warum": "Semantic HTML makes pages accessible for people using screen readers, more understandable for search engines and easier to read for developers. Accessibility is a requirement in many projects – in many countries even by law (for example the European Accessibility Act).",
  "bezug": "From lesson 6 you know `<div>` as a neutral container. Today’s elements technically work the same way – but they carry a **meaning**, just as `<strong>` says more than `<b>` (lesson 3).",
  "erklaerung": [
   {
    "titel": "What does “semantic” mean?",
    "text": "**Semantics** means *meaning*. A semantic element describes **what** its content is – not what it looks like.\n\n`<div class=\"menu\">` tells only people reading the code that it is a menu. `<nav>` tells **everyone**: the browser, the screen reader, the search engine.",
    "analogie": "A house in which all doors look the same and only have “kitchen” written in pencil on the inside is hard to explore. A house with clear door signs (“Kitchen”, “Bathroom”, “Exit”) is understood by everyone immediately – even by someone who can’t see and feels the signs."
   },
   {
    "titel": "The most important areas",
    "text": "- `<header>` – header area (logo, title, often the navigation)\n- `<nav>` – main navigation (a group of links)\n- `<main>` – the **main content**. Exactly **once** per page.\n- `<section>` – a thematic section, usually with its own heading\n- `<article>` – self-contained content that could also stand on its own (blog post, product card, comment)\n- `<aside>` – side information (sidebar, tip box)\n- `<footer>` – footer (legal notice, contact, copyright)",
    "code": "<body>\n  <header>\n    <h1>My blog</h1>\n    <nav>...</nav>\n  </header>\n  <main>\n    <article>...</article>\n    <aside>...</aside>\n  </main>\n  <footer>...</footer>\n</body>",
    "codeTitel": "Typical structure"
   },
   {
    "titel": "section or article?",
    "text": "Rule of thumb: could the content stand **on its own** somewhere else (in a news feed, say) and still make sense? Then `<article>`. Is it a chapter of a bigger whole? Then `<section>`.\n\nAnd if you only need a container for styling, without any meaning? Then `<div>` is still right.",
    "achtung": "`<section>` is not a replacement for every `<div>`. A semantic element without a fitting meaning is just as misleading as a wrong door sign."
   }
  ],
  "andersErklaert": "Picture a **newspaper**:\n\n- The masthead with name and date is the `<header>`.\n- The table of contents “Politics · Sport · Culture” is the `<nav>`.\n- The whole editorial part is `<main>`.\n- Every single article is an `<article>` – you could cut it out and it would still make sense.\n- The box “Did you know?” at the side is an `<aside>`.\n- The legal notice at the bottom is the `<footer>`.",
  "beispiele": [
   {
    "titel": "A blog page with semantic areas",
    "code": "<header>\n  <h1>Code diary</h1>\n  <nav>\n    <a href=\"#neu\">Latest posts</a>\n    <a href=\"#ueber\">About me</a>\n  </nav>\n</header>\n\n<main>\n  <section id=\"neu\">\n    <h2>Latest posts</h2>\n    <article>\n      <h3>Day 6: nesting</h3>\n      <p>Today I learned what parent and child elements are.</p>\n    </article>\n  </section>\n  <aside>\n    <p>Tip: indentation saves time when debugging.</p>\n  </aside>\n</main>\n\n<footer>\n  <p id=\"ueber\">Written by a developer in the making.</p>\n</footer>",
    "zeilen": {
     "1": "`<header>` – the header area of the page.",
     "3": "`<nav>` – the navigation. Screen readers can jump straight to it.",
     "9": "`<main>` – the main content. Screen readers offer “skip to main content”.",
     "10": "`<section>` – a thematic section with its own heading.",
     "12": "`<article>` – a post that would make sense on its own too.",
     "17": "`<aside>` – side information, not part of the actual post.",
     "22": "`<footer>` – the footer."
    },
    "variante": {
     "titel": "The same page as “div soup”",
     "code": "<div class=\"header\">\n  <h1>Code diary</h1>\n  <div class=\"nav\">\n    <a href=\"#neu\">Latest posts</a>\n    <a href=\"#ueber\">About me</a>\n  </div>\n</div>\n\n<div class=\"main\">\n  <div id=\"neu\">\n    <h2>Latest posts</h2>\n    <div class=\"post\">\n      <h3>Day 6: nesting</h3>\n      <p>Today I learned what parent and child elements are.</p>\n    </div>\n  </div>\n  <div class=\"tip\">\n    <p>Tip: indentation saves time when debugging.</p>\n  </div>\n</div>\n\n<div class=\"footer\">\n  <p id=\"ueber\">Written by a developer in the making.</p>\n</div>",
     "erklaerung": "Visually identical – but for browsers and screen readers just a collection of meaningless boxes. Many older pages (and some AI-generated pages) look like this. Can you see now which `div` was replaced by which semantic element?"
    },
    "fehler": [
     {
      "titel": "Several main",
      "code": "<main>Part 1</main>\n<main>Part 2</main>",
      "erklaerung": "There may only be one visible `<main>` per page – after all, there is only one main content. Parts of it become `<section>`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Turning div soup into semantics",
   "text": "In the starter code, a small club page is built only from `<div>` elements. Replace the `<div>` elements with fitting semantic elements. The visible content should stay the same.",
   "anforderungen": [
    "The header area becomes `<header>`, the menu inside it `<nav>` (with all three links).",
    "The main content becomes `<main>` – exactly once.",
    "The two news items each become an `<article>` with its own heading.",
    "The note box becomes `<aside>`, the footer area `<footer>`.",
    "The classes `kopf`, `menue`, `inhalt`, `news`, `kasten` and `fuss` are no longer needed."
   ],
   "erlaubt": [
    "`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`",
    "All elements so far"
   ],
   "start": {
    "html": "<div class=\"kopf\">\n  <h1>Learnington Chess Club</h1>\n  <div class=\"menue\">\n    <a href=\"#news\">News</a>\n    <a href=\"#training\">Training</a>\n    <a href=\"#kontakt\">Contact</a>\n  </div>\n</div>\n\n<div class=\"inhalt\">\n  <h2 id=\"news\">News</h2>\n  <div class=\"news\">\n    <h3>Club championship</h3>\n    <p>The club championship starts on Saturday.</p>\n  </div>\n  <div class=\"news\">\n    <h3>New training times</h3>\n    <p id=\"training\">From May we train on Tuesdays.</p>\n  </div>\n  <div class=\"kasten\">\n    <p>Guests are always welcome!</p>\n  </div>\n</div>\n\n<div class=\"fuss\">\n  <p id=\"kontakt\">Contact: board@example.com</p>\n</div>"
   },
   "checks": [
    {
     "label": "`<header>` with the main heading"
    },
    {
     "label": "`<nav>` with the three links"
    },
    {
     "label": "Exactly one `<main>`"
    },
    {
     "label": "Two `<article>` with their own heading in `<main>`"
    },
    {
     "label": "An `<aside>` for the note box"
    },
    {
     "label": "A `<footer>`"
    },
    {
     "label": "The old div classes are replaced"
    },
    {
     "label": "No errors (opening and closing tags match)"
    }
   ],
   "hilfen": [
    "Go through the page from top to bottom and ask for every `<div>`: what **is** this area? A header, a menu, the main content, a post, a side note, a footer?",
    "For every `<div>`, change the opening tag **and** the matching closing tag. Remove the `class` attribute while you’re at it. The indentation helps you find the matching `</div>`.",
    {
     "text": "Skeleton:",
     "code": "<___>\n  <h1>Learnington Chess Club</h1>\n  <___>\n    ...links...\n  </___>\n</___>\n\n<___>\n  <h2 id=\"news\">News</h2>\n  <___>...</___>\n  <___>...</___>\n  <___>...</___>\n</___>\n\n<___>...</___>"
    },
    {
     "text": "A comparable conversion – a **product page**:",
     "code": "<header>\n  <h1>Coffee roastery</h1>\n  <nav><a href=\"#sorts\">Sorts</a></nav>\n</header>\n<main>\n  <article>\n    <h2>Espresso Classico</h2>\n    <p>Strong and chocolatey.</p>\n  </article>\n  <aside><p>Free shipping from 30 euros.</p></aside>\n</main>\n<footer><p>Legal notice</p></footer>",
     "erklaerung": "Every product is an `<article>` because it also makes sense on its own (e.g. in a search result). The shipping information is side information, so `<aside>`."
    }
   ],
   "loesung": {
    "html": "<header>\n  <h1>Learnington Chess Club</h1>\n  <nav>\n    <a href=\"#news\">News</a>\n    <a href=\"#training\">Training</a>\n    <a href=\"#kontakt\">Contact</a>\n  </nav>\n</header>\n\n<main>\n  <h2 id=\"news\">News</h2>\n  <article>\n    <h3>Club championship</h3>\n    <p>The club championship starts on Saturday.</p>\n  </article>\n  <article>\n    <h3>New training times</h3>\n    <p id=\"training\">From May we train on Tuesdays.</p>\n  </article>\n  <aside>\n    <p>Guests are always welcome!</p>\n  </aside>\n</main>\n\n<footer>\n  <p id=\"kontakt\">Contact: board@example.com</p>\n</footer>",
    "erklaerung": "Every `<div>` was replaced by the element that describes its meaning. The news items are `<article>`, because each one makes sense on its own. The classes are no longer needed, because the element itself says what it is."
   }
  },
  "zusatzaufgabe": {
   "titel": "Assigning areas",
   "text": "Open a news website of your choice. In the lab, write a list of which visible areas you would classify as `header`, `nav`, `main`, `article`, `aside` and `footer`. If you like: check with F12 (developer tools) whether the page really uses these elements."
  },
  "quiz": [
   {
    "frage": "Which element describes the **main content** of a page?",
    "optionen": [
     "`<section>`",
     "`<main>`",
     "`<body>`",
     "`<article>`"
    ],
    "erklaerung": "`<main>` wraps the main content and appears exactly once. `<body>` contains *everything* visible, including header and footer."
   },
   {
    "frage": "A customer comment below a product. Which element fits best?",
    "optionen": [
     "`<aside>`",
     "`<article>`",
     "`<nav>`",
     "`<header>`"
    ],
    "erklaerung": "A comment is self-contained content that makes sense on its own – so `<article>`."
   },
   {
    "frage": "Why is `<nav>` better than `<div class=\"nav\">`?",
    "optionen": [
     "It automatically looks nicer",
     "Browsers and screen readers recognise the meaning “navigation”",
     "It loads faster",
     "Links only work inside `<nav>`"
    ],
    "erklaerung": "Visually there is no difference. But a screen reader can, for example, jump straight to the navigation – with a div it doesn’t know that it is one."
   },
   {
    "frage": "A colleague says: “Doesn’t matter whether it’s div or section, it looks the same.” What do you answer?",
    "muster": "Visually that’s true, but HTML describes **meaning**, not looks. Semantic elements help screen readers find their way, improve findability in search engines and make the code easier to understand for other developers. Accessibility is also often a binding requirement."
   }
  ],
  "abschluss": {
   "gelernt": [
    "Semantic elements describe what an area is.",
    "header, nav, main (once), section, article, aside, footer.",
    "article = understandable on its own, section = chapter of a whole.",
    "div is still right when a container has no meaning."
   ],
   "begriffe": [
    {
     "begriff": "Semantics",
     "erklaerung": "The meaning of an element, independent of how it looks."
    },
    {
     "begriff": "<main>",
     "erklaerung": "The main content, exactly once per page."
    },
    {
     "begriff": "<article>",
     "erklaerung": "Self-contained, independent content."
    },
    {
     "begriff": "<section>",
     "erklaerung": "A thematic section with a heading."
    },
    {
     "begriff": "<aside>",
     "erklaerung": "Side information."
    },
    {
     "begriff": "Accessibility",
     "erklaerung": "Being usable by all people, including people with disabilities."
    }
   ],
   "wiederholen": [
    "Deciding for any piece of content: section, article or div?"
   ],
   "bonus": "Build the start page of your code diary with `<header>`, `<nav>`, `<main>`, at least three `<article>` (one per learning day), an `<aside>` with your favourite tip and a `<footer>`. Use `<time datetime=\"2026-10-27\">` for the date of each post – find out yourself what the attribute `datetime` is good for.",
   "vorschau": "In **lesson 8** things get interactive: forms. You build input fields, drop-down lists and checkboxes and learn why every field needs a `<label>`."
  }
 },
 "l08": {
  "en": true,
  "warum": "Forms are how data gets from the user into the application – in a flat-planning app, for example, the room dimensions. Later you process this data with JavaScript (phase 3) and send it to a backend (phase 5).",
  "bezug": "You know attributes (lesson 2) and the unique `id` (lessons 2 and 4). In forms exactly these work together: `<label for=\"email\">` belongs to `<input id=\"email\">`.",
  "erklaerung": [
   {
    "titel": "The form and its fields",
    "text": "`<form>` wraps all fields that are sent together. The most important field types:\n\n- `<input type=\"text\">` – single-line text\n- `<input type=\"email\">` – email address (the browser checks the format)\n- `<input type=\"number\">` – number\n- `<input type=\"checkbox\">` – tick a box (yes/no)\n- `<input type=\"radio\">` – one choice out of several (same `name`)\n- `<textarea>` – multi-line text\n- `<select>` with `<option>` – drop-down list\n- `<button type=\"submit\">` – submit"
   },
   {
    "titel": "label: a caption that thinks along",
    "text": "Every field needs a visible caption with `<label>`. The connection is made through `for` and `id`: `<label for=\"email\">` belongs to the field with `id=\"email\"`.\n\nAdvantages: clicking the caption puts the cursor in the field (for checkboxes it ticks the box – a bigger click area!). Screen readers read out the right caption for the field.",
    "achtung": "A `placeholder` (grey example text in the field) does **not** replace a label: it disappears as you type, and then nobody knows any more what belongs in the field."
   },
   {
    "titel": "name: under which name is the data sent?",
    "text": "When the form is submitted, the data is sent as pairs **name = value**, e.g. `email=anna@example.com`. The attribute `name` decides the name. **Fields without `name` are not sent.**\n\nThe app’s preview doesn’t really send forms, but below the editor it shows you which data *would* be sent. Try it out!",
    "analogie": "`id` is for the **page** (label connection, jump links). `name` is for the **data** (the label under which the value ends up in the package). Often both have the same value – that’s fine."
   },
   {
    "titel": "Built-in validation",
    "text": "With `required` a field becomes mandatory. The browser prevents submitting and shows a message when it is empty. `type=\"email\"` also checks the format, `min`/`max` limit numbers.\n\nThis check is convenient but **no protection**: anyone can get around it. Real validation must always happen on the server as well later (phase 5)."
   }
  ],
  "andersErklaert": "A form is like a **paper form at a government office**:\n\n- The whole sheet is the `<form>`.\n- The printed caption “First name:” is the `<label>`.\n- The box to fill in is the `<input>`.\n- The small number next to each box, so the clerk knows which information goes where, is the `name`.\n- “Required *” is `required`.\n- The letter box you drop the sheet into is the submit button.",
  "beispiele": [
   {
    "titel": "Newsletter sign-up",
    "code": "<form>\n  <label for=\"vorname\">First name</label>\n  <input type=\"text\" id=\"vorname\" name=\"vorname\" required>\n\n  <label for=\"email\">Email</label>\n  <input type=\"email\" id=\"email\" name=\"email\" placeholder=\"name@example.com\" required>\n\n  <label for=\"thema\">Topic</label>\n  <select id=\"thema\" name=\"thema\">\n    <option value=\"html\">HTML</option>\n    <option value=\"css\">CSS</option>\n  </select>\n\n  <input type=\"checkbox\" id=\"agb\" name=\"agb\" required>\n  <label for=\"agb\">I agree to the privacy policy.</label>\n\n  <button type=\"submit\">Sign up</button>\n</form>",
    "zeilen": {
     "1": "`<form>` wraps everything that is sent together.",
     "2": "`for=\"vorname\"` connects the caption with the field that has `id=\"vorname\"` (German for “first name”).",
     "3": "`name=\"vorname\"` – the value is sent under this name. `required` makes the field mandatory.",
     "6": "`type=\"email\"` checks the format. The `placeholder` is only an example, not a replacement for the label.",
     "9": "A drop-down list. The `value` of each option is sent, the text between the tags is shown.",
     "14": "A required checkbox. Here the label comes **after** the field – that’s common for checkboxes.",
     "17": "`type=\"submit\"` sends the form. Try it in the preview – with empty and filled-in fields."
    },
    "variante": {
     "titel": "Variant: without labels and names",
     "code": "<form>\n  First name\n  <input type=\"text\" required>\n\n  <input type=\"email\" placeholder=\"Email\" required>\n\n  Topic\n  <select>\n    <option value=\"html\">HTML</option>\n    <option value=\"css\">CSS</option>\n  </select>\n\n  <input type=\"checkbox\" required>\n  I agree to the privacy policy.\n\n  <button type=\"submit\">Sign up</button>\n</form>",
     "erklaerung": "Looks almost the same but has three problems: (1) without `name`, **no data** is sent. (2) Without `<label>`, screen readers don’t know what the fields mean. (3) The email field only has a placeholder – after the first letter the caption is gone."
    },
    "fehler": [
     {
      "titel": "for and id don’t match",
      "code": "<label for=\"mail\">Email</label>\n<input type=\"email\" id=\"email\">",
      "erklaerung": "`for` and `id` must be **exactly** the same. Here the label points nowhere: clicking “Email” does nothing."
     },
     {
      "titel": "Radio buttons with different names",
      "code": "<input type=\"radio\" name=\"colour1\" value=\"red\"> Red\n<input type=\"radio\" name=\"colour2\" value=\"blue\"> Blue",
      "erklaerung": "Radio buttons only belong together (only one can be chosen) when they have the **same** `name`. Here you can choose both at once."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Signing up for a study group",
   "text": "Build a sign-up form for a study group. Then test it in the preview: what happens when you submit it empty? Which data appears below the editor when you submit it filled in? Use the ids exactly as given – some are German words, and the checks look for them.",
   "anforderungen": [
    "A text field for the name with `id=\"name\"` – required.",
    "An email field with `id=\"email\"` – required.",
    "A drop-down list with `id=\"kurs\"` (course) and at least three options (e.g. HTML, CSS, JavaScript).",
    "A text area with `id=\"nachricht\"` (message) for an optional message.",
    "A required checkbox with `id=\"datenschutz\"` (privacy).",
    "Each of these five fields has a matching `<label for=\"...\">` **and** a `name` attribute.",
    "A submit button."
   ],
   "erlaubt": [
    "`<form>`, `<label>`, `<input>`, `<select>`, `<option>`, `<textarea>`, `<button>`",
    "The attributes `type`, `id`, `name`, `for`, `required`, `placeholder`, `value`"
   ],
   "start": {
    "html": "<h1>Study group sign-up</h1>\n<form>\n\n</form>"
   },
   "checks": [
    {
     "label": "Required text field `#name`"
    },
    {
     "label": "Required email field `#email` with `type=\"email\"`"
    },
    {
     "label": "Drop-down list `#kurs` with at least three options"
    },
    {
     "label": "Text area `#nachricht`"
    },
    {
     "label": "Required checkbox `#datenschutz`"
    },
    {
     "label": "All five fields have a `<label for>`"
    },
    {
     "label": "All five fields have a `name` attribute"
    },
    {
     "label": "A submit button"
    }
   ],
   "hilfen": [
    "Every field has two parts: a caption and the actual input element. What connects the two? And which attribute makes sure the value is sent at all?",
    "Pattern for every field: `<label for=\"X\">Text</label>` and below it the field with `id=\"X\" name=\"X\"`. For required fields add the attribute `required`. The drop-down list is `<select>` with several `<option value=\"...\">`. The checkbox is `<input type=\"checkbox\">`.",
    {
     "text": "Skeleton – fill in the gaps:",
     "code": "<label for=\"name\">Name</label>\n<input type=\"___\" id=\"name\" name=\"___\" ___>\n\n<label for=\"___\">Email</label>\n<input type=\"___\" id=\"email\" name=\"email\" required>\n\n<label for=\"kurs\">Course</label>\n<select id=\"kurs\" name=\"kurs\">\n  <option value=\"html\">HTML</option>\n  <___ value=\"css\">CSS</___>\n  ___\n</select>\n\n<label for=\"nachricht\">Message</label>\n<___ id=\"nachricht\" name=\"nachricht\"></___>\n\n<input type=\"___\" id=\"datenschutz\" name=\"datenschutz\" required>\n<label for=\"datenschutz\">I agree.</label>\n\n<button type=\"___\">Sign up</button>"
    },
    {
     "text": "A comparable form – a **table reservation**:",
     "code": "<form>\n  <label for=\"guest\">Name</label>\n  <input type=\"text\" id=\"guest\" name=\"guest\" required>\n\n  <label for=\"people\">People</label>\n  <input type=\"number\" id=\"people\" name=\"people\" min=\"1\" max=\"8\" required>\n\n  <label for=\"time\">Time</label>\n  <select id=\"time\" name=\"time\">\n    <option value=\"18\">6 pm</option>\n    <option value=\"19\">7 pm</option>\n  </select>\n\n  <button type=\"submit\">Reserve</button>\n</form>",
     "erklaerung": "Every field has the same word in `for`, `id` and `name`. That way the caption is connected and the value is sent under a clear name. `min` and `max` limit the number of people."
    }
   ],
   "loesung": {
    "html": "<h1>Study group sign-up</h1>\n<form>\n  <label for=\"name\">Name</label>\n  <input type=\"text\" id=\"name\" name=\"name\" required>\n\n  <label for=\"email\">Email</label>\n  <input type=\"email\" id=\"email\" name=\"email\" placeholder=\"name@example.com\" required>\n\n  <label for=\"kurs\">Course</label>\n  <select id=\"kurs\" name=\"kurs\">\n    <option value=\"html\">HTML</option>\n    <option value=\"css\">CSS</option>\n    <option value=\"js\">JavaScript</option>\n  </select>\n\n  <label for=\"nachricht\">Message (optional)</label>\n  <textarea id=\"nachricht\" name=\"nachricht\" rows=\"4\"></textarea>\n\n  <input type=\"checkbox\" id=\"datenschutz\" name=\"datenschutz\" required>\n  <label for=\"datenschutz\">I agree to the privacy policy.</label>\n\n  <button type=\"submit\">Sign up</button>\n</form>",
    "erklaerung": "Every field is connected to its label through `for`/`id` and has a `name` so the value is sent. Name, email and privacy are required (`required`). The browser checks the email format automatically. The message is deliberately optional."
   }
  },
  "zusatzaufgabe": {
   "titel": "Label experiment",
   "text": "Load the starter code into the lab. In the preview, click the word “Newsletter”. What happens? Then delete the `for` attribute and click again. Describe the difference in a comment."
  },
  "quiz": [
   {
    "frage": "Which attribute makes sure a field’s value is **sent along** on submit?",
    "optionen": [
     "`id`",
     "`name`",
     "`for`",
     "`placeholder`"
    ],
    "erklaerung": "Only fields with `name` are sent – as a pair `name=value`. `id` is there for the connection with the label."
   },
   {
    "art": "Find the bug",
    "frage": "Clicking “Password” doesn’t put the cursor in the field. Why?",
    "code": "<label for=\"password\">Password</label>\n<input type=\"password\" id=\"pw\" name=\"password\">",
    "optionen": [
     "`type=\"password\"` doesn’t support labels",
     "`for` and `id` don’t match",
     "`required` is missing",
     "The label must come after the field"
    ],
    "erklaerung": "`for=\"password\"` looks for an element with `id=\"password\"`. But the field has `id=\"pw\"`. Both values must be exactly the same."
   },
   {
    "frage": "When do you use radio buttons instead of checkboxes?",
    "optionen": [
     "When several answers are possible at the same time",
     "When exactly one answer out of several should be chosen",
     "For numbers",
     "Never, checkboxes can do everything"
    ],
    "erklaerung": "Radio buttons with the same `name` allow exactly one choice (e.g. payment method). Checkboxes are independent of each other (e.g. interests)."
   },
   {
    "frage": "A form uses `required` and `type=\"email\"`. Is that enough to make sure only valid data ends up in the database? Give reasons.",
    "muster": "No. The check in the browser is only a convenience feature for honest users. It is easy to get around, e.g. with the developer tools or by sending data directly to the server. That’s why all input must **also be validated on the server**. This applies especially to security and data protection."
   },
   {
    "art": "Practice",
    "frage": "Write a label “Age” and a matching number field with the id and name `alter` (German for “age” – the check looks for this name).",
    "erklaerung": "`for` and `id` connect label and field, `name` decides under which name the value is sent.",
    "tipp": "You need `for` on the label as well as `type`, `id` and `name` on the input.",
    "muster": "<label for=\"alter\">Age</label>\n<input type=\"number\" id=\"alter\" name=\"alter\">"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`<form>` wraps all fields that are sent together.",
    "Every field needs a `<label for>` matching its `id`.",
    "Only fields with `name` are sent.",
    "`required` and field types check in the browser – but never replace validation on the server."
   ],
   "begriffe": [
    {
     "begriff": "<form>",
     "erklaerung": "A container for related input fields."
    },
    {
     "begriff": "<label>",
     "erklaerung": "A caption, connected through `for` to a field’s `id`."
    },
    {
     "begriff": "name",
     "erklaerung": "The name under which a field’s value is sent."
    },
    {
     "begriff": "required",
     "erklaerung": "Makes a field mandatory."
    },
    {
     "begriff": "placeholder",
     "erklaerung": "Grey example text in the field – not a replacement for a label."
    },
    {
     "begriff": "Validation",
     "erklaerung": "Checking whether input is valid (browser and server)."
    }
   ],
   "wiederholen": [
    "Explaining the difference between `id` and `name`.",
    "Writing a form field with a label from memory."
   ],
   "bonus": "Add a group of **radio buttons** “Experience: beginner / intermediate / pro” to your form. Find out how to group them into a labelled group with `<fieldset>` and `<legend>` – that’s the accessible version.",
   "vorschau": "In **lesson 9** you put everything together: a complete web page with all the building blocks in the head, a clean structure and folder organisation."
  }
 },
 "l09": {
  "en": true,
  "warum": "When you later let an AI create a project or review an existing application, you need to recognise whether the basics are right: is the page readable on a phone? Is it described for search engines? Which files are where?",
  "bezug": "Today you combine everything from lessons 1–8: skeleton, attributes, headings, links, lists, semantics and (optionally) a form.",
  "erklaerung": [
   {
    "titel": "The complete head",
    "text": "On top of `charset` and `title` from lesson 1 come two more important declarations:\n\n- `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` – tells phones: “Use the real screen width.” Without this line, smartphones show a tiny desktop version. **A must for every modern page.**\n- `<meta name=\"description\" content=\"...\">` – a short description that search engines often show below the title.\n- `<link rel=\"stylesheet\" href=\"css/style.css\">` – links a CSS file. The path is relative (lesson 4).",
    "code": "<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"Recipe for a quick apple pie.\">\n  <title>Apple pie – My recipe book</title>\n  <link rel=\"stylesheet\" href=\"css/style.css\">\n</head>",
    "codeTitel": "A complete head"
   },
   {
    "titel": "Folder structure of a project",
    "text": "A typical small web project is organised like this:\n\n- `index.html` – the start page (servers deliver it automatically)\n- `css/style.css` – design\n- `js/script.js` – behaviour (from phase 3)\n- `images/` – images\n\nSeparating HTML, CSS and JavaScript into their own files keeps projects clear: every file has one job.",
    "analogie": "Like in a workshop: tools on the tool wall, screws in the sorting boxes, plans in the folder. Throwing everything into one box works too – until you look for something.",
    "achtung": "In this app’s code lab there are the tabs `index.html` and `style.css`. The lab connects them automatically – you don’t need a `<link>` there. In a real project on your computer you do."
   },
   {
    "titel": "The complete body",
    "text": "A typical page follows this pattern:\n\n1. `<header>` with the page title (`<h1>`) and `<nav>`\n2. `<main>` with several `<section>` (each with `<h2>` and an `id` for the navigation)\n3. optionally `<aside>`\n4. `<footer>` with contact or legal notice\n\nThe navigation links to the sections with jump links (`href=\"#ingredients\"` → `id=\"ingredients\"`)."
   }
  ],
  "andersErklaert": "Think of a **book**:\n\n- The `<head>` is what’s on the spine and in the imprint: title, language, format (“paperback” = viewport), blurb (description).\n- `<link rel=\"stylesheet\">` is the reference to the cover designer.\n- The `<body>` is the book itself: title page (header), table of contents (nav), chapters (sections in main), footnotes (aside), back cover (footer).",
  "beispiele": [
   {
    "titel": "A complete recipe page",
    "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"Quick apple pie in 60 minutes.\">\n  <title>Apple pie – My recipe book</title>\n  <link rel=\"stylesheet\" href=\"css/style.css\">\n</head>\n<body>\n  <header>\n    <h1>Apple pie</h1>\n    <nav>\n      <a href=\"#ingredients\">Ingredients</a>\n      <a href=\"#method\">Method</a>\n    </nav>\n  </header>\n  <main>\n    <section id=\"ingredients\">\n      <h2>Ingredients</h2>\n      <ul>\n        <li>4 apples</li>\n        <li>200 g flour</li>\n      </ul>\n    </section>\n    <section id=\"method\">\n      <h2>Method</h2>\n      <ol>\n        <li>Peel the apples</li>\n        <li>Mix the dough</li>\n      </ol>\n    </section>\n  </main>\n  <footer>\n    <p>Recipe by Grandma Ilse</p>\n  </footer>\n</body>\n</html>",
    "zeilen": {
     "5": "The **viewport**: without this line the page looks tiny on a phone.",
     "6": "The **description** for search engines – one or two sentences.",
     "7": "A good title: first the concrete content, then the name of the website.",
     "8": "Reference to the CSS file in the folder `css`. An empty element like `<meta>`.",
     "14": "Jump link to the section with `id=\"ingredients\"` (line 19).",
     "19": "A section with an `id` as the jump target and its own `<h2>`.",
     "21": "Ingredients: order doesn’t matter → `<ul>`.",
     "28": "Steps: order matters → `<ol>`."
    },
    "variante": {
     "titel": "Variant: head without viewport and description",
     "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Page</title>\n</head>\n<body>\n  <h1>Apple pie</h1>\n  <a href=\"#ingredients\">Ingredients</a>\n  <h2 id=\"ingredients\">Ingredients</h2>\n  <p>4 apples, 200 g flour</p>\n</body>\n</html>",
     "erklaerung": "It works, but: no viewport (tiny on a phone), no description, a meaningless title, no semantics and the ingredients as running text instead of a list. Quickly assembled pages often look like this – now you can spot the gaps."
    }
   }
  ],
  "aufgabe": {
   "titel": "A complete event page",
   "text": "Build a complete page for a (made-up) event, e.g. a coding workshop. Use everything you have learned so far.",
   "anforderungen": [
    "A complete skeleton with `lang` and `charset`.",
    "In the head: viewport declaration, description (`description`) and a meaningful title.",
    "A `<header>` with `<h1>` and a `<nav>` with at least two jump links.",
    "A `<main>` with at least two `<section>` whose `id` matches the jump links.",
    "At least one list (`<ul>` or `<ol>`).",
    "A `<footer>`.",
    "No errors below the editor."
   ],
   "erlaubt": [
    "All elements from lessons 1–8"
   ],
   "start": {
    "html": "<!-- Build your complete event page here. -->\n"
   },
   "checks": [
    {
     "label": "Starts with `<!doctype html>`"
    },
    {
     "label": "`lang` attribute (`\"en\"` or `\"de\"`)"
    },
    {
     "label": "Character set UTF-8"
    },
    {
     "label": "Viewport declaration with `width=device-width`"
    },
    {
     "label": "Description (`description`) with content"
    },
    {
     "label": "A meaningful `<title>`"
    },
    {
     "label": "`<header>` with `<h1>`"
    },
    {
     "label": "`<nav>` with at least two jump links"
    },
    {
     "label": "At least two `<section>` with `id` in `<main>`"
    },
    {
     "label": "At least one list"
    },
    {
     "label": "A `<footer>`"
    },
    {
     "label": "No errors in the HTML"
    }
   ],
   "erfolgExtra": "Also check yourself: do the links in the navigation really lead to the right sections? (Jump links work in the preview.)",
   "hilfen": [
    "Go about it like building a house: first the foundation (skeleton), then complete the head, then the body area by area – header, main, footer.",
    "In the head you need three `<meta>` lines: `charset`, `name=\"viewport\"` and `name=\"description\"`. In the body: `<header>` with `<h1>` and `<nav>`, with links like `href=\"#programme\"` inside. In `<main>` one `<section id=\"programme\">` each, and so on.",
    {
     "text": "Skeleton:",
     "code": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"___\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"___\" content=\"___\">\n  <title>___</title>\n</head>\n<body>\n  <header>\n    <h1>___</h1>\n    <nav>\n      <a href=\"#___\">___</a>\n      <a href=\"#___\">___</a>\n    </nav>\n  </header>\n  <main>\n    <section id=\"___\">...</section>\n    <section id=\"___\">...</section>\n  </main>\n  <footer>...</footer>\n</body>\n</html>"
    },
    {
     "text": "The recipe page from section C is your comparable example. Look at it again with “Show explanation” and transfer the structure to your event: instead of ingredients and method, for example “Programme” and “Registration”."
    }
   ],
   "loesung": {
    "html": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <meta name=\"description\" content=\"One-day workshop: your first web page with HTML and CSS.\">\n  <title>Coding workshop for beginners – Learnington</title>\n</head>\n<body>\n  <header>\n    <h1>Coding workshop for beginners</h1>\n    <nav>\n      <a href=\"#programme\">Programme</a>\n      <a href=\"#venue\">Venue and time</a>\n    </nav>\n  </header>\n  <main>\n    <section id=\"programme\">\n      <h2>Programme</h2>\n      <ol>\n        <li>The skeleton of a web page</li>\n        <li>Text, links and images</li>\n        <li>First design with CSS</li>\n      </ol>\n    </section>\n    <section id=\"venue\">\n      <h2>Venue and time</h2>\n      <p>Saturday, 10 am to 4 pm, Learnington City Library.</p>\n    </section>\n  </main>\n  <footer>\n    <p>Questions to: workshop@example.com</p>\n  </footer>\n</body>\n</html>",
    "erklaerung": "The head contains all four important declarations. The navigation points to the sections with matching ids via `#programme` and `#venue`. The programme is an ordered list because the order counts. Header, main and footer structure the page semantically."
   }
  },
  "zusatzaufgabe": {
   "titel": "Head checklist",
   "text": "In the lab, write a list of the four most important declarations in the `<head>` and note in one sentence for each what would happen without it."
  },
  "quiz": [
   {
    "frage": "What does the viewport declaration do?",
    "optionen": [
     "It loads the page faster",
     "It makes smartphones use the real screen width",
     "It shows a preview in search engines",
     "It links CSS"
    ],
    "erklaerung": "Without the viewport declaration, smartphones pretend to be a wide desktop screen and shrink the page. With `width=device-width` the real width is used – a requirement for responsive design (lesson 23)."
   },
   {
    "frage": "How do you link the file `style.css` from the folder `css` in `index.html`?",
    "optionen": [
     "`<style src=\"css/style.css\">`",
     "`<link rel=\"stylesheet\" href=\"css/style.css\">`",
     "`<script href=\"css/style.css\">`",
     "`<css>style.css</css>`"
    ],
    "erklaerung": "CSS files are linked in the head with `<link rel=\"stylesheet\" href=\"...\">`. `<style>` is for CSS directly in the HTML file."
   },
   {
    "art": "Find the bug",
    "frage": "The “Programme” link doesn’t jump to the section. Why?",
    "code": "<nav><a href=\"#Programme\">Programme</a></nav>\n...\n<section id=\"programme\">",
    "optionen": [
     "`<nav>` can’t do jump links",
     "Upper/lower case: `Programme` ≠ `programme`",
     "Jump links only work with `<div>`",
     "`target` is missing"
    ],
    "erklaerung": "ids are case-sensitive. `#Programme` doesn’t find `id=\"programme\"`. Tip: always write ids in lower case."
   },
   {
    "frage": "Why do we separate HTML, CSS and JavaScript into different files and folders?",
    "muster": "Every file has a clear job: HTML the structure, CSS the design, JavaScript the behaviour. That keeps the project clear, changes only affect the matching file, several pages can use the same CSS file and team members can work in parallel. The browser can also cache CSS and JS files."
   }
  ],
  "abschluss": {
   "gelernt": [
    "A complete head: charset, viewport, description, title, stylesheet link.",
    "Typical project structure: index.html, css/, js/, images/.",
    "A complete body: header with nav, main with sections, footer.",
    "Jump links connect the navigation and the sections (mind upper/lower case!)."
   ],
   "begriffe": [
    {
     "begriff": "Viewport",
     "erklaerung": "The visible area; the meta declaration makes pages work on phones."
    },
    {
     "begriff": "meta description",
     "erklaerung": "A short description of the page for search engines."
    },
    {
     "begriff": "<link rel=\"stylesheet\">",
     "erklaerung": "Links an external CSS file."
    },
    {
     "begriff": "index.html",
     "erklaerung": "The start page that servers deliver automatically."
    },
    {
     "begriff": "Project structure",
     "erklaerung": "Organising files by job (HTML, CSS, JS, images)."
    }
   ],
   "wiederholen": [
    "Writing the complete head without a template.",
    "Explaining what happens without the viewport declaration."
   ],
   "bonus": "Create a real project folder on your computer: `index.html`, `css/style.css`. Copy your event page into it, link the CSS file with `<link>` and write just one line in `style.css`: `body { background: lightyellow; }`. Open `index.html` in the browser. Does the page turn yellow? If not: check the path!",
   "vorschau": "**Lesson 10** is a detective lesson: you get to know the most typical HTML mistakes, how to find them with the developer tools – and you repair a deliberately broken page."
  }
 },
 "l10": {
  "en": true,
  "warum": "Mistakes are part of programming – for professionals and in AI-generated code too. What matters is finding them quickly and in a structured way. This skill is exactly what you need for quality assurance when you are responsible for a project.",
  "bezug": "Over the last nine lessons you have already seen many individual cases under “Typical mistakes”. Today we sort them and practise a method that helps you find unknown mistakes too.",
  "erklaerung": [
   {
    "titel": "Why HTML mistakes are tricky",
    "text": "Browsers show **no error message** for HTML mistakes. They guess what was meant and repair silently. The page then often looks *almost* right – and the problem only shows up later, for example when CSS doesn’t hit an element or JavaScript doesn’t find one.\n\nThat’s why this app’s code lab shows you errors and hints below the editor. In real projects, validators (e.g. validator.w3.org) and the developer tools help you."
   },
   {
    "titel": "The ten most common mistakes",
    "text": "1. **Forgotten closing tag** – the rest of the page ends up in the wrong element.\n2. **Crossed tags** – `<b><i>Text</b></i>`.\n3. **Missing quotation mark** – `class=\"box>` swallows the following code.\n4. **Typos in tag or attribute names** – `<dvi>`, `scr=`, `herf=`.\n5. **Duplicate id** – jump links and JavaScript only find the first element.\n6. **Wrong paths** – image or CSS is not found (upper/lower case, folders).\n7. **Missing alt text** – accessibility suffers.\n8. **Invalid nesting** – `<div>` in `<p>`, `<p>` directly in `<ul>`.\n9. **Visible content in the `<head>`**.\n10. **Missing viewport** – the page is tiny on phones."
   },
   {
    "titel": "The developer tools (F12)",
    "text": "In Chrome, Edge or Firefox press **F12** (or right-click → “Inspect”). In the **Elements** tab you see the **DOM tree** the way the browser *understood* it – including its silent repairs.\n\nThe difference to the source view (Ctrl+U): Ctrl+U shows what you **wrote**. F12 shows what the browser **made of it**. If the two differ, you have found a mistake.",
    "analogie": "Ctrl+U is your handwritten shopping list. F12 is what the shop assistant understood and packed. If the list says “bananas” and there are pears in the bag, your handwriting was unreadable."
   },
   {
    "titel": "Systematic instead of guessing",
    "text": "A proven order – not only for HTML:\n\n1. **Observe:** what exactly is wrong? What should have happened?\n2. **Narrow it down:** from which point is it no longer right? Comment out parts (`<!-- -->`) until the mistake disappears.\n3. **Read the hints:** work through the error messages and start with the **first** one – follow-up errors often disappear by themselves.\n4. **One change, then test.** Never change five things at once.\n5. **Understand the cause**, don’t just fix the symptom.",
    "achtung": "If you see several error messages, start with the **first** one. A single forgotten closing tag can produce ten follow-up errors."
   }
  ],
  "andersErklaert": "Debugging is like looking for a **leak in a garden hose**: you don’t twist it in all places at once. You follow the hose from the tap until it gets wet. That’s exactly where the leak is.\n\nIn code this means: read from top to bottom until the **first** point where the preview no longer matches your expectation. Everything before it is fine; that’s where the mistake is.",
  "beispiele": [
   {
    "titel": "A page with three hidden mistakes",
    "code": "<h1>My hobbies</h2>\n<ul>\n  <li>Programming</li>\n  <li>Reading\n  <li>Hiking</li>\n</ul>\n<p class=\"hint>More coming soon.</p>\n<p>This line disappears.</p>",
    "zeilen": {
     "1": "**Mistake 1:** `<h1>` is closed with `</h2>`. With headings the browser is lenient and closes the h1 anyway – with other elements (such as `<div>…</span>`) this goes wrong. A validator reports it as an error in every case.",
     "4": "**Mistake 2:** `</li>` is missing. For `<li>` the browser repairs this automatically – an example of why mistakes often go unnoticed.",
     "7": "**Mistake 3:** the quotation mark after `hint` is missing. The browser now reads everything up to the next `\"` as the value of the class – here, the whole rest. Open the example in the lab: both paragraphs disappear."
    },
    "variante": {
     "titel": "The repaired version",
     "code": "<h1>My hobbies</h1>\n<ul>\n  <li>Programming</li>\n  <li>Reading</li>\n  <li>Hiking</li>\n</ul>\n<p class=\"hint\">More coming soon.</p>\n<p>This line disappears.</p>",
     "erklaerung": "Three small characters make the difference: `1` instead of `2`, a `</li>` and a `\"`. Typical for HTML mistakes: small in the code, big in the effect."
    }
   },
   {
    "titel": "A paragraph that closes itself",
    "zeilen": {
     "1": "A paragraph is supposed to form a box with a red border …",
     "2": "… but a `<div>` must not sit inside a `<p>`. The browser closes the paragraph **automatically before** the div.",
     "3": "This `</p>` now has no matching opening tag any more – the browser turns it into an **extra empty paragraph**. Result: an empty red box, and below it the content without a border. Check it in the lab!"
    }
   }
  ],
  "aufgabe": {
   "titel": "Repair the broken profile page",
   "text": "The starter code contains **eight mistakes** from the list above. Find and repair them. Work systematically: read the messages below the editor, start with the first mistake and check the preview after every change.\n\nCareful: not every mistake produces a message. Read the code attentively yourself too. Keep the ids `hobbys` and `kontakt` – the checks look for them.",
   "anforderungen": [
    "All elements are closed correctly and don’t cross over.",
    "No typos in tag and attribute names.",
    "Every id is unique.",
    "The image has an alt text.",
    "The jump link “Contact” works.",
    "Only `<li>` sit directly in the list.",
    "No more errors appear below the editor."
   ],
   "erlaubt": [
    "All elements from phase 1"
   ],
   "start": {
    "html": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Alex’s profile</title>\n</head>\n<body>\n  <header>\n    <h1>Hi, I’m Alex</h2>\n    <nav>\n      <a herf=\"#hobbys\">Hobbies</a>\n      <a href=\"kontakt\">Contact</a>\n    </nav>\n  </header>\n  <main>\n    <img scr=\"https://placehold.co/160x160?text=Alex\">\n    <section id=\"hobbys\">\n      <h2>My hobbies</h2>\n      <ul>\n        <p>My favourites:</p>\n        <li>Programming</li>\n        <li><strong><em>Climbing</strong></em></li>\n      </ul>\n    </section>\n    <section id=\"hobbys\">\n      <h2>Contact</h2>\n      <p>Write to me: alex@example.com</p>\n    </section>\n  </main>\n</body>\n</html>"
   },
   "checks": [
    {
     "label": "The heading `<h1>` is closed with `</h1>`"
    },
    {
     "label": "The hobbies link has a valid `href`"
    },
    {
     "label": "The contact link is a jump link `#kontakt`"
    },
    {
     "label": "There is an element with `id=\"kontakt\"`"
    },
    {
     "label": "The id `hobbys` exists only once"
    },
    {
     "label": "The image has a `src` (not `scr`)"
    },
    {
     "label": "The image has an alt text"
    },
    {
     "label": "Only `<li>` sit directly in the list"
    },
    {
     "label": "`<strong>` and `<em>` no longer cross over"
    },
    {
     "label": "No errors below the editor"
    }
   ],
   "hilfen": [
    "Start with the red error messages below the editor – click them to jump to the line. Afterwards read the code again line by line and ask yourself for every attribute: is it spelled correctly? Where does it point?",
    "You are looking for: a wrong closing tag, two typos in attribute names, a jump link without `#`, a duplicate id (the second section needs a different one), a missing alt text, a `<p>` in a forbidden place and two crossed tags.",
    {
     "text": "Here are the affected lines – with gaps only:",
     "code": "<h1>Hi, I’m Alex</___>\n<a ___=\"#hobbys\">Hobbies</a>\n<a href=\"___kontakt\">Contact</a>\n<img ___=\"https://placehold.co/160x160?text=Alex\" ___=\"___\">\n<!-- the <p> belongs BEFORE the <ul> -->\n<li><strong><em>Climbing</___></___></li>\n<section id=\"___\">"
    },
    {
     "text": "A comparable set of mistakes with the solution:",
     "code": "<!-- before -->\n<h2>Projects</h3>\n<a hre=\"#new\">New</a>\n<section id=\"old\">...</section>\n<section id=\"old\">...</section>\n\n<!-- after -->\n<h2>Projects</h2>\n<a href=\"#new\">New</a>\n<section id=\"old\">...</section>\n<section id=\"new\">...</section>",
     "erklaerung": "The closing tag was matched to the opening tag, the attribute name corrected, and the second section got its own id – which is then also the target of the link."
    }
   ],
   "loesung": {
    "html": "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>Alex’s profile</title>\n</head>\n<body>\n  <header>\n    <h1>Hi, I’m Alex</h1>\n    <nav>\n      <a href=\"#hobbys\">Hobbies</a>\n      <a href=\"#kontakt\">Contact</a>\n    </nav>\n  </header>\n  <main>\n    <img src=\"https://placehold.co/160x160?text=Alex\" alt=\"Portrait photo of Alex\">\n    <section id=\"hobbys\">\n      <h2>My hobbies</h2>\n      <p>My favourites:</p>\n      <ul>\n        <li>Programming</li>\n        <li><strong><em>Climbing</em></strong></li>\n      </ul>\n    </section>\n    <section id=\"kontakt\">\n      <h2>Contact</h2>\n      <p>Write to me: alex@example.com</p>\n    </section>\n  </main>\n</body>\n</html>",
    "erklaerung": "The eight corrections: (1) `</h2>` → `</h1>`, (2) `herf` → `href`, (3) `kontakt` → `#kontakt`, (4) `scr` → `src`, (5) alt text added, (6) `<p>` moved before the list, (7) closing tags in reverse order `</em></strong>`, (8) the second section gets `id=\"kontakt\"` – which also makes the jump link work."
   }
  },
  "zusatzaufgabe": {
   "titel": "One mistake after the other",
   "text": "The starter code has only **two** mistakes. First repair only the first one (according to the message below the editor), watch how the messages change, and then repair the second. This shows you how one mistake creates follow-up errors.",
   "start": {
    "html": "<div class=\"card\">\n  <h2>Title</h3>\n  <p>Text</p>\n<div class=\"card\">\n  <h2>Second card</h2>\n</div>"
   }
  },
  "quiz": [
   {
    "frage": "Why does the browser usually show **no** error message for HTML mistakes?",
    "optionen": [
     "Because HTML can’t have mistakes",
     "Because browsers are forgiving and repair silently",
     "Because error messages only exist in Firefox",
     "Because HTML mistakes always make the page completely empty"
    ],
    "erklaerung": "Browsers are deliberately forgiving so that even faulty pages are displayed somehow. The downside: mistakes go unnoticed. That’s why you use linters, validators and developer tools."
   },
   {
    "frage": "What does the **Elements** tab in the developer tools (F12) show you?",
    "optionen": [
     "Your code exactly as you wrote it",
     "The DOM tree as the browser understood it – including repairs",
     "Only the CSS rules",
     "The loading time of the page"
    ],
    "erklaerung": "F12 → Elements shows the current DOM tree. If you compare it with your source code (Ctrl+U), you see where the browser understood something differently."
   },
   {
    "art": "Find the bug",
    "frage": "Five error messages appear below the editor. Where do you start?",
    "optionen": [
     "With the last message",
     "With the first message – follow-up errors often disappear by themselves",
     "With the longest message",
     "I delete the code and start again"
    ],
    "erklaerung": "An early mistake (e.g. a forgotten closing tag) can trigger many later messages. Starting at the top and checking again after every correction saves time."
   },
   {
    "art": "Prediction",
    "frage": "What happens with this code?",
    "code": "<p class=\"hint>Attention</p>\n<p>Important text</p>",
    "optionen": [
     "Both paragraphs appear normally",
     "Only “Important text” appears",
     "The text gets mixed up because the quotation mark is missing and the browser reads the following code as the class name",
     "The browser shows an error message"
    ],
    "erklaerung": "Without a closing `\"`, the browser reads everything up to the next `\"` as the value of the attribute. That makes visible text disappear – a small mistake with a big effect."
   },
   {
    "frage": "Describe in your own words what you do when an image on your page isn’t displayed.",
    "muster": "I check systematically: (1) Is the **alt text** shown? Then the `<img>` exists, but the source is wrong. (2) Is the attribute spelled correctly (`src`, not `scr`)? (3) Is the **path** right – folder name, file name, extension, upper/lower case, relative to the HTML file? (4) In the developer tools (F12), in the **Network** tab, I see whether the image file is requested and whether an error like 404 (not found) comes back."
   }
  ],
  "abschluss": {
   "gelernt": [
    "Browsers repair HTML mistakes silently – that’s why they often go unnoticed.",
    "The ten most common mistakes and their effects.",
    "F12 shows the DOM tree the way the browser understood it.",
    "Systematically: observe, narrow down, first mistake first, one change, test."
   ],
   "begriffe": [
    {
     "begriff": "Error tolerance",
     "erklaerung": "Browsers display faulty HTML too and repair it silently."
    },
    {
     "begriff": "Developer tools",
     "erklaerung": "Tools in the browser (F12) for examining a page."
    },
    {
     "begriff": "Linter / validator",
     "erklaerung": "A program that checks code for mistakes."
    },
    {
     "begriff": "Follow-up error",
     "erklaerung": "An error that only exists because of an earlier one."
    },
    {
     "begriff": "Narrowing down",
     "erklaerung": "Shrinking the area where a mistake hides step by step."
    }
   ],
   "wiederholen": [
    "Listing the ten most common mistakes.",
    "Explaining the systematic approach in five steps."
   ],
   "bonus": "Go to the **bug workshop** and solve all the HTML tasks. Note the mistakes you found hard as a “Common mistake” in your knowledge base.",
   "vorschau": "Phase 1 done! Now the **practice project “Personal profile page”** and the phase’s **boss task** are waiting. After that, phase 2 starts with **lesson 11**: CSS – you bring colour and layout into your pages."
  }
 }
});
