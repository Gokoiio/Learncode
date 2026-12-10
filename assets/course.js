(function(){
"use strict";
/* ============ CSS Course engine ============ */
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function norm(s){return String(s||"").toLowerCase().replace(/\s+/g," ").trim();}
function cssHas(css,decl){return norm(css).indexOf(norm(decl))>=0;}
function cs(doc,win,sel,prop){var el=doc.querySelector(sel);if(!el)return "";try{return win.getComputedStyle(el)[prop]||"";}catch(e){return "";}}
function txt(doc,sel){var el=doc.querySelector(sel);return el?el.textContent.trim():"";}

var LESSONS=[
{
id:"l1",num:1,title:"Introduction to CSS & selectors",sub:"What CSS is, the three ways to add it, rule anatomy, and your first selectors.",mins:12,breakdown:"Read 5 min · Practice 5 min · Quiz 2 min",
objectives:["Explain what CSS does and how it differs from HTML","Add CSS with inline styles, a &lt;style&gt; block, and an external stylesheet","Read a rule: selector, property, value and semicolon","Target elements with element, class, id and universal selectors"],
sections:[
{h:"HTML is the skeleton — CSS is the style",
 b:`<p>HTML gives a page <strong>structure and meaning</strong>: this is a heading, that is a paragraph, this is a button. CSS (Cascading Style Sheets) answers a different question: <strong>how should it look?</strong> Its colours, spacing, fonts, layout — everything visual lives in CSS.</p><p>Think of it like a building: HTML is the frame of beams and rooms, CSS is the paint, flooring, lighting and furniture arrangement. You can repaint a room (change CSS) without moving a single wall (the HTML stays identical).</p><p>CSS is a <strong>declarative</strong> language. You don't write step-by-step instructions; you <em>declare</em> rules — "paragraphs should be blue-grey", "headings should be large" — and the browser applies them on top of your HTML.</p>`,
 visual:`<div style="display:flex;gap:12px;flex-wrap:wrap"><div style="flex:1;min-width:150px;background:#fff;color:#111827;border-radius:10px;padding:14px"><div style="font-weight:700;font-size:17px;margin-bottom:4px">Plain HTML</div><div style="font-size:13px;color:#374151">Same heading, same words — browser defaults only. Structure without style.</div></div><div style="flex:1;min-width:150px;background:linear-gradient(135deg,#4f7cff,#9a6bff);color:#fff;border-radius:10px;padding:14px"><div style="font-weight:700;font-size:17px;margin-bottom:4px">With CSS</div><div style="font-size:13px">Gradient, rounded corners, chosen fonts and spacing. Identical HTML underneath.</div></div></div>`},
{h:"Three ways to add CSS — and when to use each",
 b:`<p>There are exactly three places CSS can live:</p><ul><li><strong>Inline</strong> — a <code>style="…"</code> attribute on one element. Quick for a one-off tweak, painful at scale: the rules are buried inside your HTML and can't be reused.</li><li><strong>Internal</strong> — a <code>&lt;style&gt;</code> block in the <code>&lt;head&gt;</code>. Good for small demos (all the exercises in this course work this way) and single pages.</li><li><strong>External</strong> — a separate <code>.css</code> file linked from the head. This is how real sites work: one file styles every page, browsers can cache it, and designers can edit presentation without touching content.</li></ul><p>Professional projects almost always use external stylesheets. In this course you'll write internal-style CSS (it previews instantly), but keep the external pattern in mind for your own sites.</p>`,
 code:`<!-- 1. Inline: styles one element only -->
<h1 style="color: navy; text-align: center;">Title</h1>

<!-- 2. Internal: a style block in the head -->
<head>
  <style>
    h1 { color: navy; }
  </style>
</head>

<!-- 3. External: the professional default -->
<head>
  <link rel="stylesheet" href="styles.css">
</head>
<!-- styles.css -->
h1 { color: navy; }`},
{h:"Anatomy of a CSS rule",
 b:`<p>Every line of CSS follows one pattern. Learn to read it fluently and everything else in this course becomes easier:</p><ul><li><strong>Selector</strong> — <em>which</em> elements the rule applies to.</li><li><strong>Declaration block</strong> — the curly braces <code>{ … }</code> holding the styling.</li><li><strong>Property</strong> — <em>what</em> you are changing (color, font-size, margin…).</li><li><strong>Value</strong> — <em>how</em> you change it (blue, 28px, 1.5rem).</li><li><strong>Semicolon</strong> — ends each declaration. The last one before <code>}</code> is technically optional, but always write it: forgetting one merges two declarations into an invalid mess.</li></ul><p>Comments use <code>/* … */</code> and are ignored by the browser — perfect for leaving notes like <code>/* header styles */</code>.</p>`,
 code:`p {
  color: steelblue;      /* property: value; */
  font-size: 18px;
  line-height: 1.5;
}  /* ← the selector is "p": every paragraph gets these styles */`},
{h:"Your first selectors",
 b:`<p>A selector is how you point CSS at specific HTML. Five you'll use constantly:</p><ul><li><code>p</code> — <strong>element selector</strong>: every <code>&lt;p&gt;</code> on the page.</li><li><code>.card</code> — <strong>class selector</strong>: every element with <code>class="card"</code>. Classes are reusable labels; use them as your main styling tool.</li><li><code>#banner</code> — <strong>ID selector</strong>: the one element with <code>id="banner"</code>. IDs are unique per page and very specific (more on that in the quiz).</li><li><code>*</code> — <strong>universal selector</strong>: absolutely everything. Handy for a global reset like <code>* { box-sizing: border-box; }</code> (Lesson 4).</li><li><code>h1, h2, .lead</code> — <strong>group selector</strong>: one rule, several targets.</li></ul><p>Selectors can also describe <em>relationships</em>: <code>.card p</code> means "a paragraph <em>inside</em> a .card", and <code>ul > li</code> means "an li that is a <em>direct child</em> of a ul". You'll practise descendant selectors later — for now, element, class and ID will carry you far.</p>`,
 code:`.card { background: white; }        /* every element with class="card" */
#banner { border-bottom: 3px solid gold; }  /* the single element id="banner" */
h1, h2 { font-family: Georgia, serif; }     /* both heading levels */
article p { color: #333; }          /* paragraphs inside an article only */
* { margin: 0; }                    /* everything (use sparingly!) */`,
 tip:"Start with classes. In professional CSS, <strong>class selectors</strong> are the workhorse: they are reusable, flexible, and easy to read. Reach for element selectors to set sensible defaults for a whole site, and treat IDs mostly as JavaScript hooks."}
],
exercises:[
{id:"l1e1",title:"Style every paragraph",mins:4,xp:30,
 prompt:`Using an <strong>element selector</strong>, make <em>every</em> paragraph blue and enlarge the main heading to <code>28px</code>. One <code>p</code> rule should style both paragraphs at once.`,
 html:`<h1>My favourite places</h1>\n<p>Mountains in autumn are unbeatable.</p>\n<p>The coast in spring runs it close.</p>`,
 starter:`/* Make all paragraphs blue */\np {\n  \n}\n\n/* Make the heading 28px */\nh1 {\n  \n}`,
 solution:`p {\n  color: blue;\n}\n\nh1 {\n  font-size: 28px;\n}`,
 hints:["An element selector is just the tag name: <code>p</code> targets every paragraph.","A declaration is <code>property: value;</code> — for example <code>color: blue;</code>.","Font size takes a unit: <code>font-size: 28px;</code>"],
 checks:[
  {label:"Every paragraph is blue",fix:"Add a <code>p { color: blue; }</code> rule. Remember the colon, the value, and the semicolon.",test:function(css,doc,win){return cs(doc,win,"p","color")==="rgb(0, 0, 255)";}},
  {label:"The heading is 28px",fix:"Add <code>h1 { font-size: 28px; }</code>. The unit <code>px</code> is part of the value.",test:function(css,doc,win){return cs(doc,win,"h1","fontSize")==="28px";}}
 ]},
{id:"l1e2",title:"Class and ID selectors",mins:4,xp:40,
 prompt:`The heading has <code>id="main-title"</code> and the highlighted words use <code>class="highlight"</code>. Make the title <strong>purple</strong> and give highlighted text a <strong>yellow background</strong>. Hint: one starts with <code>#</code>, the other with <code>.</code>`,
 html:`<h1 id="main-title">Welcome to the blog</h1>\n<p>This post has one <span class="highlight">very important</span> sentence and some <span class="highlight">highlighted words</span>.</p>`,
 starter:`/* Title purple — use its ID */\n#main-title {\n  \n}\n\n/* Highlighted words need a yellow background */\n.highlight {\n  \n}`,
 solution:`#main-title {\n  color: purple;\n}\n\n.highlight {\n  background-color: yellow;\n}`,
 hints:["ID selector: <code>#main-title { … }</code> — the <code>#</code> means “the element whose id is main-title”.","Class selector: <code>.highlight { … }</code> — the <code>.</code> means “every element with class highlight”.","For backgrounds the property is <code>background-color</code>."],
 checks:[
  {label:"Title is purple (ID selector applied)",fix:"Write <code>#main-title { color: purple; }</code>. Check you used <code>#</code>, not <code>.</code> — IDs use <code>#</code>.",test:function(css,doc,win){return cs(doc,win,"h1","color")==="rgb(128, 0, 128)";}},
  {label:"Highlighted text has a yellow background",fix:"Write <code>.highlight { background-color: yellow; }</code>. Both spans share the class, so one rule does both.",test:function(css,doc,win){return cs(doc,win,".highlight","backgroundColor")==="rgb(255, 255, 0)";}}
 ]}
],
quiz:[
{q:"Which element links an external stylesheet called <code>styles.css</code>?",opts:["<code>&lt;script src=\"styles.css\"&gt;</code>","<code>&lt;link rel=\"stylesheet\" href=\"styles.css\"&gt;</code>","<code>&lt;css href=\"styles.css\"&gt;</code>","<code>&lt;style src=\"styles.css\"&gt;</code>"],a:1,why:"External CSS is loaded with <code>&lt;link rel=\"stylesheet\" href=\"…\"&gt;</code> inside the <code>&lt;head&gt;</code>. The browser then applies every rule in that file to the page.",wrong:"Think about which tag is for <em>linking resources</em> in the head. <code>&lt;script&gt;</code> loads JavaScript, and there is no <code>&lt;css&gt;</code> tag. The stylesheet link goes in the <code>&lt;head&gt;</code>."},
{q:"What does the selector <code>.card</code> match?",opts:["An element with <code>id=\"card\"</code>","Every <code>&lt;card&gt;</code> element","Every element with <code>class=\"card\"</code>","Only the first card on the page"],a:2,why:"A dot selector targets a <strong>class</strong>. <code>.card</code> matches <em>every</em> element whose class list includes “card” — unlike an ID, a class can be reused many times.",wrong:"The <code>.</code> prefix means <strong>class</strong>, not ID (that is <code>#</code>) and not a tag name. And a class is not limited to one element — it can label many."},
{q:"Which line is a correctly written declaration?",opts:["<code>color blue;</code>","<code>color = blue;</code>","<code>color: blue;</code>","<code>color: blue</code> inside <code>p { }</code> without a value"],a:2,why:"A declaration is always <strong>property: value;</strong> — note the colon between property and value and the semicolon at the end. Inside a rule like <code>p { color: blue; }</code> it styles every paragraph.",wrong:"CSS declarations always use a <strong>colon</strong> between property and value — never <code>=</code>, and never a space alone. The full pattern is <code>property: value;</code> wrapped in a selector's curly braces."}
]
},
{
id:"l2",num:2,title:"Colors, backgrounds & typography",sub:"Paint with color systems and gradients, then set beautiful, readable type.",mins:13,breakdown:"Read 6 min · Practice 5 min · Quiz 2 min",
objectives:["Use named colors, hex, rgb()/rgba() and hsl() confidently","Style backgrounds: color, gradients, images and sizing","Choose font stacks, sizes and weights that stay readable","Control alignment, spacing and letterforms with text properties"],
sections:[
{h:"Four ways to name a color",
 b:`<p>CSS accepts colors in several notations — they all produce the same pixels, so pick by convenience:</p><ul><li><strong>Named</strong> — <code>steelblue</code>, <code>tomato</code>, <code>rebeccapurple</code>. Fine for quick tests; there are only ~140 names.</li><li><strong>Hex</strong> — <code>#1e90ff</code>. Six digits: two each for red, green, blue, each pair running 00–ff. <code>#ffffff</code> is white, <code>#000</code> is black (short hex doubles each digit).</li><li><strong><code>rgb()</code> / <code>rgba()</code></strong> — <code>rgb(30, 144, 255)</code>. Intuitive mixing; the <code>a</code> adds <em>alpha</em> (transparency): <code>rgba(0,0,0,0.5)</code> is half-transparent black.</li><li><strong><code>hsl()</code></strong> — hue (0–360° colour wheel), saturation %, lightness %. Easy to lighten/darken a colour family: keep hue+saturation, nudge lightness.</li></ul><p>Professional sites define a small palette as CSS variables (Lesson 8's project uses them) so colours stay consistent and changeable in one place.</p>`,
 code:`color: #2563eb;                  /* hex blue */
background: rgb(37, 99, 235);    /* the same blue */
border-color: hsl(217, 91%, 60%);/* the same blue, HSL */
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); /* soft semi-transparent shadow */`},
{h:"Backgrounds: color, gradients and images",
 b:`<p><code>background-color</code> paints a flat colour. For richer surfaces:</p><ul><li><strong>Gradients</strong> — <code>background: linear-gradient(135deg, #4f7cff, #9a6bff)</code> blends colours smoothly. The angle steers the direction; add colour stops like <code>#4f7cff 0%, #9a6bff 100%</code> for control.</li><li><strong>Images</strong> — <code>background-image: url("hero.jpg")</code>. Pair with <code>background-size: cover</code> (fill the area, cropping as needed) or <code>contain</code> (fit entirely), <code>background-position: center</code>, and <code>background-repeat: no-repeat</code>.</li><li><strong>Shorthand</strong> — <code>background: #111 url("hero.jpg") center / cover no-repeat;</code> packs it all together. Readable only once you know the parts — write longhand while learning.</li></ul><p>Always keep text readable: put light text on dark/gradient backgrounds, and consider a dark overlay (a semi-transparent gradient layered over the image) behind headline text.</p>`,
 code:`.hero {
  background: linear-gradient(135deg, #4f7cff, #9a6bff);
  color: white;
}

.photo-hero {
  background-image: linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url("hero.jpg");
  background-size: cover;
  background-position: center;
  color: white;   /* readable thanks to the dark overlay */
}`,
 visual:`<div style="display:flex;gap:12px;flex-wrap:wrap"><div style="flex:1;min-width:140px;border-radius:10px;padding:16px;color:#fff;background:linear-gradient(135deg,#4f7cff,#9a6bff)"><b>Gradient</b><div style="font-size:12px;margin-top:4px">linear-gradient(135deg, …)</div></div><div style="flex:1;min-width:140px;border-radius:10px;padding:16px;color:#fff;background:#0f172a"><b>Flat color</b><div style="font-size:12px;margin-top:4px">background-color: #0f172a</div></div></div>`},
{h:"Typography: fonts, size and weight",
 b:`<p>Type carries most of a page's readability. The core properties:</p><ul><li><code>font-family</code> — a <em>stack</em> of fallbacks: <code>Georgia, "Times New Roman", serif</code>. The browser uses the first available. End every stack with a generic family (<code>serif</code>, <code>sans-serif</code>, <code>monospace</code>) as a safety net. Web fonts (e.g. Google Fonts) load custom typefaces via a <code>&lt;link&gt;</code> — try one in the project.</li><li><code>font-size</code> — <code>px</code> is fixed; <code>rem</code> scales with the root font size and is the responsive-friendly default (Lesson 7). Body text at 16–18px is comfortable; headings step up boldly.</li><li><code>font-weight</code> — <code>400</code> normal, <code>700</code> bold (also <code>normal</code>/<code>bold</code>). Only weights your font actually ships will render crisply.</li><li><code>font-style: italic</code> — slanted text; use for emphasis, quotes and captions.</li></ul><p>A reliable pattern: one expressive font for headings, one clean sans for body text, and a generous size/weight contrast between them.</p>`,
 code:`body {
  font-family: "Inter", system-ui, sans-serif;
  font-size: 17px;
  font-weight: 400;
}
h1 {
  font-family: Georgia, serif;
  font-size: 42px;
  font-weight: 700;
}`},
{h:"Text properties: alignment and spacing",
 b:`<p>These small properties have an outsized effect on polish:</p><ul><li><code>text-align</code> — <code>left</code>, <code>center</code>, <code>right</code>. Left-aligned body text is easiest to read in most languages.</li><li><code>line-height</code> — vertical breathing room, ideally 1.4–1.7 for paragraphs. A bare number (<code>1.6</code>) multiplies the font size and inherits better than pixels.</li><li><code>letter-spacing</code> — space between letters. Slight increases look elegant on headings and uppercase labels.</li><li><code>text-transform</code> — <code>uppercase</code>, <code>lowercase</code>, <code>capitalize</code>: visual casing without retyping content.</li><li><code>text-decoration</code> — <code>underline</code>, <code>none</code> (the classic link reset), <code>line-through</code>.</li></ul><p>Notice the pattern: <code>font-family</code>, <code>text-align</code> and friends are <em>inherited</em> — set them on a parent like <code>body</code> and descendants pick them up. That is the “cascade” at work.</p>`,
 code:`.lead {
  text-align: center;
  line-height: 1.6;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
a { text-decoration: none; }  /* remove the default underline */`,
 tip:"<strong>Readable beats fancy.</strong> If a paragraph needs squinting — low contrast, tight line-height, all-caps body text — no decoration will save it. Nail contrast and line-height first, then add character with display fonts and colours."}
],
exercises:[
{id:"l2e1",title:"Build a gradient hero",mins:4,xp:40,
 prompt:`Turn the header into a hero banner: give it a <strong>blue-to-purple <code>linear-gradient</code></strong> background and make its text <strong>white</strong>.`,
 html:`<header class="hero">\n  <h1>Learn Code</h1>\n  <p>Short lessons, real projects, right in your browser.</p>\n</header>`,
 starter:`.hero {\n  /* gradient background here */\n  \n  /* white text here */\n  \n  padding: 28px;\n}`,
 solution:`.hero {\n  background: linear-gradient(135deg, #4f7cff, #9a6bff);\n  color: white;\n  padding: 28px;\n}`,
 hints:["Gradient syntax: <code>background: linear-gradient(135deg, #4f7cff, #9a6bff);</code>","White text: <code>color: white;</code> — it also styles the heading inside via inheritance."],
 checks:[
  {label:"A linear gradient background is applied",fix:"Use <code>background: linear-gradient(135deg, #4f7cff, #9a6bff);</code> on <code>.hero</code>.",test:function(css,doc,win){return cs(doc,win,".hero","backgroundImage").indexOf("linear-gradient")>=0;}},
  {label:"Hero text is white",fix:"Add <code>color: white;</code> inside <code>.hero</code>. Children inherit the colour.",test:function(css,doc,win){return cs(doc,win,".hero","color")==="rgb(255, 255, 255)";}}
 ]},
{id:"l2e2",title:"Set poster typography",mins:5,xp:50,
 prompt:`Style the poster title: <strong>centered</strong>, <strong>uppercase</strong>, <code>40px</code>, <strong>bold</strong> (weight <code>700</code>), with <code>3px</code> letter-spacing. Give the paragraph a comfortable <code>line-height</code> of <code>1.6</code>.`,
 html:`<h1 class="poster-title">Spring Sale</h1>\n<p>Up to half price on selected courses during April. Terms apply to bundles.</p>`,
 starter:`.poster-title {\n  \n}\n\np {\n  \n}`,
 solution:`.poster-title {\n  text-align: center;\n  text-transform: uppercase;\n  font-size: 40px;\n  font-weight: 700;\n  letter-spacing: 3px;\n}\n\np {\n  line-height: 1.6;\n}`,
 hints:["Alignment: <code>text-align: center;</code>","Casing: <code>text-transform: uppercase;</code>","Bold numeric weight: <code>font-weight: 700;</code>","Letter spacing takes a length: <code>letter-spacing: 3px;</code>"],
 checks:[
  {label:"Title is centered",fix:"Add <code>text-align: center;</code> to <code>.poster-title</code>.",test:function(css,doc,win){return cs(doc,win,".poster-title","textAlign")==="center";}},
  {label:"Title is uppercase",fix:"Add <code>text-transform: uppercase;</code>.",test:function(css,doc,win){return cs(doc,win,".poster-title","textTransform")==="uppercase";}},
  {label:"Title is 40px and bold (700)",fix:"Add <code>font-size: 40px;</code> and <code>font-weight: 700;</code>.",test:function(css,doc,win){return cs(doc,win,".poster-title","fontSize")==="40px"&&cs(doc,win,".poster-title","fontWeight")==="700";}},
  {label:"Title has 3px letter-spacing",fix:"Add <code>letter-spacing: 3px;</code>.",test:function(css,doc,win){return cs(doc,win,".poster-title","letterSpacing")==="3px";}},
  {label:"Paragraph line-height is 1.6",fix:"Add <code>p { line-height: 1.6; }</code> — a bare number multiplies the font size.",test:function(css,doc,win){var lh=cs(doc,win,"p","lineHeight"),fs=parseFloat(cs(doc,win,"p","fontSize"))||16;return Math.abs(parseFloat(lh)/fs-1.6)<0.05;}}
 ]}
],
quiz:[
{q:"Why does <code>font-family: Georgia, \"Times New Roman\", serif;</code> list several fonts?",opts:["To make the text look different on every letter","As fallbacks: the browser uses the first available font","Because CSS requires exactly three fonts","To load fonts from three websites"],a:1,why:"The font stack is a <strong>fallback chain</strong>. The browser walks the list and uses the first font it has. Ending with a generic family (<code>serif</code>) guarantees <em>something</em> sensible always renders.",wrong:"It is a safety net, not decoration. The browser picks the <strong>first font it can use</strong> from the list — your machine's Georgia, otherwise Times New Roman, otherwise any serif. The final generic name is essential."},
{q:"Which value makes text half-transparent? <code>color: …</code>",opts:["<code>rgba(0, 0, 0, 0.5)</code>","<code>hsl(0, 0%, 50%)</code>","<code>#00000080</code> is invalid syntax","<code>opacity-text</code>"],a:0,why:"<code>rgba()</code>'s fourth value is <strong>alpha</strong>: 1 is fully opaque, 0 fully transparent, 0.5 half and half. <code>hsla()</code> works the same way, and 8-digit hex can do it too.",wrong:"Transparency needs an <strong>alpha channel</strong>. <code>rgba(0,0,0,0.5)</code> gives 50% opacity. Plain <code>rgb()</code>/<code>hsl()</code> without alpha are always fully opaque."},
{q:"A paragraph is hard to read with cramped lines. Which fix helps most?",opts:["<code>letter-spacing: -2px;</code>","<code>text-transform: uppercase;</code>","<code>line-height: 1.6;</code>","Changing the color to red"],a:2,why:"<code>line-height</code> around <strong>1.5–1.7</strong> gives lines breathing room so the eye can find the next line easily. It is one of the highest-impact readability tweaks in CSS.",wrong:"Cramped lines are a <strong>line-height</strong> problem. Squashing letter-spacing makes it worse, shouting in uppercase is harder to read, and colour does not fix vertical crowding."}
]
},

{
id:"l3",num:3,title:"Margins, padding & borders",sub:"Space outside, space inside, and the lines that frame your elements.",mins:14,breakdown:"Read 6 min · Practice 6 min · Quiz 2 min",
objectives:["Tell margin (outside) from padding (inside) without hesitation","Use one-value and four-value shorthand for spacing","Style borders with width, style, color and rounded corners","Add depth with box-shadow and a visible outline for focus"],
sections:[
{h:"Margin vs padding: outside vs inside",
 b:`<p>Every element is wrapped in two layers of empty space:</p><ul><li><strong>Padding</strong> lives <em>inside</em> the element, between its content and its border. Padding area is painted with the element's background — a padded button's blue extends over its padding.</li><li><strong>Margin</strong> lives <em>outside</em> the border. It is transparent (you see the page behind it) and its job is to push neighbours away.</li></ul><p>Rule of thumb: <strong>padding creates breathing room inside a component; margin creates separation between components.</strong> A card needs padding so text doesn't touch its edges. Two cards need margin (or a flex <code>gap</code>, Lesson 5) so they don't touch <em>each other</em>.</p>`,
 visual:`<div style="display:flex;justify-content:center;padding:6px 0"><div style="background:repeating-linear-gradient(45deg,rgba(0,0,0,.25) 0 6px,transparent 6px 12px);padding:14px;border:2px dashed #fbbf24;border-radius:6px"><div style="background:#1d4ed8;color:#fff;padding:16px 22px;border-radius:6px;font-weight:700;text-align:center">Content<div style="font-weight:400;font-size:11px;opacity:.85">padding inside · border · margin outside</div></div></div></div>`,
 code:`/* the four sides, longhand */
.card {
  margin-top: 24px;
  margin-right: 16px;
  margin-bottom: 24px;
  margin-left: 16px;
  padding-top: 20px;
  padding-right: 20px;
  padding-bottom: 20px;
  padding-left: 20px;
}`},
{h:"Shorthand: 1, 2, 3 or 4 values",
 b:`<p>Writing all four sides gets old fast. The shorthand compresses them, clockwise from the top:</p><ul><li><strong>One value</strong> — <code>margin: 16px;</code> all four sides.</li><li><strong>Two values</strong> — <code>padding: 12px 24px;</code> vertical (top/bottom) then horizontal (left/right). Buttons love this.</li><li><strong>Three values</strong> — top, horizontal, bottom: <code>margin: 8px 16px 24px;</code></li><li><strong>Four values</strong> — top, right, bottom, left: <code>padding: 4px 8px 12px 16px;</code> (memorise “TRouBLe” if it helps).</li></ul><p>Specific longhand declarations override shorthand when they come later, and vice versa — source order wins. When in doubt, write the shorthand once and adjust with longhand after it.</p>`,
 code:`.btn-base { padding: 12px 24px; }          /* tall enough, wider than tall */
.section { margin: 48px auto; }            /* space above/below, centered */
.tooltip { padding: 6px 10px 6px 14px; }   /* top right bottom left */`},
{h:"Borders and rounded corners",
 b:`<p>A border has three ingredients — learn them as a trio:</p><ul><li><strong>Width</strong> — <code>1px</code>, <code>2px</code>, <code>medium</code>…</li><li><strong>Style</strong> — <code>solid</code>, <code>dashed</code>, <code>dotted</code>, <code>double</code>, or <code>none</code>.</li><li><strong>Color</strong> — any colour value, or <code>currentColor</code> to match the text colour.</li></ul><p>The shorthand combines them in any order: <code>border: 2px solid #333;</code>. Individual sides exist too (<code>border-top: 4px solid gold;</code>) — perfect for accent rules under headings. <code>border-radius</code> rounds the corners: <code>8px</code> for cards, <code>999px</code> for pill buttons and avatars, <code>50%</code> for circles.</p><p>Watch out: <code>border</code> without a style (e.g. <code>border: 2px #333;</code>) silently renders <em>nothing</em> — the default style is <code>none</code>.</p>`,
 code:`.card {
  border: 1px solid #dbe2ee;
  border-radius: 12px;
}
.badge {
  border: 2px dashed tomato;
  border-radius: 999px;   /* pill shape */
}
h2 { border-bottom: 3px solid #4f7cff; }  /* only the bottom edge */`},
{h:"Shadows and outlines",
 b:`<p><code>box-shadow</code> lifts elements off the page: <code>offset-x offset-y blur color</code>. Keep offsets small and colours soft (<code>rgba(0,0,0,0.12)</code>) — a subtle shadow reads as depth, a heavy one as a smudge. Add more shadows separated by commas for layered elevation.</p><p><code>outline</code> draws a line <em>outside</em> the border and <strong>does not affect layout</strong>. Its most important job: <code>:focus-visible</code> outlines that show keyboard users where focus is. Never remove focus outlines without replacing them — it makes a site unusable by keyboard. (You'll meet <code>:focus-visible</code> properly in Lesson 8.)</p>`,
 code:`.card {
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08),
              0 12px 32px rgba(15, 23, 42, 0.12);
}
button:focus-visible {
  outline: 3px solid #38bdf8;
  outline-offset: 2px;
}`,
 warn:"<strong>Common mistake:</strong> reaching for <code>margin</code> to space content <em>inside</em> a coloured box. Margins are transparent, so the background won't extend with them and the box will look off-centre. If the space should be coloured, it is <code>padding</code>."}
],
exercises:[
{id:"l3e1",title:"Style a button",mins:5,xp:40,
 prompt:`Give the button comfortable internal space (<code>padding: 12px 28px</code>), a <code>2px solid</code> dark border, and fully rounded pill corners (<code>border-radius: 999px</code>).`,
 html:`<button class="btn">Get started</button>`,
 starter:`.btn {\n  /* padding for a roomy button */\n  \n  /* 2px solid dark border */\n  \n  /* pill corners */\n  \n  background: #2563eb;\n  color: white;\n}`,
 solution:`.btn {\n  padding: 12px 28px;\n  border: 2px solid #1e293b;\n  border-radius: 999px;\n  background: #2563eb;\n  color: white;\n}`,
 hints:["Two-value padding: first number is vertical, second horizontal — <code>padding: 12px 28px;</code>","Border trio: <code>border: 2px solid #1e293b;</code>","Huge radius value makes a pill: <code>border-radius: 999px;</code>"],
 checks:[
  {label:"Padding is 12px vertical / 28px horizontal",fix:"Use the two-value shorthand <code>padding: 12px 28px;</code> (vertical first, horizontal second).",test:function(css,doc,win){return cs(doc,win,".btn","paddingTop")==="12px"&&cs(doc,win,".btn","paddingLeft")==="28px";}},
  {label:"Border is 2px solid",fix:"Write the trio: <code>border: 2px solid #1e293b;</code> — width, style and colour. No style means no visible border.",test:function(css,doc,win){return Math.abs(parseFloat(cs(doc,win,".btn","borderTopWidth"))-2)<0.6&&cs(doc,win,".btn","borderTopStyle")==="solid";}},
  {label:"Corners are pill-shaped (999px radius)",fix:"Add <code>border-radius: 999px;</code> — any radius wider than half the button height caps out as a pill.",test:function(css,doc,win){return cs(doc,win,".btn","borderTopLeftRadius")==="999px";}}
 ]},
{id:"l3e2",title:"Build a framed card",mins:5,xp:50,
 prompt:`Turn the div into a proper card: <code>20px</code> padding all round, a <code>1px solid</code> light border, <code>12px</code> rounded corners, and a soft shadow (<code>box-shadow</code> with <code>rgba(0,0,0,0.12)</code>).`,
 html:`<div class="card">\n  <h3>Pro plan</h3>\n  <p>Everything you need to ship your first site.</p>\n</div>`,
 starter:`.card {\n  /* padding all round */\n  \n  /* light 1px solid border */\n  \n  /* 12px rounded corners */\n  \n  /* soft shadow */\n  \n  background: white;\n}`,
 solution:`.card {\n  padding: 20px;\n  border: 1px solid #dbe2ee;\n  border-radius: 12px;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);\n  background: white;\n}`,
 hints:["One-value padding: <code>padding: 20px;</code> hits all sides.","Shadow recipe: <code>box-shadow: 0 8px 24px rgba(0,0,0,0.12);</code>"],
 checks:[
  {label:"Card has 20px padding on all sides",fix:"Add <code>padding: 20px;</code> — padding is the inside space, so text won't touch the border.",test:function(css,doc,win){return cs(doc,win,".card","paddingTop")==="20px"&&cs(doc,win,".card","paddingLeft")==="20px";}},
  {label:"Card has a 1px solid border with 12px radius",fix:"Add <code>border: 1px solid #dbe2ee;</code> and <code>border-radius: 12px;</code>.",test:function(css,doc,win){return Math.abs(parseFloat(cs(doc,win,".card","borderTopWidth"))-1)<0.6&&cs(doc,win,".card","borderTopLeftRadius")==="12px";}},
  {label:"Card has a soft shadow",fix:"Add <code>box-shadow: 0 8px 24px rgba(0,0,0,0.12);</code> — offsets, blur, then a translucent colour.",test:function(css,doc,win){return cs(doc,win,".card","boxShadow")!=="none";}}
 ]}
],
quiz:[
{q:"You want space <em>inside</em> a blue button, and the blue must extend over that space. Which property?",opts:["<code>margin</code>","<code>padding</code>","<code>gap</code>","<code>border-spacing</code>"],a:1,why:"<strong>Padding</strong> is inside the border and is painted with the element's background — so a blue button stays blue across its padding. Margin is outside and transparent.",wrong:"<code>gap</code> spaces flex/grid children, and margins sit <em>outside</em> the border where the background never paints. Inside space that shows the background is <strong>padding</strong>."},
{q:"What does <code>padding: 10px 20px 30px;</code> mean?",opts:["Top 10px, right 20px, bottom 30px, left 20px","Top 10px, bottom 20px, left 30px, right 10px","All sides 10px except bottom 30px","Left-to-right only"],a:0,why:"Three values = <strong>top, horizontal (left+right), bottom</strong>. Four values go clockwise top-right-bottom-left; two values are vertical then horizontal.",wrong:"Recall the shorthand order: clockwise from top. With three values it's <strong>top / horizontal / bottom</strong> — the horizontal value covers both left and right."},
{q:"Why does <code>border: 3px red;</code> show no border?",opts:["Red is not a valid border colour","The radius defaults to 0","No border-style was given, and the default style is <code>none</code>","Borders need <code>px</code> on the colour too"],a:2,why:"A border needs all three parts: width, <strong>style</strong> and colour. Omit the style (<code>solid</code>, <code>dashed</code>…) and it defaults to <code>none</code> — the border exists on paper but is never painted.",wrong:"<code>red</code> is fine as a colour — the missing piece is the <strong>style</strong>. Without <code>solid</code> (or another style keyword), the border-style defaults to <code>none</code> and nothing draws."}
]
},
{
id:"l4",num:4,title:"The Box Model",sub:"Content, padding, border, margin — and the sizing fix every developer reaches for.",mins:15,breakdown:"Read 6 min · Practice 7 min · Quiz 2 min",
objectives:["Diagram the four box-model layers on any element","Predict how width grows with padding and borders","Fix sizing surprises with box-sizing: border-box","Center blocks with margin auto and clamp widths with max-width"],
sections:[
{h:"Every element is a box nested in boxes",
 b:`<p>CSS lays out <em>everything</em> as rectangles. From the inside out:</p><ol><li><strong>Content</strong> — the text, image or children.</li><li><strong>Padding</strong> — space around the content, inside the border, showing the background.</li><li><strong>Border</strong> — the frame around the padding.</li><li><strong>Margin</strong> — transparent space outside the border, separating this box from its neighbours.</li></ol><p>Two neighbouring <em>vertical</em> margins can even collapse into one (the larger wins) — a classic gotcha when spacing paragraphs. Flexbox and Grid gaps don't collapse; remember that when layouts misbehave.</p>`,
 visual:`<div style="display:flex;justify-content:center"><div style="background:rgba(251,191,36,.18);border:2px solid #f59e0b;padding:22px;border-radius:8px;text-align:center"><div style="background:rgba(56,189,248,.25);border:2px solid #38bdf8;padding:16px;border-radius:8px;color:#e0f2fe;font-weight:700;font-size:14px">CONTENT<div style="font-weight:400;font-size:11px;color:#bae6fd">padding inside the sky-blue layer · margin outside the amber border</div></div></div></div>`},
{h:"The width trap — and the one-line fix",
 b:`<p>Here is the trap that bites every beginner: by default, <code>width</code> sets only the <strong>content</strong> box. Add padding and a border and the rendered element grows beyond your declared width. Ask for <code>width: 200px</code> with <code>20px</code> padding and a <code>2px</code> border, and you get a 244px-wide box. Columns stop lining up; layouts overflow.</p><p>The near-universal fix is one declaration, applied globally at the top of every stylesheet you'll ever write:</p>`,
 code:`* {
  box-sizing: border-box;
}`,
 b2:`<p>With <code>border-box</code>, <code>width</code> means the <em>whole</em> box including padding and border. Content shrinks to fit instead of the box bursting outward. Your mental model becomes WYSIWYG: 200px means 200px, full stop.</p><p>All exercises in this course already include this reset — but know it by heart, and include it in every real project.</p>`},
{h:"Sizing with max-width and auto margins",
 b:`<p>Fixed widths are brittle: a 900px-wide column overflows a phone screen. Two tools make widths fluid yet controlled:</p><ul><li><code>max-width: 720px</code> — “be as wide as your container allows, but never wider than 720px.” Text lines stay a readable length on big monitors and shrink gracefully on small screens.</li><li><code>margin: 0 auto</code> — when both left and right margins are <code>auto</code>, the browser splits leftover space equally: the block centers itself. This requires the element to be <em>narrower</em> than its container (hence <code>max-width</code>) and <em>block-level</em>.</li></ul><p>Together they produce the classic centered content column found on nearly every website:</p>`,
 code:`.container {
  max-width: 720px;
  margin: 0 auto;   /* centered horizontally */
  padding: 0 20px;  /* breathing room on small screens */
}`,
 warn:"<code>margin: 0 auto</code> only centers a <strong>block</strong> element that is narrower than its parent. It will not center an inline element like a <code>&lt;span&gt;</code> or an <code>&lt;img&gt;</code> — wrap it, centre the text with <code>text-align</code>, or use Flexbox (next lesson)."},
{h:"Display: block, inline and inline-block",
 b:`<p><code>display</code> decides how a box participates in layout:</p><ul><li><strong><code>block</code></strong> — starts on a new line, stretches to full container width by default. <code>div</code>, <code>p</code>, <code>h1</code>, <code>section</code>… Accept width/height/margins.</li><li><strong><code>inline</code></strong> — flows within text, width/height ignored. <code>span</code>, <code>a</code>, <code>strong</code>. Padding paints but doesn't push lines apart properly.</li><li><strong><code>inline-block</code></strong> — flows inline <em>like text</em> but accepts width, height and full margins. The classic way to line up buttons or badges in a row before Flexbox.</li><li><strong><code>none</code></strong> — removes the element from layout entirely (no space reserved). Contrast <code>visibility: hidden</code>, which hides the box but keeps its space.</li></ul><p>Remember: margins on inline elements only apply left/right — top/bottom margins don't push neighbouring lines. Spacing inline content vertically needs <code>line-height</code> or a display change.</p>`,
 code:`.badge { display: inline-block; width: 90px; text-align: center; }
.hidden { display: none; }          /* gone, and takes no space */
.ghost { visibility: hidden; }      /* invisible, but space remains */`}
],
exercises:[
{id:"l4e1",title:"Fix the bursting box",mins:5,xp:40,
 prompt:`The card must be exactly <code>width: 240px</code> <em>including</em> its padding and border — column alignment depends on it. Use <code>box-sizing</code> to stop the box bursting past 240px.`,
 html:`<div class="card">\n  <h3>Team plan</h3>\n  <p>Sized to line up in a pricing row.</p>\n</div>`,
 starter:`.card {\n  width: 240px;\n  padding: 20px;\n  border: 2px solid #93c5fd;\n  background: white;\n  /* stop the box growing past 240px */\n  \n}`,
 solution:`.card {\n  width: 240px;\n  padding: 20px;\n  border: 2px solid #93c5fd;\n  background: white;\n  box-sizing: border-box;\n}`,
 hints:["Without the fix, rendered width = 240 + 2×20 padding + 2×2 border = 284px.","The magic value is <code>border-box</code>: <code>box-sizing: border-box;</code>"],
 checks:[
  {label:"Box uses border-box sizing",fix:"Add <code>box-sizing: border-box;</code> so the 240px includes padding and border.",test:function(css,doc,win){return cs(doc,win,".card","boxSizing")==="border-box";}},
  {label:"Rendered width is exactly 240px",fix:"With border-box, <code>width: 240px</code> should now measure 240px edge to edge. If not, check the sizing value spelling.",test:function(css,doc,win){var el=doc.querySelector(".card");return el&&Math.round(el.getBoundingClientRect().width)===240;}}
 ]},
{id:"l4e2",title:"Center a content column",mins:6,xp:50,
 prompt:`Center the article like a classic reading column: cap it at <code>max-width: 640px</code> and center it with automatic side margins. The paragraph should also be <code>display: block</code> (blocks respect width and auto margins).`,
 html:`<article class="column">\n  <h2>A readable column</h2>\n  <p>Long-form text reads best at a moderate line length, centred on wide screens.</p>\n</article>`,
 starter:`.column {\n  /* cap the width */\n  \n  /* center it: auto left/right margins */\n  \n  background: white;\n  padding: 20px;\n}\n\np {\n  /* blocks respect width and auto margins */\n  \n}`,
 solution:`.column {\n  max-width: 640px;\n  margin: 0 auto;\n  background: white;\n  padding: 20px;\n}\n\np {\n  display: block;\n}`,
 hints:["<code>max-width: 640px;</code> caps the width while staying fluid on narrow screens.","<code>margin: 0 auto;</code> splits leftover horizontal space equally — instant centering.","<code>display: block;</code> makes the paragraph a full block box."],
 checks:[
  {label:"Column is capped at 640px max-width",fix:"Add <code>max-width: 640px;</code> to <code>.column</code>.",test:function(css,doc,win){return cs(doc,win,".column","maxWidth")==="640px";}},
  {label:"Column is centered with auto margins",fix:"Add <code>margin: 0 auto;</code> — vertical 0, horizontal auto splits the leftover space evenly.",test:function(css,doc,win){var el=doc.querySelector(".column");if(!el)return false;var r=el.getBoundingClientRect(),br=doc.body.getBoundingClientRect();var lg=r.left-br.left,rg=br.right-r.right;return lg>30&&Math.abs(lg-rg)<40;}},
  {label:"Paragraph displays as a block",fix:"Add <code>p { display: block; }</code>. Blocks respect width and margins; inline elements ignore most of them.",test:function(css,doc,win){return cs(doc,win,"p","display")==="block";}}
 ]}
],
quiz:[
{q:"An element has <code>width: 200px; padding: 20px; border: 2px solid black;</code> and default sizing. How wide does it render?",opts:["200px","220px","240px","244px"],a:3,why:"Default <code>content-box</code> sizing: width covers <em>content only</em>. Add padding both sides (40px) and borders both sides (4px): 200 + 40 + 4 = <strong>244px</strong>. <code>box-sizing: border-box</code> would make it exactly 200px.",wrong:"Don't forget the default: <code>width</code> is the <em>content</em> width. Padding (20px × 2) and border (2px × 2) stack on top: 200 + 40 + 4 = 244px. That is exactly the trap <code>border-box</code> fixes."},
{q:"Which combination centers a block horizontally?",opts:["<code>text-align: center;</code>","<code>max-width: 600px; margin: 0 auto;</code>","<code>float: center;</code>","<code>padding: 0 auto;</code>"],a:1,why:"<code>margin: 0 auto</code> splits leftover space equally left and right — but it only works when the block is <em>narrower</em> than its container, which <code>max-width</code> guarantees on wide screens.",wrong:"<code>text-align</code> centers inline <em>content</em>, not the box itself, and <code>float: center</code> does not exist. For a block box: cap its width with <code>max-width</code>, then <code>margin: 0 auto</code>."},
{q:"What is the difference between <code>display: none</code> and <code>visibility: hidden</code>?",opts:["None — they behave identically","<code>display: none</code> removes the box and its space; <code>visibility: hidden</code> hides it but keeps the space","<code>visibility: hidden</code> removes the space; <code>display: none</code> keeps it","Only <code>display: none</code> works on divs"],a:1,why:"<code>display: none</code> takes the element out of layout completely — neighbours close up. <code>visibility: hidden</code> paints nothing but <strong>reserves the space</strong>, useful for keeping layouts stable while something is invisible.",wrong:"They differ in <strong>space</strong>. <code>display: none</code> removes the box and its space entirely. <code>visibility: hidden</code> hides the painting but the layout box — and its space — remains."}
]
},
{
id:"l5",num:5,title:"Flexbox layouts",sub:"One-dimensional layouts: navbars, centered heroes, and rows that wrap gracefully.",mins:16,breakdown:"Read 7 min · Practice 7 min · Quiz 2 min",
objectives:["Turn any container into a flex container with display: flex","Distribute space with justify-content and align-items","Control direction, wrapping and gaps","Grow, shrink and reorder items with flex, align-self and order"],
sections:[
{h:"Flexbox in one idea: a row (or column) of flexible boxes",
 b:`<p>Flexbox arranges children (“<strong>flex items</strong>”) along a <strong>main axis</strong> inside their parent (“<strong>flex container</strong>”). Setting <code>display: flex</code> on the parent flips it on. Items then line up in a row by default, sized to their content, and you distribute the leftover space.</p><p>Two axes matter:</p><ul><li><strong>Main axis</strong> — the direction items flow (row by default; column when you flip it).</li><li><strong>Cross axis</strong> — perpendicular to the main axis: vertical in a row, horizontal in a column.</li></ul><p>Nearly every “how do I center/space this?” question in CSS is answered with two properties on the container:</p><ul><li><code>justify-content</code> — spacing along the <strong>main</strong> axis: <code>flex-start</code>, <code>center</code>, <code>flex-end</code>, <code>space-between</code>, <code>space-around</code>, <code>space-evenly</code>.</li><li><code>align-items</code> — alignment on the <strong>cross</strong> axis: <code>stretch</code> (default), <code>flex-start</code>, <code>center</code>, <code>flex-end</code>, <code>baseline</code>.</li></ul>`,
 code:`.navbar {
  display: flex;
  justify-content: space-between; /* logo left, links right */
  align-items: center;            /* vertically centered */
}`,
 visual:`<div style="display:flex;justify-content:space-between;align-items:center;background:#0f172a;border:1px solid #334155;border-radius:10px;padding:12px 16px;color:#e2e8f0"><b>Logo</b><span style="display:flex;gap:14px;font-size:13px"><span>Home</span><span>About</span><span style="background:#2563eb;padding:5px 12px;border-radius:6px;color:#fff">Sign up</span></span></div>`},
{h:"Direction, wrapping and gap",
 b:`<ul><li><code>flex-direction: row | row-reverse | column | column-reverse</code> — picks the main axis. <code>column</code> is how mobile navs and stacked card lists are built.</li><li><code>flex-wrap: wrap</code> — lets items spill onto new lines instead of overflowing or squashing. Essential for galleries and tag clouds. Combined with <code>gap</code> you get instant responsive rows.</li><li><code>gap: 16px</code> — space <em>between</em> items (and lines, when wrapping). Unlike margins, gap adds no space at the container edges and never collapses — reach for it first.</li></ul><p>Note the mental shift: with Flexbox you style the <strong>parent</strong> to control the children. Beginners often add margins to every item; Flexbox pros set <code>justify-content</code> and <code>gap</code> on the container instead.</p>`,
 code:`.toolbar {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 12px;
}
.stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}`},
{h:"Sizing items: flex-grow, basis and align-self",
 b:`<ul><li><code>flex-grow: 1</code> — items share leftover main-axis space proportionally. A search input with <code>flex: 1</code> stretches to fill its toolbar while buttons keep their size.</li><li>The shorthand <code>flex: 1</code> = <code>flex-grow: 1; flex-shrink: 1; flex-basis: 0%</code> — “share space equally”. <code>flex: 1 1 200px</code> adds “wrap when narrower than 200px” behaviour with <code>flex-wrap</code>.</li><li><code>align-self: stretch | center | flex-end…</code> — overrides <code>align-items</code> for one item. Perfect for one tall card among shorter ones.</li><li><code>order: 2</code> — visual reordering without touching HTML. Use sparingly: screen readers still read DOM order, so keep visual and logical order consistent.</li></ul>`,
 code:`.search-bar { display: flex; gap: 10px; }
.search-bar input { flex: 1; }        /* input takes the spare space */

.card-row { display: flex; align-items: flex-start; }
.card-row .featured { align-self: stretch; } /* one tall card */`},
{h:"The centering cheat code",
 b:`<p>The most Googled CSS question ever — “how do I center a div?” — is three lines of Flexbox:</p>`,
 code:`.stage {
  display: flex;
  justify-content: center;  /* horizontal */
  align-items: center;      /* vertical */
  min-height: 300px;
}`,
 b2:`<p>Because in a row, <code>justify-content</code> works horizontally and <code>align-items</code> vertically. Flip the container to <code>column</code> and their jobs swap — a frequent source of confusion. Remember: <strong>justify = main axis, align = cross axis</strong>, and the axes follow <code>flex-direction</code>.</p>`,
 tip:"<strong>Debugging Flexbox:</strong> if spacing “doesn't work”, check you applied the properties to the <em>container</em>, not the items. <code>justify-content</code> on an item does nothing. Also confirm the parent actually has spare space — <code>space-between</code> with zero leftover space looks identical to <code>flex-start</code>."}
],
exercises:[
{id:"l5e1",title:"Build a navbar",mins:6,xp:50,
 prompt:`Lay the header out as a navbar: the logo pinned left and the nav links pinned right (<code>space-between</code> on the main axis), everything vertically centered, with a <code>16px</code> gap between links.`,
 html:`<header class="navbar">\n  <a class="logo" href="#">LearnCode</a>\n  <nav class="links">\n    <a href="#">Courses</a>\n    <a href="#">Pricing</a>\n    <a href="#">About</a>\n  </nav>\n</header>`,
 starter:`.navbar {\n  /* turn on Flexbox */\n  \n  /* logo left, links right */\n  \n  /* vertical centering */\n  \n  background: #0f172a;\n  padding: 14px 20px;\n}\n\n.links {\n  /* even space between links */\n  \n}\n\n.navbar a { color: white; text-decoration: none; }`,
 solution:`.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background: #0f172a;\n  padding: 14px 20px;\n}\n\n.links {\n  display: flex;\n  gap: 16px;\n}\n\n.navbar a { color: white; text-decoration: none; }`,
 hints:["Container first: <code>.navbar { display: flex; … }</code>","Edges apart: <code>justify-content: space-between;</code>","Cross-axis: <code>align-items: center;</code>","The links nav is itself a flex row: <code>display: flex; gap: 16px;</code>"],
 checks:[
  {label:"Navbar is a flex container",fix:"Add <code>display: flex;</code> to <code>.navbar</code> — layout properties only work on a flex container.",test:function(css,doc,win){return cs(doc,win,".navbar","display")==="flex";}},
  {label:"Logo and links sit at opposite edges",fix:"Add <code>justify-content: space-between;</code> to <code>.navbar</code> (main-axis distribution).",test:function(css,doc,win){return cs(doc,win,".navbar","justifyContent")==="space-between";}},
  {label:"Items are vertically centered",fix:"Add <code>align-items: center;</code> to <code>.navbar</code> (cross axis).",test:function(css,doc,win){return cs(doc,win,".navbar","alignItems")==="center";}},
  {label:"Links form a flex row with 16px gap",fix:"Give <code>.links</code> <code>display: flex;</code> and <code>gap: 16px;</code>.",test:function(css,doc,win){return cs(doc,win,".links","display")==="flex"&&cs(doc,win,".links","columnGap")==="16px";}}
 ]},
{id:"l5e2",title:"Centered hero, flexible row",mins:6,xp:60,
 prompt:`The hero stage should center its column of content both ways. Below it, the feature row must <strong>wrap</strong> when narrow, keep a <code>20px</code> gap, and each card should <strong>grow</strong> to share spare space (<code>flex: 1 1 180px</code>).`,
 html:`<section class="stage">\n  <div class="hero-text">\n    <h1>Build the web</h1>\n    <p>Lessons that turn readers into builders.</p>\n  </div>\n</section>\n<div class="features">\n  <div class="feature">Fast</div>\n  <div class="feature">Friendly</div>\n  <div class="feature">Free to start</div>\n</div>`,
 starter:`.stage {\n  /* flex container, column direction */\n  \n  /* center on both axes */\n  \n  min-height: 220px;\n  background: #dbeafe;\n  text-align: center;\n}\n\n.features {\n  /* wrapping flex row with a 20px gap */\n  \n  margin-top: 16px;\n}\n\n.feature {\n  /* grow, can shrink, basis 180px */\n  \n  background: #eff6ff;\n  padding: 16px;\n  text-align: center;\n}`,
 solution:`.stage {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  min-height: 220px;\n  background: #dbeafe;\n  text-align: center;\n}\n\n.features {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 20px;\n  margin-top: 16px;\n}\n\n.feature {\n  flex: 1 1 180px;\n  background: #eff6ff;\n  padding: 16px;\n  text-align: center;\n}`,
 hints:["A column centers vertically with <code>justify-content</code> and horizontally with <code>align-items</code> — the axes swap when direction flips.","Wrapping row: <code>display: flex; flex-wrap: wrap; gap: 20px;</code>","Item sizing shorthand: <code>flex: 1 1 180px;</code> (grow / shrink / basis)."],
 checks:[
  {label:"Stage is a centered column flex container",fix:"Add <code>display: flex; flex-direction: column; justify-content: center; align-items: center;</code> to <code>.stage</code>.",test:function(css,doc,win){return cs(doc,win,".stage","display")==="flex"&&cs(doc,win,".stage","flexDirection")==="column"&&cs(doc,win,".stage","justifyContent")==="center"&&cs(doc,win,".stage","alignItems")==="center";}},
  {label:"Feature row wraps with a 20px gap",fix:"Add <code>display: flex; flex-wrap: wrap; gap: 20px;</code> to <code>.features</code>.",test:function(css,doc,win){return cs(doc,win,".features","display")==="flex"&&cs(doc,win,".features","flexWrap")==="wrap"&&cs(doc,win,".features","columnGap")==="20px";}},
  {label:"Cards flex: grow 1, basis 180px",fix:"Add <code>flex: 1 1 180px;</code> to <code>.feature</code> so cards share spare space but wrap below ~180px.",test:function(css,doc,win){return cs(doc,win,".feature","flexGrow")==="1"&&cs(doc,win,".feature","flexBasis")==="180px";}}
 ]}
],
quiz:[
{q:"In a row flex container, which property distributes items along the horizontal main axis?",opts:["<code>align-items</code>","<code>justify-content</code>","<code>flex-wrap</code>","<code>align-content</code>"],a:1,why:"<code>justify-content</code> controls spacing along the <strong>main axis</strong> — horizontal in a row. <code>align-items</code> handles the cross (vertical) axis. Flip to <code>column</code> and their jobs swap.",wrong:"Mnemonic: <strong>justify = main axis</strong>. In a row the main axis is horizontal, so <code>justify-content</code> spreads items left-to-right. <code>align-items</code> is the vertical/cross-axis tool."},
{q:"You need nav links spread edge-to-edge with big equal gaps between them. Which value?",opts:["<code>flex-start</code>","<code>center</code>","<code>space-between</code>","<code>space-around</code> puts equal space at the edges too"],a:2,why:"<code>space-between</code> pins the first item to the start edge and the last to the end edge, dividing all leftover space <em>between</em> items. (<code>space-around</code> also adds half-gaps at the edges, so edge items do not sit flush.)",wrong:"<code>space-between</code> pushes the first and last items flush against the container edges with equal gaps in between. <code>space-around</code> adds space at the edges as well, so items do not sit flush."},
{q:"A flex item has <code>flex: 1;</code>. What does that do?",opts:["Grows to fill all remaining main-axis space, sharing it equally with other <code>flex: 1</code> items","Freezes the item at exactly 1px","Makes the item invisible until hover","Centers the item, nothing else"],a:0,why:"<code>flex: 1</code> is shorthand for <code>flex-grow: 1; flex-shrink: 1; flex-basis: 0%</code>. Items with equal grow factors split leftover space evenly — the classic “search field stretches, buttons stay put” pattern.",wrong:"<code>flex: 1</code> sets <strong>flex-grow: 1</strong> with a 0% basis: the item claims an equal share of the container's leftover space. It is the standard way to make one element (often an input) stretch while its siblings keep their natural size."}
]
},

{
id:"l6",num:6,title:"CSS Grid layouts",sub:"Two-dimensional layouts: photo galleries, dashboards and page shells that Flexbox can't do alone.",mins:15,breakdown:"Read 6 min · Practice 7 min · Quiz 2 min",
objectives:["Create rows and columns with grid-template-areas/columns","Size tracks with fr, repeat() and minmax()","Span items across tracks and place them by named areas","Choose between Flexbox and Grid for a given layout"],
sections:[
{h:"Grid thinks in two dimensions",
 b:`<p>Flexbox arranges items along <em>one</em> axis. <strong>CSS Grid arranges items in rows <em>and</em> columns simultaneously</strong> — it is the layout system for galleries, dashboards, card boards and whole page structures.</p><p>Set <code>display: grid</code> on the parent. The parent's children become grid items, placed into a grid of <strong>tracks</strong> (rows and columns) separated by gaps. Define the tracks and the browser flows items into cells — first row left-to-right, then the next row — unless you place items explicitly.</p><p>As with Flexbox, you style the <strong>container</strong> to define the structure; items mostly follow along.</p>`,
 code:`.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;  /* three equal columns */
  gap: 16px;
}`,
 visual:`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px"><div style="background:#2563eb;color:#fff;border-radius:8px;padding:16px;text-align:center;font-weight:700">1</div><div style="background:#7c3aed;color:#fff;border-radius:8px;padding:16px;text-align:center;font-weight:700">2</div><div style="background:#0891b2;color:#fff;border-radius:8px;padding:16px;text-align:center;font-weight:700">3</div><div style="background:#059669;color:#fff;border-radius:8px;padding:16px;text-align:center;font-weight:700">4</div><div style="background:#d97706;color:#fff;border-radius:8px;padding:16px;text-align:center;font-weight:700">5</div><div style="background:#db2777;color:#fff;border-radius:8px;padding:16px;text-align:center;font-weight:700">6</div></div>`},
{h:"Sizing tracks: fr, repeat() and minmax()",
 b:`<ul><li><code>fr</code> — a <em>fraction</em> of leftover space. <code>1fr 2fr</code> means the second column is twice the first. Unlike percentages, fractions share only what remains after fixed tracks and gaps.</li><li><code>repeat(3, 1fr)</code> — shorthand for writing <code>1fr</code> three times.</li><li><code>auto</code> — sizes to content. <code>repeat(auto-fit, minmax(200px, 1fr))</code> is the responsive-gallery superpower: as many columns of at least 200px as fit, each stretching equally. <strong>No media queries required</strong> — the grid collapses columns by itself as the screen narrows.</li><li><code>grid-template-rows</code> works the same way vertically; undeclared rows are created automatically (<code>auto</code> sized) as items overflow — “implicit tracks”.</li></ul>`,
 code:`.responsive-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}
/* Wide screen: 4 columns. Phone: 1 column. No breakpoints needed. */`},
{h:"Spanning and named areas",
 b:`<p>Items can claim multiple cells:</p><ul><li><code>grid-column: span 2;</code> — stretch across two columns (a “featured” card). <code>grid-row: span 2;</code> does the same vertically.</li><li><strong>Named areas</strong> — draw the layout as ASCII art! Define <code>grid-template-areas</code> on the container with quoted row strings, then give each item a matching <code>grid-area</code> name. Rearranging the layout becomes editing the drawing — and it is how page shells (header / sidebar / main / footer) are built.</li></ul>`,
 code:`.layout {
  display: grid;
  gap: 14px;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: 220px 1fr;
}
.layout header { grid-area: header; }
.layout aside  { grid-area: sidebar; }
.layout main   { grid-area: main; }
.layout footer { grid-area: footer; }

.featured { grid-column: span 2; }  /* wide tile in a gallery */`,
 tip:"<strong>Flexbox or Grid?</strong> One-dimensional problems (a row of nav links, a centered stack) → Flexbox. Two-dimensional structures (galleries, dashboards, page shells) → Grid. They compose happily: a grid cell can contain a flex row. When a layout “won't line up in both directions”, that's Grid's cue."}
],
exercises:[
{id:"l6e1",title:"Three-column gallery",mins:6,xp:50,
 prompt:`Build a <code>3</code>-column gallery grid with a <code>16px</code> gap. Make the first tile <strong>featured</strong> by spanning it across <code>2</code> columns. (Use <code>repeat()</code> for the columns.)`,
 html:`<div class="gallery">\n  <div class="tile featured">Featured launch</div>\n  <div class="tile">Workshop</div>\n  <div class="tile">Meetup</div>\n  <div class="tile">Demo day</div>\n  <div class="tile">Hack night</div>\n</div>`,
 starter:`.gallery {\n  /* grid with three equal columns */\n  \n  /* 16px gap */\n  \n}\n\n.featured {\n  /* span two columns */\n  \n}`,
 solution:`.gallery {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}\n\n.featured {\n  grid-column: span 2;\n}`,
 hints:["Container: <code>display: grid;</code> plus <code>grid-template-columns: repeat(3, 1fr);</code>","Spacing: <code>gap: 16px;</code>","Spanning: <code>grid-column: span 2;</code> on <code>.featured</code>"],
 checks:[
  {label:"Gallery is a 3-column grid",fix:"Add <code>display: grid;</code> and <code>grid-template-columns: repeat(3, 1fr);</code> to <code>.gallery</code>.",test:function(css,doc,win){var g=cs(doc,win,".gallery","gridTemplateColumns");return cs(doc,win,".gallery","display")==="grid"&&(g.split(" ").filter(function(x){return x.trim();}).length===3||g.indexOf("repeat(3")>=0);}},
  {label:"Gallery has a 16px gap",fix:"Add <code>gap: 16px;</code> to <code>.gallery</code>.",test:function(css,doc,win){return cs(doc,win,".gallery","columnGap")==="16px";}},
  {label:"Featured tile spans 2 columns",fix:"Add <code>grid-column: span 2;</code> to <code>.featured</code>.",test:function(css,doc,win){var el=doc.querySelector(".featured");if(!el)return false;var s=win.getComputedStyle(el).gridColumn;return s.toLowerCase().indexOf("span 2")>=0||el.getBoundingClientRect().width>doc.querySelector(".tile:not(.featured)").getBoundingClientRect().width*1.4;}}
 ]},
{id:"l6e2",title:"Self-wrapping responsive grid",mins:6,xp:60,
 prompt:`Make the card board responsive <em>without</em> media queries: columns of at least <code>200px</code> that repeat automatically and stretch (<code>auto-fit</code> + <code>minmax()</code>), with a <code>14px</code> gap.`,
 html:`<div class="board">\n  <div class="card">Alpha</div>\n  <div class="card">Beta</div>\n  <div class="card">Gamma</div>\n  <div class="card">Delta</div>\n  <div class="card">Epsilon</div>\n  <div class="card">Zeta</div>\n</div>`,
 starter:`.board {\n  display: grid;\n  /* auto-fit minmax columns, min 200px */\n  \n  /* 14px gap */\n  \n}`,
 solution:`.board {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 14px;\n}`,
 hints:["The responsive pattern: <code>grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));</code>","<code>auto-fit</code> fits as many 200px+ columns as the container allows; <code>1fr</code> stretches them to fill the row."],
 checks:[
  {label:"Columns use auto-fit with minmax(200px, 1fr)",fix:"Write <code>grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));</code> — check parentheses: repeat( auto-fit , minmax( 200px , 1fr ) ).",test:function(css,doc,win){var n=norm(css);return n.indexOf("repeat(auto-fit")>=0&&n.indexOf("minmax(200px")>=0&&cs(doc,win,".board","display")==="grid";}},
  {label:"Board has a 14px gap",fix:"Add <code>gap: 14px;</code> to <code>.board</code>.",test:function(css,doc,win){return cs(doc,win,".board","columnGap")==="14px";}}
 ]}
],
quiz:[
{q:"What does <code>1fr</code> mean in <code>grid-template-columns: 200px 1fr;</code>?",opts:["1 inch wide","A fraction (share) of the leftover space after the 200px column and gaps","The first row","Exactly 1 pixel"],a:1,why:"<code>fr</code> units divide up the <strong>remaining</strong> space proportionally. <code>200px 1fr</code> = a fixed 200px column plus one fraction taking everything left. <code>1fr 2fr</code> splits the remainder 1:2.",wrong:"<code>fr</code> is a <strong>fraction of leftover space</strong>, not a fixed length. Fixed tracks and gaps are subtracted first, then fr tracks share what remains in proportion."},
{q:"Which snippet makes a gallery that goes from 4 columns on desktop to 1 on a phone — with no media queries?",opts:["<code>grid-template-columns: repeat(4, 1fr);</code>","<code>grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));</code>","<code>grid-template-columns: 25% 25% 25% 25%;</code>","<code>display: flex;</code> on the gallery"],a:1,why:"<code>repeat(auto-fit, minmax(200px, 1fr))</code> asks for as many columns of at least 200px as fit. Wide screens get fourish columns; narrow screens collapse to one — automatically, at every width.",wrong:"Fixed <code>repeat(4, …)</code> and percentage columns never adapt. <code>auto-fit</code> + <code>minmax()</code> recomputes the column count from the available width on every resize — that self-wrapping behaviour is the trick."},
{q:"When should you choose Flexbox over Grid?",opts:["Always — Grid is deprecated","For one-dimensional layouts, like distributing items in a navbar row","Only for images","Grid can only lay out tables"],a:1,why:"Flexbox shines along <strong>one axis</strong>: navbars, toolbars, centered stacks, distributing spare space in a row. Grid earns its keep when items must align in <strong>both</strong> directions — galleries, dashboards, page shells. Most real layouts use both.",wrong:"Flexbox is not deprecated, and Grid handles far more than tables. Choose by dimensions: <strong>one axis → Flexbox</strong>; rows <em>and</em> columns that must align → Grid."}
]
},
{
id:"l7",num:7,title:"Responsive design & media queries",sub:"Fluid units and breakpoints: one website that feels native on phones, tablets and desktops.",mins:15,breakdown:"Read 6 min · Practice 7 min · Quiz 2 min",
objectives:["Explain viewport meta and why mobile-first is the default approach","Use relative units: %, rem, vw/vh and clamp()","Write min-width and max-width media queries","Make images fluid and type fluid with clamp()"],
sections:[
{h:"The viewport: telling phones not to zoom out",
 b:`<p>Mobile browsers historically rendered desktop-width pages (980px wide) and let users pinch-zoom. The fix is one meta tag in your HTML head:</p>`,
 code:`<meta name="viewport" content="width=device-width, initial-scale=1">`,
 b2:`<p><code>width=device-width</code> sets the layout viewport to the device's actual width; <code>initial-scale=1</code> starts unzoomed. With it, <code>1px = 1 CSS pixel</code> and media queries respond to the real screen. Every exercise preview in this course already includes it — and every real page you ship must too.</p><p>Responsive design then has three ingredients you already own: <strong>fluid units</strong> (below), <strong>flexible layouts</strong> (Flexbox wrapping, auto-fit grids), and <strong>media queries</strong> to change rules at breakpoints.</p>`},
{h:"Relative units: %, rem, vw — and clamp()",
 b:`<ul><li><strong><code>%</code></strong> — relative to the parent. <code>width: 50%</code> is half the container. Padding/margin percentages are relative to the container <em>width</em> too (even vertical ones — a famous quirk).</li><li><strong><code>rem</code></strong> — relative to the root <code>&lt;html&gt;</code> font size (16px by default). <code>1.5rem</code> = 24px, and it respects the user's browser font-size setting. Great for spacing and type scale.</li><li><strong><code>vw</code>/<code>vh</code></strong> — 1% of viewport width/height. <code>font-size: 6vw</code> grows smoothly with the window; pair with a cap (below) so it can't run away on huge monitors.</li><li><strong><code>clamp(min, preferred, max)</code></strong> — fluid but bounded: <code>clamp(28px, 6vw, 56px)</code> scales between a floor and a ceiling. The modern way to do fluid type <em>and</em> fluid spacing.</li></ul>`,
 code:`h1 { font-size: clamp(28px, 6vw, 56px); }
/* at least 28px, at most 56px, scales with width in between */

.card { padding: clamp(16px, 4vw, 36px); }
.full-bleed { width: 100vw; min-height: 100vh; }`,
 warn:"Avoid hard-coding pixel widths for layout containers. A <code>width: 960px</code> page simply overflows every phone. Prefer <code>max-width: 960px; margin: 0 auto;</code> with padding — full width on small screens, capped and centred on large ones."},
{h:"Media queries: rules that switch at breakpoints",
 b:`<p>A media query wraps rules in a condition on the viewport. The modern, mobile-first pattern starts with the small-screen layout, then <em>adds</em> complexity as space allows with <code>min-width</code>:</p>`,
 code:`/* Mobile first: single column, stacked layout */
.menu { display: flex; flex-direction: column; }

/* Tablets and up */
@media (min-width: 640px) {
  .menu { flex-direction: row; }
}

/* Desktops */
@media (min-width: 1024px) {
  .menu { gap: 32px; }
}`,
 b2:`<p>Common breakpoints: ~640px (large phones/small tablets), ~768px, ~1024px (laptops), ~1280px. There is no sacred list — set breakpoints where <em>your design</em> breaks, not at device sizes. <code>max-width</code> queries do the reverse (desktop-first); both are valid, but mobile-first with <code>min-width</code> is the contemporary default because enhancing a simple layout beats untangling a complex one.</p><p>Media queries can also target features, not just width — e.g. <code>(prefers-reduced-motion: reduce)</code> in the next lesson. And remember Flexbox <code>wrap</code> and Grid <code>auto-fit</code> from Lessons 5–6: they handle <em>many</em> responsive needs with zero media queries.</p>`},
{h:"Fluid images and type",
 b:`<ul><li><strong>Images:</strong> <code>img { max-width: 100%; height: auto; }</code> lets an image shrink to its container without distortion or overflow. Add <code>display: block;</code> to kill the mysterious inline gap under images.</li><li><strong>Type:</strong> set body text in <code>rem</code> and headings with <code>clamp()</code>. A fluid type scale keeps hierarchy at every width without breakpoint-per-size rules.</li><li><strong>Touch targets:</strong> interactive elements should be at least ~44px tall/wide on touch screens — generous padding is a responsive feature, not decoration.</li></ul>`,
 code:`img { max-width: 100%; height: auto; display: block; }
body { font-size: 1rem; }              /* 16px, user-adjustable */
h1   { font-size: clamp(1.8rem, 5vw, 3.2rem); }`,
 tip:"<strong>Test at extremes:</strong> squint at your page at ~360px wide (a small phone) and ~1440px (a desktop), plus everything between. Resize your browser window right now and watch this course's own sidebar collapse at 920px — that is a media query (and a fluid container) at work."}
],
exercises:[
{id:"l7e1",title:"Stack on mobile, row on desktop",mins:6,xp:50,
 prompt:`Write a <strong>mobile-first</strong> menu: stacked column by default; at <code>640px</code> and up it becomes a row. Use a <code>min-width</code> media query for the switch.`,
 html:`<nav class="menu">\n  <a href="#">Home</a>\n  <a href="#">Courses</a>\n  <a href="#">Pricing</a>\n</nav>`,
 starter:`/* Mobile first: stacked */\n.menu {\n  display: flex;\n  \n}\n\n/* Tablets and up: one row */\n@media (min-width: 640px) {\n  .menu {\n    \n  }\n}\n\n.menu a { color: #1e293b; text-decoration: none; padding: 8px 12px; }`,
 solution:`.menu {\n  display: flex;\n  flex-direction: column;\n}\n\n@media (min-width: 640px) {\n  .menu {\n    flex-direction: row;\n  }\n}\n\n.menu a { color: #1e293b; text-decoration: none; padding: 8px 12px; }`,
 hints:["Base (small-screen) rule: <code>flex-direction: column;</code>","Inside <code>@media (min-width: 640px) { … }</code> flip to <code>flex-direction: row;</code>","Mobile-first means the <em>base</em> styles are the small-screen ones."],
 checks:[
  {label:"Base layout stacks vertically (column)",fix:"In the base <code>.menu</code> rule add <code>display: flex; flex-direction: column;</code>.",test:function(css,doc,win){return cssHas(css,"flex-direction: column");}},
  {label:"At ≥640px the menu becomes a row",fix:"Inside <code>@media (min-width: 640px)</code> set <code>flex-direction: row;</code>. Check the breakpoint syntax: <code>@media (min-width: 640px) { … }</code>.",test:function(css,doc,win){var n=norm(css);var i=n.indexOf("@media");if(i<0)return false;var seg=n.slice(i,n.indexOf("}",n.indexOf("{",i))+60);return n.indexOf("min-width: 640px")>=0&&seg.indexOf("flex-direction: row")>=0;}}
 ]},
{id:"l7e2",title:"Fluid type and images",mins:6,xp:60,
 prompt:`Make the heading fluid with <code>clamp(28px, 6vw, 56px)</code>, and make the photo fluid: never wider than its container, keeping its proportions (<code>max-width: 100%</code> + <code>height: auto</code>).`,
 html:`<h1>Weekend workshop in the mountains</h1>\n<img src="mountains.jpg" alt="Mountain cabin at sunrise">`,
 starter:`h1 {\n  /* fluid size: min 28px, scales at 6vw, max 56px */\n  \n}\n\nimg {\n  /* fluid image */\n  \n  \n}`,
 solution:`h1 {\n  font-size: clamp(28px, 6vw, 56px);\n}\n\nimg {\n  max-width: 100%;\n  height: auto;\n}`,
 hints:["<code>font-size: clamp(28px, 6vw, 56px);</code> — min, preferred, max.","Fluid image pair: <code>max-width: 100%;</code> and <code>height: auto;</code>"],
 checks:[
  {label:"Heading uses clamp(28px, 6vw, 56px)",fix:"Write <code>font-size: clamp(28px, 6vw, 56px);</code> — three arguments separated by commas.",test:function(css,doc,win){var n=norm(css);return n.indexOf("clamp(28px, 6vw, 56px)")>=0;}},
  {label:"Image is fluid (max-width 100%, height auto)",fix:"Add both <code>max-width: 100%;</code> and <code>height: auto;</code> to <code>img</code>. The pair stops overflow while preserving proportions.",test:function(css,doc,win){var n=norm(css);return n.indexOf("max-width: 100%")>=0&&n.indexOf("height: auto")>=0;}}
 ]}
],
quiz:[
{q:"What does <code>&lt;meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"&gt;</code> do?",opts:["Loads a mobile-only stylesheet","Sets the layout viewport to the device width so the page renders at real width and media queries respond correctly","Prevents zooming out on desktop","It is optional decoration"],a:1,why:"Without it, mobile browsers lay pages out at a wide ~980px and shrink everything. With it, CSS pixels match device width: your media queries and <code>vw</code> units behave predictably on real phones.",wrong:"This tag controls the <strong>layout viewport width</strong>. <code>width=device-width</code> makes CSS width equal the screen width — essential for media queries and fluid units to mean anything on mobile."},
{q:"Which is a mobile-first media query?",opts:["<code>@media (max-width: 640px) { … }</code> as the only rule","Base styles for small screens, then <code>@media (min-width: 640px)</code> enhances them","Media queries are never used on mobile","<code>@media mobile { … }</code>"],a:1,why:"Mobile-first: write the simple stacked layout as your base, then layer enhancements with <code>min-width</code> queries as space allows. Small screens get a solid experience by default; larger screens get more.",wrong:"Mobile-first means the <strong>base</strong> styles target small screens and <code>min-width</code> queries add features for bigger ones. Leading with <code>max-width</code> overrides is the older desktop-first pattern."},
{q:"Why is <code>img { max-width: 100%; height: auto; }</code> essential for responsive images?",opts:["It makes images load faster","It lets images shrink to fit narrower containers without overflowing or distorting","It converts images to SVG","It adds a retina display effect"],a:1,why:"<code>max-width: 100%</code> caps the image at its container's width (no sideways scrolling), and <code>height: auto</code> keeps the aspect ratio so the picture never squashes. Together: fluid images at every screen size.",wrong:"It's about <strong>fitting</strong>, not speed or format. <code>max-width: 100%</code> prevents overflow on narrow screens; <code>height: auto</code> preserves proportions so the image shrinks cleanly instead of distorting."}
]
},
{
id:"l8",num:8,title:"Animations, transitions & hover effects",sub:"Motion with meaning: smooth hovers, transforms, keyframes — and a complete responsive website project.",mins:20,breakdown:"Read 6 min · Animations practice 6 min · Project 8 min · Quiz 2 min",
objectives:["Animate state changes smoothly with transition","Move and scale elements with transform","Run looping keyframe animations with @keyframes","Respect reduced-motion preferences and ship a polished, responsive site"],
sections:[
{h:"Transitions: animating between states",
 b:`<p>Hover effects are where CSS starts to feel alive. A <strong>transition</strong> tells the browser: “when this property changes, don't snap — glide there over time.”</p><ul><li><code>transition: background-color 0.3s ease;</code> — property, duration, timing function. <code>ease</code> feels natural; <code>linear</code> is mechanical.</li><li><code>transition: all 0.25s ease;</code> animates every changing property — convenient for buttons: <code>transform</code>, <code>background</code> and <code>box-shadow</code> all glide together.</li><li>Durations of <strong>150–300ms</strong> feel responsive; beyond ~400ms UI starts to feel laggy.</li></ul><p>State pseudo-classes trigger the change: <code>:hover</code> (pointer over it), <code>:active</code> (being clicked), <code>:focus-visible</code> (keyboard focus — keep it visible!).</p>`,
 code:`.btn {
  background: #2563eb;
  transition: background-color 0.25s ease, transform 0.25s ease;
}
.btn:hover {
  background: #1d4ed8;
  transform: translateY(-2px);  /* lifts slightly */
}
.btn:active { transform: translateY(0); }`,
 visual:`<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center"><span style="background:#2563eb;color:#fff;padding:10px 20px;border-radius:8px;font-weight:600;font-size:14px">Hover me in the exercise below →</span><span style="border:2px dashed #475569;color:#94a3b8;padding:9px 18px;border-radius:8px;font-size:13px">Static button (no transition)</span></div>`},
{h:"Transforms: move, scale, rotate",
 b:`<p><code>transform</code> moves an element visually <strong>without affecting layout</strong> — neighbours don't reflow, which makes transforms fast enough for smooth animation. The essentials:</p><ul><li><code>translateX(20px)</code> / <code>translateY(-4px)</code> — slide right / up (up is negative).</li><li><code>scale(1.05)</code> — grow by 5%. <code>scale(2)</code> doubles size.</li><li><code>rotate(45deg)</code> — spin.</li><li>Combine freely: <code>transform: translateY(-4px) scale(1.03);</code></li></ul><p>Transforms are the performance-friendly way to animate: the browser can move the already-painted layer on the GPU instead of repainting. Rule of thumb — <strong>animate <code>transform</code> and <code>opacity</code></strong>; be cautious animating <code>width</code>, <code>margin</code> or <code>top</code>, which force layout every frame.</p>`,
 code:`.card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
.card:hover {
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 16px 32px rgba(0,0,0,0.15);
}`},
{h:"Keyframes: animations that loop",
 b:`<p>Transitions animate between two states. For self-running motion — a pulsing badge, a floating hero graphic — use <strong>keyframes</strong>: name a timeline of percentages, then apply it:</p>`,
 code:`@keyframes floaty {
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-10px); }
  100% { transform: translateY(0); }
}

.hero-img {
  animation: floaty 3s ease-in-out infinite;
}
/* name · duration · timing function · iteration count */`,
 b2:`<ul><li><code>from</code>/<code>to</code> are aliases for <code>0%</code>/<code>100%</code>.</li><li><code>infinite</code> loops forever; a number (or <code>1</code>) plays once. Add a <code>delay</code> (e.g. <code>0.5s</code>) to stagger multiple elements.</li><li>Motion should <em>communicate</em>: draw the eye to the call-to-action, signal “this is clickable”, or confirm an action. Decorative-only motion earns its place only when subtle.</li></ul>`},
{h:"Motion safety: prefers-reduced-motion",
 b:`<p>Some people's vestibular systems make continuous motion genuinely unpleasant. The media query below is the professional standard — it disables or softens your animations for users who request reduced motion in their OS settings:</p>`,
 code:`@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}`,
 b2:`<p>Include this block in every project from now on. It costs four lines and makes your sites usable — and legally friendlier (accessibility guidelines call for it) — for everyone.</p>`,
 tip:"<strong>Polish checklist for the project:</strong> hover states with transitions on every interactive element; a <code>:focus-visible</code> outline you can see; transforms instead of margin/width animation; the reduced-motion block copied in. Motion is a feature — ship it responsibly."}
],
exercises:[
{id:"l8e1",title:"Hover-lift button",mins:5,xp:50,
 prompt:`Make the button respond: on hover it should <strong>lift</strong> (<code>translateY(-2px)</code>) and darken; the change must glide via a <code>transition</code> on the base button (background + transform, <code>0.25s</code>).`,
 html:`<button class="cta">Start free</button>`,
 starter:`.cta {\n  background: #2563eb;\n  color: white;\n  padding: 12px 26px;\n  border: 0;\n  border-radius: 10px;\n  font-weight: 700;\n  /* glide background and transform over 0.25s */\n  \n}\n\n.cta:hover {\n  /* darker blue + lift */\n  \n  \n}`,
 solution:`.cta {\n  background: #2563eb;\n  color: white;\n  padding: 12px 26px;\n  border: 0;\n  border-radius: 10px;\n  font-weight: 700;\n  transition: background-color 0.25s ease, transform 0.25s ease;\n}\n\n.cta:hover {\n  background-color: #1d4ed8;\n  transform: translateY(-2px);\n}`,
 hints:["Transition lives on the <em>base</em> rule: <code>transition: background-color 0.25s ease, transform 0.25s ease;</code>","Hover rule: <code>.cta:hover { background-color: #1d4ed8; transform: translateY(-2px); }</code>"],
 checks:[
  {label:"Base button transitions background + transform (0.25s)",fix:"Add <code>transition: background-color 0.25s ease, transform 0.25s ease;</code> to <code>.cta</code> (not the hover rule).",test:function(css,doc,win){var n=norm(css);return n.indexOf("transition:")>=0&&n.indexOf("0.25s")>=0&&n.indexOf("transform")>=0;}},
  {label:"Hover lifts the button by -2px",fix:"In <code>.cta:hover</code> add <code>transform: translateY(-2px);</code>.",test:function(css,doc,win){return norm(css).indexOf(":hover")>=0&&norm(css).indexOf("translatey(-2px)")>=0;}},
  {label:"Hover darkens the background",fix:"In <code>.cta:hover</code> add a darker <code>background-color: #1d4ed8;</code>.",test:function(css,doc,win){var n=norm(css);var i=n.indexOf(":hover");return i>=0&&n.slice(i).indexOf("background")>=0;}}
 ]}
],
quiz:[
{q:"Which properties are cheapest (smoothest) to animate?",opts:["<code>width</code> and <code>margin</code>","<code>transform</code> and <code>opacity</code>","<code>font-size</code> and <code>top</code>","All properties animate equally"],a:1,why:"<code>transform</code> and <code>opacity</code> can run on the GPU compositor without re-laying-out the page. Animating width/margin/top forces the browser to recompute layout every frame — visibly janky on large pages.",wrong:"Properties that trigger <strong>layout</strong> (width, margin, top, font-size) repaint the page each frame. <code>transform</code> and <code>opacity</code> are composited — butter-smooth by comparison."},
{q:"A transition is declared but nothing glides — the hover change still snaps. Most likely cause?",opts:["The transition is on the <code>:hover</code> rule instead of the base element","Durations over 300ms never animate","Transitions only work at night","CSS cannot animate <code>background-color</code>"],a:0,why:"The <code>transition</code> declaration must live on the <strong>base element</strong> so it is active in both states. Put it only inside <code>:hover</code> and it vanishes the moment the pointer leaves — animating in, snapping out (or not applying at all).",wrong:"Check <em>where</em> the transition is declared. It belongs on the base selector (<code>.btn</code>), so it applies before <em>and</em> after the state change — not inside <code>.btn:hover</code>."},
{q:"What does <code>@media (prefers-reduced-motion: reduce)</code> protect?",opts:["Battery life on laptops","Users who need motion minimized for vestibular/accessibility reasons","Print rendering","SEO rankings"],a:1,why:"Continuous motion can cause discomfort or nausea for people with vestibular disorders. This query detects the user's OS-level “reduce motion” setting so you can disable animations and transitions for them — an accessibility standard.",wrong:"It is an <strong>accessibility</strong> feature: it honours the user's system setting to minimise motion. Paste the reduced-motion reset block into real projects to neutralise your transitions and animations for those users."}
],
project:true
}
];

var PROJECT={
title:"Final project: a modern responsive website",
intro:`Everything comes together: build a complete, modern one-page website for a fictional coffee studio — <strong>“Northbeam Coffee”</strong> — using the HTML provided. Your job is the CSS: a flex navbar, a gradient hero, a card grid, fluid/responsive behaviour, hover polish, and safe motion. Edit the CSS (you may tweak the HTML too), then check each milestone. Aim for a site that looks intentional at phone <em>and</em> desktop widths.`,
starterHtml:`<header class="site-header">
  <a class="logo" href="#">Northbeam Coffee</a>
  <nav class="main-nav">
    <a href="#menu">Menu</a>
    <a href="#story">Our story</a>
    <a href="#visit">Visit</a>
  </nav>
</header>

<section class="hero">
  <h1>Slow coffee,<br>fast mornings.</h1>
  <p>Small-batch beans, roasted in-house every Tuesday and Friday. First bag is on us.</p>
  <a class="cta" href="#menu">See the menu</a>
</section>

<section class="menu" id="menu">
  <h2>House favourites</h2>
  <div class="cards">
    <article class="card">
      <h3>Ember Espresso</h3>
      <p>Double shot of our Tuesday roast. Bright, syrupy, gone in three sips.</p>
      <p class="price">$3.50</p>
    </article>
    <article class="card featured">
      <h3>Cloud Flat White</h3>
      <p>Velvet steamed milk over a ristretto. The one everyone photographs.</p>
      <p class="price">$4.75</p>
    </article>
    <article class="card">
      <h3>Night Shift Mocha</h3>
      <p>Espresso, dark chocolate and a whisper of smoked salt.</p>
      <p class="price">$5.25</p>
    </article>
  </div>
</section>

<footer class="site-footer" id="visit">
  <p>Northbeam Coffee · 14 Harbour Lane · Open daily 7am–9pm</p>
</footer>`,
starterCss:`/* Northbeam Coffee — your stylesheet starts here.
   Tips: * { box-sizing: border-box; }  ·  use rem and clamp()
   ·  gap beats margins  ·  include the reduced-motion block. */

/* TODO 1 — base page styles + box-sizing reset */

body {
  font-family: Georgia, serif;
  color: #1e293b;
  background: #f8f5f0;
}

/* TODO 2 — flex header: logo left, nav right, centered cross-axis */

/* TODO 3 — gradient hero with fluid type (clamp) and a pill CTA */

/* TODO 4 — card grid: auto-fit minmax(230px, 1fr), gap, box model polish */

/* TODO 5 — motion: transitions, hover lift, focus style, keyframes */

/* TODO 6 — responsive tweaks under ~640px + reduced-motion block */`,
milestones:[
{title:"Milestone 1 — Navbar with Flexbox",desc:"Header is a flex row: logo and nav at opposite edges, vertically centered, links spaced with gap and no underlines.",checks:[
 {label:"Header uses display:flex with space-between",fix:"Set <code>.site-header { display:flex; justify-content: space-between; align-items: center; }</code>.",test:function(css,doc,win){return cs(doc,win,".site-header","display")==="flex"&&cs(doc,win,".site-header","justifyContent")==="space-between";}},
 {label:"Nav links are spaced (gap) and underline-free",fix:"Make <code>.main-nav</code> a flex row with <code>gap: 20px;</code> and remove link underlines with <code>text-decoration: none;</code>.",test:function(css,doc,win){return cs(doc,win,".main-nav","display")==="flex"&&cs(doc,win,".main-nav","columnGap")==="20px"&&cs(doc,win,".main-nav a","textDecorationLine")==="none";}}
]},
{title:"Milestone 2 — Gradient hero + fluid type",desc:"Hero has a linear-gradient background, light text, centered content, and a clamp()-sized heading that scales fluidly.",checks:[
 {label:"Hero background is a linear gradient",fix:"Give <code>.hero</code> a <code>background: linear-gradient(…)</code> with two warm coffee tones.",test:function(css,doc,win){return cs(doc,win,".hero","backgroundImage").indexOf("linear-gradient")>=0;}},
 {label:"Hero heading uses clamp() fluid sizing",fix:"Set <code>.hero h1 { font-size: clamp(2rem, 6vw, 3.4rem); }</code> (or similar min/preferred/max values).",test:function(css,doc,win){return norm(css).indexOf("clamp(")>=0;}},
 {label:"Hero text is light and centered",fix:"Set <code>color:</code> to white-ish and <code>text-align: center;</code> on <code>.hero</code>.",test:function(css,doc,win){return cs(doc,win,".hero","textAlign")==="center";}}
]},
{title:"Milestone 3 — Card grid with the box model",desc:"Cards sit in a self-wrapping grid (auto-fit, minmax ≥200px), each with padding, border/radius and a shadow. The featured card stands out.",checks:[
 {label:"Cards use an auto-fit minmax grid",fix:"Write <code>.cards { display:grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 18px; }</code>.",test:function(css,doc,win){var n=norm(css);return cs(doc,win,".cards","display")==="grid"&&n.indexOf("auto-fit")>=0&&n.indexOf("minmax(")>=0;}},
 {label:"Cards have padding, radius and shadow",fix:"Give <code>.card</code> <code>padding</code>, <code>border</code> or <code>border-radius</code>, and a <code>box-shadow</code>.",test:function(css,doc,win){return parseFloat(cs(doc,win,".card","paddingTop"))>=12&&cs(doc,win,".card","boxShadow")!=="none";}},
 {label:"Featured card looks distinct",fix:"Style <code>.card.featured</code> differently — stronger border, different background, or a slight scale.",test:function(css,doc,win){return norm(css).indexOf(".featured")>=0||cssHas(css,".card.featured");}}
]},
{title:"Milestone 4 — Polish, motion & responsiveness",desc:"Hover states glide with transitions, keyboard focus is visible, motion respects prefers-reduced-motion, and the layout adapts under ~640px.",checks:[
 {label:"Interactive elements transition smoothly",fix:"Add <code>transition: … 0.25s …</code> to the CTA and/or cards (base rule, not the hover rule).",test:function(css,doc,win){return norm(css).indexOf("transition:")>=0;}},
 {label:"Hover effect uses transform",fix:"Add a <code>:hover</code> rule with <code>transform: translateY(…)</code> or <code>scale(…)</code> on cards or the CTA.",test:function(css,doc,win){var n=norm(css);var i=n.indexOf(":hover");return i>=0&&n.slice(i).indexOf("transform")>=0;}},
 {label:"Visible :focus-visible style exists",fix:"Add <code>a:focus-visible, .cta:focus-visible { outline: 3px solid …; }</code> so keyboard users can see focus.",test:function(css,doc,win){return norm(css).indexOf(":focus-visible")>=0;}},
 {label:"Reduced-motion media query included",fix:"Paste the <code>@media (prefers-reduced-motion: reduce)</code> block from Lesson 8 into your CSS.",test:function(css,doc,win){return norm(css).indexOf("prefers-reduced-motion")>=0;}},
 {label:"Small-screen adaptation exists",fix:"Add a <code>@media (max-width: …px)</code> or stacking rules so the header/hero work at phone widths.",test:function(css,doc,win){var n=norm(css);return n.indexOf("@media")>=0&&(/max-width|min-width/.test(n));}}
]}
]};

/* ---------- Course engine ---------- */
var KEY="lc-css-course-v1";
var PREVIEW_BASE="body{margin:0;padding:20px;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#1e293b;background:#f4f6fa;line-height:1.55}h1,h2,h3,p{margin-top:0}a{color:#2563eb}";
function defaultState(){return {code:{},passed:{},quiz:{},done:{},project:{html:"",css:"",ms:{}}};}
function loadState(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.code)return s;}catch(e){}return defaultState();}
var state=loadState();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
if(!state.project.html){state.project.html=PROJECT.starterHtml;state.project.css=PROJECT.starterCss;}
var currentId=null;
function lessonById(id){for(var i=0;i<LESSONS.length;i++)if(LESSONS[i].id===id)return LESSONS[i];return LESSONS[0];}
function quizAnswered(lesson){var n=0;lesson.quiz.forEach(function(q,i){if(state.quiz[lesson.id+":"+i]!==undefined)n++;});return n;}
function quizCorrect(lesson){var n=0;lesson.quiz.forEach(function(q,i){if(state.quiz[lesson.id+":"+i]===q.a)n++;});return n;}
function exercisesPassed(lesson){var n=0;lesson.exercises.forEach(function(e){if(state.passed[e.id])n++;});return n;}
function milestonesPassed(){var n=0;PROJECT.milestones.forEach(function(m,i){if(state.project.ms["m"+i])n++;});return n;}
function isComplete(lesson){
  if(exercisesPassed(lesson)!==lesson.exercises.length)return false;
  if(quizAnswered(lesson)!==lesson.quiz.length)return false;
  if(lesson.project&&milestonesPassed()!==PROJECT.milestones.length)return false;
  return true;
}
function refreshDone(){LESSONS.forEach(function(l){state.done[l.id]=isComplete(l);});}
function totalXP(){
  var xp=0;
  LESSONS.forEach(function(l){l.exercises.forEach(function(e){if(state.passed[e.id])xp+=e.xp;});xp+=quizCorrect(l)*10;});
  xp+=milestonesPassed()*25;
  return xp;
}
function maxXP(){
  var xp=0;
  LESSONS.forEach(function(l){l.exercises.forEach(function(e){xp+=e.xp;});xp+=l.quiz.length*10;});
  xp+=PROJECT.milestones.length*25;
  return xp;
}
function remainingText(lesson){
  var parts=[];
  var ep=exercisesPassed(lesson);
  if(ep<lesson.exercises.length)parts.push((lesson.exercises.length-ep)+" exercise"+(lesson.exercises.length-ep>1?"s":"")+" left");
  var qa=quizAnswered(lesson);
  if(qa<lesson.quiz.length)parts.push((lesson.quiz.length-qa)+" quiz question"+(lesson.quiz.length-qa>1?"s":"")+" unanswered");
  if(lesson.project){var mp=milestonesPassed();if(mp<PROJECT.milestones.length)parts.push((PROJECT.milestones.length-mp)+" project milestone"+(PROJECT.milestones.length-mp>1?"s":"")+" left");}
  return parts.join(" · ");
}

/* ----- Sidebar ----- */
function renderNav(){
  refreshDone();save();
  var nav=document.getElementById("lessonNav");
  var doneCount=0,html="";
  LESSONS.forEach(function(l){
    var done=!!state.done[l.id];if(done)doneCount++;
    var status=done?'<span class="ok">Done ✓</span>':(quizAnswered(l)>0?quizCorrect(l)+"/"+l.quiz.length+" quiz":"Not started");
    html+='<button type="button" class="lesson-nav-btn'+(l.id===currentId?" active":"")+(done?" done":"")+'" data-lesson="'+l.id+'">'
      +'<span class="ln-num">'+(done?"✓":String(l.num).padStart(2,"0"))+'</span>'
      +'<span class="ln-txt"><b>'+esc(l.title)+'</b><small>≈'+l.mins+' min · '+l.exercises.length+' exercise'+(l.exercises.length>1?"s":"")+" · "+l.quiz.length+' questions</small></span>'
      +'<span class="ln-status">'+status+'</span></button>';
  });
  nav.innerHTML=html;
  nav.querySelectorAll("[data-lesson]").forEach(function(b){
    b.addEventListener("click",function(){showLesson(b.getAttribute("data-lesson"),true);});
  });
  var pct=Math.round(doneCount/LESSONS.length*100);
  document.getElementById("overallBar").style.width=pct+"%";
  document.getElementById("overallBarWrap").setAttribute("aria-valuenow",String(pct));
  document.getElementById("overallLabel").textContent=doneCount+" of "+LESSONS.length+" lessons complete";
  document.getElementById("overallPct").textContent=pct+"%";
  document.getElementById("xpTotal").textContent=totalXP()+" XP";
}

/* ----- Preview helpers ----- */
function buildDoc(html,css,project){
  var style=project?css:(PREVIEW_BASE+"\n"+css);
  return "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<style>\n"+style+"\n</style>\n</head>\n<body>\n"+html+"\n</body>\n</html>";
}
function setPreview(iframe,html,css,project){
  if(!iframe)return;
  iframe.srcdoc=buildDoc(html,css,project);
}
function renderForGrading(html,css,project){
  var iframe=document.createElement("iframe");
  iframe.setAttribute("sandbox","allow-same-origin");
  iframe.style.cssText="position:fixed;left:-10000px;top:0;width:900px;height:600px;visibility:hidden";
  document.body.appendChild(iframe);
  var doc=iframe.contentDocument;
  doc.open();doc.write(buildDoc(html,css,project));doc.close();
  return {doc:doc,win:iframe.contentWindow,iframe:iframe};
}
function loadDoc(iframe,html,css,project){
  var ctx=renderForGrading(html,css,project);
  setTimeout(function(){try{ctx.iframe.remove();}catch(e){}},800);
  return Promise.resolve(ctx);
}
function debounce(fn,ms){var t=null;return function(){var a=arguments,c=this;clearTimeout(t);t=setTimeout(function(){fn.apply(c,a);},ms);};}
function resultsHTML(checks,results){
  var h="";
  results.forEach(function(r,i){
    h+='<div class="test-row '+(r.pass?"pass":"fail")+'"><span class="t-ico">'+(r.pass?"✓":"✕")+'</span><span class="t-txt">'+checks[i].label+(r.pass?"":'<span class="t-fix">'+checks[i].fix+'</span>')+'</span></div>';
  });
  return h;
}

/* ----- Lesson rendering ----- */
function sectionHTML(s){
  var h="<h3>"+s.h+"</h3>";
  if(s.b)h+=s.b;
  if(s.code)h+='<pre class="ex-code">'+esc(s.code)+"</pre>";
  if(s.b2)h+=s.b2;
  if(s.visual)h+='<div class="visual-demo"><div class="vd-label">Visual example</div>'+s.visual+"</div>";
  if(s.tip)h+='<div class="callout tip"><b>Tip</b><p>'+s.tip+"</p></div>";
  if(s.warn)h+='<div class="callout warn"><b>Watch out</b><p>'+s.warn+"</p></div>";
  if(s.info)h+='<div class="callout info"><b>Good to know</b><p>'+s.info+"</p></div>";
  return h;
}
function exerciseHTML(ex){
  var passed=!!state.passed[ex.id];
  var code=state.code[ex.id]!==undefined?state.code[ex.id]:ex.starter;
  return '<div class="ex-card" id="card-'+ex.id+'">'
    +'<div class="ex-head"><span class="ph-tag">EXERCISE</span><b>'+esc(ex.title)+'</b><span style="font-size:12.5px;color:var(--muted-2)">≈'+ex.mins+' min · '+ex.xp+' XP</span>'
    +(passed?'<span class="done-badge">✓ Completed</span>':"")+'</div>'
    +'<div class="ex-prompt">'+ex.prompt+'</div>'
    +'<div class="html-snippet"><span class="hs-lbl">HTML on the page (already written for you)</span>'+esc(ex.html)+'</div>'
    +'<div class="css-editor-label">Your CSS — edits preview live below</div>'
    +'<textarea class="css-editor" id="css-'+ex.id+'" spellcheck="false" aria-label="CSS for '+esc(ex.title)+'">'+esc(code)+'</textarea>'
    +'<div class="hint-box" id="hint-'+ex.id+'" hidden></div>'
    +'<div class="solution-box" id="sol-'+ex.id+'" hidden><div class="sol-lbl">Solution — try it yourself first, then compare:</div><pre class="ex-code">'+esc(ex.solution)+'</pre><button type="button" class="btn btn-ghost btn-sm" style="margin-top:10px" data-loadsol="'+ex.id+'">Load solution into editor</button></div>'
    +'<div class="preview-wrap"><div class="preview-lbl"><span class="live-dot"></span> Live preview</div>'
    +'<iframe class="preview-frame" id="prev-'+ex.id+'" title="Live preview for '+esc(ex.title)+'" sandbox="allow-same-origin"></iframe></div>'
    +'<div class="ex-results" id="res-'+ex.id+'"></div>'
    +'<div class="ex-foot">'
    +'<button type="button" class="btn btn-primary btn-sm" data-check="'+ex.id+'">Check my CSS</button>'
    +'<button type="button" class="btn btn-ghost btn-sm" data-hint="'+ex.id+'">Hint</button>'
    +'<button type="button" class="btn btn-ghost btn-sm" data-sol="'+ex.id+'">Show solution</button>'
    +'<span class="status-txt" id="stat-'+ex.id+'">'+(passed?"Completed — nice work!":"")+'</span>'
    +'</div></div>';
}
function quizHTML(lesson){
  var letters=["A","B","C","D"];
  var h="";
  lesson.quiz.forEach(function(q,qi){
    var chosen=state.quiz[lesson.id+":"+qi];
    var answered=chosen!==undefined;
    var cls=answered?(chosen===q.a?" answered-correct":" answered-wrong"):"";
    h+='<div class="quiz-card'+cls+'" id="quiz-'+lesson.id+'-'+qi+'">'
      +'<div class="quiz-q"><span style="color:var(--muted-2);font-family:JetBrains Mono,monospace;font-size:12px;margin-right:8px">Q'+(qi+1)+'</span>'+q.q+'</div>'
      +'<div class="quiz-opts">';
    q.opts.forEach(function(opt,oi){
      var oc="";
      if(answered&&oi===q.a)oc=" is-correct";
      if(answered&&oi===chosen&&oi!==q.a)oc=" is-wrong";
      h+='<button type="button" class="quiz-opt'+oc+'" data-quiz="'+lesson.id+'" data-q="'+qi+'" data-o="'+oi+'"'+(answered?" disabled":"")+'><span class="opt-letter">'+letters[oi]+'</span><span>'+opt+'</span></button>';
    });
    h+="</div>";
    if(answered){
      var good=chosen===q.a;
      h+='<div class="quiz-feedback '+(good?"good":"bad")+'"><b>'+(good?"Correct! ":"Not quite — the correct answer is "+letters[q.a]+". ")+'</b>'+(good?q.why:q.wrong)+'</div>';
    }
    h+="</div>";
  });
  return h;
}
function quizBarHTML(lesson){
  var ans=quizAnswered(lesson),cor=quizCorrect(lesson);
  var msg=ans<lesson.quiz.length?"Answer every question to see your score. Instant feedback explains each answer as you go.":(cor===lesson.quiz.length?"Perfect score — outstanding!":cor>=lesson.quiz.length-1?"Strong work. Review the explanations above for the one you missed.":"Good effort — re-read the feedback above, then try the questions again by resetting? (Answers lock per visit; use Reset progress to retry the whole course.)");
  return '<div class="quiz-score-bar"><div><b>Quiz: '+cor+" / "+lesson.quiz.length+'</b><small>'+msg+'</small></div><span style="margin-left:auto" class="ph-tag">+10 XP per correct answer</span></div>';
}
function completeHTML(lesson){
  if(isComplete(lesson)){
    return '<div class="complete-banner"><h3>🎉 Lesson '+(lesson.num)+' complete!</h3><p>You finished every exercise and answered all '+lesson.quiz.length+" quiz questions ("+quizCorrect(lesson)+"/"+lesson.quiz.length+" correct). "+(lesson.num<8?"Head to the next lesson when you're ready.":"You have completed the entire CSS course — time to build something of your own!")+'</p></div>';
  }
  return '<div class="complete-banner locked" id="completeBanner"><h3>Finish this lesson to complete it</h3><p id="completeRemain">'+esc(remainingText(lesson))+'</p></div>';
}
function projectHTML(){
  var ms=state.project.ms||{};
  var h='<h3 style="font-family:Space Grotesk,sans-serif;font-size:22px;margin:34px 0 6px">Final project — Northbeam Coffee website</h3>'
    +'<div class="lesson-body"><p>'+PROJECT.intro+'</p></div>'
    +'<div class="project-editors">'
    +'<div class="pe-box"><div class="css-editor-label">HTML — editable</div><textarea class="css-editor" id="projHtml" spellcheck="false" aria-label="Project HTML">'+esc(state.project.html)+'</textarea></div>'
    +'<div class="pe-box"><div class="css-editor-label">CSS — your masterpiece</div><textarea class="css-editor" id="projCss" spellcheck="false" aria-label="Project CSS">'+esc(state.project.css)+'</textarea></div>'
    +'</div>'
    +'<div class="preview-wrap" style="border:1px solid var(--border-strong);border-radius:14px;overflow:hidden"><div class="preview-lbl"><span class="live-dot"></span> Live preview</div>'
    +'<iframe class="preview-frame tall" id="projPrev" title="Project website preview" sandbox="allow-same-origin"></iframe></div>'
    +'<div class="milestone-list">';
  PROJECT.milestones.forEach(function(m,mi){
    var passed=!!ms["m"+mi];
    h+='<div class="milestone'+(passed?" passed":"")+'" id="ms-'+mi+'"><span class="ms-ico">'+(passed?"✓":String(mi+1))+'</span>'
      +'<div style="flex:1"><b>'+esc(m.title)+'</b><p>'+m.desc+'</p><div id="msres-'+mi+'"></div>'
      +'<button type="button" class="btn btn-ghost btn-sm" style="margin-top:10px" data-ms="'+mi+'">'+(passed?"Re-check milestone":"Check milestone")+'</button></div></div>';
  });
  h+="</div>";
  return h;
}
function showLesson(id,scroll){
  var lesson=lessonById(id);currentId=lesson.id;
  renderNav();
  var reader=document.getElementById("lessonReader");
  var totalExXP=lesson.exercises.reduce(function(a,e){return a+e.xp;},0)+(lesson.project?PROJECT.milestones.length*25:0);
  var h="";
  h+='<p class="lr-kicker">Lesson '+lesson.num+' of 8 · CSS Course</p>';
  h+="<h2>"+esc(lesson.title)+"</h2>";
  h+='<p class="lr-sub">'+esc(lesson.sub)+"</p>";
  h+='<div class="lr-chips"><span class="lr-chip hl">≈ '+lesson.mins+' minutes</span><span class="lr-chip">'+esc(lesson.breakdown)+'</span><span class="lr-chip">'+lesson.exercises.length+' exercise'+(lesson.exercises.length>1?"s":"")+(lesson.project?" + project":"")+'</span><span class="lr-chip">'+lesson.quiz.length+' quiz questions</span><span class="lr-chip">'+totalExXP+' XP available</span></div>';
  h+='<div class="objectives"><b>By the end you will be able to</b><ul>';
  lesson.objectives.forEach(function(o){h+="<li>"+o+"</li>";});
  h+="</ul></div>";
  h+='<div class="lesson-body">';
  lesson.sections.forEach(function(s){h+=sectionHTML(s);});
  h+="<h3>Practice — write CSS, watch it change</h3><p>Each exercise gives you ready-made HTML and a starter stylesheet. Edit the CSS and the preview updates live. When it looks right, press <strong>Check my CSS</strong> — instant feedback tells you exactly what passed and how to fix what didn't.</p>";
  h+="</div>";
  lesson.exercises.forEach(function(ex){h+=exerciseHTML(ex);});
  if(lesson.project)h+=projectHTML();
  h+='<div class="lesson-body"><h3>Quick quiz</h3><p>Three questions, instant feedback. Each wrong answer explains the common mistake behind it — that is where the learning happens.</p></div>';
  h+='<div id="quizZone">'+quizHTML(lesson)+quizBarHTML(lesson)+"</div>";
  h+='<div id="completeZone">'+completeHTML(lesson)+"</div>";
  var idx=LESSONS.indexOf(lesson);
  h+='<div class="lesson-footer-nav">'
    +(idx>0?'<button type="button" class="btn btn-ghost" data-nav="prev">← Lesson '+(lesson.num-1)+'</button>':'<span></span>')
    +(idx<LESSONS.length-1?'<button type="button" class="btn btn-primary" data-nav="next">Next lesson →</button>':'<a class="btn btn-primary" href="#css-course">Back to top ↑</a>')
    +"</div>";
  reader.innerHTML=h;
  wireLesson(lesson);
  if(scroll){
    var y=reader.getBoundingClientRect().top+window.scrollY-84;
    window.scrollTo({top:Math.max(y,0),behavior:"smooth"});
  }
}
function wireLesson(lesson){
  /* exercises */
  lesson.exercises.forEach(function(ex){
    var ta=document.getElementById("css-"+ex.id);
    var prev=document.getElementById("prev-"+ex.id);
    if(ta){
      setPreview(prev,ex.html,ta.value,false);
      var upd=debounce(function(){state.code[ex.id]=ta.value;save();setPreview(prev,ex.html,ta.value,false);},350);
      ta.addEventListener("input",function(){state.code[ex.id]=ta.value;save();upd();});
    }
    var hintBtn=document.querySelector('[data-hint="'+ex.id+'"]');
    var hintIdx=0;
    if(hintBtn)hintBtn.addEventListener("click",function(){
      var hb=document.getElementById("hint-"+ex.id);
      if(hintIdx>=ex.hints.length){hb.hidden=false;hb.innerHTML="<b>Last hint:</b> "+ex.hints[ex.hints.length-1];return;}
      hb.hidden=false;hb.innerHTML="<b>Hint "+(hintIdx+1)+" of "+ex.hints.length+":</b> "+ex.hints[hintIdx];hintIdx++;
    });
    var solBtn=document.querySelector('[data-sol="'+ex.id+'"]');
    if(solBtn)solBtn.addEventListener("click",function(){var sb=document.getElementById("sol-"+ex.id);sb.hidden=!sb.hidden;});
    var loadBtn=document.querySelector('[data-loadsol="'+ex.id+'"]');
    if(loadBtn)loadBtn.addEventListener("click",function(){
      ta.value=ex.solution;state.code[ex.id]=ex.solution;save();setPreview(prev,ex.html,ex.solution,false);
    });
    var checkBtn=document.querySelector('[data-check="'+ex.id+'"]');
    if(checkBtn)checkBtn.addEventListener("click",function(){
      checkBtn.disabled=true;checkBtn.textContent="Checking…";
      var cssVal=ta.value;
      loadDoc(prev,ex.html,cssVal,false).then(function(ctx){
        var results=ex.checks.map(function(c){
          var pass=false;try{pass=!!c.test(cssVal,ctx.doc,ctx.win);}catch(e){pass=false;}
          return {pass:pass};
        });
        var all=results.every(function(r){return r.pass;});
        document.getElementById("res-"+ex.id).innerHTML='<div class="ex-results-inner" style="padding:4px 18px 14px">'+resultsHTML(ex.checks,results)+"</div>";
        if(all&&!state.passed[ex.id]){
          state.passed[ex.id]=true;save();
          var card=document.getElementById("card-"+ex.id);
          var head=card.querySelector(".ex-head");
          if(head&&!head.querySelector(".done-badge"))head.insertAdjacentHTML("beforeend",'<span class="done-badge">✓ Completed</span>');
          document.getElementById("stat-"+ex.id).textContent="Completed · +"+ex.xp+" XP";
        }
        document.getElementById("stat-"+ex.id).textContent=all?"✓ All checks passed · +"+ex.xp+" XP":"Keep going — fix the ✕ items above.";
        checkBtn.disabled=false;checkBtn.textContent="Check my CSS";
        refreshChrome(lesson);
      });
    });
  });
  /* project */
  if(lesson.project){
    var pHtml=document.getElementById("projHtml"),pCss=document.getElementById("projCss"),pPrev=document.getElementById("projPrev");
    if(pHtml){
      setPreview(pPrev,pHtml.value,pCss.value,true);
      var updP=debounce(function(){setPreview(pPrev,pHtml.value,pCss.value,true);},400);
      pHtml.addEventListener("input",function(){state.project.html=pHtml.value;save();updP();});
      pCss.addEventListener("input",function(){state.project.css=pCss.value;save();updP();});
      document.querySelectorAll("[data-ms]").forEach(function(btn){
        btn.addEventListener("click",function(){
          var mi=parseInt(btn.getAttribute("data-ms"),10);
          var m=PROJECT.milestones[mi];
          btn.disabled=true;btn.textContent="Checking…";
          loadDoc(pPrev,pHtml.value,pCss.value,true).then(function(ctx){
            var results=m.checks.map(function(c){
              var pass=false;try{pass=!!c.test(pCss.value,ctx.doc,ctx.win,pHtml.value);}catch(e){pass=false;}
              return {pass:pass};
            });
            var all=results.every(function(r){return r.pass;});
            document.getElementById("msres-"+mi).innerHTML='<div style="margin-top:10px">'+resultsHTML(m.checks,results)+"</div>";
            if(all){
              state.project.ms["m"+mi]=true;save();
              var card=document.getElementById("ms-"+mi);card.classList.add("passed");
              card.querySelector(".ms-ico").textContent="✓";
            }
            btn.disabled=false;btn.textContent=all?"Re-check milestone":"Check milestone";
            refreshChrome(lesson);
          });
        });
      });
    }
  }
  /* quiz */
  document.querySelectorAll("[data-quiz]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var qid=btn.getAttribute("data-quiz"),qi=parseInt(btn.getAttribute("data-q"),10),oi=parseInt(btn.getAttribute("data-o"),10);
      state.quiz[qid+":"+qi]=oi;save();
      var card=document.getElementById("quiz-"+qid+"-"+qi);
      var qobj=lessonById(qid).quiz[qi];
      var letters=["A","B","C","D"];
      var good=oi===qobj.a;
      card.classList.remove("answered-correct","answered-wrong");
      card.classList.add(good?"answered-correct":"answered-wrong");
      card.querySelectorAll(".quiz-opt").forEach(function(o){
        o.disabled=true;
        var thisOi=parseInt(o.getAttribute("data-o"),10);
        if(thisOi===qobj.a)o.classList.add("is-correct");
        else if(thisOi===oi)o.classList.add("is-wrong");
      });
      var fb=document.createElement("div");
      fb.className="quiz-feedback "+(good?"good":"bad");
      fb.innerHTML="<b>"+(good?"Correct! ":"Not quite — the correct answer is "+letters[qobj.a]+". ")+"</b>"+(good?qobj.why:qobj.wrong);
      card.appendChild(fb);
      var zone=document.getElementById("quizZone");
      zone.children[zone.children.length-1].outerHTML=quizBarHTML(lesson);
      refreshChrome(lesson);
    });
  });
  /* prev / next */
  var navB=document.querySelector("[data-nav]");
  document.querySelectorAll("[data-nav]").forEach(function(b){
    b.addEventListener("click",function(){
      var idx=LESSONS.indexOf(lesson);
      var target=b.getAttribute("data-nav")==="next"?LESSONS[idx+1]:LESSONS[idx-1];
      if(target)showLesson(target.id,true);
    });
  });
}
function refreshChrome(lesson){
  renderNav();
  var cz=document.getElementById("completeZone");
  if(cz)cz.innerHTML=completeHTML(lesson);
}

/* ----- Reset + init ----- */
document.getElementById("resetProgressBtn").addEventListener("click",function(){
  if(!window.confirm("Reset all CSS course progress, saved code and quiz answers?"))return;
  try{localStorage.removeItem(KEY);}catch(e){}
  state=defaultState();
  state.project.html=PROJECT.starterHtml;state.project.css=PROJECT.starterCss;
  save();
  showLesson("l1",true);
});
refreshDone();save();
var firstIncomplete=null;
for(var i=0;i<LESSONS.length;i++){if(!state.done[LESSONS[i].id]){firstIncomplete=LESSONS[i].id;break;}}
showLesson(firstIncomplete||"l1",false);
})();
