/* Englische Fassung der Web-Lektionen 16–20 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "l16": {
  "en": true,
  "warum": "Badges on cards, menus that lie over the content, header bars that stay at the top while scrolling, planets on an orbit: positioning is behind all of them. And when an element lands “somewhere” on the page, a missing reference point is almost always the cause.",
  "bezug": "In lesson 6 the earth sat inside its orbit. Today we clarify how to place it there exactly – and **why** it only sits right when its parent has a reference point.",
  "erklaerung": [
   {
    "titel": "The normal document flow",
    "text": "Without a setting, `position: static` applies. Elements then sit in the **normal flow**: block elements below each other, inline elements next to each other in the line. `top`, `left` and friends have **no effect** with `static`.\n\nAll other values of `position` let you move an element deliberately or take it out of the flow.",
    "analogie": "The document flow is like a **queue**: everyone stands behind the person before them. Positioning lets individual people step a little to the side (`relative`) or leave the queue completely (`absolute`)."
   },
   {
    "titel": "relative: move – and be a reference point",
    "text": "`position: relative` leaves the element **at its place in the flow**. With `top`/`left` you can move it a little from there – but its original place stays reserved.\n\nMuch more important in practice: an element with `position: relative` becomes the **reference point** for absolutely positioned children. Usually you even write `position: relative` without any offset – just for this reason."
   },
   {
    "titel": "absolute: out of the flow",
    "text": "`position: absolute` takes the element **out of the flow**: the other elements act as if it didn’t exist. With `top`, `right`, `bottom` and `left` you decide where it sits – measured from the **nearest positioned ancestor** (the nearest parent, grandparent … that is itself `relative`, `absolute`, `fixed` or `sticky`).\n\nIf there is no such ancestor, the browser measures from the start of the **whole page**. That’s exactly why elements sometimes land “somewhere at the top left”.",
    "code": ".card {\n  position: relative;   /* reference point */\n}\n\n.badge {\n  position: absolute;\n  top: 8px;             /* 8px below the top edge of the card */\n  right: 8px;           /* 8px in from the right edge of the card */\n}",
    "achtung": "The most common positioning mistake: `position: absolute` on the child, but no `position: relative` on the parent. The child then aligns with the whole page instead of with its card."
   },
   {
    "titel": "fixed and sticky",
    "text": "- `position: fixed` – the element sticks to the **browser window** and doesn’t scroll along (e.g. a chat button at the bottom right). Like `absolute`, it is taken out of the flow.\n- `position: sticky` – the element stays in the flow until it reaches a limit while scrolling (e.g. `top: 0`), and **then sticks there** as long as its parent is visible. Ideal for header bars and table headers."
   },
   {
    "titel": "Centring exactly and stacking",
    "text": "`top: 50%; left: 50%;` puts the **top left corner** of the element in the middle. For the element itself to sit in the middle, you push it back by half its own size: `transform: translate(-50%, -50%);` – the percentages in `translate` refer to the element itself.\n\nWhen positioned elements overlap, `z-index` decides the order: the higher number lies on top. `z-index` only works on positioned elements.",
    "code": ".sun {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n}"
   }
  ],
  "andersErklaert": "Picture a **pinboard**:\n\n- Notes that simply lie on top of each other in a tray are `static` – they stack by themselves.\n- A **pinboard on the wall** is an element with `position: relative`. It stays where it is, but it is a reference point.\n- A **note with a pin** is `absolute`: you say “10 cm from the top, 5 cm from the right” – measured on **its** pinboard.\n- If there is no pinboard, you pin the note to the **wall of the house** – i.e. the whole page. That’s why it then lands somewhere completely different.\n- A sticker on your **glasses** is `fixed`: wherever you look (scroll), it stays in view.",
  "beispiele": [
   {
    "titel": "A badge on the card and a centred sun",
    "html": "<div class=\"card\">\n  <span class=\"badge\">3 new</span>\n  <h2>Messages</h2>\n  <p>A badge sticks to the corner of the card.</p>\n</div>\n<div class=\"space\">\n  <div class=\"sun\"></div>\n</div>",
    "code": ".card {\n  position: relative;\n  max-width: 260px;\n  margin: 20px;\n  padding: 20px;\n  background: white;\n  border-radius: 12px;\n}\n\n.badge {\n  position: absolute;\n  top: -10px;\n  right: -10px;\n  padding: 4px 10px;\n  border-radius: 999px;\n  background: crimson;\n  color: white;\n}\n\n.space {\n  position: relative;\n  height: 200px;\n  background: #0b1020;\n}\n\n.sun {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 60px;\n  height: 60px;\n  transform: translate(-50%, -50%);\n  border-radius: 50%;\n  background: orange;\n}",
    "zeilen": {
     "2": "The card becomes the **reference point**. It doesn’t move itself.",
     "11": "The badge leaves the flow. The heading moves up as if the badge weren’t there.",
     "12": "Negative values push the badge **over** the edge of the card – typical for notification counters.",
     "13": "`right` measures from the right edge of the card, not the page – because the card is `relative`.",
     "21": "The space is a reference point too – for the sun.",
     "27": "The sun is positioned inside the space.",
     "28": "The **top left corner** of the sun now sits exactly in the middle …",
     "32": "… and `translate(-50%, -50%)` pushes it back by half its own width and height. Now its **centre** sits in the middle."
    },
    "variante": {
     "titel": "Variant: reference point forgotten",
     "code": ".card {\n  max-width: 260px;\n  margin: 20px;\n  padding: 20px;\n  background: white;\n  border-radius: 12px;\n}\n\n.badge {\n  position: absolute;\n  top: -10px;\n  right: -10px;\n  padding: 4px 10px;\n  border-radius: 999px;\n  background: crimson;\n  color: white;\n}\n\n.space {\n  position: relative;\n  height: 200px;\n  background: #0b1020;\n}\n\n.sun {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 60px;\n  height: 60px;\n  transform: translate(-50%, -50%);\n  border-radius: 50%;\n  background: orange;\n}",
     "erklaerung": "Only one line is missing: `position: relative` on the card. The badge now looks for the nearest positioned ancestor – there is none – and aligns with the **whole page**. It jumps to the top right corner of the preview. Open both versions in the lab and compare."
    },
    "fehler": [
     {
      "titel": "z-index without position",
      "code": ".menu {\n  z-index: 100;\n}",
      "erklaerung": "`z-index` only works on positioned elements. Without `position: relative` (or absolute, fixed, sticky) nothing happens – the menu stays below other elements."
     },
     {
      "titel": "top with static",
      "code": ".hint {\n  top: 20px;\n}",
      "erklaerung": "Without `position`, `static` applies, and there `top`, `left` etc. are ignored. Only `position: relative` makes the offset take effect."
     }
    ]
   },
   {
    "titel": "A header bar that sticks while scrolling",
    "html": "<header class=\"header\">I stick to the top</header>\n<div class=\"content\">Scroll down in the preview.</div>",
    "code": ".header {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n  padding: 12px;\n  background: teal;\n  color: white;\n}\n\n.content {\n  height: 1200px;\n  background: linear-gradient(white, #cbd5e1);\n}",
    "zeilen": {
     "2": "`sticky`: the header bar first scrolls along quite normally …",
     "3": "… until its top edge reaches the window edge (`top: 0`). There it sticks.",
     "4": "So that the content disappears **under** the header bar while scrolling, not over it.",
     "11": "Just a tall placeholder so there is something to scroll."
    }
   }
  ],
  "aufgabe": {
   "titel": "Planet profile with a badge",
   "text": "Position the elements of the profile. The HTML is finished, you only write CSS. Test scrolling in the preview too. The class names (`karte` = card, `bild` = picture, `kopf` = header) stay as they are – the checks look for them.",
   "anforderungen": [
    "`.karte` becomes the reference point for the badge.",
    "`.badge` sits absolutely positioned at the **top right corner** of the card (`top` and `right`).",
    "`.bild` becomes the reference point for the planet.",
    "`.planet` sits **exactly in the middle** of `.bild` (`top: 50%`, `left: 50%` and `transform`).",
    "`.kopf` sticks to the top while scrolling (`sticky` or `fixed`, with `top`) and lies above the content with `z-index`."
   ],
   "erlaubt": [
    "`position`, `top`, `right`, `bottom`, `left`, `transform`, `z-index`"
   ],
   "start": {
    "html": "<header class=\"kopf\">Planet profiles</header>\n<div class=\"karte\">\n  <span class=\"badge\">New</span>\n  <h2>Mars</h2>\n  <div class=\"bild\">\n    <div class=\"planet\"></div>\n  </div>\n  <p>The red planet has two small moons.</p>\n</div>\n<div class=\"platzhalter\"></div>"
   },
   "checks": [
    {
     "label": "`.karte` is a reference point (`position: relative`)"
    },
    {
     "label": "`.badge` is positioned absolutely"
    },
    {
     "label": "`.badge` has a `top` value"
    },
    {
     "label": "`.badge` has a `right` value"
    },
    {
     "label": "`.bild` is a reference point"
    },
    {
     "label": "`.planet` is positioned absolutely"
    },
    {
     "label": "`.planet`: `top: 50%`"
    },
    {
     "label": "`.planet`: `left: 50%`"
    },
    {
     "label": "`.planet`: `transform: translate(-50%, -50%)`"
    },
    {
     "label": "`.kopf` stays visible while scrolling"
    },
    {
     "label": "`.kopf` has a `top` value"
    },
    {
     "label": "`.kopf` has a `z-index`"
    },
    {
     "label": "No CSS errors"
    }
   ],
   "hilfen": [
    "For every absolutely positioned element ask yourself: **what** should it align with? Exactly that element needs a reference point.",
    "Reference points get `position: relative`. The children get `position: absolute` plus offsets (`top`, `right` …). To centre exactly: `top: 50%; left: 50%; transform: translate(-50%, -50%);`. For the header bar: `position: sticky; top: 0;` and a `z-index`.",
    {
     "text": "Skeleton – fill in the gaps in the matching rules:",
     "code": ".karte {\n  position: ___;\n}\n\n.badge {\n  position: ___;\n  top: ___;\n  right: ___;\n}\n\n.bild {\n  position: ___;\n}\n\n.planet {\n  position: absolute;\n  top: ___;\n  left: ___;\n  transform: translate(___, ___);\n}\n\n.kopf {\n  position: ___;\n  top: ___;\n  z-index: ___;\n}"
    },
    {
     "text": "A comparable example – a **profile picture with an online dot**:",
     "code": ".avatar {\n  position: relative;\n  width: 80px;\n  height: 80px;\n}\n\n.online-dot {\n  position: absolute;\n  bottom: 4px;\n  right: 4px;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: limegreen;\n}",
     "erklaerung": "The profile picture is the reference point, the dot aligns with its bottom right corner. Transfer the pattern: card ↔ badge, picture ↔ planet."
    }
   ],
   "loesung": {
    "erklaerung": "Card and picture are reference points (`relative`), badge and planet align with them (`absolute`). The planet is set exactly in the middle with 50 % + `translate(-50%, -50%)` – regardless of its size. The header bar is `sticky` and, thanks to `z-index`, lies over the card while scrolling."
   }
  },
  "zusatzaufgabe": {
   "titel": "Where does the badge land?",
   "text": "The reference point is missing in the starter code. First predict where the badge will appear. Check it in the preview. Then add `position: relative` in the right place and watch it jump.",
   "start": {
    "html": "<div class=\"box\">\n  <span class=\"badge\">!</span>\n  I am a box.\n</div>"
   }
  },
  "quiz": [
   {
    "frage": "What does an element with `position: absolute` align with?",
    "optionen": [
     "Always the browser window",
     "The direct parent – no matter how it is positioned",
     "The nearest ancestor that is itself positioned (e.g. `relative`)",
     "Its original place in the flow"
    ],
    "erklaerung": "It is measured from the nearest **positioned** ancestor. If the direct parent is `static`, the browser keeps searching upwards – if necessary up to the whole page."
   },
   {
    "art": "Prediction",
    "frage": "What happens to the paragraph below the image when the image gets `position: absolute`?",
    "code": "<img src=\"sun.png\" alt=\"Sun\">\n<p>Text below the image</p>",
    "optionen": [
     "Nothing, it stays below the image",
     "It moves up because the image no longer takes up space in the flow",
     "It disappears",
     "It is positioned absolutely as well"
    ],
    "erklaerung": "`absolute` takes the element out of the flow. For the paragraph, the image is “no longer there” – it moves up and now lies below or above the image."
   },
   {
    "art": "Find the bug",
    "frage": "The drop-down menu should lie over the content but disappears behind it. Why?",
    "code": ".dropdown {\n  z-index: 999;\n  background: white;\n}",
    "optionen": [
     "999 is too small",
     "`z-index` only works on positioned elements – `position` is missing",
     "The background must be transparent",
     "`z-index` only exists for images"
    ],
    "erklaerung": "Without `position: relative` (or absolute, fixed, sticky) the browser ignores `z-index`."
   },
   {
    "frage": "Explain the difference between `position: fixed` and `position: sticky` with an example of your own.",
    "muster": "`fixed` takes the element out of the flow and pins it permanently to the browser window – it is always visible in the same place, e.g. a chat button at the bottom right. `sticky` first stays in the normal flow and scrolls along until it reaches a limit (e.g. `top: 0`); then it sticks as long as its parent is visible – e.g. a header bar or a table header."
   },
   {
    "art": "Practice",
    "frage": "Write the three declarations that make an absolutely positioned element sit **exactly in the middle** of its reference point.",
    "erklaerung": "50 % puts the top left corner in the middle, `translate(-50%, -50%)` pushes the element back by half its own size.",
    "tipp": "Two declarations for the corner, one for pushing back."
   }
  ],
  "abschluss": {
   "gelernt": [
    "`static` is the normal flow; `top`/`left` have no effect there.",
    "`relative` moves without leaving the flow – and makes an element a reference point.",
    "`absolute` leaves the flow and aligns with the nearest positioned ancestor.",
    "`fixed` sticks to the window, `sticky` sticks from a limit on; `z-index` stacks positioned elements."
   ],
   "begriffe": [
    {
     "begriff": "Document flow",
     "erklaerung": "The normal arrangement of elements one after another."
    },
    {
     "begriff": "position: relative",
     "erklaerung": "Stays in the flow, can be moved, is a reference point."
    },
    {
     "begriff": "position: absolute",
     "erklaerung": "Out of the flow, aligned with the nearest positioned ancestor."
    },
    {
     "begriff": "position: fixed",
     "erklaerung": "Pinned to the browser window."
    },
    {
     "begriff": "position: sticky",
     "erklaerung": "Scrolls along until it sticks at a limit."
    },
    {
     "begriff": "z-index",
     "erklaerung": "The stacking order of positioned elements."
    },
    {
     "begriff": "translate(-50%, -50%)",
     "erklaerung": "Moves by half its own size – for exact centring."
    }
   ],
   "wiederholen": [
    "Explaining why an absolute element without a reference point lands “somewhere”.",
    "Being able to centre an element exactly."
   ],
   "bonus": "Build a “back to top” button that always sits at the bottom right of the window with `position: fixed` (`bottom` and `right`), is round and lies above everything. It should be a link to `#top` – and at the very top of the page there is an element with `id=\"top\"`.",
   "vorschau": "In **lesson 17** you learn flexbox: arranging elements in rows and columns, distributing space and centring – often without any `position` at all."
  }
 },
 "l17": {
  "en": true,
  "warum": "Flexbox is the tool for almost all one-dimensional layouts: navigation bars, button groups, rows of cards, centred content. In every modern project – and in every AI-generated layout – you meet `display: flex` all the time.",
  "bezug": "In lesson 16 you centred the sun with `position` and `transform`. With flexbox it takes three lines – and much more. Today you understand the logic behind it: the main axis and the cross axis.",
  "erklaerung": [
   {
    "titel": "Container and items",
    "text": "Flexbox always has two roles:\n\n- The **flex container** – the parent with `display: flex`.\n- The **flex items** – its **direct** children.\n\nAs soon as an element gets `display: flex`, its children sit next to each other in a row. Grandchildren are not affected.",
    "achtung": "`display: flex` belongs on the **parent**, not on the children you want to arrange. If you put it on the children, you arrange their content – not the children themselves."
   },
   {
    "titel": "Main axis and cross axis",
    "text": "`flex-direction` sets the **main axis**:\n\n- `row` (default) – from left to right\n- `column` – from top to bottom\n\nThe **cross axis** is always perpendicular to it.\n\n- `justify-content` distributes the items along the **main axis**: `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`.\n- `align-items` aligns them along the **cross axis**: `stretch` (default), `center`, `flex-start`, `flex-end`.",
    "analogie": "Imagine a **string of beads**: the string is the main axis. `justify-content` distributes the beads along the string (pushed together, in the middle, evenly spread). `align-items` decides whether the beads hang above, on or below the string.",
    "achtung": "With `flex-direction: column` the roles swap: `justify-content` then works **vertically**, `align-items` **horizontally**. This confuses almost everyone at the start."
   },
   {
    "titel": "Spacing with gap",
    "text": "`gap` sets a space **between** the items – not at the edge. That is cleaner than `margin` on every item, because no unnecessary space appears at the start or the end.",
    "code": ".links {\n  display: flex;\n  gap: 16px;\n}"
   },
   {
    "titel": "Wrapping and growing",
    "text": "By default all items squeeze into one line. With `flex-wrap: wrap` they may wrap into the next line.\n\nWith `flex` you control how an item grows and shrinks. The shorthand has three values: `flex: grow shrink basis`.\n\n- `flex: 1` – all items share the free space evenly.\n- `flex: 1 1 200px` – a base width of 200px, allowed to grow and shrink. Together with `flex-wrap: wrap` this gives a row of cards that adapts to every screen width automatically."
   }
  ],
  "andersErklaert": "Think of a **bookshelf board**:\n\n- The board is the flex container (`display: flex`). The books on it are the items.\n- `justify-content` decides how the books are distributed along the board: all on the left, all in the middle, or evenly with gaps between them (`space-between`).\n- `align-items` decides how books of different heights stand: aligned at the bottom, in the middle or at the top.\n- `gap` are bookends between the books.\n- `flex-wrap: wrap` means: when the board is full, the next books go onto the board below.\n- `flex: 1` means: the books are made of rubber and stretch until the board is full.",
  "beispiele": [
   {
    "titel": "Navigation bar and centred sun",
    "html": "<nav class=\"bar\">\n  <span class=\"logo\">Learning site</span>\n  <div class=\"links\">\n    <a href=\"#\">Learning path</a>\n    <a href=\"#\">Lab</a>\n    <a href=\"#\">Profile</a>\n  </div>\n</nav>\n<div class=\"centre\">\n  <div class=\"sun\"></div>\n</div>",
    "code": ".bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 20px;\n  background: #1e293b;\n}\n\n.logo {\n  color: white;\n  font-weight: bold;\n}\n\n.links {\n  display: flex;\n  gap: 16px;\n}\n\n.links a {\n  color: #5eead4;\n}\n\n.centre {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 200px;\n  background: #0b1020;\n}\n\n.sun {\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  background: orange;\n}",
    "zeilen": {
     "2": "The bar becomes a flex container. Its **direct children** – logo and link group – sit next to each other.",
     "3": "`space-between`: first item on the far left, last one on the far right, the rest in between.",
     "4": "Logo and links are aligned **vertically** in the middle (cross axis).",
     "15": "The link group is a flex container too – flexbox can be nested.",
     "16": "Space **between** the links, no space at the edge.",
     "24": "Classic centring: flex container …",
     "25": "… horizontally centred (main axis) …",
     "26": "… and vertically centred (cross axis). No `position` and no `transform` needed."
    },
    "variante": {
     "titel": "Variant: links below each other (flex-direction: column)",
     "code": ".bar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 20px;\n  background: #1e293b;\n}\n\n.logo {\n  color: white;\n  font-weight: bold;\n}\n\n.links {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.links a {\n  color: #5eead4;\n}\n\n.centre {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 200px;\n  background: #0b1020;\n}\n\n.sun {\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  background: orange;\n}",
     "erklaerung": "One line changes the main axis of the link group to **vertical**. `gap` now applies between the lines. This is how you build a menu for narrow screens, for example."
    },
    "fehler": [
     {
      "titel": "display: flex on the wrong element",
      "erklaerung": "Here every **link** becomes a flex container – for its own text. The links themselves still sit next to each other without spacing. `display: flex` belongs on the parent `.links`."
     },
     {
      "titel": "Centring without a height",
      "code": ".centre {\n  display: flex;\n  align-items: center;\n}",
      "erklaerung": "Vertical centring only works if the container is taller than its content. Without `height` or `min-height` the container is exactly as tall as the sun – there is nothing to centre."
     }
    ]
   },
   {
    "titel": "A row of cards that wraps",
    "html": "<div class=\"row\">\n  <div class=\"card\">Mercury</div>\n  <div class=\"card\">Venus</div>\n  <div class=\"card\">Earth</div>\n  <div class=\"card\">Mars</div>\n  <div class=\"card\">Jupiter</div>\n</div>",
    "code": ".row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n\n.card {\n  flex: 1 1 140px;\n  padding: 16px;\n  background: #ccfbf1;\n  border-radius: 8px;\n}",
    "zeilen": {
     "2": "The cards sit next to each other …",
     "3": "… and may wrap into the next line when there isn’t enough room.",
     "4": "Even spacing – horizontally **and** vertically.",
     "8": "Every card is at least about 140px wide and grows to fill the line. Make the window narrower: the cards rearrange themselves."
    }
   }
  ],
  "aufgabe": {
   "titel": "Header bar and planet cards",
   "text": "Arrange the page with flexbox. The HTML is finished. Also check the result with a narrow window. The class names (`leiste` = bar, `links`, `karten` = cards, `karte` = card) stay as they are – the checks look for them.",
   "anforderungen": [
    "`.leiste`: logo on the left, links on the right (`space-between`), both vertically centred.",
    "`.links`: the links next to each other with spacing via `gap`.",
    "`.karten`: the cards sit next to each other, wrap when there isn’t enough room and have spacing via `gap`.",
    "`.karte`: every card grows along (`flex-grow` 1 or more) and has a base width in `px`, `rem` or `em` (via `flex-basis` or `flex`)."
   ],
   "erlaubt": [
    "`display: flex`, `flex-direction`, `justify-content`, `align-items`, `gap`, `flex-wrap`, `flex`, `flex-grow`, `flex-basis`"
   ],
   "start": {
    "html": "<nav class=\"leiste\">\n  <span class=\"logo\">Solar system</span>\n  <div class=\"links\">\n    <a href=\"#\">Planets</a>\n    <a href=\"#\">Moons</a>\n    <a href=\"#\">Stars</a>\n  </div>\n</nav>\n<main class=\"karten\">\n  <article class=\"karte\"><h2>Mercury</h2><p>The smallest planet.</p></article>\n  <article class=\"karte\"><h2>Venus</h2><p>The hottest planet.</p></article>\n  <article class=\"karte\"><h2>Earth</h2><p>Our home.</p></article>\n  <article class=\"karte\"><h2>Mars</h2><p>The red planet.</p></article>\n</main>"
   },
   "checks": [
    {
     "label": "`.leiste` is a flex container"
    },
    {
     "label": "`.leiste`: `justify-content: space-between`"
    },
    {
     "label": "`.leiste`: vertically centred (`align-items: center`)"
    },
    {
     "label": "`.links` is a flex container"
    },
    {
     "label": "`.links` has spacing via `gap`"
    },
    {
     "label": "`.karten` is a flex container"
    },
    {
     "label": "`.karten` may wrap"
    },
    {
     "label": "`.karten` has spacing via `gap`"
    },
    {
     "label": "`.karte` grows along"
    },
    {
     "label": "`.karte` has a base width"
    },
    {
     "label": "No CSS errors"
    }
   ],
   "hilfen": [
    "For every group ask yourself: which element is the **parent** of the things I want to arrange? That’s exactly where flexbox goes.",
    "`display: flex` on `.leiste`, `.links` and `.karten`. In the bar: `justify-content: space-between` and `align-items: center`. In `.karten`: `flex-wrap: wrap` and `gap`. Every `.karte` gets `flex: 1 1 180px` (grow, shrink, base width).",
    {
     "text": "Skeleton:",
     "code": ".leiste {\n  display: ___;\n  justify-content: ___;\n  align-items: ___;\n}\n\n.links {\n  display: flex;\n  gap: ___;\n}\n\n.karten {\n  display: flex;\n  flex-wrap: ___;\n  gap: ___;\n}\n\n.karte {\n  flex: ___ ___ ___px;\n}"
    },
    {
     "text": "A comparable example – a **footer** with copyright on the left and social links on the right, with a row of price tiles above it:",
     "code": ".footer {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.social {\n  display: flex;\n  gap: 8px;\n}\n\n.prices {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n}\n\n.price {\n  flex: 1 1 220px;\n}",
     "erklaerung": "The pattern is always the same: flexbox on the container, distribution with `justify-content`, alignment with `align-items`, spacing with `gap`, and `flex` on the items that should grow."
    }
   ],
   "loesung": {
    "erklaerung": "The bar puts logo and link group at the two ends and centres them vertically. The link group is itself a flex container with `gap`. The cards wrap and grow with `flex: 1 1 180px` so that every line is filled – four side by side on wide screens, one per line on a phone."
   }
  },
  "zusatzaufgabe": {
   "titel": "Trying out justify-content",
   "text": "In the starter code, three boxes sit in a flex container. Change the value of `justify-content` one after the other to `flex-start`, `center`, `flex-end`, `space-between`, `space-around` and `space-evenly`. Describe each value in a comment in your own words. Then do the same with `align-items`."
  },
  "quiz": [
   {
    "frage": "Which elements are arranged by `display: flex`?",
    "optionen": [
     "The element itself",
     "Its direct children",
     "All descendants, including grandchildren",
     "Its siblings"
    ],
    "erklaerung": "Only the **direct children** become flex items. Grandchildren are unaffected – they are only arranged once their own parent gets `display: flex` too."
   },
   {
    "art": "Prediction",
    "frage": "A container has `display: flex; flex-direction: column; justify-content: center;`. In which direction are the items centred?",
    "optionen": [
     "Horizontally",
     "Vertically",
     "Not at all",
     "In both directions"
    ],
    "erklaerung": "With `column` the main axis runs from top to bottom. `justify-content` works on the main axis – so **vertically**. For horizontal centring you would need `align-items: center` here."
   },
   {
    "frage": "What is the advantage of `gap` over `margin` on every item?",
    "optionen": [
     "`gap` is faster",
     "`gap` creates space only **between** the items, not at the edge",
     "`gap` also works without flexbox",
     "There is no difference"
    ],
    "erklaerung": "With `margin`, space also appears before the first or after the last item, which you then have to remove again. `gap` puts it exactly in between."
   },
   {
    "frage": "A colleague puts `display: flex` on every card so that the cards sit next to each other. It doesn’t work. Explain to them why, and what they need to change.",
    "muster": "`display: flex` arranges the **children** of the element it is on. On every card it therefore arranges the card’s content (heading, text) – not the cards themselves. For the cards to sit next to each other, `display: flex` belongs on the **shared parent** of the cards, e.g. `.karten`."
   },
   {
    "art": "Practice",
    "frage": "Write a rule for `.mitte` (German for “centre” – the check looks for this name) that centres its content horizontally **and** vertically (with flexbox).",
    "erklaerung": "Flex container, main axis centred, cross axis centred. For vertical centring to be visible, the container also needs a height.",
    "tipp": "Three declarations: container, main axis, cross axis."
   }
  ],
  "abschluss": {
   "gelernt": [
    "`display: flex` on the parent arranges the direct children.",
    "Main axis (`flex-direction`) and cross axis; `justify-content` vs. `align-items`.",
    "`gap` for spacing between items.",
    "`flex-wrap: wrap` and `flex: 1 1 200px` for rows that adapt themselves."
   ],
   "begriffe": [
    {
     "begriff": "Flex container",
     "erklaerung": "An element with `display: flex`."
    },
    {
     "begriff": "Flex item",
     "erklaerung": "A direct child of a flex container."
    },
    {
     "begriff": "Main axis",
     "erklaerung": "The direction of the arrangement (`row` or `column`)."
    },
    {
     "begriff": "justify-content",
     "erklaerung": "Distribution along the main axis."
    },
    {
     "begriff": "align-items",
     "erklaerung": "Alignment along the cross axis."
    },
    {
     "begriff": "gap",
     "erklaerung": "The space between the items."
    },
    {
     "begriff": "flex",
     "erklaerung": "Shorthand for grow, shrink and base width."
    }
   ],
   "wiederholen": [
    "Predicting how `justify-content` works with `column`.",
    "Building a navigation bar with the logo on the left and links on the right without a template."
   ],
   "bonus": "Play **Flexbox Froggy** (flexboxfroggy.com, free, no sign-up). Note in your knowledge base the property that surprised you most.",
   "vorschau": "In **lesson 18** CSS grid arrives: layouts in rows **and** columns at the same time – perfect for dashboards and galleries."
  }
 },
 "l18": {
  "en": true,
  "warum": "Dashboards, image galleries, whole page layouts with header, sidebar and footer: grid does this in a few lines. Your practice project in phase 4 is exactly such a dashboard.",
  "bezug": "Flexbox (lesson 17) arranges in **one** direction. Grid arranges in **two** directions at the same time. You already know many of the terms: `gap`, `justify-…`, `align-…`.",
  "erklaerung": [
   {
    "titel": "A grid of rows and columns",
    "text": "With `display: grid` an element becomes a **grid container**. Its direct children are sorted into a grid.\n\n`grid-template-columns` sets the columns – one value per column:\n\n- `grid-template-columns: 200px 1fr;` – the first column 200px, the second takes the rest.\n- `fr` (*fraction*) distributes the **free space**: `1fr 2fr` means the second column gets twice as much as the first.\n\n`grid-template-rows` works the same way for rows. `gap` sets the space between cells.",
    "analogie": "Grid is like a **chessboard** or a table in Excel: first you set the columns and rows, then you put the pieces (elements) into the squares.",
    "code": ".page {\n  display: grid;\n  grid-template-columns: 1fr 2fr;\n  gap: 16px;\n}"
   },
   {
    "titel": "repeat() and minmax()",
    "text": "- `repeat(4, 1fr)` – four columns of equal width, short for `1fr 1fr 1fr 1fr`.\n- `minmax(150px, 1fr)` – a column is at least 150px but may grow up to one fraction.\n\nCombined, this gives one of the most useful lines in all of CSS:",
    "code": ".gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n}",
    "analogie": "`auto-fill` means: “As many columns as fit.” On a phone it becomes two, on a big monitor eight – without any media queries."
   },
   {
    "titel": "Naming areas with grid-template-areas",
    "text": "Instead of calculating with row and column numbers, you can describe the layout **like a drawing**. Every string is a row, every word a cell. The same names next to each other form one shared area.\n\nYou assign the children to an area with `grid-area: name;`.",
    "code": ".page {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  grid-template-areas:\n    \"header header\"\n    \"menu   content\"\n    \"footer footer\";\n}\n\n.header { grid-area: header; }",
    "achtung": "Every row in `grid-template-areas` must have as many words as there are columns, and areas must be rectangular. Otherwise the browser ignores the whole declaration."
   },
   {
    "titel": "Grid or flexbox?",
    "text": "- **Flexbox**: one direction, the content decides the size (navigation bar, button group, row of cards).\n- **Grid**: two directions, the grid decides the size (page layout, dashboard, gallery with equally sized tiles).\n\nIn practice you combine both: grid for the big page layout, flexbox for the arrangement **inside** the areas."
   }
  ],
  "andersErklaert": "Think of the **floor plan of a flat** that you draw on squared paper:\n\n- First you set the columns and rows of the squared paper (`grid-template-columns`, `grid-template-rows`).\n- Then you write in the squares which room goes where: at the top across the whole width “hall”, below it on the left “kitchen”, on the right “living room” – that’s `grid-template-areas`.\n- Finally you put the furniture into the rooms: `grid-area: kitchen`.\n\n`fr` is like “a part of the rest”: if the living room gets `2fr` and the kitchen `1fr`, the living room is twice as wide.",
  "beispiele": [
   {
    "titel": "Dashboard layout with named areas",
    "html": "<div class=\"page\">\n  <header class=\"header\">Header</header>\n  <nav class=\"sidebar\">Menu</nav>\n  <main class=\"content\">Content</main>\n  <footer class=\"footer\">Footer</footer>\n</div>",
    "code": ".page {\n  display: grid;\n  grid-template-columns: 180px 1fr;\n  grid-template-rows: auto 1fr auto;\n  grid-template-areas:\n    \"header header\"\n    \"menu content\"\n    \"footer footer\";\n  gap: 10px;\n  min-height: 300px;\n}\n\n.header { grid-area: header; background: #99f6e4; }\n.sidebar { grid-area: menu; background: #c7d2fe; }\n.content { grid-area: content; background: #f1f5f9; }\n.footer { grid-area: footer; background: #fde68a; }",
    "zeilen": {
     "2": "The page becomes a grid container.",
     "3": "Two columns: a fixed 180px on the left, the whole rest on the right (`1fr`).",
     "4": "Three rows: header and footer as high as their content (`auto`), the middle takes the rest.",
     "5": "Now the layout is **drawn** – one string per row.",
     "7": "Second row: the menu on the left, the content on the right.",
     "9": "`gap` applies between all rows and columns.",
     "13": "`grid-area` puts the header into the area “header” – it spans both columns."
    },
    "variante": {
     "titel": "Variant: menu on the right instead of the left",
     "code": ".page {\n  display: grid;\n  grid-template-columns: 1fr 180px;\n  grid-template-rows: auto 1fr auto;\n  grid-template-areas:\n    \"header header\"\n    \"content menu\"\n    \"footer footer\";\n  gap: 10px;\n  min-height: 300px;\n}\n\n.header { grid-area: header; background: #99f6e4; }\n.sidebar { grid-area: menu; background: #c7d2fe; }\n.content { grid-area: content; background: #f1f5f9; }\n.footer { grid-area: footer; background: #fde68a; }",
     "erklaerung": "Only the column widths and the drawing change – the HTML stays the same. That’s exactly the strength of grid: the layout lives in the CSS, not in the order of the HTML."
    },
    "fehler": [
     {
      "titel": "Rows of different lengths",
      "code": "grid-template-areas:\n  \"header header\"\n  \"menu\"\n  \"footer footer\";",
      "erklaerung": "The second row has only one word, but there are two columns. The whole declaration is invalid and ignored – all areas stack below each other."
     },
     {
      "titel": "Grid on the wrong element",
      "code": ".header {\n  display: grid;\n  grid-area: header;\n}",
      "erklaerung": "`display: grid` belongs on the container (`.page`), `grid-area` on the children. Here the header itself becomes a grid – the page has no grid."
     }
    ]
   },
   {
    "titel": "A gallery that adapts itself",
    "code": ".gallery {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));\n  gap: 8px;\n}\n\n.gallery div {\n  aspect-ratio: 1;\n  background: #0d9488;\n  border-radius: 6px;\n}",
    "html": "<div class=\"gallery\">\n  <div></div><div></div><div></div><div></div>\n  <div></div><div></div><div></div><div></div>\n</div>",
    "zeilen": {
     "2": "Grid container for the tiles.",
     "3": "As many columns as fit – each at least 120px, the rest is shared fairly. Make the window narrower and wider!",
     "4": "Spacing between all tiles.",
     "8": "`aspect-ratio: 1` makes every tile square – the height follows the width."
    }
   }
  ],
  "aufgabe": {
   "titel": "Your learning dashboard",
   "text": "Build a dashboard layout with grid: header at the top, menu on the left, main area on the right, footer at the bottom. In the main area, the badges should appear as a gallery that adapts to the width. Use the German area and class names exactly as given – the checks look for them: `kopf` (header), `menue` (menu), `haupt` (main), `fuss` (footer), `abzeichen` (badges).",
   "anforderungen": [
    "`.dashboard` is a grid container with columns that use `fr`.",
    "`.dashboard` describes the layout with `grid-template-areas` and the areas `kopf`, `menue`, `haupt` and `fuss`.",
    "`.kopf`, `.menue`, `.haupt` and `.fuss` are assigned to their areas with `grid-area`.",
    "`.dashboard` has spacing via `gap`.",
    "`.abzeichen` is a grid with `repeat(auto-fill, minmax(...))` (or `auto-fit`)."
   ],
   "erlaubt": [
    "`display: grid`, `grid-template-columns`, `grid-template-rows`, `grid-template-areas`, `grid-area`, `gap`, `repeat()`, `minmax()`"
   ],
   "start": {
    "html": "<div class=\"dashboard\">\n  <header class=\"kopf\"><h1>My learning dashboard</h1></header>\n  <aside class=\"menue\">Learning path<br>Lab<br>Achievements</aside>\n  <main class=\"haupt\">\n    <h2>Badges</h2>\n    <div class=\"abzeichen\">\n      <div>HTML</div><div>CSS</div><div>Flex</div><div>Grid</div><div>JS</div><div>API</div>\n    </div>\n  </main>\n  <footer class=\"fuss\">Keep it up!</footer>\n</div>"
   },
   "checks": [
    {
     "label": "`.dashboard` is a grid container"
    },
    {
     "label": "`.dashboard`: columns with `fr`"
    },
    {
     "label": "`.dashboard`: `grid-template-areas` with kopf, menue, haupt, fuss"
    },
    {
     "label": "`.kopf` in the area `kopf`"
    },
    {
     "label": "`.menue` in the area `menue`"
    },
    {
     "label": "`.haupt` in the area `haupt`"
    },
    {
     "label": "`.fuss` in the area `fuss`"
    },
    {
     "label": "`.dashboard` has spacing via `gap`"
    },
    {
     "label": "`.abzeichen` is a grid container"
    },
    {
     "label": "`.abzeichen`: `repeat(auto-fill, minmax(...))`"
    },
    {
     "label": "No CSS errors"
    }
   ],
   "hilfen": [
    "First draw the layout on paper as a grid: how many columns and rows do you need? Which area lies in which cells? You can transfer this drawing almost word for word into `grid-template-areas`.",
    "On the container: `display: grid`, `grid-template-columns` (e.g. `200px 1fr`), `grid-template-areas` with three rows of two words each, and `gap`. On every area: `grid-area: name;`. For the gallery: `grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));`.",
    {
     "text": "Skeleton:",
     "code": ".dashboard {\n  display: ___;\n  grid-template-columns: ___ ___;\n  grid-template-areas:\n    \"___ ___\"\n    \"___ ___\"\n    \"___ ___\";\n  gap: ___;\n}\n\n.kopf  { grid-area: ___; }\n.menue { grid-area: ___; }\n.haupt { grid-area: ___; }\n.fuss  { grid-area: ___; }\n\n.abzeichen {\n  display: grid;\n  grid-template-columns: repeat(___, minmax(___, 1fr));\n  gap: ___;\n}"
    },
    {
     "text": "A comparable layout – a **blog page** with a sidebar on the right:",
     "code": ".blog {\n  display: grid;\n  grid-template-columns: 3fr 1fr;\n  grid-template-areas:\n    \"title   title\"\n    \"article side\";\n  gap: 20px;\n}\n\n.title   { grid-area: title; }\n.article { grid-area: article; }\n.side    { grid-area: side; }",
     "erklaerung": "The title takes up the whole first row because it sits in both columns. The article gets three parts of the width, the sidebar one. Transfer this to four areas in three rows."
    }
   ],
   "loesung": {
    "erklaerung": "The big layout is written as a “drawing” in `grid-template-areas`: header and footer across both columns, menu and main area in between. Every child is sorted in with `grid-area`. The badges form their own inner grid that creates as many columns as there is room for."
   }
  },
  "zusatzaufgabe": {
   "titel": "Understanding fr",
   "text": "In the starter code there are three coloured columns. Change `grid-template-columns` one after the other to `1fr 1fr 1fr`, `1fr 2fr 1fr`, `100px 1fr 1fr` and `repeat(3, 1fr)`. Describe in a comment how the widths change."
  },
  "quiz": [
   {
    "frage": "What does `grid-template-columns: 1fr 3fr;` mean?",
    "optionen": [
     "One column 1px, one 3px wide",
     "Two columns; the second gets three times as much free space as the first",
     "Three columns",
     "One column that spans three rows"
    ],
    "erklaerung": "`fr` stands for a share of the free space. 1fr + 3fr = 4 parts; the first column gets a quarter, the second three quarters."
   },
   {
    "frage": "When is grid a better fit than flexbox?",
    "optionen": [
     "For a row of buttons",
     "For a page layout with rows **and** columns",
     "For centring a single element",
     "Grid is always better"
    ],
    "erklaerung": "Grid is meant for two-dimensional layouts. For a single row, flexbox is usually simpler. Often you combine both."
   },
   {
    "art": "Find the bug",
    "frage": "The layout doesn’t work – all areas sit below each other. Why?",
    "code": ".page {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-template-areas:\n    \"header header\"\n    \"menu content footer\";\n}",
    "optionen": [
     "`grid-template-areas` needs commas",
     "The second row has three words but there are only two columns – the declaration is invalid",
     "Area names must be capitalised",
     "`1fr` is forbidden with areas"
    ],
    "erklaerung": "Every row must have as many cells as there are columns. If the drawing is invalid, the browser discards the whole property."
   },
   {
    "art": "Prediction",
    "frage": "A gallery has `grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));` and is 650px wide (without gap). How many columns are created?",
    "optionen": [
     "2",
     "3",
     "4",
     "6"
    ],
    "erklaerung": "Three columns of at least 200px fit in (600px). A fourth (800px) doesn’t. The three columns then share the 650px evenly."
   },
   {
    "art": "Practice",
    "frage": "Write a rule for `.raster` (German for “grid” – the check looks for this name) that creates a grid with **four columns of equal width** and 10px spacing. Use `repeat()`.",
    "erklaerung": "`repeat(4, 1fr)` is the shorthand for four columns of equal width.",
    "tipp": "repeat(count, width)"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`display: grid` arranges direct children in rows and columns.",
    "`fr` distributes free space; `repeat()` and `minmax()` save typing and make grids flexible.",
    "`grid-template-areas` describes layouts like a drawing; `grid-area` assigns.",
    "Grid for two dimensions, flexbox for one – often combined."
   ],
   "begriffe": [
    {
     "begriff": "Grid container",
     "erklaerung": "An element with `display: grid`."
    },
    {
     "begriff": "fr",
     "erklaerung": "A share of the free space."
    },
    {
     "begriff": "repeat()",
     "erklaerung": "Repeats column or row values."
    },
    {
     "begriff": "minmax()",
     "erklaerung": "The minimum and maximum size of a track."
    },
    {
     "begriff": "auto-fill",
     "erklaerung": "As many columns as fit."
    },
    {
     "begriff": "grid-template-areas",
     "erklaerung": "The layout as named areas."
    },
    {
     "begriff": "grid-area",
     "erklaerung": "Assigns an element to an area."
    }
   ],
   "wiederholen": [
    "Writing a page layout with `grid-template-areas` without a template.",
    "Deciding whether grid or flexbox fits."
   ],
   "bonus": "Play **Grid Garden** (cssgridgarden.com, free). Then extend your dashboard: on narrow screens the menu should sit below the header (tip: this is done elegantly later with a media query in lesson 24 – try writing down the matching second version of `grid-template-areas` already).",
   "vorschau": "In **lesson 19** you design interfaces with gradients and shadows – from a starry sky to a glowing sun."
  }
 },
 "l19": {
  "en": true,
  "warum": "Gradients and shadows give interfaces depth and structure: cards that float slightly, buttons that stand out, a hero area with atmosphere. Used in the right dose, a page immediately looks higher quality – overdone, it quickly looks restless.",
  "bezug": "Until now your areas were single-coloured. Today you learn gradients and shadows – finally giving the sun from the previous lessons its glow.",
  "erklaerung": [
   {
    "titel": "Colour or image?",
    "text": "`background-color` sets a single-coloured area. `background-image` puts an **image** over it – and for CSS a **gradient** is an image too.\n\nThe shorthand `background` can do both: `background: #0b1020;` or `background: linear-gradient(...);`.",
    "achtung": "`background-color: linear-gradient(...)` does **not** work – a gradient is an image, not a colour. Use `background-image` or the shorthand `background`."
   },
   {
    "titel": "Linear and radial gradients",
    "text": "- `linear-gradient(direction, colour1, colour2, …)` – a gradient along a line. Direction e.g. `to bottom`, `to right` or `45deg`. A position can follow each colour: `#312e81 60%`.\n- `radial-gradient(shape at position, colour1, colour2)` – a gradient from a point outwards, e.g. `circle at 30% 30%` for a highlight at the top left.",
    "code": ".sky {\n  background: linear-gradient(to bottom, #0b1020, #312e81 60%, #f97316);\n}\n\n.ball {\n  background: radial-gradient(circle at 30% 30%, white, steelblue);\n}",
    "analogie": "A linear gradient is like an **evening sky**: dark at the top, orange at the bottom. A radial gradient is like a **torch** on a wall: bright in the middle, darker towards the outside."
   },
   {
    "titel": "Several layers and size",
    "text": "`background-image` can contain several images (or gradients) at the same time, separated by commas. The first one lies **on top**.\n\n- `background-size` – the size of one tile, e.g. `200px 160px`, or `cover` (fills the area, crops if necessary).\n- `background-repeat` – whether and how the image repeats (default: repeat).\n- `background-position` – where the image sits, e.g. `center`."
   },
   {
    "titel": "box-shadow and text-shadow",
    "text": "`box-shadow: x y blur spread colour;`\n\n- **x / y** – offset to the right / down\n- **blur** – the bigger, the softer\n- **spread** (optional) – makes the shadow bigger\n- **colour** – usually semi-transparent with `rgba()`\n- optionally `inset` – a shadow on the inside\n\nYou separate several shadows with commas – that’s how a glow in several steps is created.\n\n`text-shadow: x y blur colour;` works the same way for text (without spread and inset).",
    "code": ".card {\n  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.15);\n}\n\n.sun {\n  box-shadow: 0 0 20px rgba(245, 158, 11, 0.9), 0 0 60px rgba(245, 158, 11, 0.5);\n}",
    "achtung": "Less is more: hard black shadows (`5px 5px 0 black`) quickly look cheap. For cards, use a big blur and little opacity."
   }
  ],
  "andersErklaert": "Picture a **stage**:\n\n- `background-color` is the painted back wall.\n- `background-image` are painted canvases you hang in front of it – several behind each other are possible, the front one covers the ones behind.\n- A gradient is a canvas on which the colours blend softly into each other.\n- `box-shadow` is the shadow that a spotlight throws on the floor behind an object: far away and soft when the object floats; sharp and dense when it stands on the floor.\n- A coloured shadow without an offset (`0 0 40px orange`) is no longer a shadow but a **glow**.",
  "beispiele": [
   {
    "titel": "Sunrise with a floating card",
    "html": "<div class=\"sky\">\n  <div class=\"sun\"></div>\n  <h1>Sunrise</h1>\n</div>\n<div class=\"card\">I float thanks to a shadow.</div>",
    "code": ".sky {\n  height: 220px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  background: linear-gradient(to bottom, #0b1020, #312e81 60%, #f97316);\n}\n\n.sun {\n  width: 70px;\n  height: 70px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 35% 35%, #fff7c2, #f59e0b);\n  box-shadow: 0 0 20px rgba(245, 158, 11, 0.9), 0 0 60px rgba(245, 158, 11, 0.5);\n}\n\nh1 {\n  color: white;\n  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);\n}\n\n.card {\n  margin: 24px;\n  padding: 20px;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.15);\n}",
    "zeilen": {
     "7": "A linear gradient from top to bottom: night blue → violet (at 60 %) → orange.",
     "14": "A radial gradient with a bright point at the top left – that makes the sun look spherical.",
     "15": "**Two** shadows without an offset, separated by a comma: a tight, strong glow and a wide, weak one.",
     "20": "A light text shadow improves readability on a busy background.",
     "28": "A typical card shadow: moved down, very soft, barely opaque. The card seems to float."
    },
    "variante": {
     "titel": "Variant: a hard shadow",
     "code": ".sky {\n  height: 220px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  background: linear-gradient(to bottom, #0b1020, #312e81 60%, #f97316);\n}\n\n.sun {\n  width: 70px;\n  height: 70px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 35% 35%, #fff7c2, #f59e0b);\n  box-shadow: 0 0 20px rgba(245, 158, 11, 0.9), 0 0 60px rgba(245, 158, 11, 0.5);\n}\n\nh1 {\n  color: white;\n  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);\n}\n\n.card {\n  margin: 24px;\n  padding: 20px;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 8px 8px 0 black;\n}",
     "erklaerung": "Without blur and with full opacity the shadow looks like a black box stuck on. That can work as a deliberate style (“brutalism”) – for a calm, professional design the soft shadow is better."
    },
    "fehler": [
     {
      "titel": "Gradient as a colour",
      "code": ".sky {\n  background-color: linear-gradient(navy, orange);\n}",
      "erklaerung": "A gradient is an image. As a `background-color` it is invalid, and the browser ignores the line. The lab reports: “The value is invalid for background-color”."
     },
     {
      "titel": "Comma forgotten",
      "code": ".sun {\n  box-shadow: 0 0 20px orange 0 0 60px yellow;\n}",
      "erklaerung": "Without a comma the browser reads everything as **one** shadow with too many values – the whole declaration is invalid."
     }
    ]
   },
   {
    "titel": "A starry sky made of several gradients",
    "html": "<div class=\"stars\"></div>",
    "code": ".stars {\n  height: 160px;\n  background-color: #05070f;\n  background-image:\n    radial-gradient(2px 2px at 20px 30px, white, transparent),\n    radial-gradient(1px 1px at 90px 70px, white, transparent),\n    radial-gradient(2px 2px at 150px 120px, #cbd5e1, transparent);\n  background-size: 200px 160px;\n}",
    "zeilen": {
     "3": "The dark base colour lies right at the back.",
     "4": "Three **layers** in one `background-image`, separated by commas.",
     "5": "A tiny radial gradient from white to transparent gives a star at position 20px/30px.",
     "8": "Every tile is 200×160px and is repeated – three stars become a whole sky."
    }
   }
  ],
  "aufgabe": {
   "titel": "A space start page",
   "text": "Give the start page depth and atmosphere. The HTML and the layout are finished – you add gradients and shadows. The class names (`sonne` = sun, `karte` = card) stay as they are – the checks look for them.",
   "anforderungen": [
    "`.hero` gets a **linear** gradient as its background.",
    "`.sonne` gets a **radial** gradient as its background.",
    "`.sonne` glows with **at least two** shadows (separated by a comma).",
    "The heading `h1` gets a `text-shadow`.",
    "`.karte` gets a soft `box-shadow` and rounded corners."
   ],
   "erlaubt": [
    "`background`, `background-color`, `background-image`, `background-size`, `linear-gradient()`, `radial-gradient()`, `box-shadow`, `text-shadow`, `border-radius`"
   ],
   "start": {
    "html": "<section class=\"hero\">\n  <div class=\"sonne\"></div>\n  <h1>Welcome to space</h1>\n</section>\n<section class=\"infos\">\n  <div class=\"karte\"><h2>Sun</h2><p>A star made of hydrogen and helium.</p></div>\n  <div class=\"karte\"><h2>Earth</h2><p>Our blue home planet.</p></div>\n</section>"
   },
   "checks": [
    {
     "label": "`.hero`: linear gradient"
    },
    {
     "label": "`.sonne`: radial gradient"
    },
    {
     "label": "`.sonne`: at least two shadows",
     "tipp": "Several shadows are separated by a comma."
    },
    {
     "label": "`h1`: text shadow"
    },
    {
     "label": "`.karte`: shadow"
    },
    {
     "label": "`.karte`: rounded corners"
    },
    {
     "label": "No CSS errors"
    }
   ],
   "hilfen": [
    "For every element think: do I need an area (background) or a shadow? And should the gradient go from one side to the other or from a point outwards?",
    "Hero: `background: linear-gradient(to bottom, colour1, colour2);`. Sun: `background: radial-gradient(circle at 35% 35%, light, dark);` and `box-shadow: 0 0 20px colour, 0 0 60px colour;`. Heading: `text-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);`. Card: `box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);` and `border-radius`.",
    {
     "text": "Skeleton:",
     "code": ".hero {\n  background: ___(to bottom, ___, ___);\n}\n\n.sonne {\n  background: ___(circle at 35% 35%, ___, ___);\n  box-shadow: 0 0 ___ ___, 0 0 ___ ___;\n}\n\nh1 {\n  text-shadow: ___ ___ ___ ___;\n}\n\n.karte {\n  box-shadow: 0 ___ ___ rgba(0, 0, 0, ___);\n  border-radius: ___;\n}"
    },
    {
     "text": "The example “Sunrise with a floating card” in section C contains all the techniques. Another comparable example – a **glowing button**:",
     "code": ".neon {\n  background: linear-gradient(135deg, #22d3ee, #6366f1);\n  color: white;\n  border-radius: 999px;\n  box-shadow: 0 0 10px rgba(34, 211, 238, 0.8), 0 0 30px rgba(99, 102, 241, 0.5);\n  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);\n}",
     "erklaerung": "A diagonal gradient, two shadows for a stepped glow and a fine text shadow for better readability."
    }
   ],
   "loesung": {
    "erklaerung": "The hero gets a night-sky gradient. The offset radial gradient makes the sun look spherical, and it glows in two steps. The text shadow lifts the heading. The cards float thanks to a soft, barely opaque shadow."
   }
  },
  "zusatzaufgabe": {
   "titel": "Shadow sliders",
   "text": "In the starter code the box has a shadow with four numbers. Change **only one number at a time** and watch the effect: x, y, blur, spread. Write a comment for each number saying what it does. Finally, try `inset`.",
   "start": {
    "html": "<div class=\"box\">Shadow</div>"
   }
  },
  "quiz": [
   {
    "frage": "Why doesn’t `background-color: linear-gradient(red, blue);` work?",
    "optionen": [
     "Red and blue don’t go together",
     "For CSS a gradient is an **image**, not a colour",
     "A direction is missing",
     "Gradients only exist for text"
    ],
    "erklaerung": "Gradients belong in `background-image` (or the shorthand `background`). As a colour they are invalid, and the line is ignored."
   },
   {
    "art": "Prediction",
    "frage": "What does this shadow look like?",
    "code": "box-shadow: 0 0 40px orange;",
    "optionen": [
     "A hard shadow towards the bottom right",
     "An even orange glow all around",
     "Nothing, because x and y are 0",
     "A shadow on the inside"
    ],
    "erklaerung": "Without an offset (x = 0, y = 0) but with a big blur, the shadow spreads evenly around the element – it looks like a glow."
   },
   {
    "art": "Find the bug",
    "frage": "The sun should glow twice but doesn’t glow at all. Why?",
    "code": ".sun {\n  box-shadow: 0 0 20px orange 0 0 60px gold;\n}",
    "optionen": [
     "Two shadows aren’t allowed",
     "The comma between the two shadows is missing",
     "`gold` is not a valid colour",
     "`inset` is missing"
    ],
    "erklaerung": "Several shadows are separated by commas. Without a comma the value is invalid, and the whole line is discarded."
   },
   {
    "frage": "How do you recognise a well-made card shadow in a calm, professional design? Name at least two features.",
    "muster": "It is **soft** (a big blur), **subtle** (low opacity, e.g. `rgba(0, 0, 0, 0.1)`), usually moved slightly **down** (like light from above) and not pure black. It lifts the card off the background without drawing attention to itself."
   },
   {
    "art": "Practice",
    "frage": "Write a declaration for a background that goes **from left to right** from `navy` to `teal`.",
    "erklaerung": "The direction `to right` comes as the first argument, then the colours in order.",
    "tipp": "linear-gradient(direction, colour1, colour2)"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Gradients are images: `background-image` or `background`, not `background-color`.",
    "`linear-gradient` with a direction and colour stops, `radial-gradient` from a point.",
    "Several background layers and several shadows are separated with commas.",
    "`box-shadow`: x, y, blur, spread, colour – soft and subtle looks professional."
   ],
   "begriffe": [
    {
     "begriff": "background-image",
     "erklaerung": "An image or gradient as the background."
    },
    {
     "begriff": "linear-gradient",
     "erklaerung": "A colour gradient along a direction."
    },
    {
     "begriff": "radial-gradient",
     "erklaerung": "A colour gradient from a point outwards."
    },
    {
     "begriff": "Colour stop",
     "erklaerung": "A colour with a position in a gradient, e.g. `violet 60%`."
    },
    {
     "begriff": "background-size",
     "erklaerung": "The size of a background tile, e.g. `cover`."
    },
    {
     "begriff": "box-shadow",
     "erklaerung": "A shadow or glow around an element."
    },
    {
     "begriff": "text-shadow",
     "erklaerung": "A shadow behind text."
    }
   ],
   "wiederholen": [
    "Explaining the four numbers of `box-shadow`.",
    "Writing a gradient with three colours and a direction from memory."
   ],
   "bonus": "Build a starry sky with **five** star sizes as the background for space in the “Solar system” project. Experiment with `background-size`: what happens if you give two layers different tile sizes? (Tip: `background-size` also accepts a comma-separated list.)",
   "vorschau": "In **lesson 20** you target states like “mouse over it” or “keyboard focus” and create content with `::before` and `::after` using only CSS."
  }
 },
 "l20": {
  "en": true,
  "warum": "Without pseudo-classes there would be no hover effects, no visible keyboard focus and no zebra stripes in tables. A visible focus is also a must for accessibility: people using the keyboard have to see where they are.",
  "bezug": "So far your selectors target elements that exist in the HTML. Today come states like “mouse over it” and content that exists only in the CSS. Along the way you learn the difference between **one** colon (pseudo-class) and **two** colons (pseudo-element).",
  "erklaerung": [
   {
    "titel": "Pseudo-classes: states and positions",
    "text": "A **pseudo-class** starts with **one** colon and selects elements in a certain **state** or at a certain **position** – without you having to write a class into the HTML.\n\nStates:\n\n- `:hover` – the mouse is over the element\n- `:focus-visible` – the element has keyboard focus (e.g. via the Tab key)\n- `:active` – the element is being clicked right now\n- `:checked`, `:disabled` – for form fields",
    "code": ".button:hover {\n  background: #0f766e;\n}\n\n.button:focus-visible {\n  outline: 3px solid orange;\n}",
    "achtung": "**Never** remove the focus ring (`outline: none`) without providing a visible replacement. People who navigate with the keyboard would no longer know where they are. And: touch devices have no real `:hover` – important information must never be visible only on hover."
   },
   {
    "titel": "Positions: first-child, last-child, nth-child",
    "text": "- `li:first-child` – the first child of its parent (if it is an `li`)\n- `li:last-child` – the last child\n- `li:nth-child(2)` – the second child\n- `li:nth-child(even)` or `li:nth-child(2n)` – every even one (2nd, 4th, 6th …)\n- `li:nth-child(odd)` – every odd one\n\nPerfect for zebra stripes in lists and tables.",
    "analogie": "`:nth-child` is like **counting off** in a school class: “Everyone with an even number, step forward.” The students don’t need name tags for that – their position is enough."
   },
   {
    "titel": "Pseudo-elements: ::before and ::after",
    "text": "A **pseudo-element** starts with **two** colons and creates an **extra, invisible child** inside the element – as the first (`::before`) or last (`::after`) child. It doesn’t exist in the HTML, only in the CSS.\n\nThe property `content` is required. Without `content` the pseudo-element does **not** appear – not even if it has a size and a colour. For pure decoration you write `content: \"\";`.",
    "code": ".required::after {\n  content: \" *\";\n  color: crimson;\n}",
    "achtung": "Content from `::before`/`::after` is pure decoration. Important information belongs in the HTML – some screen readers don’t read CSS content at all, or not reliably."
   },
   {
    "titel": "Other useful pseudo-elements",
    "text": "- `::placeholder` – the grey example text in input fields\n- `::selection` – selected text\n- `::first-letter`, `::first-line` – the first letter or first line of a text"
   }
  ],
  "andersErklaert": "Think of a **theatre**:\n\n- A **pseudo-class** (one colon) is like a stage direction that depends on the moment: “When the audience claps (`:hover`), the actor bows.” Or: “The first actor in the row (`:first-child`) wears a hat.” The actors are the same – only their state or position counts.\n- A **pseudo-element** (two colons) is like a **prop** that the stage crew adds: it isn’t in the script (HTML), but it appears on stage – in front of (`::before`) or behind (`::after`) the actor. Without the prop on the list (`content`), nothing is set up.",
  "beispiele": [
   {
    "titel": "Zebra list, button states and a tip symbol",
    "html": "<ul class=\"list\">\n  <li>Mercury</li>\n  <li>Venus</li>\n  <li>Earth</li>\n  <li>Mars</li>\n</ul>\n<a class=\"button\" href=\"#\">Learn more</a>\n<p class=\"tip\">Pseudo-elements create content with CSS only.</p>",
    "code": ".list li:nth-child(even) {\n  background: #f1f5f9;\n}\n\n.list li:first-child {\n  font-weight: bold;\n}\n\n.button {\n  display: inline-block;\n  padding: 8px 16px;\n  background: teal;\n  color: white;\n}\n\n.button:hover {\n  background: #0f766e;\n}\n\n.button:focus-visible {\n  outline: 3px solid orange;\n  outline-offset: 2px;\n}\n\n.tip::before {\n  content: \"Tip: \";\n  font-weight: bold;\n  color: teal;\n}",
    "zeilen": {
     "1": "`:nth-child(even)` – every **even** list item (Venus, Mars) gets a background.",
     "5": "`:first-child` – only Mercury turns bold.",
     "16": "`:hover` – move the mouse over the button in the preview.",
     "20": "`:focus-visible` – click into the preview and press the **Tab key**: the button gets an orange ring.",
     "25": "`::before` – two colons: a new pseudo-element **before** the text.",
     "26": "Without `content` the pseudo-element would be invisible. Here its content is the text “Tip: ”."
    },
    "variante": {
     "titel": "Variant: content forgotten",
     "code": ".list li:nth-child(even) {\n  background: #f1f5f9;\n}\n\n.list li:first-child {\n  font-weight: bold;\n}\n\n.button {\n  display: inline-block;\n  padding: 8px 16px;\n  background: teal;\n  color: white;\n}\n\n.button:hover {\n  background: #0f766e;\n}\n\n.button:focus-visible {\n  outline: 3px solid orange;\n  outline-offset: 2px;\n}\n\n.tip::before {\n  font-weight: bold;\n  color: teal;\n}",
     "erklaerung": "Only the `content` line is missing – and the “Tip: ” is gone, even though colour and font are still there. Without `content`, no pseudo-element is created."
    },
    "fehler": [
     {
      "titel": "Space before the colon",
      "code": ".button :hover {\n  background: #0f766e;\n}",
      "erklaerung": "With a space the selector means: “an element **inside** `.button` that the mouse is over”. The button itself doesn’t react. Pseudo-classes are attached directly: `.button:hover`."
     },
     {
      "titel": "Focus removed",
      "erklaerung": "This way nobody can see any more which button is currently selected via the keyboard. If you don’t like the default ring, design your own with `:focus-visible` – removing it is not a solution."
     }
    ]
   },
   {
    "titel": "A required-field asterisk with ::after",
    "html": "<label class=\"required\" for=\"mail\">Email</label>\n<input id=\"mail\" name=\"mail\" required>",
    "code": ".required::after {\n  content: \" *\";\n  color: crimson;\n}",
    "zeilen": {
     "1": "`::after` attaches a pseudo-element **after** the label’s text.",
     "2": "The asterisk is created with CSS – the HTML only says “Email”. That keeps the text clean, and all required fields get the symbol automatically."
    }
   }
  ],
  "aufgabe": {
   "titel": "An interactive planet list",
   "text": "Make the list and the form livelier – only with pseudo-classes and pseudo-elements. The HTML stays unchanged. Test the focus with the **Tab key** in the preview. The class names (`planeten` = planets, `hinweis` = hint, `pflicht` = required, `knopf` = button) stay as they are – the checks look for them.",
   "anforderungen": [
    "Every second (even) list item gets a background.",
    "The first list item turns bold.",
    "`.knopf` changes its background colour on hover.",
    "`.knopf` gets a visible `outline` on keyboard focus (with `:focus-visible`).",
    "`.hinweis` gets a text or symbol in front of it with `::before`.",
    "Every label with the class `pflicht` gets an asterisk `*` with `::after`."
   ],
   "erlaubt": [
    "`:hover`, `:focus-visible`, `:first-child`, `:nth-child()`",
    "`::before`, `::after` with `content`"
   ],
   "start": {
    "html": "<h1>Planets</h1>\n<ul class=\"planeten\">\n  <li>Mercury</li>\n  <li>Venus</li>\n  <li>Earth</li>\n  <li>Mars</li>\n  <li>Jupiter</li>\n</ul>\n<p class=\"hinweis\">Click a planet for details.</p>\n<form>\n  <label for=\"name\" class=\"pflicht\">Your name</label>\n  <input id=\"name\" name=\"name\" required>\n  <button type=\"submit\" class=\"knopf\">Save</button>\n</form>"
   },
   "checks": [
    {
     "label": "Even list items have a background (`:nth-child(even)`)"
    },
    {
     "label": "First list item bold (`:first-child`)"
    },
    {
     "label": "`.knopf:hover` changes the background"
    },
    {
     "label": "`.knopf:focus-visible` has a visible `outline`"
    },
    {
     "label": "`.hinweis::before` with content"
    },
    {
     "label": "`.pflicht::after` with an asterisk"
    },
    {
     "label": "No CSS errors"
    }
   ],
   "hilfen": [
    "Tell two questions apart: do I want to hit an **existing** element in a certain state or at a certain position? Or do I want to add something **new** that isn’t in the HTML?",
    "Existing in a state or at a position → **pseudo-class** with one colon: `li:nth-child(even)`, `li:first-child`, `.knopf:hover`, `.knopf:focus-visible`. Something new → **pseudo-element** with two colons and `content`: `.hinweis::before`, `.pflicht::after`.",
    {
     "text": "Skeleton:",
     "code": ".planeten li:nth-child(___) {\n  background: ___;\n}\n\n.planeten li:___ {\n  font-weight: bold;\n}\n\n.knopf:___ {\n  background: ___;\n}\n\n.knopf:___ {\n  outline: ___ ___ ___;\n}\n\n.hinweis::___ {\n  content: \"___\";\n}\n\n.pflicht::___ {\n  content: \" ___\";\n  color: crimson;\n}"
    },
    {
     "text": "A comparable example – a **table with zebra stripes** and links with an arrow:",
     "code": "tr:nth-child(odd) {\n  background: #f8fafc;\n}\n\nth:first-child {\n  text-align: left;\n}\n\na:hover {\n  text-decoration: underline;\n}\n\na:focus-visible {\n  outline: 2px dashed teal;\n}\n\n.next::after {\n  content: \" →\";\n}",
     "erklaerung": "Positions and states with one colon, new content with two colons and `content`. You need exactly these patterns for your list."
    }
   ],
   "loesung": {
    "css": "body {\n  font-family: system-ui, sans-serif;\n  padding: 20px;\n}\n\n.planeten {\n  list-style: none;\n  padding: 0;\n  max-width: 300px;\n}\n\n.planeten li {\n  padding: 8px 12px;\n}\n\n.planeten li:nth-child(even) {\n  background: #f1f5f9;\n}\n\n.planeten li:first-child {\n  font-weight: bold;\n}\n\n.hinweis::before {\n  content: \"Tip: \";\n  font-weight: bold;\n  color: #0d9488;\n}\n\n.pflicht::after {\n  content: \" *\";\n  color: crimson;\n}\n\n.knopf {\n  padding: 8px 16px;\n  border: 0;\n  border-radius: 6px;\n  background: #0d9488;\n  color: white;\n}\n\n.knopf:hover {\n  background: #0f766e;\n}\n\n.knopf:focus-visible {\n  outline: 3px solid orange;\n  outline-offset: 2px;\n}",
    "erklaerung": "Zebra stripes and bold text use the position in the list, the button reacts to mouse and keyboard. The word “Tip” and the asterisk are created with `::before` and `::after` – without changing the HTML. The focus ring is clearly visible and set off a little with `outline-offset`."
   }
  },
  "zusatzaufgabe": {
   "titel": "One colon or two?",
   "text": "The starter code contains six selectors without colons. Add one or two colons to each and write a comment saying whether it is a pseudo-class (state/position) or a pseudo-element (new content). Check in the preview whether it works.",
   "start": {
    "css": "/* Add the colons */\nli first-child { color: crimson; }\nli nth-child(2) { color: teal; }\na hover { color: orange; }\np before { content: \"> \"; }\np after { content: \" <\"; }\nli last-child { font-weight: bold; }"
   }
  },
  "quiz": [
   {
    "frage": "What is the difference between `:hover` and `::before`?",
    "optionen": [
     "There is none",
     "`:hover` selects an element in a state; `::before` creates a new pseudo-element",
     "`:hover` is newer than `::before`",
     "`::before` only works with links"
    ],
    "erklaerung": "One colon = pseudo-class (the state or position of an existing element). Two colons = pseudo-element (an extra part that doesn’t exist in the HTML)."
   },
   {
    "art": "Prediction",
    "frage": "Which list items are coloured?",
    "code": "<ul>\n  <li>1</li><li>2</li><li>3</li><li>4</li><li>5</li>\n</ul>\n\nli:nth-child(odd) { color: teal; }",
    "optionen": [
     "2 and 4",
     "1, 3 and 5",
     "Only 1",
     "All"
    ],
    "erklaerung": "`odd` means the 1st, 3rd and 5th item. `even` would be 2 and 4."
   },
   {
    "art": "Find the bug",
    "frage": "The asterisk doesn’t appear. Why?",
    "code": ".required::after {\n  color: crimson;\n  font-weight: bold;\n}",
    "optionen": [
     "`::after` only works on images",
     "The property `content` is missing",
     "It must be `:after` with one colon",
     "`crimson` is not a colour"
    ],
    "erklaerung": "Without `content`, no pseudo-element is created. Correct: `content: \" *\";`."
   },
   {
    "frage": "Why shouldn’t you simply remove the focus ring with `outline: none`? What is the better solution?",
    "muster": "The focus ring shows people who navigate with the **keyboard** (e.g. because of motor impairments or out of habit) which element is currently selected. Without it they are lost – the page is then not accessible. It’s better to design your own clearly visible focus style with `:focus-visible` that matches the design."
   },
   {
    "art": "Practice",
    "frage": "Write a rule that shows the symbol “↗” after every link with the class `extern` (external).",
    "erklaerung": "`::after` creates a pseudo-element after the link text, `content` decides what goes in it.",
    "tipp": "A pseudo-element with two colons and the property content."
   }
  ],
  "abschluss": {
   "gelernt": [
    "One colon = pseudo-class: state (`:hover`, `:focus-visible`) or position (`:first-child`, `:nth-child()`).",
    "Two colons = pseudo-element: `::before` and `::after` always need `content`.",
    "Never remove the focus – make it clearly visible with `:focus-visible`.",
    "CSS content is decoration; important information belongs in the HTML."
   ],
   "begriffe": [
    {
     "begriff": "Pseudo-class",
     "erklaerung": "Selects elements by state or position (`:hover`)."
    },
    {
     "begriff": "Pseudo-element",
     "erklaerung": "Creates an extra part of an element (`::before`)."
    },
    {
     "begriff": ":focus-visible",
     "erklaerung": "The element has keyboard focus."
    },
    {
     "begriff": ":nth-child()",
     "erklaerung": "Selection by position, e.g. `even`, `odd`, `3`."
    },
    {
     "begriff": "content",
     "erklaerung": "The content of a pseudo-element – required."
    },
    {
     "begriff": "outline",
     "erklaerung": "A ring outside the box model, often used for focus."
    }
   ],
   "wiederholen": [
    "Explaining the difference between one and two colons.",
    "Predicting `:nth-child(even)` and `:nth-child(odd)`."
   ],
   "bonus": "Use `::before` to build a **coloured dot** in front of every list item instead of the normal bullets: `list-style: none;` on the list, then `li::before` with `content: \"\";`, width, height, `border-radius: 50%` and `display: inline-block`. Give every third dot a different colour with `li:nth-child(3n)::before`.",
   "vorschau": "In **lesson 21** you make state changes happen smoothly: with `transition`, the hard colour change on hover becomes a gentle animation. This lesson is planned in the learning path and will be written next."
  }
 }
});
