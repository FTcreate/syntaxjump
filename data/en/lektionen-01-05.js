/* Englische Fassung der Web-Lektionen 1–5 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "l01": {
  "en": true,
  "warum": "Every website – from a small profile page to a big web app – starts with exactly this skeleton. Once you understand it, you’ll see at a glance whether a file an AI gives you is complete and cleanly built.",
  "bezug": "Maybe you have already seen `html`, `head` and `body` in someone else’s code or in AI-generated code. Today we clarify **why** they are there and what happens when one of them is missing or in the wrong place.",
  "erklaerung": [
   {
    "titel": "What is HTML anyway?",
    "text": "HTML stands for *HyperText Markup Language*. It is a **markup language**: you don’t calculate anything or make decisions – you describe *what* something is: “this is a heading”, “this is a paragraph”, “this is an image”.\n\nThe browser reads your file from top to bottom and builds the visible page from it. This process is called **rendering**.",
    "analogie": "HTML is like structuring a document in Word: you decide what is a heading, a paragraph or a list. What it looks like (colour, font, spacing) comes later with CSS."
   },
   {
    "titel": "The skeleton",
    "text": "Every HTML file is made of the same four building blocks:\n\n- `<!doctype html>` – tells the browser: “This is modern HTML.” Without this line the browser switches to an old compatibility mode (*quirks mode*) in which some CSS works differently.\n- `<html lang=\"en\">` – the **root element**. Everything else sits inside it. `lang=\"en\"` says the page is in English (important for screen readers and hyphenation).\n- `<head>` – the **head**: information *about* the page that you don’t see directly (character set, title in the browser tab, later links to CSS files).\n- `<body>` – the **body**: everything that is visible on the page.",
    "code": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>My title</title>\n  </head>\n  <body>\n    Visible content\n  </body>\n</html>",
    "codeTitel": "The smallest sensible skeleton",
    "analogie": "Like a letter: the **head** is the envelope – sender, stamp, information for the post office. The **body** is the letter itself that the recipient reads."
   },
   {
    "titel": "Two must-haves in the head",
    "text": "`<meta charset=\"utf-8\">` sets the **character set**. Without this line, special characters like ä, é or ß can appear as strange symbols (“Ã¤”). It should be the first line in the `<head>`.\n\n`<title>` sets the text in the browser tab and in bookmarks. It is *not* the heading on the page – that’s what `<h1>` in the body is for.",
    "achtung": "Visible content like headings or paragraphs **never** belongs in the `<head>`. The browser often “repairs” this silently, but exactly these hidden repairs make bugs hard to find later."
   },
   {
    "titel": "Why indentation?",
    "text": "The browser doesn’t care about spaces and indentation. For **people** they are crucial: if every element that sits inside another is indented two more spaces, you see the structure at a glance. That saves you a lot of time when debugging."
   }
  ],
  "andersErklaert": "Think of the HTML file as a **house**:\n\n- `<!doctype html>` is the sign on the plot: “New building according to current building regulations”.\n- `<html>` is the whole house.\n- `<head>` is the utility room in the basement: power, heating, house number. Important, but visitors don’t see it.\n- `<body>` is the living space: everything visitors see.\n\nA sofa (visible content) doesn’t belong in the utility room – so `<h1>` and `<p>` don’t belong in the `<head>`.",
  "beispiele": [
   {
    "titel": "A complete, small web page",
    "code": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>My solar system</title>\n  </head>\n  <body>\n    <h1>Our solar system</h1>\n    <p>The sun is a star.</p>\n  </body>\n</html>",
    "zeilen": {
     "1": "The **document type declaration**. Not an HTML element, but an instruction to the browser: “Use the modern standards mode.” Upper or lower case doesn’t matter.",
     "2": "The **root element** `<html>` opens. `lang=\"en\"` is an *attribute* (more on that in lesson 2) and says: the language is English.",
     "3": "The **head** begins. Everything up to `</head>` is information about the page.",
     "4": "The **character set** UTF-8 makes sure that ä, é, ß and even emojis are shown correctly. `<meta>` has no closing tag.",
     "5": "The text that appears in the **browser tab**.",
     "6": "The head ends. Note the slash `/` in the **closing tag**.",
     "7": "The **body** begins – from here on everything is visible.",
     "8": "A first-level heading. More in lesson 3.",
     "9": "A paragraph.",
     "10": "The body ends.",
     "11": "The root element ends. Nothing should come after it."
    },
    "variante": {
     "titel": "Variant: with a comment and a second paragraph",
     "code": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>My solar system</title>\n  </head>\n  <body>\n    <!-- Only people reading the code see comments -->\n    <h1>Our solar system</h1>\n    <p>The sun is a star.</p>\n    <p>The earth needs one year for one lap.</p>\n  </body>\n</html>",
     "erklaerung": "Two changes: a **comment** `<!-- ... -->` is ignored by the browser and serves as a note for people. And a second paragraph shows that several elements simply sit one below the other in the body."
    },
    "fehler": [
     {
      "titel": "Visible content in the head",
      "code": "<head>\n  <meta charset=\"utf-8\">\n  <h1>Welcome</h1>\n</head>",
      "erklaerung": "The heading is in the head. The browser secretly moves it into the body – so the page looks right but is built wrong. In the developer tools (F12) you can see the corrected structure."
     },
     {
      "titel": "Missing doctype",
      "code": "<html lang=\"en\">\n  <head>...</head>",
      "erklaerung": "Without `<!doctype html>` the browser uses *quirks mode*. The page appears, but some CSS declarations (e.g. heights and widths) behave differently than expected."
     }
    ]
   },
   {
    "titel": "Making a character set problem visible",
    "code": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Special characters</title>\n  </head>\n  <body>\n    <p>Größe, Übung, Märchen, Straße, café, naïve</p>\n  </body>\n</html>",
    "zeilen": {
     "4": "This line is the reason the special characters in line 8 appear correctly. Try removing it in the lab: in the app’s preview UTF-8 is added automatically, but on a real server without this declaration it isn’t always.",
     "8": "Text with umlauts, ß and accents – the classic test for the character set."
    }
   }
  ],
  "aufgabe": {
   "titel": "Your first complete HTML page",
   "text": "Write a complete HTML skeleton **without a template** for a page called “My learning book”. In the visible area there should be a heading and a paragraph in which you explain in one sentence why you are learning to program.",
   "anforderungen": [
    "The file starts with the document type declaration.",
    "The root element has a language (`lang=\"en\"`).",
    "The head contains the character set UTF-8 and the title “My learning book”.",
    "The body contains a heading `<h1>` and a paragraph `<p>` with at least one full sentence.",
    "Clean indentation (two spaces per level)."
   ],
   "erlaubt": [
    "`<!doctype html>`, `<html>`, `<head>`, `<meta>`, `<title>`, `<body>`",
    "`<h1>` and `<p>`",
    "Comments `<!-- -->`"
   ],
   "start": {
    "html": "<!-- Write your complete HTML skeleton here. Tip: start with the very first line. -->\n"
   },
   "checks": [
    {
     "label": "The file starts with `<!doctype html>`",
     "tipp": "At most one comment may come before the document type declaration."
    },
    {
     "label": "`<html>` has a `lang` attribute (`\"en\"` or `\"de\"`)"
    },
    {
     "label": "The `<head>` contains `<meta charset=\"utf-8\">`"
    },
    {
     "label": "The `<head>` contains the title “My learning book”"
    },
    {
     "label": "The `<body>` contains a heading `<h1>`"
    },
    {
     "label": "The `<body>` contains a paragraph `<p>` with a sentence"
    },
    {
     "label": "The file ends with `</html>`"
    }
   ],
   "hilfen": [
    "Think of a letter: what goes on the envelope, what goes in the letter? And what has to come at the very beginning so the browser knows what kind of document it is dealing with?",
    "You need these building blocks in exactly this order: the document type declaration, the root element `<html>` with the attribute `lang`, inside it first `<head>` (with `<meta charset>` and `<title>`) and then `<body>` with the visible content. Every element you open (except `<meta>`) is closed again with `</...>`.",
    {
     "text": "Fill in the gaps `___`:",
     "code": "<!doctype ___>\n<html lang=\"___\">\n  <head>\n    <meta charset=\"___\">\n    <title>___</title>\n  </___>\n  <body>\n    <h1>___</h1>\n    <p>___</p>\n  </body>\n</___>"
    },
    {
     "text": "This is what a comparable skeleton for a **recipe page** looks like:",
     "code": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Grandma’s apple pie</title>\n  </head>\n  <body>\n    <h1>Apple pie</h1>\n    <p>This pie is ready in one hour.</p>\n  </body>\n</html>",
     "erklaerung": "It works because every part has its fixed place: the information *about* the page (character set, tab title) goes in the head, everything visible in the body. Transfer this pattern to your learning book."
    }
   ],
   "loesung": {
    "html": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>My learning book</title>\n  </head>\n  <body>\n    <h1>My learning book</h1>\n    <p>I am learning to program so that I understand what happens in my own applications.</p>\n  </body>\n</html>",
    "erklaerung": "Line 1 switches on standards mode. `<html lang=\"en\">` wraps everything. The head contains only invisible information: the character set (so special characters work) and the tab title. The body contains the heading and the paragraph. Every element except `<meta>` is closed, and the indentation shows what sits inside what."
   }
  },
  "zusatzaufgabe": {
   "titel": "The skeleton step by step",
   "text": "Load the empty HTML page in the lab and rebuild it **step by step**: first write only `<!doctype html>`, then `<html lang=\"en\">` and `</html>`. Then `<head></head>` in between, then `<body></body>`. After each step, check whether an error message appears below the editor. This shows you that every element is a pair of opening and closing tag."
  },
  "quiz": [
   {
    "frage": "Where do you set the text that is shown in the **browser tab**?",
    "optionen": [
     "In `<h1>` in the body",
     "In `<title>` in the head",
     "In the `lang` attribute of `<html>`",
     "In `<meta charset>`"
    ],
    "erklaerung": "`<title>` belongs in the head and sets the tab text. `<h1>` is the visible heading *on* the page – both can say the same thing, but they are not the same.",
    "warumFalsch": {
     "0": "`<h1>` is visible on the page but doesn’t affect the tab."
    }
   },
   {
    "art": "Prediction",
    "frage": "What does the browser show for this code?",
    "code": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <p>Hello world</p>\n  </head>\n  <body></body>\n</html>",
    "optionen": [
     "An empty page, because the paragraph is in the head",
     "An error message",
     "“Hello world” – the browser silently moves the paragraph into the body",
     "“Hello world” in the browser tab"
    ],
    "erklaerung": "Browsers are very forgiving: they secretly correct a wrong structure. That sounds handy but is dangerous – mistakes go unnoticed and cause problems later, for example when CSS targets the wrong structure. So: write clean code and check it with the developer tools."
   },
   {
    "art": "Find the bug",
    "frage": "Which line contains the mistake?",
    "code": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>My page<title>\n  </head>",
    "optionen": [
     "Line 1",
     "Line 2",
     "Line 4",
     "Line 5"
    ],
    "erklaerung": "The closing tag is missing its slash: it has to be `</title>`. So the code opens a second `<title>`, and the browser treats the whole rest of the page as title text."
   },
   {
    "frage": "Explain in your own words the difference between `<head>` and `<body>`. Give an example of what belongs in each.",
    "muster": "The `<head>` contains information **about** the page that you don’t see directly on the page, e.g. the character set (`<meta charset=\"utf-8\">`) or the title in the browser tab (`<title>`). The `<body>` contains everything **visible**, e.g. headings (`<h1>`), paragraphs (`<p>`) or images."
   },
   {
    "art": "Practice",
    "frage": "Write the line that makes sure special characters like ä, é and ü are displayed correctly.",
    "erklaerung": "This line belongs first in the `<head>`. `<meta>` is an empty element and needs no closing tag.",
    "tipp": "You are looking for a `<meta>` tag with the attribute `charset`."
   }
  ],
  "abschluss": {
   "gelernt": [
    "An HTML file always has the skeleton doctype → html → head + body.",
    "The head contains information about the page, the body the visible content.",
    "`<meta charset=\"utf-8\">` makes special characters work, `<title>` sets the tab text.",
    "Browsers silently correct mistakes – that’s why you write clean code."
   ],
   "begriffe": [
    {
     "begriff": "HTML",
     "erklaerung": "A markup language that describes *what* a piece of content is."
    },
    {
     "begriff": "<!doctype html>",
     "erklaerung": "Switches on the browser’s modern standards mode."
    },
    {
     "begriff": "Root element",
     "erklaerung": "`<html>` – the element everything else sits in."
    },
    {
     "begriff": "head",
     "erklaerung": "The head of the page: invisible information like character set and title."
    },
    {
     "begriff": "body",
     "erklaerung": "The body of the page: everything visible."
    },
    {
     "begriff": "UTF-8",
     "erklaerung": "A character set that covers special characters, accents and emojis."
    },
    {
     "begriff": "Rendering",
     "erklaerung": "The browser reads the code and builds the visible page from it."
    }
   ],
   "wiederholen": [
    "Being able to write down the order of the skeleton without a template.",
    "Being able to explain why `<h1>` doesn’t belong in the head."
   ],
   "bonus": "Open any website, press **Ctrl+U** (view source) and look for the lines `<!doctype html>`, `<html lang=...>`, `<head>` and `<body>`. Which language is set there? What is in the `<title>`? Write down what you notice in your knowledge base.",
   "vorschau": "In **lesson 2** we take a closer look at the building blocks: what exactly is an element, what is a tag and what is an attribute? And why does `<meta>` have no closing tag?"
  }
 },
 "l02": {
  "en": true,
  "warum": "These three terms appear in every error message, every documentation page and every AI answer. If you can name them confidently, you understand instructions faster and can describe problems precisely.",
  "bezug": "In lesson 1 you wrote `<html lang=\"en\">`. `html` is the name of the tag, `lang` is an **attribute** and `\"en\"` is its **value**. That is exactly what we take apart today.",
  "erklaerung": [
   {
    "titel": "Tag and element – not the same thing",
    "text": "A **tag** is the marker in angle brackets: `<p>` is the **opening tag**, `</p>` the **closing tag** (with a slash).\n\nAn **element** is the whole thing: opening tag + content + closing tag.",
    "code": "<p>The earth is blue.</p>",
    "codeTitel": "An element made of opening tag, content and closing tag",
    "analogie": "Like brackets in a sentence: the opening and closing bracket are the **tags**, the part of the sentence including both brackets is the **element**."
   },
   {
    "titel": "Empty elements",
    "text": "Some elements have no content and therefore **no closing tag**. They are called *empty elements* (or *void elements*). The most important ones:\n\n- `<br>` – line break\n- `<hr>` – thematic divider\n- `<img>` – image\n- `<meta>` – information in the head\n- `<input>` – input field\n- `<link>` – reference to another file (e.g. CSS)\n\nYou can also write them as `<br />` – the slash is allowed but not needed.",
    "achtung": "`</br>` or `</img>` are wrong. An empty element is never closed."
   },
   {
    "titel": "Attributes: extra information in the opening tag",
    "text": "An **attribute** gives an element an extra property. It **always goes in the opening tag** and usually consists of a **name** and a **value**: `name=\"value\"`.\n\n- You separate several attributes with spaces.\n- Values go in quotation marks `\"...\"`.\n- The order of the attributes doesn’t matter.\n\nImportant attributes that almost every element can have:\n\n- `class` – a group/category that several elements can share (for CSS).\n- `id` – a unique name that may appear **only once** on the page.\n- `title` – a hint text that appears when you hover over it with the mouse.",
    "code": "<p class=\"fact\" id=\"first-fact\" title=\"Source: NASA\">The earth is 4.5 billion years old.</p>",
    "codeTitel": "Three attributes on one element"
   },
   {
    "titel": "class or id?",
    "text": "`class` is like a **label**: many elements can be called “fact”, and one element can have several classes (`class=\"fact important\"`).\n\n`id` is like an **ID number**: each id exists only once. You need it, for example, to jump directly to a spot (lesson 4) or later to find exactly one element with JavaScript.",
    "achtung": "Giving the same id twice is a common mistake. The page still looks right – but jump links and JavaScript then only find the first element. The lab warns you in that case."
   }
  ],
  "andersErklaert": "Think of an **envelope with stickers**:\n\n- The envelope with its contents is the **element**.\n- The flap for opening and the flap for sealing are the **opening and closing tag**.\n- The stickers on the outside (“Urgent!”, “Fragile”) are **attributes** – they describe the envelope in more detail but are not the contents.\n\nA **postcard** has no envelope – like an empty element (`<br>`, `<img>`): there is nothing to put inside, so nothing to seal either.",
  "beispiele": [
   {
    "titel": "A planet profile",
    "code": "<h1 id=\"planet\">Mars</h1>\n<p class=\"fact\">Mars is the fourth planet.</p>\n<p class=\"fact important\">A day on Mars lasts 24 hours and 37 minutes.</p>\n<hr>\n<p title=\"As of 2026\">Mars has two moons.</p>",
    "zeilen": {
     "1": "Element `h1` with the attribute `id`. The value `\"planet\"` may appear only once on the page.",
     "2": "Attribute `class` with the value `\"fact\"`. Several elements may share the same class.",
     "3": "Two classes at once, separated by a space: `fact` **and** `important`.",
     "4": "`<hr>` is an **empty element**: no content, no closing tag. It stands for a change of topic.",
     "5": "The attribute `title` creates a hint when you hover over it with the mouse. Try it in the preview."
    },
    "variante": {
     "titel": "Variant: an id for a jump link, attributes reordered",
     "code": "<h1 id=\"planet\">Mars</h1>\n<p class=\"fact\">Mars is the fourth planet.</p>\n<p id=\"mars-day\" class=\"fact important\">A day on Mars lasts 24 hours and 37 minutes.</p>\n<hr>\n<p title=\"As of 2026\">Mars has two moons.</p>",
     "erklaerung": "The third paragraph also has an `id`. Note: it doesn’t matter whether `id` or `class` comes first – the order of the attributes doesn’t matter."
    },
    "fehler": [
     {
      "titel": "Attribute in the closing tag",
      "code": "<p>Text</p class=\"fact\">",
      "erklaerung": "Attributes go **only in the opening tag**. In the closing tag they are ignored."
     },
     {
      "titel": "Missing quotation mark",
      "code": "<p class=\"fact>Text</p>",
      "erklaerung": "The closing `\"` is missing. The browser now takes `fact>Text</p` as the value of the class – the rest of the page gets mixed up. The lab reports: “A quotation mark is missing in the tag”."
     },
     {
      "titel": "Duplicate id",
      "code": "<p id=\"info\">One</p>\n<p id=\"info\">Two</p>",
      "erklaerung": "An id must be unique. For several elements of the same kind, use `class`."
     }
    ]
   },
   {
    "titel": "Empty elements compared",
    "code": "<p>First line<br>second line</p>\n<hr>\n<img src=\"https://placehold.co/120x60\" alt=\"Placeholder image\">",
    "zeilen": {
     "1": "`<br>` forces a line break **inside** the paragraph. It has no closing tag.",
     "2": "`<hr>` draws a divider.",
     "3": "`<img>` has two attributes: `src` (image source) and `alt` (replacement text). More in lesson 4."
    }
   }
  ],
  "aufgabe": {
   "titel": "Profile of the earth",
   "text": "Create a small profile of the earth in the body. Use attributes and an empty element deliberately. The skeleton is already prepared.",
   "anforderungen": [
    "A heading `<h1>` with the text “Earth” and the id `planet`.",
    "At least two paragraphs with the class `fakt` (German for “fact” – the check looks for exactly this name).",
    "A divider using an empty element.",
    "At least one element in the body with a `title` attribute.",
    "No empty element gets a closing tag."
   ],
   "erlaubt": [
    "`<h1>`, `<p>`, `<hr>`, `<br>`",
    "The attributes `id`, `class`, `title`"
   ],
   "start": {
    "html": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Earth profile</title>\n  </head>\n  <body>\n    <!-- Your profile goes here -->\n\n  </body>\n</html>"
   },
   "checks": [
    {
     "label": "`<h1>` with `id=\"planet\"` and the text “Earth”"
    },
    {
     "label": "At least two `<p>` with `class=\"fakt\"`",
     "tipp": "Watch the exact spelling: class=\"fakt\"."
    },
    {
     "label": "A divider `<hr>`"
    },
    {
     "label": "An element in the body has a `title` attribute"
    },
    {
     "label": "No closing tag on empty elements (`</hr>`, `</br>` …)"
    }
   ],
   "hilfen": [
    "For each requirement, ask yourself: do I need a new element – or just extra information on an element? Extra information means attributes, and they go in the opening tag.",
    "Write the id as `id=\"...\"` into the opening tag of the heading. The class as `class=\"...\"` in every `<p>`. The divider is `<hr>` – without `</hr>`. `title=\"...\"` works on almost every element.",
    {
     "text": "Fill in the gaps:",
     "code": "<h1 ___=\"planet\">Earth</h1>\n<p ___=\"fakt\">The earth is the third planet.</p>\n<p class=\"___\">___</p>\n<___>\n<p ___=\"Hint text\">___</p>"
    },
    {
     "text": "A comparable profile of a **city**:",
     "code": "<h1 id=\"city\">Hamburg</h1>\n<p class=\"info\">Hamburg lies on the river Elbe.</p>\n<p class=\"info\">Hamburg has a big port.</p>\n<hr>\n<p title=\"As of 2025\">Population: about 1.9 million</p>",
     "erklaerung": "The heading can be named uniquely by its id. The two pieces of information share a class because they are of the same kind. `<hr>` separates topics and has no closing tag. The title gives extra information when hovering."
    }
   ],
   "loesung": {
    "html": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Earth profile</title>\n  </head>\n  <body>\n    <h1 id=\"planet\">Earth</h1>\n    <p class=\"fakt\">The earth is the third planet from the sun.</p>\n    <p class=\"fakt\">It has one natural moon.</p>\n    <hr>\n    <p title=\"Approximate value\">Diameter: about 12,742 km</p>\n  </body>\n</html>",
    "erklaerung": "With `id=\"planet\"` the heading gets a unique name. Both facts share the class `fakt`. `<hr>` is an empty element. The `title` attribute on the last paragraph shows “Approximate value” when hovering."
   }
  },
  "zusatzaufgabe": {
   "titel": "Labelling the terms",
   "text": "Copy this line into the lab: `<p class=\"hint\" title=\"Tip\">Drink enough water.</p>` and below it, write down as an HTML comment `<!-- -->`: what is the element called? Where is the opening tag, where the closing tag? Which attributes are there, and what values do they have?",
   "start": {
    "html": "<p class=\"hint\" title=\"Tip\">Drink enough water.</p>\n<!--\nElement:\nOpening tag:\nClosing tag:\nAttributes and values:\n-->"
   }
  },
  "quiz": [
   {
    "frage": "In `<a href=\"page.html\">Next</a>`, what is the **attribute**?",
    "optionen": [
     "`a`",
     "`href=\"page.html\"`",
     "`Next`",
     "`</a>`"
    ],
    "erklaerung": "`href` is the attribute name, `\"page.html\"` its value. `a` is the tag name, `Next` the content, `</a>` the closing tag."
   },
   {
    "frage": "Which of these elements is an **empty element** without a closing tag?",
    "optionen": [
     "`<p>`",
     "`<div>`",
     "`<br>`",
     "`<span>`"
    ],
    "erklaerung": "`<br>` (line break) has no content and therefore no closing tag. Other empty elements: `<hr>`, `<img>`, `<meta>`, `<input>`, `<link>`."
   },
   {
    "art": "Find the bug",
    "frage": "What is wrong with this code?",
    "code": "<p class=\"fact\">Moon</p>\n<p class=\"fact\">Sun</p>\n<p id=\"start\">Earth</p>\n<p id=\"start\">Mars</p>",
    "optionen": [
     "Two elements have the same class",
     "Two elements have the same id",
     "`id` must not be used on `<p>`",
     "Nothing"
    ],
    "erklaerung": "Classes may appear several times – that’s what they are for. An **id must be unique**. Here `start` appears twice."
   },
   {
    "frage": "When would you use `class` and when `id`? Explain with an example of your own.",
    "muster": "I use `class` for **groups** of elements of the same kind, e.g. all planets with `class=\"planet\"` – so I can style them together later. I use `id` for **one single, unique** element, e.g. `id=\"contact\"` for the contact area I want to jump to."
   },
   {
    "art": "Practice",
    "frage": "Write a paragraph element with the text “Hello” that has the classes `gruss` **and** `gross`.",
    "erklaerung": "Several classes go in **one** class attribute, separated by spaces. Two class attributes in the same tag would be wrong – the browser would ignore the second one.",
    "tipp": "Both classes belong in a single `class=\"...\"`.",
    "muster": "<p class=\"gruss gross\">Hello</p>"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Tag = marker in angle brackets; element = opening tag + content + closing tag.",
    "Empty elements like `<br>`, `<hr>`, `<img>` have no closing tag.",
    "Attributes go in the opening tag as `name=\"value\"`.",
    "`class` for groups, `id` for exactly one element."
   ],
   "begriffe": [
    {
     "begriff": "Tag",
     "erklaerung": "A marker in angle brackets, e.g. `<p>` or `</p>`."
    },
    {
     "begriff": "Element",
     "erklaerung": "Opening tag + content + closing tag."
    },
    {
     "begriff": "Empty element",
     "erklaerung": "An element without content and without a closing tag, e.g. `<br>`."
    },
    {
     "begriff": "Attribute",
     "erklaerung": "Extra information in the opening tag: `name=\"value\"`."
    },
    {
     "begriff": "class",
     "erklaerung": "A group name that may appear several times."
    },
    {
     "begriff": "id",
     "erklaerung": "A unique name, only once per page."
    }
   ],
   "wiederholen": [
    "Explaining the difference between tag and element in one sentence.",
    "Naming three empty elements from memory."
   ],
   "bonus": "Write a profile of your favourite planet with **at least five different attributes** (e.g. id, class, title, lang, hidden). Find out yourself what `hidden` and `lang` do – for example on developer.mozilla.org.",
   "vorschau": "**Lesson 3** is about text: headings from `<h1>` to `<h6>`, paragraphs, emphasis – and why the browser ignores your blank lines."
  }
 },
 "l03": {
  "en": true,
  "warum": "A clear heading hierarchy makes pages readable – for people, search engines and screen readers. In every application you plan or review later, a clean structure is a sign of quality.",
  "bezug": "In lessons 1 and 2 you already used `<h1>` and `<p>`. Today you meet the whole family and a rule that surprises many beginners: blank lines in the code do **not** appear on the page.",
  "erklaerung": [
   {
    "titel": "Six heading levels",
    "text": "HTML has `<h1>` to `<h6>`. The number is the **level** in the structure, not the size:\n\n- `<h1>` – the main topic of the page. **Exactly once** per page.\n- `<h2>` – chapter\n- `<h3>` – sub-chapter inside an `<h2>`\n- … up to `<h6>` (rarely needed)\n\nDon’t skip levels: after `<h2>` comes `<h3>`, not `<h5>`.",
    "analogie": "Like the table of contents of a book: book title (h1) → chapter 1 (h2) → section 1.1 (h3). You wouldn’t jump from “chapter 2” straight to “section 2.1.1.1” either.",
    "achtung": "**Never** choose a heading by its size (“h4 looks nicer”). You set the size later with CSS. The level describes the meaning."
   },
   {
    "titel": "Paragraphs and the whitespace effect",
    "text": "`<p>` wraps a paragraph. Important: the browser **collapses several spaces, tabs and line breaks into one single space**. This is called *whitespace collapsing*.\n\nSo if you write three blank lines between two sentences in the code, they still appear right after each other. For a new paragraph you need a new `<p>`.",
    "code": "<p>This    text   has\nlots\n\nof spaces.</p>",
    "codeTitel": "Appears as: “This text has lots of spaces.”"
   },
   {
    "titel": "Line breaks with <br>",
    "text": "If you need a break **inside** a paragraph – for an address or a poem, say – use `<br>`. But for space between paragraphs `<br>` is the wrong tool: that’s what new `<p>` elements and later CSS are for."
   },
   {
    "titel": "Emphasis: strong and em",
    "text": "- `<strong>` – **important**, e.g. a warning. Shown in bold by default.\n- `<em>` – *emphasised*, just as you stress a word when speaking. Shown in italics by default.\n\nThere are also `<b>` and `<i>`, which only make text bold/italic without meaning. Prefer `<strong>` and `<em>`, because screen readers recognise the meaning."
   }
  ],
  "andersErklaert": "Picture a **newspaper**: the big headline at the very top is `<h1>`. The headings of the individual articles are `<h2>`, subheadings inside an article `<h3>`. The blocks of text are `<p>`.\n\nAnd the whitespace effect? Imagine the browser is a typesetter who fits all texts into narrow columns. They don’t care how you spread the text in your manuscript – they set word after word with exactly one space. Only a new paragraph (`<p>`) or an explicit break (`<br>`) tells them to start a new line.",
  "beispiele": [
   {
    "titel": "A structured article",
    "code": "<h1>The solar system</h1>\n<p>Our solar system consists of the <strong>sun</strong> and eight planets.</p>\n\n<h2>The inner planets</h2>\n<p>Mercury, Venus, Earth and Mars are made of rock.</p>\n\n<h3>The earth</h3>\n<p>The earth is the <em>only</em> known planet with life.</p>\n\n<h2>The outer planets</h2>\n<p>Jupiter, Saturn, Uranus and Neptune are gas and ice giants.</p>",
    "zeilen": {
     "1": "The **only** `<h1>` on the page: the main topic.",
     "2": "`<strong>` marks “sun” as important.",
     "3": "This blank line is only for readability in the code – on the page it creates nothing.",
     "4": "A **chapter** (level 2).",
     "7": "A **sub-chapter** of the previous h2 (level 3).",
     "8": "`<em>` stresses “only” – as when speaking.",
     "10": "A new chapter on level 2. The h3 before it belonged to the previous chapter."
    },
    "variante": {
     "titel": "Variant: wrong structure (chosen only by size)",
     "code": "<h1>The solar system</h1>\n<p>Our solar system consists of the <strong>sun</strong> and eight planets.</p>\n\n<h4>The inner planets</h4>\n<p>Mercury, Venus, Earth and Mars are made of rock.</p>\n\n<h1>The earth</h1>\n<p>The earth is the <em>only</em> known planet with life.</p>\n\n<h2>The outer planets</h2>\n<p>Jupiter, Saturn, Uranus and Neptune are gas and ice giants.</p>",
     "erklaerung": "This is **not** how to do it: `<h4>` was chosen because it looks smaller, and “The earth” is suddenly a second main topic `<h1>`. Visually you barely notice, but the structure is broken – screen readers and search engines misunderstand it."
    },
    "fehler": [
     {
      "titel": "Spacing with lots of <br>",
      "code": "<p>First paragraph</p>\n<br><br><br>\n<p>Second paragraph</p>",
      "erklaerung": "`<br>` is meant for breaks *inside* a text, not for spacing. From lesson 13 on you control spacing with CSS (`margin`)."
     },
     {
      "titel": "Heading not closed",
      "code": "<h2>Chapter 1\n<p>Text</p>",
      "erklaerung": "Without `</h2>`, all the following content becomes part of the heading – everything appears big and bold."
     }
    ]
   },
   {
    "titel": "An address with line breaks",
    "code": "<p>\n  Code Academy<br>\n  1 Sample Street<br>\n  12345 Learnington\n</p>",
    "zeilen": {
     "2": "Without the `<br>`, all three lines would appear on one line – the line break in the code doesn’t count.",
     "4": "The last line needs no `<br>`, because the paragraph ends after it."
    }
   }
  ],
  "aufgabe": {
   "titel": "Structuring a chapter of your learning book",
   "text": "Write a short article about **“What I have learned about HTML”**. Pay attention to a clean heading hierarchy.",
   "anforderungen": [
    "Exactly **one** `<h1>` with the topic.",
    "At least **two** chapters with `<h2>`.",
    "At least **three** paragraphs `<p>`.",
    "At least one important word with `<strong>` and one emphasised word with `<em>`.",
    "A paragraph with a line break `<br>` (e.g. a quote or a small list of facts).",
    "No skipped levels (e.g. no `<h4>` directly after `<h2>`)."
   ],
   "erlaubt": [
    "`<h1>` to `<h3>`, `<p>`, `<br>`, `<strong>`, `<em>`"
   ],
   "start": {
    "html": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>What I have learned about HTML</title>\n  </head>\n  <body>\n\n  </body>\n</html>"
   },
   "checks": [
    {
     "label": "Exactly one `<h1>`"
    },
    {
     "label": "At least two `<h2>`"
    },
    {
     "label": "At least three paragraphs `<p>`"
    },
    {
     "label": "A word highlighted with `<strong>`"
    },
    {
     "label": "A word emphasised with `<em>`"
    },
    {
     "label": "A `<br>` inside a paragraph"
    },
    {
     "label": "No skipped levels (no h4–h6)"
    }
   ],
   "hilfen": [
    "First plan the structure like a table of contents: what is the main topic? Which two chapters are there? Write the headings first, then the paragraphs below them.",
    "Main topic = `<h1>`, chapter = `<h2>`. `<strong>` and `<em>` go **inside** a paragraph around single words. Put `<br>` in the middle of a paragraph, where a new line should start.",
    {
     "text": "Skeleton – replace the `___`:",
     "code": "<h1>___</h1>\n<p>Introduction with an <___>important</___> word.</p>\n\n<h2>___</h2>\n<p>Text with an <___>emphasised</___> word.</p>\n\n<h2>___</h2>\n<p>Line one<___>Line two</p>"
    },
    {
     "text": "A comparable article about **coffee**:",
     "code": "<h1>Good coffee</h1>\n<p>For good coffee, <strong>fresh water</strong> is essential.</p>\n<h2>The beans</h2>\n<p>Beans should be ground <em>fresh</em>.</p>\n<h2>Brewing</h2>\n<p>Water: 94 degrees<br>Brewing time: 4 minutes</p>",
     "erklaerung": "One main topic, two chapters of equal rank, emphasis inside the paragraphs, and `<br>` for the two lines of data. Transfer this structure to your topic."
    }
   ],
   "loesung": {
    "html": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>What I have learned about HTML</title>\n  </head>\n  <body>\n    <h1>What I have learned about HTML</h1>\n    <p>HTML describes the <strong>structure</strong> of a web page.</p>\n\n    <h2>The skeleton</h2>\n    <p>Every page has a head and a body. <em>Only</em> the body is visible.</p>\n\n    <h2>Elements and attributes</h2>\n    <p>An element consists of an opening tag, content and a closing tag.<br>Attributes go in the opening tag.</p>\n  </body>\n</html>",
    "erklaerung": "There is exactly one main topic (h1) and two chapters of equal rank (h2). The emphasis sits inside the paragraphs. The `<br>` separates two related sentences within one paragraph. No level is skipped."
   }
  },
  "zusatzaufgabe": {
   "titel": "Whitespace experiment",
   "text": "Load the starter code into the lab. It contains a paragraph with lots of spaces and blank lines. First predict how it will look in the preview – then check. Afterwards change the code so that there really are two paragraphs and one line break.",
   "start": {
    "html": "<p>I     am learning\n\n\nHTML.\n\nAnd it     is     fun.</p>"
   }
  },
  "quiz": [
   {
    "frage": "How many `<h1>` elements should a normal page have?",
    "optionen": [
     "None",
     "Exactly one",
     "One per chapter",
     "As many as needed"
    ],
    "erklaerung": "The `<h1>` describes the main topic of the page – there is only one. Chapters get `<h2>`."
   },
   {
    "art": "Prediction",
    "frage": "How does the browser display this paragraph?",
    "code": "<p>Sun\n\n\nMoon</p>",
    "optionen": [
     "Sun, two blank lines, Moon",
     "Sun Moon (on one line)",
     "SunMoon (without a space)",
     "Sun and Moon in two paragraphs"
    ],
    "erklaerung": "Several line breaks and spaces are collapsed into **one** space. For a new line you need `<br>`, for a new paragraph a new `<p>`."
   },
   {
    "frage": "A word should be marked as **important** (e.g. in a warning). What is best?",
    "optionen": [
     "`<b>`",
     "`<strong>`",
     "`<h3>`",
     "`<br>`"
    ],
    "erklaerung": "`<strong>` carries the meaning “important” – screen readers can take it into account. `<b>` only makes text bold, without meaning."
   },
   {
    "art": "Find the bug",
    "frage": "What is the problem with this structure?",
    "code": "<h1>Recipes</h1>\n<h2>Cakes</h2>\n<h5>Apple pie</h5>",
    "optionen": [
     "A `<p>` is missing",
     "The levels h3 and h4 are skipped",
     "`<h1>` must not be combined with `<h2>`",
     "Headings must be numbered"
    ],
    "erklaerung": "After `<h2>` should come `<h3>`. Choosing `<h5>` just for its smaller font breaks the structure. CSS controls the size."
   },
   {
    "frage": "Why shouldn’t you choose a heading based on how big it looks?",
    "muster": "Because the number in `<h1>`–`<h6>` describes the **structural level** (meaning) and not the look. Screen readers, search engines and tables of contents rely on this structure. I can change the size with CSS at any time without distorting the meaning."
   }
  ],
  "abschluss": {
   "gelernt": [
    "`<h1>`–`<h6>` describe structural levels, not sizes.",
    "Exactly one `<h1>` per page, don’t skip levels.",
    "The browser collapses whitespace; new paragraphs need `<p>`, line breaks `<br>`.",
    "`<strong>` = important, `<em>` = emphasised."
   ],
   "begriffe": [
    {
     "begriff": "Heading hierarchy",
     "erklaerung": "The structure from h1 (main topic) to h6."
    },
    {
     "begriff": "Whitespace collapsing",
     "erklaerung": "Several spaces/line breaks become one space."
    },
    {
     "begriff": "<br>",
     "erklaerung": "A line break inside a text."
    },
    {
     "begriff": "<strong>",
     "erklaerung": "Marks text as important (bold)."
    },
    {
     "begriff": "<em>",
     "erklaerung": "Marks text as emphasised (italic)."
    },
    {
     "begriff": "Semantics",
     "erklaerung": "The *meaning* of an element – independent of how it looks."
    }
   ],
   "wiederholen": [
    "Explaining why blank lines in the code don’t appear on the page.",
    "Building a structure with h1, h2, h3 without a template."
   ],
   "bonus": "Take a Wikipedia article of your choice and rebuild only its **structure** (the first two chapters with sub-chapters) as HTML headings. Check: do you have exactly one h1? Do you skip a level anywhere?",
   "vorschau": "In **lesson 4** you connect pages with each other: links with `<a>`, jump links within a page and images with `<img>` – including the question of why the `alt` text matters so much."
  }
 },
 "l04": {
  "en": true,
  "warum": "Links and images are what turn a web page into the “web”. Along the way you also learn about **paths** – a concept you’ll meet everywhere again: when linking CSS and JavaScript files, with images in a project and with API addresses.",
  "bezug": "You know attributes from lesson 2. Links and images are the elements where attributes matter most: without `href` a link is useless, without `src` an image shows nothing.",
  "erklaerung": [
   {
    "titel": "The link: <a href>",
    "text": "`<a>` stands for *anchor*. The attribute `href` (*hypertext reference*) gives the target. The content between the tags is the clickable text.\n\nLink texts should describe where they lead. “Click here” is bad – “Go to the flexbox guide” is good.",
    "code": "<a href=\"https://developer.mozilla.org\">MDN Web Docs</a>"
   },
   {
    "titel": "Absolute and relative paths",
    "text": "An **absolute** path is a complete address with protocol: `https://example.com/page.html`. It works from anywhere.\n\nA **relative** path describes the way **from the current file**:\n\n- `contact.html` – file in the same folder\n- `images/sun.png` – file in the subfolder “images”\n- `../index.html` – one folder level up\n\nYou use relative paths for files in your own project.",
    "analogie": "An absolute path is like a complete postal address (“1 Sample Street, 12345 Learnington”). A relative path is like directions from where you are standing (“two doors further on the left”).",
    "achtung": "Windows paths like `C:\\Users\\Pictures\\sun.png` don’t work on the web. The web always uses forward slashes `/`, and paths should be relative to the project folder."
   },
   {
    "titel": "Jump links and email links",
    "text": "With `href=\"#contact\"` you jump to the element with `id=\"contact\"` on the same page – this is where the unique id from lesson 2 pays off.\n\nWith `href=\"mailto:name@example.com\"` the email program opens.\n\n`target=\"_blank\"` opens the link in a new tab. Then you should also add `rel=\"noopener\"`: it stops the new page from getting access to your page – a small but important security measure."
   },
   {
    "titel": "Images: <img src alt>",
    "text": "`<img>` is an empty element with two required attributes:\n\n- `src` – the image source (path or address)\n- `alt` – the **alternative text**: describes what can be seen in the image\n\nThe alt text is shown when the image doesn’t load, and screen readers read it out. Purely decorative images get an empty `alt=\"\"` so that they are skipped.\n\nWith `width` and `height` you can give the size. That helps the browser reserve space in advance, so the page doesn’t “jump” while loading."
   }
  ],
  "andersErklaert": "A **link** is like a signpost: the sign has a text on it (“To the station”), and the sign points in a direction (`href`). A sign without a direction helps nobody.\n\nAn **image** is like a picture frame on the wall that refers to a photo (`src`). Below it there is a small label with a description (`alt`) – for everyone who can’t see the photo or for whom the photo is currently missing.",
  "beispiele": [
   {
    "titel": "All kinds of links",
    "code": "<nav>\n  <a href=\"#planets\">Go to the planets</a>\n  <a href=\"https://developer.mozilla.org/en-US/\" target=\"_blank\" rel=\"noopener\">MDN (new tab)</a>\n  <a href=\"mailto:learn@example.com\">Write an email</a>\n</nav>\n\n<h2 id=\"planets\">The planets</h2>\n<p>More information on the <a href=\"planets.html\">planets page</a>.</p>",
    "zeilen": {
     "2": "A **jump link**: `#planets` refers to the element with `id=\"planets\"` in line 7.",
     "3": "An **absolute** link in a new tab. `rel=\"noopener\"` is the security addition to `target=\"_blank\"`.",
     "4": "An **email link** with `mailto:`.",
     "7": "The **target** of the jump link from line 2.",
     "8": "A **relative** link to a file in the same folder. Links can sit in the middle of a text."
    },
    "variante": {
     "titel": "Variant: meaningless link texts",
     "code": "<nav>\n  <a href=\"#planets\">Here</a>\n  <a href=\"https://developer.mozilla.org/en-US/\" target=\"_blank\" rel=\"noopener\">Click</a>\n  <a href=\"mailto:learn@example.com\">Write an email</a>\n</nav>\n\n<h2 id=\"planets\">The planets</h2>\n<p>More information <a href=\"planets.html\">here</a>.</p>",
     "erklaerung": "This is **not** how to do it: “Here” and “Click” say nothing about the target. Someone going through all the links of a page with a screen reader only hears “here, click, here”. The original version is better."
    },
    "fehler": [
     {
      "titel": "Jump link without #",
      "code": "<a href=\"contact\">Contact</a>\n<section id=\"contact\">...</section>",
      "erklaerung": "Without `#` the browser looks for a **file** called “contact”. Jumping within the page needs `href=\"#contact\"`."
     },
     {
      "titel": "Protocol forgotten",
      "code": "<a href=\"www.example.com\">Example</a>",
      "erklaerung": "Without `https://` the address is read as a **relative** path – the browser then looks for a folder called “www.example.com” in your project."
     }
    ]
   },
   {
    "titel": "Images with alternative text",
    "code": "<img src=\"https://placehold.co/300x150?text=Sun\" alt=\"Yellow sun on a dark background\" width=\"300\" height=\"150\">\n\n<img src=\"images/does-not-exist.png\" alt=\"Diagram of the planets’ orbits\">\n\n<img src=\"https://placehold.co/40x40\" alt=\"\">",
    "zeilen": {
     "1": "An image with an absolute address, a descriptive alt text and size information. (Needs an internet connection.)",
     "3": "This image doesn’t exist – in the preview you see the **alt text** instead. That’s exactly what it is for.",
     "5": "A **decorative** image gets an empty `alt=\"\"`. Screen readers then skip it."
    }
   }
  ],
  "aufgabe": {
   "titel": "A list of links with an image",
   "text": "Build a small page “My learning resources” with an image, an external link, an email link and a jump link to a contact area at the end of the page.\n\nNote: for security reasons the app doesn’t open links in the preview – instead a message appears below the editor saying which link was clicked. So you can still check whether your link is right.",
   "anforderungen": [
    "An image with `src` **and** a meaningful `alt` text. As the image source you can use `https://placehold.co/400x200?text=Learning`.",
    "A link to `https://developer.mozilla.org` that opens in a new tab – with `rel=\"noopener\"`.",
    "An email link with `mailto:`.",
    "A link with `href=\"#kontakt\"` and further down an element with `id=\"kontakt\"` (German for “contact” – the check looks for exactly this id).",
    "All link texts describe their target (no “here” or “click”)."
   ],
   "erlaubt": [
    "`<a>` with `href`, `target`, `rel`",
    "`<img>` with `src`, `alt`, `width`, `height`",
    "`<h1>`, `<h2>`, `<p>`"
   ],
   "start": {
    "html": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>My learning resources</title>\n  </head>\n  <body>\n    <h1>My learning resources</h1>\n\n  </body>\n</html>"
   },
   "checks": [
    {
     "label": "An `<img>` with `src`"
    },
    {
     "label": "The image has a descriptive `alt` text",
     "tipp": "The alt text should describe what can be seen (at least one real word)."
    },
    {
     "label": "Link to MDN with `target=\"_blank\"`"
    },
    {
     "label": "The new-tab link has `rel=\"noopener\"`"
    },
    {
     "label": "An email link with `mailto:`"
    },
    {
     "label": "A link with `href=\"#kontakt\"`"
    },
    {
     "label": "An element with `id=\"kontakt\"`"
    },
    {
     "label": "No link text like “here” or “click”"
    }
   ],
   "hilfen": [
    "Go through the requirements one by one and think each time: which element do I need – and which **attributes** does it need to work?",
    "Links: `<a href=\"TARGET\">Text</a>`. New tab: additionally `target=\"_blank\" rel=\"noopener\"`. Email: the target starts with `mailto:`. Jump link: the target starts with `#`, and the target element carries the matching `id`. Image: `<img src=\"...\" alt=\"...\">`.",
    {
     "text": "Skeleton – fill in the `___`:",
     "code": "<img src=\"https://placehold.co/400x200?text=Learning\" alt=\"___\">\n\n<p><a href=\"https://developer.mozilla.org\" target=\"___\" rel=\"___\">___</a></p>\n<p><a href=\"___:learn@example.com\">___</a></p>\n<p><a href=\"___kontakt\">Go to the contact area</a></p>\n\n<h2 ___=\"kontakt\">Contact</h2>"
    },
    {
     "text": "A comparable example for a **club page**:",
     "code": "<img src=\"https://placehold.co/300x100?text=Club\" alt=\"Logo of the chess club\">\n<p><a href=\"https://lichess.org\" target=\"_blank\" rel=\"noopener\">Play chess online on Lichess</a></p>\n<p><a href=\"mailto:board@example.com\">Write to the club board</a></p>\n<p><a href=\"#training\">Go to the training times</a></p>\n<h2 id=\"training\">Training times</h2>",
     "erklaerung": "Every link has a clear target and a text that describes it. The jump link works because `#training` and `id=\"training\"` are spelled exactly the same."
    }
   ],
   "loesung": {
    "html": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>My learning resources</title>\n  </head>\n  <body>\n    <h1>My learning resources</h1>\n    <img src=\"https://placehold.co/400x200?text=Learning\" alt=\"Placeholder image with the word Learning\" width=\"400\" height=\"200\">\n\n    <p><a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener\">MDN Web Docs: reference for HTML and CSS</a></p>\n    <p><a href=\"mailto:learn@example.com\">Write an email to my learning partner</a></p>\n    <p><a href=\"#kontakt\">Jump to the contact area</a></p>\n\n    <h2 id=\"kontakt\">Contact</h2>\n    <p>Questions? Feel free to write to me.</p>\n  </body>\n</html>",
    "erklaerung": "The image has a source and a description. The external link opens in a new tab and is secured with `rel=\"noopener\"`. `mailto:` opens the email program. The jump link `#kontakt` finds the element with `id=\"kontakt\"`. All link texts say where they lead."
   }
  },
  "zusatzaufgabe": {
   "titel": "Paths on paper",
   "text": "Imagine this folder structure:\n\n- project/index.html\n- project/contact.html\n- project/images/logo.png\n- project/blog/article.html\n\nWrite down as HTML comments in the lab: (1) How do you link from `index.html` to `contact.html`? (2) How do you include the logo in `index.html`? (3) How do you link from `blog/article.html` back to `index.html`?",
   "start": {
    "html": "<!--\n1. index.html -> contact.html:\n2. Logo in index.html:\n3. blog/article.html -> index.html:\n-->"
   }
  },
  "quiz": [
   {
    "frage": "Which attribute decides **where** a link leads?",
    "optionen": [
     "`src`",
     "`href`",
     "`alt`",
     "`target`"
    ],
    "erklaerung": "`href` contains the link target. `src` is the source for images, `target` decides *where* the link opens (e.g. a new tab)."
   },
   {
    "art": "Prediction",
    "frage": "What does the browser show if this image can’t be loaded?",
    "code": "<img src=\"missing.png\" alt=\"Photo of the moon\">",
    "optionen": [
     "Nothing",
     "An error message as a pop-up",
     "The text “Photo of the moon”",
     "The file name “missing.png”"
    ],
    "erklaerung": "If the image doesn’t load, the **alt text** appears. Screen readers use it too. That’s why it should describe what can be seen in the image."
   },
   {
    "art": "Find the bug",
    "frage": "The link should jump to the “Prices” section but doesn’t. Why?",
    "code": "<a href=\"prices\">Go to the prices</a>\n...\n<h2 id=\"prices\">Prices</h2>",
    "optionen": [
     "`<h2>` must not have an id",
     "The `#` is missing in the href",
     "`target=\"_blank\"` is missing",
     "ids must not contain special characters"
    ],
    "erklaerung": "A jump link within the page needs `href=\"#prices\"`. Without `#` the browser looks for a file or folder called “prices”."
   },
   {
    "frage": "What is the difference between an **absolute** and a **relative** path? When do you use which?",
    "muster": "An absolute path is a complete address including the protocol, e.g. `https://example.com/image.png`. It works from anywhere and is used for **external** pages. A relative path describes the way from the current file, e.g. `images/logo.png` or `../index.html`. It is used for files **in your own project** and still works when the project moves to another server."
   },
   {
    "art": "Practice",
    "frage": "Write a link with the text “Wikipedia” that opens `https://en.wikipedia.org` in a **new tab** – safely.",
    "erklaerung": "`target=\"_blank\"` opens a new tab, `rel=\"noopener\"` prevents the opened page from accessing your page.",
    "tipp": "You need three attributes: href, target and rel.",
    "muster": "<a href=\"https://en.wikipedia.org\" target=\"_blank\" rel=\"noopener\">Wikipedia</a>"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`<a href>` links to pages, jump targets (`#id`) and email addresses (`mailto:`).",
    "Absolute paths for external targets, relative paths for files in your own project.",
    "`target=\"_blank\"` always with `rel=\"noopener\"`.",
    "`<img>` needs `src` and a descriptive `alt` text."
   ],
   "begriffe": [
    {
     "begriff": "href",
     "erklaerung": "The link target of an `<a>` element."
    },
    {
     "begriff": "Absolute path",
     "erklaerung": "A complete address with protocol, e.g. `https://...`."
    },
    {
     "begriff": "Relative path",
     "erklaerung": "The way from the current file, e.g. `images/logo.png`."
    },
    {
     "begriff": "Jump link",
     "erklaerung": "A link to `#id` within the same page."
    },
    {
     "begriff": "alt text",
     "erklaerung": "A description of an image for screen readers and loading errors."
    },
    {
     "begriff": "rel=\"noopener\"",
     "erklaerung": "A security setting for links in new tabs."
    }
   ],
   "wiederholen": [
    "Reading relative paths with `../` confidently.",
    "Explaining what the alt text is for."
   ],
   "bonus": "Create an “image gallery” with three images from `https://placehold.co` in different sizes (e.g. `200x200`, `300x150`). Each image should also be a link: put the `<img>` inside an `<a>`. Which alt text does an image need when it serves as a link? (Tip: it should describe the link target.)",
   "vorschau": "In **lesson 5** you organise content: bullet lists with `<ul>` and `<ol>` and data in tables with `<table>` – and you learn when a table makes sense and when it doesn’t."
  }
 },
 "l05": {
  "en": true,
  "warum": "Navigation menus, task lists, price overviews, reports: lists and tables are in almost every application. Your task list in phase 3, for example, is a `<ul>` that JavaScript fills.",
  "bezug": "Lists and tables are **nested** elements: `<li>` sits in `<ul>`, `<td>` in `<tr>` in `<table>`. You have already used nesting: `<head>` and `<body>` sit in `<html>`. Here it becomes a fixed rule.",
  "erklaerung": [
   {
    "titel": "Unordered and ordered lists",
    "text": "- `<ul>` (*unordered list*) – order doesn’t matter, e.g. ingredients. Default: bullets.\n- `<ol>` (*ordered list*) – order matters, e.g. work steps. Default: numbers.\n- `<li>` (*list item*) – one entry. Always sits **directly** in `<ul>` or `<ol>`.\n\nLists can be nested: an `<li>` can contain another `<ul>`.",
    "code": "<ol>\n  <li>Write the skeleton</li>\n  <li>Add content</li>\n  <li>Test in the browser</li>\n</ol>",
    "analogie": "`<ul>` is a shopping list – it doesn’t matter whether you get milk or bread first. `<ol>` is a recipe – the order of the steps counts.",
    "achtung": "Nothing else may sit between `<ul>` and `<li>`. `<ul><p>Text</p></ul>` is wrong – text always belongs in an `<li>`."
   },
   {
    "titel": "Tables: rows and cells",
    "text": "A table consists of **rows** (`<tr>`, *table row*) that contain **cells**:\n\n- `<th>` (*table header*) – header cell, describes a column. Default: bold and centred.\n- `<td>` (*table data*) – normal data cell.\n\nFor better structure you split the table into `<thead>` (header area) and `<tbody>` (data area). `<caption>` gives the table a heading.",
    "analogie": "Like a table in Excel: every `<tr>` is a row, every `<td>` a box in that row. The columns follow automatically from the number of cells per row."
   },
   {
    "titel": "When a table, when not?",
    "text": "Tables are for **tabular data**: information that makes sense to compare in rows and columns (planet / diameter / moons).\n\nTables are **not** for arranging areas of a page (menu on the left, content on the right). That was common 20 years ago – today you use CSS with flexbox or grid for that (lessons 17 and 18)."
   }
  ],
  "andersErklaert": "Think of a **folder structure on your computer**:\n\n- A `<ul>` is a folder in which only files called `<li>` may be stored.\n- A `<table>` is a folder with subfolders `<tr>` (rows). Each row folder contains the cells `<td>`.\n\nYou can’t put a file directly into the table folder without first putting it into a row folder. In the same way, every cell has to sit in a row.",
  "beispiele": [
   {
    "titel": "A nested list",
    "code": "<h2>My learning plan</h2>\n<ol>\n  <li>HTML\n    <ul>\n      <li>Skeleton</li>\n      <li>Links and images</li>\n    </ul>\n  </li>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ol>",
    "zeilen": {
     "2": "An **ordered** list: the order of the topics matters.",
     "3": "This `<li>` is **not** closed yet – it contains a sub-list.",
     "4": "An **unordered** sub-list inside the first list item.",
     "8": "Only now is the first `<li>` closed – after the sub-list."
    },
    "variante": {
     "titel": "Variant: nested wrongly",
     "code": "<h2>My learning plan</h2>\n<ol>\n  <li>HTML</li>\n  <ul>\n    <li>Skeleton</li>\n    <li>Links and images</li>\n  </ul>\n  <li>CSS</li>\n  <li>JavaScript</li>\n</ol>",
     "erklaerung": "Here the `<ul>` sits **directly** in the `<ol>` – between two `<li>`. That is invalid: only `<li>` may sit directly in a list. The sub-list belongs **inside** the `<li>`."
    }
   },
   {
    "titel": "A table with header and data",
    "code": "<table>\n  <caption>The inner planets</caption>\n  <thead>\n    <tr>\n      <th>Planet</th>\n      <th>Diameter</th>\n      <th>Moons</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Earth</td>\n      <td>12,742 km</td>\n      <td>1</td>\n    </tr>\n    <tr>\n      <td>Mars</td>\n      <td>6,779 km</td>\n      <td>2</td>\n    </tr>\n  </tbody>\n</table>",
    "zeilen": {
     "2": "`<caption>` is the heading of the table and comes directly after `<table>`.",
     "3": "`<thead>` groups the header row(s).",
     "5": "`<th>` – a **header cell**. It describes what is in this column.",
     "10": "`<tbody>` groups the data rows.",
     "11": "A new **row** begins.",
     "12": "`<td>` – a **data cell**. Every row here has three cells, matching three columns."
    },
    "fehler": [
     {
      "titel": "Cell without a row",
      "code": "<table>\n  <td>Earth</td>\n  <td>Mars</td>\n</table>",
      "erklaerung": "Cells must sit in a `<tr>`. The browser secretly adds the row, but with several rows the table gets mixed up at the latest."
     },
     {
      "titel": "Different numbers of cells",
      "code": "<tr><th>Planet</th><th>Moons</th></tr>\n<tr><td>Earth</td><td>1</td><td>blue</td></tr>",
      "erklaerung": "The second row has three cells, the header row only two. The third column has no heading – the table becomes lopsided."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Learning goals and a planet table",
   "text": "Create a page with two lists and a table.",
   "anforderungen": [
    "An unordered list with at least **three** things you want to build with programming.",
    "An ordered list with at least **three** steps for building a web page.",
    "A table with a `<caption>`, a `<thead>` with at least three header cells `<th>` (e.g. planet, diameter, moons) and a `<tbody>` with at least **three** data rows.",
    "Every data row has as many cells as the header row."
   ],
   "erlaubt": [
    "`<ul>`, `<ol>`, `<li>`",
    "`<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`",
    "`<h1>`, `<h2>`, `<p>`"
   ],
   "start": {
    "html": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Lists and tables</title>\n  </head>\n  <body>\n    <h1>My overview</h1>\n\n  </body>\n</html>"
   },
   "checks": [
    {
     "label": "A `<ul>` with at least three `<li>`"
    },
    {
     "label": "An `<ol>` with at least three `<li>`"
    },
    {
     "label": "The table has a `<caption>`"
    },
    {
     "label": "The `<thead>` contains at least three `<th>`"
    },
    {
     "label": "The `<tbody>` contains at least three rows `<tr>`"
    },
    {
     "label": "At least nine data cells `<td>`",
     "tipp": "Three rows times three columns = nine cells."
    },
    {
     "label": "Only `<li>` sit directly in `<ul>`/`<ol>`"
    }
   ],
   "hilfen": [
    "For the lists: does the order matter? That decides which list you use. For the table: draw it on paper first – how many rows and columns does it have?",
    "Lists: `<ul>` or `<ol>`, with one `<li>` per entry inside. Table: `<table>` → `<caption>` → `<thead>` with one `<tr>` full of `<th>` → `<tbody>` with several `<tr>`, each full of `<td>`.",
    {
     "text": "Skeleton of the table – fill in the `___`:",
     "code": "<table>\n  <___>Planets compared</___>\n  <thead>\n    <tr>\n      <___>Planet</___>\n      <th>___</th>\n      <th>___</th>\n    </tr>\n  </thead>\n  <___>\n    <tr>\n      <td>Earth</td>\n      <td>___</td>\n      <td>___</td>\n    </tr>\n    <!-- two more <tr> ... -->\n  </___>\n</table>"
    },
    {
     "text": "A comparable example – a **timetable**:",
     "code": "<ul>\n  <li>Sport</li>\n  <li>Music</li>\n  <li>Art</li>\n</ul>\n<table>\n  <caption>Weekly plan</caption>\n  <thead>\n    <tr><th>Day</th><th>Subject</th><th>Room</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Monday</td><td>Maths</td><td>101</td></tr>\n    <tr><td>Tuesday</td><td>English</td><td>204</td></tr>\n  </tbody>\n</table>",
     "erklaerung": "Every row has as many cells as the header row (3). That keeps the columns neatly aligned. Short rows may also sit on one line of code."
    }
   ],
   "loesung": {
    "html": "<!doctype html>\n<html lang=\"en\">\n  <head>\n    <meta charset=\"utf-8\">\n    <title>Lists and tables</title>\n  </head>\n  <body>\n    <h1>My overview</h1>\n\n    <h2>What I want to build</h2>\n    <ul>\n      <li>My own portfolio page</li>\n      <li>A task list</li>\n      <li>A small browser game</li>\n    </ul>\n\n    <h2>How I build a web page</h2>\n    <ol>\n      <li>Write the skeleton</li>\n      <li>Structure the content with HTML</li>\n      <li>Design it with CSS</li>\n    </ol>\n\n    <table>\n      <caption>The inner planets</caption>\n      <thead>\n        <tr>\n          <th>Planet</th>\n          <th>Diameter</th>\n          <th>Moons</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr><td>Mercury</td><td>4,879 km</td><td>0</td></tr>\n        <tr><td>Earth</td><td>12,742 km</td><td>1</td></tr>\n        <tr><td>Mars</td><td>6,779 km</td><td>2</td></tr>\n      </tbody>\n    </table>\n  </body>\n</html>",
    "erklaerung": "The goals are unordered (order doesn’t matter), the steps ordered (order matters). The table is cleanly split into heading, header area and data area, and every row has three cells."
   }
  },
  "zusatzaufgabe": {
   "titel": "Repairing a list",
   "text": "In the starter code a list is built wrongly. Find the two mistakes with the help of the messages below the editor and repair them.",
   "start": {
    "html": "<ul>\n  <li>Milk</li>\n  Bread\n  <li>Cheese\n</ul>"
   }
  },
  "quiz": [
   {
    "frage": "You are writing instructions with five work steps. Which list fits?",
    "optionen": [
     "`<ul>`",
     "`<ol>`",
     "`<table>`",
     "`<li>` without a list"
    ],
    "erklaerung": "With work steps the order counts – so `<ol>` (ordered, numbered list)."
   },
   {
    "frage": "What does a `<tr>` describe?",
    "optionen": [
     "A column",
     "A row",
     "A cell",
     "The table heading"
    ],
    "erklaerung": "`<tr>` = *table row*. Columns don’t exist as their own element in HTML – they follow from the cells per row."
   },
   {
    "art": "Find the bug",
    "frage": "What is wrong here?",
    "code": "<ul>\n  <p>Shopping:</p>\n  <li>Apples</li>\n  <li>Pears</li>\n</ul>",
    "optionen": [
     "`<ul>` needs numbering",
     "A `<p>` must not sit directly in a `<ul>`",
     "`<li>` must be called `<td>`",
     "Nothing"
    ],
    "erklaerung": "Only `<li>` may sit directly in a list. The heading “Shopping:” belongs **before** the list."
   },
   {
    "frage": "Whole page layouts (menu on the left, content on the right) used to be built with tables. Why don’t we do that any more?",
    "muster": "Tables have a **meaning**: they stand for tabular data. If a table is only used for layout, screen readers read the page out like a data table, which is confusing. Table layouts are also hard to adapt to small screens. Today there is CSS with flexbox and grid for layouts."
   },
   {
    "art": "Practice",
    "frage": "Write an unordered list with the entries “HTML” and “CSS”.",
    "erklaerung": "Every entry is its own `<li>`, both sit directly in the `<ul>`.",
    "tipp": "The list starts with `<ul>`, every entry goes in `<li>...</li>`."
   }
  ],
  "abschluss": {
   "gelernt": [
    "`<ul>` for lists without order, `<ol>` for steps.",
    "Only `<li>` sit directly in lists; sub-lists go inside an `<li>`.",
    "Tables: `<table>` → `<tr>` → `<th>`/`<td>`, structured into `<thead>`/`<tbody>`.",
    "Tables only for tabular data, not for layouts."
   ],
   "begriffe": [
    {
     "begriff": "<ul>",
     "erklaerung": "Unordered list (bullets)."
    },
    {
     "begriff": "<ol>",
     "erklaerung": "Ordered list (numbers)."
    },
    {
     "begriff": "<li>",
     "erklaerung": "List item."
    },
    {
     "begriff": "<tr>",
     "erklaerung": "Table row."
    },
    {
     "begriff": "<th> / <td>",
     "erklaerung": "Header cell / data cell."
    },
    {
     "begriff": "<thead> / <tbody>",
     "erklaerung": "Header and data area of a table."
    }
   ],
   "wiederholen": [
    "Building a nested list correctly.",
    "Writing a table with thead and tbody without a template."
   ],
   "bonus": "Find out what the attributes `colspan` and `rowspan` do on `<td>`, and build a table in which one cell spans two columns (e.g. a timetable with a double lesson).",
   "vorschau": "**Lesson 6** is about containers: `<div>` and `<span>`, nesting and indentation – the technique you’ll later use to build a whole solar system out of boxes."
  }
 }
});
