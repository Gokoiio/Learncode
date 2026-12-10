
(function(){
"use strict";
/* ============ HTML Course engine ============ */
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function has(doc,sel){return !!doc.querySelector(sel);}
function count(doc,sel){return doc.querySelectorAll(sel).length;}
function txtInc(doc,sel,sub){var el=doc.querySelector(sel);return !!el&&el.textContent.toLowerCase().indexOf(sub.toLowerCase())>=0;}
function attrEq(doc,sel,attr,val){var el=doc.querySelector(sel);return !!el&&(el.getAttribute(attr)||"")===val;}
function attrHas(doc,sel,attr,sub){var el=doc.querySelector(sel);return !!el&&(el.getAttribute(attr)||"").indexOf(sub)>=0;}

var LESSONS=[
{
id:"l1",num:1,title:"Introduction to HTML & document structure",sub:"What HTML is, how tags work, and the skeleton every page starts from.",mins:12,breakdown:"Read 5 min · Practice 5 min · Quiz 2 min",
objectives:["Explain what HTML does and how elements are built from tags","Write a complete page skeleton: doctype, html, head and body","Set the page title, language and charset correctly","Nest elements properly and use comments well"],
sections:[
{h:"HTML is the structure of the web",
 b:`<p>HTML (HyperText Markup Language) describes <strong>what the content on a page is</strong>: this is a heading, that is a paragraph, this is a link. It is a <em>markup</em> language, not a programming language — you are labelling content, not giving step-by-step instructions.</p><p>Most elements are built from an <strong>opening tag</strong>, the content, and a <strong>matching closing tag</strong>. Some elements (like <code>&lt;img&gt;</code> and <code>&lt;meta&gt;</code>) carry everything in one tag and have no closing counterpart — remember those as “self-closing”.</p><p><strong>Attributes</strong> add extra information to a tag: <code>&lt;a href="…"&gt;</code> says <em>where</em> the link goes, <code>&lt;html lang="en"&gt;</code> says the page language. Attributes always use the pattern <code>name="value"</code> inside the opening tag.</p>`,
 code:`<h1>Opening + content + closing</h1>
<p class="intro">A paragraph with a class attribute.</p>
<img src="cat.jpg" alt="A cat">   <!-- self-closing: no end tag -->`},
{h:"Anatomy of every HTML page",
 b:`<p>Every professional page starts from the same skeleton:</p><ul><li><code>&lt;!DOCTYPE html&gt;</code> — tells the browser this is modern HTML. Always line 1.</li><li><code>&lt;html lang="en"&gt;</code> — wraps the whole document; <code>lang</code> helps screen readers and search engines.</li><li><code>&lt;head&gt;</code> — everything <em>about</em> the page that is not displayed: the <code>&lt;title&gt;</code> shown in the browser tab, the <code>&lt;meta charset="UTF-8"&gt;</code> so characters like é and € render correctly, and the viewport meta for phones.</li><li><code>&lt;body&gt;</code> — everything the visitor actually sees.</li></ul>`,
 code:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My first page</title>
</head>
<body>
  <h1>Hello, web!</h1>
  <p>This is the visible content.</p>
</body>
</html>`},
{h:"Nesting, whitespace and comments",
 b:`<p>Elements nest inside each other like boxes. The rule is strict: <strong>close tags in the reverse order you opened them</strong>. <code>&lt;p&gt;Some &lt;strong&gt;bold&lt;/strong&gt; text&lt;/p&gt;</code> is fine; crossing tags like <code>&lt;p&gt;&lt;strong&gt;text&lt;/p&gt;&lt;/strong&gt;</code> is invalid — browsers will guess at your meaning and often guess wrong.</p><p>Extra spaces, line breaks and indentation in your code are ignored by the browser (they exist for <em>human</em> readers — indent nested elements and your future self will thank you). Comments <code>&lt;!-- like this --&gt;</code> are invisible on the page and perfect for leaving notes:</p>`,
 code:`<!-- Header section: logo + navigation -->
<header>
  <nav>
    <a href="/">Home</a>
  </nav>
</header>

<!-- This paragraph is <strong>broken</strong> nesting — never do this:
<p><strong>Oops</strong></p>  ✓ correct order -->`,
 warn:"<strong>Common mistake:</strong> putting visible content in the <code>&lt;head&gt;</code> or page-info in the <code>&lt;body&gt;</code>. Easy test: if a visitor can <em>see</em> it, it belongs in the body. The title and meta settings belong in the head."}
],
exercises:[
{id:"l1e1",title:"Build the page skeleton",mins:5,xp:40,
 prompt:`Complete the document: add the <strong>doctype</strong>, set <code>lang="en"</code> on <code>&lt;html&gt;</code>, give the page the title <strong>My first page</strong> (in <code>&lt;head&gt;</code>), and put an <code>&lt;h1&gt;</code> reading <strong>Hello, web!</strong> in the body.`,
 starter:`<!-- TODO: doctype first, then html/head/body -->
<html>
<head>
  <!-- TODO: title here -->
</head>
<body>
  <!-- TODO: an h1 with the words Hello, web! -->
</body>
</html>`,
 solution:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My first page</title>
</head>
<body>
  <h1>Hello, web!</h1>
</body>
</html>`,
 hints:["Line 1 of every HTML file: <code>&lt;!DOCTYPE html&gt;</code>","The html tag carries the language: <code>&lt;html lang=\"en\"&gt;</code>","Titles live in the head: <code>&lt;title&gt;My first page&lt;/title&gt;</code>"],
 checks:[
  {label:"Document starts with the doctype",fix:"Add <code>&lt;!DOCTYPE html&gt;</code> as the very first line.",test:function(code,doc){return code.trim().toLowerCase().indexOf("<!doctype html>")===0;}},
  {label:"Html element declares lang=\"en\"",fix:"Write <code>&lt;html lang=\"en\"&gt;</code>.",test:function(code,doc){return attrEq(doc,"html","lang","en");}},
  {label:"Title reads “My first page”",fix:"Add <code>&lt;title&gt;My first page&lt;/title&gt;</code> inside <code>&lt;head&gt;</code>.",test:function(code,doc){var ok=false;doc.querySelectorAll("title").forEach(function(t){if(t.textContent.toLowerCase().indexOf("my first page")>=0)ok=true;});return ok;}},
  {label:"Body contains an h1 “Hello, web!”",fix:"Add <code>&lt;h1&gt;Hello, web!&lt;/h1&gt;</code> inside <code>&lt;body&gt;</code> (not in the head!).",test:function(code,doc){return txtInc(doc,"body h1","hello, web!");}}
 ]}
],
quiz:[
{q:"What does HTML stand for?",opts:["HyperText Markup Language","HighText Machine Language","Hyperlink Text Mode Language","Home Tool Markup Language"],a:0,why:"<b>HyperText Markup Language.</b> “HyperText” is the links that connect pages; “markup” is the tags that label content.",wrong:"Think <b>HyperText</b> (links) + <b>Markup</b> (tags). The full name is HyperText Markup Language."},
{q:"Where does the <code>&lt;title&gt;</code> element belong?",opts:["In the <code>&lt;body&gt;</code>, at the top","In the <code>&lt;head&gt;</code>","Directly inside <code>&lt;html&gt;</code>, before head","It makes no difference"],a:1,why:"The <code>&lt;head&gt;</code> holds information <em>about</em> the page. The title is shown in the browser tab/search results — it is metadata, not visible page content, so it lives in the head.",wrong:"The title is page <em>information</em>, not page <em>content</em> — anything visitors see goes in <code>&lt;body&gt;</code>, so the title belongs in <code>&lt;head&gt;</code>."},
{q:"Which nesting is correct?",opts:["<code>&lt;p&gt;&lt;strong&gt;text&lt;/p&gt;&lt;/strong&gt;</code>","<code>&lt;strong&gt;&lt;p&gt;text&lt;/strong&gt;&lt;/p&gt;</code>","<code>&lt;p&gt;&lt;strong&gt;text&lt;/strong&gt;&lt;/p&gt;</code>","All of these are fine"],a:2,why:"Tags must close in reverse order (like nesting dolls): open <code>p</code>, open <code>strong</code>, close <code>strong</code>, close <code>p</code>. Crossing tags is invalid HTML.",wrong:"Always close in the <b>reverse order</b> opened: last opened, first closed. Only <code>&lt;p&gt;&lt;strong&gt;text&lt;/strong&gt;&lt;/p&gt;</code> does that."}
]
},
{
id:"l2",num:2,title:"Headings, paragraphs & text formatting",sub:"Structure text so people — and search engines — can scan it instantly.",mins:13,breakdown:"Read 6 min · Practice 5 min · Quiz 2 min",
objectives:["Use h1–h6 in a logical hierarchy with one main heading","Write readable paragraphs and sensible line breaks","Emphasise text semantically with strong, em and mark","Know when b/i differ from their semantic cousins"],
sections:[
{h:"Headings create an outline",
 b:`<p>Headings <code>&lt;h1&gt;</code> through <code>&lt;h6&gt;</code> go from most to least important. Together they form the page's <strong>outline</strong> — the table of contents screen-reader users navigate by, and a signal search engines weight heavily.</p><ul><li>Use <strong>one <code>&lt;h1&gt;</code></strong> per page: the main topic (usually the site/page name).</li><li>Then <code>&lt;h2&gt;</code> sections, <code>&lt;h3&gt;</code> subsections — descending one level at a time, never skipping for visual size.</li><li>If you want a heading bigger or smaller, CSS controls appearance later. Pick the level by <em>meaning</em>, not looks.</li></ul>`,
 code:`<h1>Learn Code</h1>            <!-- the page topic -->
<h2>HTML course</h2>         <!-- a main section -->
<h3>Forms</h3>               <!-- a subsection of it -->
<h2>CSS course</h2>          <!-- next section, back to h2 -->`},
{h:"Paragraphs and emphasis",
 b:`<p><code>&lt;p&gt;</code> is a paragraph — browsers add spacing around it automatically. For meaning inside text:</p><ul><li><code>&lt;strong&gt;</code> — <strong>important</strong> text (great importance, urgency). Rendered bold by default.</li><li><code>&lt;em&gt;</code> — <em>emphasised</em> text, stress on the word. Rendered italic by default.</li><li><code>&lt;mark&gt;</code> — <mark>highlighted</mark> text, like a highlighter pen over relevant words.</li><li><code>&lt;small&gt;</code> — fine print: disclaimers, copyright, side notes.</li><li><code>&lt;code&gt;</code> — a fragment of computer code, shown in a monospace font.</li></ul><p>Prefer <code>strong</code>/<code>em</code> over <code>b</code>/<code>i</code>: <code>b</code> and <code>i</code> only say “looks different” (for things like product names or foreign words), while <code>strong</code>/<code>em</code> tell assistive tech <em>why</em> it stands out.</p>`,
 code:`<p>Please <strong>always save your work</strong> — files are
only stored on this device. A <em>tiny</em> typo can break
a whole page, so check <code>&lt;title&gt;</code> first.</p>
<p><small>© 2026 Learn Code. Demo content.</small></p>`},
{h:"Breaks, rules and quotes",
 b:`<ul><li><code>&lt;br&gt;</code> — a line <em>break within</em> a paragraph (addresses, poems). It is not a paragraph separator; for a new paragraph use another <code>&lt;p&gt;</code>.</li><li><code>&lt;hr&gt;</code> — a thematic break/rule between sections.</li><li><code>&lt;blockquote&gt;</code> — a quoted passage set apart from the body text, optionally with a <code>&lt;cite&gt;</code> naming the source.</li></ul><p>Remember: browsers collapse runs of whitespace (spaces and newlines) into one space. To show multiple lines in text, use <code>&lt;br&gt;</code>; to keep exact spacing use <code>&lt;pre&gt;</code> (preformatted) — sparingly, it is mainly for code blocks and poems.</p>`,
 code:`<p>Northbeam Coffee<br>14 Harbour Lane<br>Open daily 7am–9pm</p>
<hr>
<blockquote>
  <p>The best way to learn HTML is to build a page.</p>
  <cite>— Every web developer ever</cite>
</blockquote>`}
],
exercises:[
{id:"l2e1",title:"Structure an article",mins:5,xp:40,
 prompt:`Build the article outline: an <code>&lt;h1&gt;</code> <strong>Why I ride</strong>, an <code>&lt;h2&gt;</code> <strong>Weekday miles</strong>, a paragraph calling <strong>always fuel up first</strong> important with <code>&lt;strong&gt;</code>, and the word <em>quiet</em> emphasised with <code>&lt;em&gt;</code>.`,
 starter:`<!-- h1, then h2, then a paragraph with strong + em -->
<h1>
  
</h1>
<h2>
  
</h2>
<p>
  
</p>`,
 solution:`<h1>Why I ride</h1>
<h2>Weekday miles</h2>
<p>Riders <strong>always fuel up first</strong>, then enjoy the
<em>quiet</em> roads before the city wakes.</p>`,
 hints:["<code>&lt;h1&gt;Why I ride&lt;/h1&gt;</code> then <code>&lt;h2&gt;Weekday miles&lt;/h2&gt;</code> — check the closing tags match.","Importance: <code>&lt;strong&gt;always fuel up first&lt;/strong&gt;</code>.","Stress: <code>&lt;em&gt;quiet&lt;/em&gt;</code>."],
 checks:[
  {label:"One h1 reads “Why I ride”",fix:"Write <code>&lt;h1&gt;Why I ride&lt;/h1&gt;</code> — exactly one h1 per page.",test:function(code,doc){return count(doc,"h1")===1&&txtInc(doc,"h1","why i ride");}},
  {label:"An h2 reads “Weekday miles”",fix:"Add <code>&lt;h2&gt;Weekday miles&lt;/h2&gt;</code> after the h1.",test:function(code,doc){return txtInc(doc,"h2","weekday miles");}},
  {label:"Paragraph marks “always fuel up first” as strong",fix:"Wrap those words in <code>&lt;strong&gt;…&lt;/strong&gt;</code> inside the paragraph.",test:function(code,doc){return txtInc(doc,"p strong","always fuel up first");}},
  {label:"The word “quiet” is emphasised with em",fix:"Wrap it: <code>&lt;em&gt;quiet&lt;/em&gt;</code>.",test:function(code,doc){return txtInc(doc,"p em","quiet");}}
 ]}
],
quiz:[
{q:"How many <code>&lt;h1&gt;</code> elements should a page have?",opts:["As many as you like for big text","Exactly one main heading","One per section","None — start at h2"],a:1,why:"One <code>&lt;h1&gt;</code> naming the page's main topic. Size is CSS's job later; heading levels describe <em>structure</em>, not appearance.",wrong:"One <b>h1</b> per page = the main topic. Want bigger/smaller headings? That is styling — choose levels by meaning (h1 → h2 → h3 …) and style later."},
{q:"What is the semantic difference between <code>&lt;strong&gt;</code> and <code>&lt;b&gt;</code>?",opts:["None functional — both just bold","<code>strong</code> marks importance; <code>b</code> only draws attention visually","<code>b</code> is for headings only","<code>strong</code> makes text larger"],a:1,why:"<code>&lt;strong&gt;</code> carries meaning (“this matters”) that screen readers may announce with emphasis. <code>&lt;b&gt;</code> is purely visual offset text. Prefer <code>strong</code> for importance.",wrong:"Both usually <em>look</em> bold, but <code>&lt;strong&gt;</code> adds <b>meaning</b> (importance) that assistive tech can convey. Use <code>b</code> only for visual offsets like keywords or product names."},
{q:"Why does pressing Enter many times in your HTML not create blank lines on the page?",opts:["Browsers ignore Enter keys","Whitespace runs collapse into a single space","You need a licence for line breaks","Enter only works in the head"],a:1,why:"HTML collapses whitespace (spaces, tabs, newlines) into single spaces. Use <code>&lt;p&gt;</code> for new paragraphs and <code>&lt;br&gt;</code> for line breaks inside one.",wrong:"Browsers <b>collapse whitespace</b>: sequences of spaces/newlines become one space. Paragraphs come from <code>&lt;p&gt;</code>, in-paragraph breaks from <code>&lt;br&gt;</code>."}
]
},
{
id:"l3",num:3,title:"Links and images",sub:"Connect pages and media: anchors, relative paths, target, alt text and figures.",mins:14,breakdown:"Read 6 min · Practice 6 min · Quiz 2 min",
objectives:["Create links to other sites, files and in-page anchors","Use target and rel safely for new-tab links","Give every image meaningful alt text","Group media with figure and figcaption"],
sections:[
{h:"Links with <a> and href",
 b:`<p>A link is an <code>&lt;a&gt;</code> (anchor) element whose <code>href</code> says where it goes. The href can be:</p><ul><li><strong>Absolute</strong> — a full URL: <code>https://example.com/docs</code>.</li><li><strong>Relative</strong> — a nearby file: <code>about.html</code>, <code>images/team.jpg</code>, <code>../index.html</code>. Most real sites link relatively inside their own pages.</li><li><strong>Fragment</strong> — <code>#menu</code> jumps to the element with <code>id="menu"</code> on the same page.</li><li><strong>Action</strong> — <code>mailto:hello@example.com</code> or <code>tel:+15551234</code> opens the visitor's mail/phone app.</li></ul><p>Write link text that makes sense out of context (“Read the HTML course”, not “click here”) — screen-reader users often jump link to link.</p>`,
 code:`<a href="https://example.com">Visit example.com</a>
<a href="about.html">About us</a>
<a href="#prices">See prices</a>
<a href="mailto:hello@example.com">Email us</a>

<h2 id="prices">Prices</h2>  <!-- fragment target -->`},
{h:"Opening in a new tab — safely",
 b:`<p><code>target="_blank"</code> opens the link in a new tab. Handy for external sites, but add <code>rel="noopener"</code> so the new page cannot script-control the page that opened it (a real security concern), and know that forcing new tabs can annoy users who prefer to choose.</p>`,
 code:`<a href="https://example.com" target="_blank" rel="noopener">
  Example (opens in a new tab)
</a>`},
{h:"Images, alt text and figures",
 b:`<p><code>&lt;img&gt;</code> needs two attributes to be professional: <code>src</code> (where the image lives, like a link's href) and <code>alt</code> (alternative text).</p><ul><li><code>alt</code> is read aloud by screen readers, shown if the image fails to load, and indexed by search engines. Write what the image <em>means</em>: <code>alt="Team reviewing a website on a laptop"</code>, not <code>alt="image1"</code>. Purely decorative images get <code>alt=""</code>.</li><li><code>width</code>/<code>height</code> attributes reserve the image's space while it loads, preventing layout-shift.</li><li><code>loading="lazy"</code> defers off-screen images until they are nearly visible — faster first paint.</li><li>Wrap image + caption in <code>&lt;figure&gt;</code> and <code>&lt;figcaption&gt;</code> so they stay semantically paired.</li></ul>`,
 code:`<figure>
  <img src="images/cafe.jpg"
       alt="Barista pouring latte art at Northbeam Coffee"
       width="800" height="520" loading="lazy">
  <figcaption>Morning rush at Northbeam Coffee.</figcaption>
</figure>`,
 tip:"<strong>Test your alt text:</strong> look away and have someone read <code>alt</code>s aloud — could the listener follow the page? If alt would read as “image” or a filename, rewrite it."}
],
exercises:[
{id:"l3e1",title:"Link the page together",mins:6,xp:50,
 prompt:`Add: a link to <code>https://example.com</code> opening in a <strong>new tab</strong> (with <code>rel="noopener"</code>), an in-page link to <code>#about</code>, and give the About heading <code>id="about"</code> so the jump lands. Then add an image with meaningful <code>alt</code> text inside a <code>&lt;figure&gt;</code> with a <code>&lt;figcaption&gt;</code>.`,
 starter:`<nav>
  <!-- external link opening in a new tab -->
  
  <!-- in-page link to #about -->
  
</nav>

<h2>About us</h2>
<!-- TODO: figure with image + alt + caption -->`,
 solution:`<nav>
  <a href="https://example.com" target="_blank" rel="noopener">Example</a>
  <a href="#about">About</a>
</nav>

<h2 id="about">About us</h2>

<figure>
  <img src="team.jpg" alt="The Learn Code team in the studio">
  <figcaption>Our team in the studio.</figcaption>
</figure>`,
 hints:["New tab needs both: <code>target=\"_blank\"</code> and <code>rel=\"noopener\"</code>.","Fragment links point at an id: <code>href=\"#about\"</code> + <code>id=\"about\"</code> on the target.","<code>&lt;figure&gt;&lt;img … alt=\"…\"&gt;&lt;figcaption&gt;…&lt;/figcaption&gt;&lt;/figure&gt;</code>"],
 checks:[
  {label:"External link opens safely in a new tab",fix:"Use <code>&lt;a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\"&gt;</code>.",test:function(code,doc){return attrEq(doc,'a[href="https://example.com"]',"target","_blank")&&attrHas(doc,'a[href="https://example.com"]',"rel","noopener");}},
  {label:"In-page link points to #about and the target exists",fix:"Link: <code>&lt;a href=\"#about\"&gt;</code> and heading: <code>&lt;h2 id=\"about\"&gt;</code>.",test:function(code,doc){return has(doc,'a[href="#about"]')&&has(doc,"#about");}},
  {label:"Image has descriptive alt text",fix:"Add <code>&lt;img src=\"…\" alt=\"Team …\"&gt;</code> — at least a few words describing the picture.",test:function(code,doc){var el=doc.querySelector("img");return !!el&&(el.getAttribute("alt")||"").trim().length>=8;}},
  {label:"Figure pairs the image with a caption",fix:"Wrap it: <code>&lt;figure&gt;…&lt;img&gt;…&lt;figcaption&gt;…&lt;/figcaption&gt;&lt;/figure&gt;</code>.",test:function(code,doc){return has(doc,"figure figcaption")&&txtInc(doc,"figure figcaption","studio");}}
 ]}
],
quiz:[
{q:"What is <code>alt</code> text for?",opts:["A tooltip shown on hover only","A text alternative spoken by screen readers and shown if the image fails","The image file name","A search keyword stuffer"],a:1,why:"Alt text replaces the image for people who cannot see it — screen readers read it aloud, and it appears if the image fails to load. Decorative images use <code>alt=\"\"</code>.",wrong:"Alt is the <b>text equivalent</b> of the image: read by screen readers, shown when the image breaks. Describe its meaning in a few words — not the filename."},
{q:"A link opens an external site in a new tab. Which attributes make it safe?",opts:["<code>target=\"_blank\" rel=\"noopener\"</code>","<code>target=\"new\"</code> only","<code>rel=\"nofollow\"</code> only","No attributes needed"],a:0,why:"<code>target=\"_blank\"</code> opens the new tab; <code>rel=\"noopener\"</code> severs the new page's ability to script-control your page via <code>window.opener</code> — the safe pairing for external new-tab links.",wrong:"New-tab links need <b>both</b>: <code>target=\"_blank\"</code> to open the tab and <code>rel=\"noopener\"</code> to stop the opened page tampering with yours."},
{q:"What does <code>href=\"#prices\"</code> do?",opts:["Loads a file called #prices","Jumps to the element with id=\"prices\" on this page","Opens the prices page on another site","Adds a bookmark"],a:1,why:"A fragment link (<code>#</code>) navigates within the page to the element whose <code>id</code> matches — pair <code>href=\"#prices\"</code> with <code>id=\"prices\"</code> on the target.",wrong:"Fragments stay <b>on the same page</b>: <code>#prices</code> finds the element with <code>id=\"prices\"</code> and scrolls to it. No such id = nowhere to jump."}
]
},
{
id:"l4",num:4,title:"Lists and tables",sub:"Organise items and data: unordered/ordered lists, definition lists, and proper data tables.",mins:15,breakdown:"Read 6 min · Practice 7 min · Quiz 2 min",
objectives:["Choose ul vs ol by whether order matters","Build nested and definition lists correctly","Structure tables with caption, thead, th and scope","Know when NOT to use a table for layout"],
sections:[
{h:"Lists: order matters or it doesn't",
 b:`<ul><li><code>&lt;ul&gt;</code> — <strong>unordered</strong> list (bullets): ingredients, nav links, feature lists. Order carries no meaning.</li><li><code>&lt;ol&gt;</code> — <strong>ordered</strong> list (numbers): steps, rankings, race results. Add <code>start="3"</code> to begin numbering elsewhere; <code>reversed</code> counts down.</li><li><code>&lt;li&gt;</code> — each item. Lists can <strong>nest</strong>: a <code>&lt;ul&gt;</code> inside an <code>&lt;li&gt;</code> indents as a sub-list.</li><li><code>&lt;dl&gt;</code> definition lists pair terms with definitions: <code>&lt;dt&gt;</code> (term) and <code>&lt;dd&gt;</code> (description) — glossaries, specs, opening hours.</li></ul>`,
 code:`<h2>Pancakes</h2>
<ol>
  <li>Mix flour, eggs and milk.</li>
  <li>Fry 2 minutes per side:
    <ul>
      <li>Medium heat</li>
      <li>Butter the pan first</li>
    </ul>
  </li>
</ol>

<dl>
  <dt>Prep time</dt><dd>10 minutes</dd>
  <dt>Serves</dt><dd>4 people</dd>
</dl>`},
{h:"Tables for tabular data",
 b:`<p>Use a table only when data genuinely has rows and columns (prices, schedules, comparisons) — never for page layout; CSS handles layout.</p><ul><li><code>&lt;caption&gt;</code> — the table's title, first child of the table.</li><li><code>&lt;thead&gt;</code>/<code>&lt;tbody&gt;</code>/<code>&lt;tfoot&gt;</code> — header/body/footer row groups.</li><li><code>&lt;tr&gt;</code> rows containing <code>&lt;th&gt;</code> header cells and <code>&lt;td&gt;</code> data cells.</li><li><code>scope="col"</code> / <code>scope="row"</code> on <code>th</code> tells screen readers what each header labels.</li><li><code>colspan</code>/<code>rowspan</code> let a cell span several columns/rows.</li></ul>`,
 code:`<table>
  <caption>Weekly opening hours</caption>
  <thead>
    <tr><th scope="col">Day</th><th scope="col">Hours</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Mon–Fri</th><td>7am–9pm</td></tr>
    <tr><th scope="row">Sat–Sun</th><td>8am–6pm</td></tr>
  </tbody>
</table>`},
{h:"Spanning cells",
 b:`<p>When a heading or total covers several columns, span it: <code>colspan="2"</code> stretches a cell across two columns; <code>rowspan</code> does the same vertically. Keep spans honest — every row must still account for the full column count internally.</p>`,
 code:`<table>
  <tr><th colspan="2">Opening hours</th></tr>
  <tr><td>Weekdays</td><td>7am–9pm</td></tr>
  <tr><td>Weekends</td><td>8am–6pm</td></tr>
</table>`,
 warn:"<strong>Tables are for data, not layout.</strong> Using tables to position columns made pages rigid and inaccessible — that job belongs to CSS Flexbox/Grid (the CSS course). If content would still make sense read aloud row by row, it is tabular data."}
],
exercises:[
{id:"l4e1",title:"Recipe list + opening-hours table",mins:6,xp:50,
 prompt:`1) An <strong>ordered</strong> list of at least 3 pancake steps. 2) A table titled <strong>Opening hours</strong> (<code>&lt;caption&gt;</code>) with header cells in <code>&lt;thead&gt;</code> and at least 2 body rows in <code>&lt;tbody&gt;</code>.`,
 starter:`<h2>Pancakes</h2>
<!-- TODO: ordered list, 3+ steps -->

<!-- TODO: captioned table with thead + tbody -->`,
 solution:`<h2>Pancakes</h2>
<ol>
  <li>Mix flour, eggs and milk into a smooth batter.</li>
  <li>Heat a buttered pan over medium heat.</li>
  <li>Fry 2 minutes per side until golden.</li>
</ol>

<table>
  <caption>Opening hours</caption>
  <thead>
    <tr><th scope="col">Day</th><th scope="col">Hours</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Mon–Fri</th><td>7am–9pm</td></tr>
    <tr><th scope="row">Sat–Sun</th><td>8am–6pm</td></tr>
  </tbody>
</table>`,
 hints:["Steps that must happen in order → <code>&lt;ol&gt;</code> with <code>&lt;li&gt;</code> items.","The table title goes first: <code>&lt;caption&gt;Opening hours&lt;/caption&gt;</code>.","Header row in <code>&lt;thead&gt;</code> with <code>&lt;th&gt;</code>; data rows in <code>&lt;tbody&gt;</code>."],
 checks:[
  {label:"Ordered list has at least 3 steps",fix:"Use <code>&lt;ol&gt;</code> with three <code>&lt;li&gt;</code> steps (order matters here).",test:function(code,doc){return count(doc,"ol li")>=3;}},
  {label:"Table caption reads “Opening hours”",fix:"Add <code>&lt;caption&gt;Opening hours&lt;/caption&gt;</code> as the table's first child.",test:function(code,doc){return txtInc(doc,"caption","opening hours");}},
  {label:"Header row uses th cells in thead",fix:"Put <code>&lt;thead&gt;&lt;tr&gt;&lt;th&gt;…</code> header cells above the body rows.",test:function(code,doc){return count(doc,"thead th")>=2;}},
  {label:"Body has at least 2 data rows",fix:"Add two <code>&lt;tr&gt;</code> rows inside <code>&lt;tbody&gt;</code> with <code>&lt;td&gt;</code> cells.",test:function(code,doc){return count(doc,"tbody tr")>=2&&count(doc,"tbody td")>=2;}}
 ]}
],
quiz:[
{q:"A recipe's steps must be followed in sequence. Which list element fits?",opts:["<code>&lt;ul&gt;</code>","<code>&lt;ol&gt;</code>","<code>&lt;dl&gt;</code>","Plain paragraphs only"],a:1,why:"<code>&lt;ol&gt;</code> numbers its items — order is meaning. Steps, rankings and race results belong in ordered lists; unordered is for sets where sequence doesn't matter.",wrong:"Sequence = meaning, so <code>&lt;ol&gt;</code> (numbered). <code>&lt;ul&gt;</code> bullets would hide the order the cook must follow."},
{q:"What does <code>scope=\"col\"</code> on a <code>&lt;th&gt;</code> tell the browser?",opts:["How wide the column is","That this header labels the column below it","The cell's colour","That the cell spans columns"],a:1,why:"<code>scope</code> declares the relationship between header and data cells. <code>scope=\"col\"</code> says “I head this column” — screen readers use it to announce cells in context. Spanning is <code>colspan</code>'s job.",wrong:"<code>scope</code> is an <b>accessibility label</b> relationship: <code>scope=\"col\"</code> = “header for the column”. Widths are CSS; spanning is <code>colspan</code>/<code>rowspan</code>."},
{q:"When is a <code>&lt;table&gt;</code> the right tool?",opts:["To lay out page columns","For navigation menus","For data with rows and columns, like prices or schedules","Never — tables are obsolete"],a:2,why:"Tables shine for genuinely <b>tabular data</b>: rows × columns with headers. Page layout moved to CSS decades ago because table-layout is rigid and hostile to screen readers.",wrong:"Tables are for <b>data</b> (prices, schedules, comparisons). Layout — nav bars, columns, cards — belongs to CSS Flexbox/Grid, not table cells."}
]
},
{
id:"l5",num:5,title:"Forms and input fields",sub:"Collect information properly: labels, input types, choices, and accessible buttons.",mins:16,breakdown:"Read 7 min · Practice 7 min · Quiz 2 min",
objectives:["Give every control a <label> wired with for/id","Choose the right input type for each kind of data","Use name attributes and choice groups correctly","Validate with required/type and group with fieldset"],
sections:[
{h:"Forms collect; labels explain",
 b:`<p>A <code>&lt;form&gt;</code> wraps the controls that send data to a server. Every control needs a <code>&lt;label&gt;</code> — click a label and its control gets focus, and screen readers announce what the field is for. Wire them with <code>for</code> + a matching <code>id</code>:</p>`,
 code:`<form action="/subscribe" method="post">
  <label for="email">Email address</label>
  <input id="email" name="email" type="email" required>

  <label for="name">Your name</label>
  <input id="name" name="name" type="text">
</form>`},
{h:"The <name> attribute is what gets sent",
 b:`<p>When a form submits, the browser sends <code>name=value</code> pairs. An input <strong>without a <code>name</code> is never sent</strong> — the most common beginner form bug. Give every control that matters a clear name (<code>name="email"</code>, <code>name="message"</code>).</p><ul><li><code>method="get"</code> puts data in the URL (visible, bookmarkable — fine for searches); <code>method="post"</code> sends it in the body (sign-ups, messages, anything sensitive).</li><li><code>action</code> is the URL that receives the submission.</li></ul>`},
{h:"Input types do the heavy lifting",
 b:`<ul><li><code>type="text"</code> plain text; <code>email</code>, <code>tel</code>, <code>url</code> get the right mobile keyboards and basic validation.</li><li><code>number</code>, <code>range</code>, <code>date</code>, <code>color</code>, <code>file</code> specialised pickers.</li><li><code>password</code> masks typing. <code>hidden</code> carries data invisibly.</li><li><code>checkbox</code> = many independent yes/no; <code>radio</code> = exactly one of a group (shared <code>name</code> links them).</li><li><code>&lt;textarea&gt;</code> for multi-line text; <code>&lt;select&gt;</code> + <code>&lt;option&gt;</code> for dropdowns.</li><li><code>&lt;button type="submit"&gt;</code> sends the form; <code>placeholder</code> hints an example (never a substitute for a label); <code>required</code> blocks empty submission.</li></ul>`,
 code:`<fieldset>
  <legend>Preferred contact method</legend>
  <label><input type="radio" name="contact" value="email" checked> Email</label>
  <label><input type="radio" name="contact" value="phone"> Phone</label>
</fieldset>

<label>
  <input type="checkbox" name="newsletter"> Send me the newsletter
</label>

<label for="plan">Plan</label>
<select id="plan" name="plan">
  <option value="free">Free</option>
  <option value="pro" selected>Pro</option>
</select>`},
{h:"Grouping with fieldset",
 b:`<p><code>&lt;fieldset&gt;</code> groups related controls (a set of checkboxes, address fields) and <code>&lt;legend&gt;</code> titles the group — screen readers announce the group context for each control inside.</p>`,
 code:`<fieldset>
  <legend>Your details</legend>
  <label for="city">City</label>
  <input id="city" name="city" type="text">
</fieldset>`,
 warn:"<strong>Placeholder is not a label.</strong> Placeholders vanish as soon as you type, are skipped by some screen readers, and fail contrast checks. Always pair a real <code>&lt;label&gt;</code> with the control; use <code>placeholder</code> only as an extra example hint."}
],
exercises:[
{id:"l5e1",title:"Build a contact form",mins:7,xp:60,
 prompt:`Create a working contact form: your name (<code>type="text"</code>), an <strong>email</strong> field that is <code>required</code>, a multi-line <strong>message</strong> (<code>&lt;textarea&gt;</code>), and a submit button. Every field needs a <code>&lt;label&gt;</code> correctly wired to its control, and every control needs a <code>name</code>.`,
 starter:`<form action="#" method="post">
  <!-- TODO: name field with label -->
  
  <!-- TODO: required email field with label -->
  
  <!-- TODO: message textarea with label -->
  
  <!-- TODO: submit button -->
</form>`,
 solution:`<form action="#" method="post">
  <label for="visitor-name">Your name</label>
  <input id="visitor-name" name="name" type="text">

  <label for="visitor-email">Email address</label>
  <input id="visitor-email" name="email" type="email" required>

  <label for="message">Message</label>
  <textarea id="message" name="message" rows="4"></textarea>

  <button type="submit">Send message</button>
</form>`,
 hints:["Label wiring: <code>&lt;label for=\"email\"&gt;</code> + <code>&lt;input id=\"email\" name=\"email\"&gt;</code> — for must equal id.","Email validation comes free: <code>type=\"email\"</code> plus <code>required</code>.","Multi-line message: <code>&lt;textarea name=\"message\"&gt;</code>. Submit: <code>&lt;button type=\"submit\"&gt;</code>."],
 checks:[
  {label:"Form wraps labelled name + email fields",fix:"Add <code>&lt;label for=\"…\"&gt;</code> + matching <code>id</code> inputs for name and email inside the form.",test:function(code,doc){return has(doc,"form label[for]")&&has(doc,'input[type="text"]')&&has(doc,'input[type="email"]');}},
  {label:"Email is required and named (so it submits)",fix:"The email input needs <code>required</code> and <code>name=\"email\"</code> — unnamed fields are never sent.",test:function(code,doc){var el=doc.querySelector('input[type="email"]');return !!el&&el.hasAttribute("required")&&!!el.getAttribute("name");}},
  {label:"Every label is wired to a real control",fix:"Each <code>label for=\"X\"</code> must point at an existing <code>id=\"X\"</code>. Check for typos.",test:function(code,doc){var ok=true;doc.querySelectorAll("label[for]").forEach(function(l){if(!doc.getElementById(l.getAttribute("for")))ok=false;});return ok&&count(doc,"label[for]")>=3;}},
  {label:"Message textarea + submit button present",fix:"Add a named <code>&lt;textarea&gt;</code> and <code>&lt;button type=\"submit\"&gt;</code>.",test:function(code,doc){return has(doc,"textarea[name]")&&has(doc,'button[type="submit"], input[type="submit"]');}}
 ]}
],
quiz:[
{q:"Why does <code>&lt;label for=\"email\"&gt;</code> need an input with <code>id=\"email\"</code>?",opts:["For styling only","Clicking the label focuses the field, and screen readers announce the label — the for/id pair wires them together","To make the text bold","It submits the form"],a:1,why:"The <code>for</code>/<code>id</code> pair creates an programmatic association: clicking the label focuses the control (a bigger click target) and assistive tech reads the label <em>with</em> the field.",wrong:"It's about <b>association</b>: <code>for</code> must match the control's <code>id</code> so clicks focus the field and screen readers announce the label with its control."},
{q:"A typed email never arrives at the server, though the form submitted fine. Likely cause?",opts:["The submit button was type=button","The email input has no <code>name</code> attribute","The label text was too short","Emails need formaction"],a:1,why:"Browsers only send <b>named</b> controls (<code>name=value</code> pairs). An input with an id but no name is invisible to the submission — a classic silent bug.",wrong:"Unnamed controls are <b>not submitted</b>. Every field that matters needs a <code>name</code> (id alone doesn't count)."}, 
{q:"When is <code>type=\"radio\"</code> right instead of <code>type=\"checkbox\"&gt;</code>?",opts:["When several options can all be true","When exactly one option from a group should be selected","For passwords","Radios are for images"],a:1,why:"Radios sharing a <code>name</code> form a mutually-exclusive group: pick one. Checkboxes are independent — any combination can be on. Match the control to the question's logic.",wrong:"One-of-many = <b>radio</b> (shared name). Checkboxes = many independent yes/no answers that can all be true at once."}
]
},
{
id:"l6",num:6,title:"Semantic HTML & page organisation",sub:"Say what things are, not just how they look: landmarks, sections, articles and friends.",mins:15,breakdown:"Read 6 min · Practice 7 min · Quiz 2 min",
objectives:["Replace anonymous divs with semantic landmarks","Structure a page: header, nav, main, section, article, footer","Use figure, time and address where they fit","Keep heading order logical inside sections"],
sections:[
{h:"Div soup vs meaningful structure",
 b:`<p>A <code>&lt;div&gt;</code> is a neutral box — necessary sometimes, meaningless always. Semantic elements describe <em>what</em> their content is, which helps screen readers navigate, search engines understand, and future-you maintain the page:</p><ul><li><code>&lt;header&gt;</code> introductory content (usually logo + nav, or a section's heading group).</li><li><code>&lt;nav&gt;</code> a set of navigation links — only for major link groups.</li><li><code>&lt;main&gt;</code> the dominant content of the page. <strong>One per page.</strong></li><li><code>&lt;section&gt;</code> a themed grouping (with a heading) inside main.</li><li><code>&lt;article&gt;</code> a self-contained composition: a blog post, product card, news story — reusable elsewhere.</li><li><code>&lt;aside&gt;</code> tangential content: sidebars, callouts, related links.</li><li><code>&lt;footer&gt;</code> closing info: copyright, contact, small nav.</li></ul>`,
 code:`<body>
  <header> <nav>…</nav> </header>
  <main>
    <section>
      <h2>Latest posts</h2>
      <article>
        <h3>Post title</h3>
        <p>Post body…</p>
      </article>
    </section>
  </main>
  <footer>© 2026 Learn Code</footer>
</body>`},
{h:"Landmarks are a page's table of contents",
 b:`<p><code>header</code>, <code>nav</code>, <code>main</code>, <code>footer</code> (and <code>aside</code>) are <strong>landmarks</strong>: screen-reader users jump landmark-to-landmark instead of tabbing through everything. That only works if landmarks are used <em>semantically</em> — one <code>main</code>, nav reserved for real navigation, header/footer at page level (inside a section/article they scope to that section).</p><p>Rule of thumb: if you can name the region's purpose in a word (“navigation”, “footer credits”), there is probably a semantic element for it.</p>`},
{h:"Smaller semantic gems",
 b:`<ul><li><code>&lt;time datetime=\"2026-09-03\"&gt;3 Sept 2026&lt;/time&gt;</code> — machine-readable dates.</li><li><code>&lt;address&gt;</code> — contact details for the nearest article/body.</li><li><code>&lt;figure&gt;/&lt;figcaption&gt;</code> — media with its caption.</li><li><code>&lt;details&gt;/&lt;summary&gt;</code> — a built-in expand/collapse disclosure.</li><li><code>&lt;abbr title=\"HyperText Markup Language\"&gt;HTML&lt;/abbr&gt;</code> — abbreviations with expansions.</li></ul>`,
 code:`<article>
  <h3>Release notes</h3>
  <p>Published <time datetime="2026-09-03">3 September 2026</time>.</p>
  <address>hello@learncode.example</address>
  <details>
    <summary>Changelog</summary>
    <p>New CSS course.</p>
  </details>
</article>`,
 tip:"<strong>The div test:</strong> before writing <code>&lt;div class=\"header\"&gt;</code>, ask “is there an element that <em>means</em> header?” If yes, use it — CSS can style <code>header</code> exactly like a div."}
],
exercises:[
{id:"l6e1",title:"Rebuild the div soup semantically",mins:6,xp:50,
 prompt:`Rewrite the boxes as landmarks: <code>&lt;header&gt;</code> (with the <code>&lt;nav&gt;</code> inside it), <code>&lt;main&gt;</code> holding an <code>&lt;article&gt;</code> dated with <code>&lt;time datetime=\"2026-09-03\"&gt;</code>, and a <code>&lt;footer&gt;</code>. Keep all the text.`,
 starter:`<div class="topbar">
  <b>My Blog</b>
  <div class="menu"><a href="/">Home</a></div>
</div>

<div class="content">
  <div class="post">
    <h1>Hello semantic web</h1>
    <p>Published 3 September 2026 by Sam.</p>
    <p>Meaningful tags, happier developers.</p>
  </div>
</div>

<div class="bottom">© 2026 My Blog</div>`,
 solution:`<header>
  <b>My Blog</b>
  <nav><a href="/">Home</a></nav>
</header>

<main>
  <article>
    <h1>Hello semantic web</h1>
    <p>Published <time datetime="2026-09-03">3 September 2026</time> by Sam.</p>
    <p>Meaningful tags, happier developers.</p>
  </article>
</main>

<footer>© 2026 My Blog</footer>`,
 hints:["Top bar → <code>&lt;header&gt;</code>, menu → <code>&lt;nav&gt;</code> inside it.","Content → <code>&lt;main&gt;</code>, post → <code>&lt;article&gt;</code>, bottom → <code>&lt;footer&gt;</code>.","Dates: <code>&lt;time datetime=\"2026-09-03\"&gt;…&lt;/time&gt;</code>."],
 checks:[
  {label:"Page has header, nav, main and footer landmarks",fix:"Use all four: <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;footer&gt;</code> — exactly one main.",test:function(code,doc){return has(doc,"header")&&has(doc,"nav")&&count(doc,"main")===1&&has(doc,"footer");}},
  {label:"Post is an article inside main",fix:"Wrap the post in <code>&lt;article&gt;</code> inside <code>&lt;main&gt;</code>.",test:function(code,doc){return has(doc,"main article")&&txtInc(doc,"main article h1","hello semantic web");}},
  {label:"Date uses time with datetime",fix:"Write <code>&lt;time datetime=\"2026-09-03\"&gt;3 September 2026&lt;/time&gt;</code>.",test:function(code,doc){return attrEq(doc,"time","datetime","2026-09-03");}}
 ]}
],
quiz:[
{q:"Why prefer <code>&lt;main&gt;</code> over <code>&lt;div class=\"main\"&gt;</code>?",opts:["Main is styled automatically","It is a landmark screen readers can jump to, and it carries meaning for search engines","Divs are invalid HTML5","Main loads faster"],a:1,why:"Semantic elements are <b>landmarks</b> with built-in meaning: assistive tech offers landmark navigation, and search engines weigh main content properly. A div is just a box a human must decode.",wrong:"It's meaning, not styling: <code>&lt;main&gt;</code> is a <b>landmark</b> aid-live users jump straight to it, and crawlers understand its role. A div says nothing."},
{q:"Blog post vs section — which element where?",opts:["Posts in <code>&lt;section&gt;</code>, groupings in <code>&lt;article&gt;</code>","Self-contained reusable pieces (a post) are <code>&lt;article&gt;</code>; themed groupings are <code>&lt;section&gt;</code>","They are interchangeable","Everything must be <code>&lt;article&gt;</code>"],a:1,why:"Ask “could this stand alone if syndicated?” — a post, product card or comment is an <b>article</b>. A themed area collecting articles (with its own heading) is a <b>section</b>.",wrong:"Standalone/reusable = <b>article</b>. Thematic grouping that contains articles = <b>section</b>. If it makes sense lifted out on its own, it's an article."},
{q:"How many <code>&lt;main&gt;</code> elements may a page contain?",opts:["As many as sections","Exactly one","Two — header and content","None; main is deprecated"],a:1,why:"<b>Exactly one <code>&lt;main&gt;</code></b>: the dominant content. Multiple mains would break the landmark's promise that “skip to main” lands in the right place.",wrong:"One. <code>&lt;main&gt;</code> marks <em>the</em> primary content — that's what makes it a reliable landmark for navigation and indexing."}
]
},
{
id:"l7",num:7,title:"Multimedia and embedded content",sub:"Video and audio you control, responsive images, and safe embeds for maps and videos.",mins:15,breakdown:"Read 6 min · Practice 7 min · Quiz 2 min",
objectives:["Embed video/audio with controls, posters and fallbacks","Write accessible, lazy iframes with titles","Serve responsive images with srcset/sizes","Know the limits of autoplay and plugin embeds"],
sections:[
{h:"Native video and audio",
 b:`<p>HTML5 media elements need no plugins. The essentials: <code>controls</code> (play/pause/volume UI), <code>poster</code> (a cover image for video), <code>muted</code>/<code>playsinline</code> for mobile friendliness, and <code>&lt;source&gt;</code> children so browsers can pick a format they support. Text between the tags is the fallback shown when nothing plays.</p>`,
 code:`<video controls width="640" poster="poster.jpg">
  <source src="tour.mp4" type="video/mp4">
  <source src="tour.webm" type="video/webm">
  Your browser cannot play this video.
  <a href="tour.mp4">Download it instead</a>.
</video>

<audio controls src="theme.mp3">
  Your browser cannot play audio.
</audio>`},
{h:"Responsive images",
 b:`<p>Phones don't need desktop-sized images — browsers can choose from candidates with <code>srcset</code> (same image at several widths) and <code>sizes</code> (how wide it will display at different viewports):</p>`,
 code:`<img src="cafe-800.jpg"
     srcset="cafe-400.jpg 400w, cafe-800.jpg 800w, cafe-1200.jpg 1200w"
     sizes="(max-width: 600px) 100vw, 800px"
     alt="Barista pouring latte art">`,
 b2:`<p>Add <code>&lt;picture&gt;</code> when you need different crops/formats per viewport — an <code>&lt;source media="…"&gt;</code> for art direction, an <code>&lt;img&gt;</code> fallback. And remember <code>loading="lazy"</code> for below-the-fold media.</p>`},
{h:"Embedding other content with iframe",
 b:`<p><code>&lt;iframe&gt;</code> embeds another page — a YouTube player, a map, a booking form. Treat it like opening a stranger's page inside yours:</p><ul><li><code>title</code> is <strong>required for accessibility</strong> — it names the embedded content ("Map of Northbeam Coffee").</li><li><code>loading="lazy"</code> defers it until scrolled near.</li><li><code>sandbox</code> restricts what the embedded page can do (scripts, same-origin access) — add the minimum permissions you need.</li><li><code>allow</code> lists features like fullscreen or camera.</li><li>Give it <code>width</code>/<code>height</code> so layout doesn't jump while it loads.</li></ul>`,
 code:`<iframe
  title="Map showing Northbeam Coffee"
  src="https://maps.example.com/embed?place=northbeam"
  width="640" height="360"
  loading="lazy"
  allowfullscreen>
</iframe>`,
 warn:"<strong>Autoplay with sound is blocked</strong> by browsers — media (including your own video) must start muted (<code>muted autoplay playsinline</code>) or after a user gesture. Design for sound-off autoplay or a clear play button, never surprise audio."}
],
exercises:[
{id:"l7e1",title:"Add video and a map embed",mins:6,xp:50,
 prompt:`Add a <code>&lt;video&gt;</code> with <code>controls</code> and a <code>poster</code>, an <code>mp4</code> <code>&lt;source&gt;</code>, and fallback text with a download link — then an <code>&lt;iframe&gt;</code> map embed with a <code>title</code> and <code>loading="lazy"</code>.`,
 starter:`<h2>Watch our story</h2>
<!-- TODO: video with controls, poster, mp4 source, fallback -->

<h2>Find us</h2>
<!-- TODO: iframe map with title + lazy loading -->`,
 solution:`<h2>Watch our story</h2>
<video controls width="640" poster="poster.jpg">
  <source src="story.mp4" type="video/mp4">
  <p>Your browser cannot play this video.
  <a href="story.mp4">Download it here</a>.</p>
</video>

<h2>Find us</h2>
<iframe title="Map showing Northbeam Coffee"
        src="https://maps.example.com/embed?place=northbeam"
        width="640" height="360" loading="lazy">
</iframe>`,
 hints:["<code>&lt;video controls poster=\"poster.jpg\"&gt;</code> with a nested <code>&lt;source src=\"….mp4\" type=\"video/mp4\"&gt;</code>.","Fallback text (and a download link) goes <em>between</em> the video tags.","Iframe needs a human <code>title</code> and <code>loading=\"lazy\"</code>."],
 checks:[
  {label:"Video has controls and a poster",fix:"Write <code>&lt;video controls poster=\"poster.jpg\"&gt;</code>.",test:function(code,doc){var v=doc.querySelector("video");return !!v&&v.hasAttribute("controls")&&!!v.getAttribute("poster");}},
  {label:"MP4 source with a fallback link",fix:"Add <code>&lt;source src=\"story.mp4\" type=\"video/mp4\"&gt;</code> plus fallback text/link inside the video element.",test:function(code,doc){return has(doc,'video source[src$=".mp4"]')&&has(doc,"video a");}},
  {label:"Iframe embed has title + lazy loading",fix:"Give the iframe a descriptive <code>title=\"Map …\"</code> and <code>loading=\"lazy\"</code>.",test:function(code,doc){var f=doc.querySelector("iframe");return !!f&&(f.getAttribute("title")||"").trim().length>=5&&f.getAttribute("loading")==="lazy";}}
 ]}
],
quiz:[
{q:"Why do browsers block <code>&lt;video autoplay&gt;</code> with sound?",opts:["Video needs a plugin","Autoplay with audio is treated as hostile — it must be muted or user-started","MP4 is unsupported","Autoplay requires JavaScript"],a:1,why:"Surprise sound is a hostile pattern, so browsers require <b>muted, inline</b> autoplay (or a click). The professional pattern: <code>muted autoplay playsinline</code> for ambient loops, or a clear play control.",wrong:"It's a user-protection rule: sound-on autoplay is blocked. Use <code>muted playsinline</code> for loops, or let the visitor press play."},
{q:"What must every <code>&lt;iframe&gt;</code> have for accessibility?",opts:["A width","A <code>title</code> describing the embedded content","sandbox always","A poster image"],a:1,why:"Iframes are navigable regions — screen readers announce them by their <code>title</code> (“Map showing…”). Without one, blind users meet an anonymous frame. <code>sandbox</code> is security, title is access.",wrong:"The <b>title</b> names the embedded content for assistive tech. An untitled iframe is an anonymous hole in the page's outline."},
{q:"What does <code>loading=\"lazy\"</code> on an img/iframe do?",opts:["Makes it load in low quality","Defers loading until it is near the viewport","Disables the media","Adds a spinner"],a:1,why:"Lazy loading keeps heavy media off the critical path: the browser fetches it as the user scrolls towards it. Use it for below-the-fold images/embeds — never for hero content above the fold.",wrong:"It's <b>deferred fetching</b>: load when near the viewport, not upfront. Faster first paint, same content when reached."}
]
},
{
id:"l8",num:8,title:"Build a complete website from scratch",sub:"Plan, build and polish a full multi-section personal site using everything you have learned.",mins:20,breakdown:"Read 5 min · Project 13 min · Quiz 2 min",
objectives:["Plan a page's sections before writing code","Build a semantic, accessible multi-section page","Combine headings, media, lists/tables and forms in one page","Self-check structure, alt text and labels before shipping"],
sections:[
{h:"Plan first, code second",
 b:`<p>Professional pages start as a sketch, not a text editor. For a personal site, decide the sections before touching tags:</p><ol><li><strong>Header/nav</strong> — who is this, and where can I jump?</li><li><strong>Hero/about</strong> — the one <code>&lt;h1&gt;</code>, a photo, a two-line intro.</li><li><strong>Skills/work</strong> — lists, a small table, project cards.</li><li><strong>Contact</strong> — a labelled form.</li><li><strong>Footer</strong> — credits and useful links.</li></ol><p>Then map each section to its semantic element (<code>header</code>, <code>main</code>, <code>section</code>, <code>form</code>, <code>footer</code>) and write content into the skeleton. Structure first, decoration later (that is the CSS course's job — and your next step).</p>`},
{h:"The quality checklist",
 b:`<ul><li>Exactly <strong>one <code>&lt;h1&gt;</code></strong>, headings in order (h1 → h2 → h3).</li><li>Every image has meaningful <code>alt</code>; every control has a wired <code>&lt;label&gt;</code>.</li><li>Landmarks present: <code>header</code>, <code>nav</code>, <code>main</code>, <code>footer</code>.</li><li>Links say where they go (“See my projects”, not “click here”).</li><li>Validated nesting — close tags in reverse order; run a validator mentally: open-element stack empty at the end?</li></ul><p>Your project below is graded against exactly this checklist, milestone by milestone. Build it, check it, fix what the feedback flags — that loop <em>is</em> professional development.</p>`,
 tip:"<strong>Ship ugly, then polish.</strong> A complete, semantic, accessible page with no styling beats a half-built masterpiece. Finish the structure, pass the milestones, <em>then</em> take the CSS course and make it gorgeous."}
],
exercises:[],
project:true,
quiz:[
{q:"What is the right order of work for a new page?",opts:["Pick fonts, then write content","Plan sections, build semantic structure, then style","Copy a random site and tweak","Tables first, content later"],a:1,why:"Structure is the foundation everything else stands on: plan the sections, mark them up semantically with real content, <em>then</em> style with CSS. Reordering later is cheap; restructuring is not.",wrong:"<b>Plan → structure → style.</b> Content and semantics first (lesson 8's method); fonts and colours are the CSS course's layer, applied last."},
{q:"Your page validates but a screen-reader user gets lost. Most likely miss?",opts:["Missing <code>lang</code>","No landmarks / skipped heading levels","Too many paragraphs","The footer is too plain"],a:1,why:"Navigation by landmarks and headings is how screen-reader users skim. Missing <code>header/nav/main/footer</code> or jumped heading levels (h1 → h3) breaks the outline they rely on.",wrong:"Think <b>navigation structure</b>: landmarks they can jump between and headings in strict order. Decorative issues (plain footer) don't affect orientation."},
{q:"Which final check catches the most real bugs?",opts:["Glancing at colours","Checking every img has alt, every control a label, and tags nest in reverse order","Counting total words","Adding more sections"],a:1,why:"Those three checks cover the failures users actually hit: invisible images for blind users, unlabelled controls, and broken nesting that browsers silently mis-render. Structure checks beat cosmetic ones.",wrong:"Bug-hunting order: <b>alt text, labels, nesting</b> — the failures real visitors hit. Colours and word counts are polish, not correctness."}
]
}
];

var PROJECT={
title:"Final project: a complete personal website",
intro:`Build <strong>“Alex Rivera — portfolio”</strong> as a full page using everything from Lessons 1–7: semantic landmarks, a heading outline, a photo with alt text and caption, a skills list, a small data table, project articles with a dated release, a labelled contact form, and a footer. Edit the HTML below (it previews live), then check each milestone and fix what the feedback flags.`,
starter:`<!-- Alex Rivera — portfolio: build me out!
     Milestones check: landmarks+one h1 · about/media ·
     skills+table · contact form. TODOs inside. -->
<header>
  <!-- TODO: site name + nav with 3 links (About, Skills, Contact) -->
</header>

<main>
  <!-- TODO: h1 with your name, an About section with id="about":
       a paragraph and a figure (img alt + figcaption) -->

  <!-- TODO: Skills section (id="skills"): ul of 3+ skills and
       a captioned table with thead th cells -->

  <!-- TODO: Projects: two <article> cards, each with h3 and a
       <time datetime="2026-…"> date -->

  <!-- TODO: Contact section (id="contact"): form with labelled
       name/email/message + submit button -->
</main>

<!-- TODO: footer with credits -->`,
milestones:[
{title:"Milestone 1 — Structure & landmarks",desc:"header (with nav of 3 links), exactly one main, footer, and a single h1 with your name. Heading levels descend in order.",checks:[
 {label:"Landmarks: header + nav inside it, one main, footer",fix:"Use <code>&lt;header&gt;</code> with <code>&lt;nav&gt;</code> inside, one <code>&lt;main&gt;</code>, and a <code>&lt;footer&gt;</code>.",test:function(code,doc){return has(doc,"header nav")&&count(doc,"main")===1&&has(doc,"footer");}},
 {label:"Exactly one h1 in main",fix:"Write a single <code>&lt;h1&gt;</code> (your name) inside main.",test:function(code,doc){return count(doc,"h1")===1&&has(doc,"main h1");}},
 {label:"Nav has at least 3 links to page sections",fix:"Add links like <code>&lt;a href=\"#about\"&gt;</code> (About, Skills, Contact) in the nav.",test:function(code,doc){return count(doc,"header nav a")>=3;}}
]},
{title:"Milestone 2 — About section with media",desc:"An About section (id=\"about\") with a real paragraph and a figure: photo with meaningful alt text plus a caption.",checks:[
 {label:"About section exists with id=\"about\"",fix:"Add <code>&lt;section id=\"about\"&gt;</code> inside main.",test:function(code,doc){return has(doc,'main section#about, main div#about, main article#about')||has(doc,"#about");}},
 {label:"Figure pairs an img (descriptive alt) with a figcaption",fix:"Write <code>&lt;figure&gt;&lt;img src=\"…\" alt=\"Alex …\"&gt;&lt;figcaption&gt;…&lt;/figcaption&gt;&lt;/figure&gt;</code>.",test:function(code,doc){var im=doc.querySelector("figure img");return !!im&&(im.getAttribute("alt")||"").trim().length>=8&&has(doc,"figure figcaption");}}
]},
{title:"Milestone 3 — Skills list, table & projects",desc:"A skills unordered list (3+), a captioned table with header cells, and two project articles with machine-readable dates.",checks:[
 {label:"Skills list has at least 3 items",fix:"Add <code>&lt;ul&gt;</code> with three <code>&lt;li&gt;</code> skills.",test:function(code,doc){return count(doc,"ul li")>=3;}},
 {label:"Captioned table with th headers",fix:"Add <code>&lt;table&gt;&lt;caption&gt;…&lt;/caption&gt;</code> with <code>&lt;th&gt;</code> cells (scope recommended).",test:function(code,doc){return has(doc,"caption")&&count(doc,"th")>=2;}},
 {label:"Two project articles with time/datetime",fix:"Write two <code>&lt;article&gt;</code> cards, each with <code>&lt;time datetime=\"2026-01-01\"&gt;</code>.",test:function(code,doc){return count(doc,"article")>=2&&count(doc,"time[datetime]")>=2;}}
]},
{title:"Milestone 4 — Contact form & semantics",desc:"A contact form where every field is labelled and named — name, required email, message — plus a submit button.",checks:[
 {label:"Labelled required email field",fix:"<code>&lt;label for=\"email\"&gt;</code> + <code>&lt;input id=\"email\" name=\"email\" type=\"email\" required&gt;</code>.",test:function(code,doc){var el=doc.querySelector('input[type="email"]');return !!el&&el.hasAttribute("required")&&has(doc,'label[for="email"]');}},
 {label:"Named message textarea, all labels wired",fix:"Add a named <code>&lt;textarea&gt;</code>; every <code>label for</code> must match an existing id.",test:function(code,doc){var ok=true;doc.querySelectorAll("label[for]").forEach(function(l){if(!doc.getElementById(l.getAttribute("for")))ok=false;});return ok&&has(doc,"textarea[name]")&&count(doc,"label[for]")>=3;}},
 {label:"Submit button sends the form",fix:"Add <code>&lt;button type=\"submit\"&gt;Send&lt;/button&gt;</code> inside the form.",test:function(code,doc){return has(doc,'form button[type="submit"], form input[type="submit"]');}}
]}
]};

/* ---------- Engine (HTML variant) ---------- */
var KEY="lc-html-course-v1";
var BASE_CSS="body{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;margin:20px;color:#1e293b;background:#f8fafc;line-height:1.55}img{max-width:100%;height:auto}table{border-collapse:collapse;margin:8px 0}td,th{border:1px solid #cbd5e1;padding:6px 10px;text-align:left}figure{margin:12px 0}figcaption{color:#475569;font-size:14px;margin-top:4px}";
function defaultState(){return {code:{},passed:{},quiz:{},done:{},project:{html:"",ms:{}}};}
function loadState(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.code)return s;}catch(e){}return defaultState();}
var state=loadState();
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
if(!state.project.html){state.project.html=PROJECT.starter;}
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
function totalXP(){var xp=0;LESSONS.forEach(function(l){l.exercises.forEach(function(e){if(state.passed[e.id])xp+=e.xp;});xp+=quizCorrect(l)*10;});xp+=milestonesPassed()*25;return xp;}
function remainingText(lesson){
  var parts=[];var ep=exercisesPassed(lesson);
  if(ep<lesson.exercises.length)parts.push((lesson.exercises.length-ep)+" exercise"+(lesson.exercises.length-ep>1?"s":"")+" left");
  var qa=quizAnswered(lesson);
  if(qa<lesson.quiz.length)parts.push((lesson.quiz.length-qa)+" quiz question"+(lesson.quiz.length-qa>1?"s":"")+" unanswered");
  if(lesson.project){var mp=milestonesPassed();if(mp<PROJECT.milestones.length)parts.push((PROJECT.milestones.length-mp)+" project milestone"+(PROJECT.milestones.length-mp>1?"s":"")+" left");}
  return parts.join(" · ");
}
function renderNav(){
  refreshDone();save();
  var nav=document.getElementById("lessonNav");var doneCount=0,html="";
  LESSONS.forEach(function(l){
    var done=!!state.done[l.id];if(done)doneCount++;
    var status=done?'<span class="ok">Done ✓</span>':(quizAnswered(l)>0?quizCorrect(l)+"/"+l.quiz.length+" quiz":"Not started");
    html+='<button type="button" class="lesson-nav-btn'+(l.id===currentId?" active":"")+(done?" done":"")+'" data-lesson="'+l.id+'">'
      +'<span class="ln-num">'+(done?"✓":String(l.num).padStart(2,"0"))+'</span>'
      +'<span class="ln-txt"><b>'+esc(l.title)+'</b><small>≈'+l.mins+' min · '+l.exercises.length+' exercise'+(l.exercises.length>1?"s":"")+" · "+l.quiz.length+' questions</small></span>'
      +'<span class="ln-status">'+status+'</span></button>';
  });
  nav.innerHTML=html;
  nav.querySelectorAll("[data-lesson]").forEach(function(b){b.addEventListener("click",function(){showLesson(b.getAttribute("data-lesson"),true);});});
  var pct=Math.round(doneCount/LESSONS.length*100);
  document.getElementById("overallBar").style.width=pct+"%";
  document.getElementById("overallBarWrap").setAttribute("aria-valuenow",String(pct));
  document.getElementById("overallLabel").textContent=doneCount+" of "+LESSONS.length+" lessons complete";
  document.getElementById("overallPct").textContent=pct+"%";
  document.getElementById("xpTotal").textContent=totalXP()+" XP";
}
function wrapDoc(frag){
  return "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Preview</title>\n<style>\n"+BASE_CSS+"\n</style>\n</head>\n<body>\n"+frag+"\n</body>\n</html>";
}
function parseFrag(frag){return new DOMParser().parseFromString(wrapDoc(frag),"text/html");}
function setPreview(iframe,frag){if(iframe)iframe.srcdoc=wrapDoc(frag);}
function debounce(fn,ms){var t=null;return function(){var a=arguments,c=this;clearTimeout(t);t=setTimeout(function(){fn.apply(c,a);},ms);};}
function resultsHTML(checks,results){
  var h="";
  results.forEach(function(r,i){h+='<div class="test-row '+(r.pass?"pass":"fail")+'"><span class="t-ico">'+(r.pass?"✓":"✕")+'</span><span class="t-txt">'+checks[i].label+(r.pass?"":'<span class="t-fix">'+checks[i].fix+'</span>')+'</span></div>';});
  return h;
}
function sectionHTML(s){
  var h="<h3>"+s.h+"</h3>";if(s.b)h+=s.b;
  if(s.code)h+='<pre class="ex-code">'+esc(s.code)+"</pre>";
  if(s.b2)h+=s.b2;
  if(s.visual)h+='<div class="visual-demo"><div class="vd-label">Visual example</div>'+s.visual+"</div>";
  if(s.tip)h+='<div class="callout tip"><b>Tip</b><p>'+s.tip+"</p></div>";
  if(s.warn)h+='<div class="callout warn"><b>Watch out</b><p>'+s.warn+"</p></div>";
  return h;
}
function exerciseHTML(ex){
  var passed=!!state.passed[ex.id];
  var code=state.code[ex.id]!==undefined?state.code[ex.id]:ex.starter;
  return '<div class="ex-card" id="card-'+ex.id+'">'
    +'<div class="ex-head"><span class="ph-tag">EXERCISE</span><b>'+esc(ex.title)+'</b><span style="font-size:12.5px;color:var(--muted-2)">≈'+ex.mins+' min · '+ex.xp+' XP</span>'
    +(passed?'<span class="done-badge">✓ Completed</span>':"")+'</div>'
    +'<div class="ex-prompt">'+ex.prompt+'</div>'
    +'<div class="css-editor-label">Your HTML — edits preview live below (the preview adds basic styling so you can see the structure)</div>'
    +'<textarea class="css-editor" id="html-'+ex.id+'" spellcheck="false" aria-label="HTML for '+esc(ex.title)+'">'+esc(code)+'</textarea>'
    +'<div class="hint-box" id="hint-'+ex.id+'" hidden></div>'
    +'<div class="solution-box" id="sol-'+ex.id+'" hidden><div class="sol-lbl">Solution — try it yourself first, then compare:</div><pre class="ex-code">'+esc(ex.solution)+'</pre><button type="button" class="btn btn-ghost btn-sm" style="margin-top:10px" data-loadsol="'+ex.id+'">Load solution into editor</button></div>'
    +'<div class="preview-wrap"><div class="preview-lbl"><span class="live-dot"></span> Live preview</div>'
    +'<iframe class="preview-frame" id="prev-'+ex.id+'" title="Live preview for '+esc(ex.title)+'" sandbox="allow-same-origin"></iframe></div>'
    +'<div class="ex-results" id="res-'+ex.id+'"></div>'
    +'<div class="ex-foot"><button type="button" class="btn btn-primary btn-sm" data-check="'+ex.id+'">Check my HTML</button>'
    +'<button type="button" class="btn btn-ghost btn-sm" data-hint="'+ex.id+'">Hint</button>'
    +'<button type="button" class="btn btn-ghost btn-sm" data-sol="'+ex.id+'">Show solution</button>'
    +'<span class="status-txt" id="stat-'+ex.id+'">'+(passed?"Completed — nice work!":"")+'</span></div></div>';
}
function quizHTML(lesson){
  var letters=["A","B","C","D"];var h="";
  lesson.quiz.forEach(function(q,qi){
    var chosen=state.quiz[lesson.id+":"+qi];var answered=chosen!==undefined;
    var cls=answered?(chosen===q.a?" answered-correct":" answered-wrong"):"";
    h+='<div class="quiz-card'+cls+'" id="quiz-'+lesson.id+'-'+qi+'"><div class="quiz-q"><span style="color:var(--muted-2);font-family:JetBrains Mono,monospace;font-size:12px;margin-right:8px">Q'+(qi+1)+'</span>'+q.q+'</div><div class="quiz-opts">';
    q.opts.forEach(function(opt,oi){
      var oc="";if(answered&&oi===q.a)oc=" is-correct";if(answered&&oi===chosen&&oi!==q.a)oc=" is-wrong";
      h+='<button type="button" class="quiz-opt'+oc+'" data-quiz="'+lesson.id+'" data-q="'+qi+'" data-o="'+oi+'"'+(answered?" disabled":"")+'><span class="opt-letter">'+letters[oi]+'</span><span>'+opt+'</span></button>';
    });
    h+="</div>";
    if(answered){var good=chosen===q.a;h+='<div class="quiz-feedback '+(good?"good":"bad")+'"><b>'+(good?"Correct! ":"Not quite — the correct answer is "+letters[q.a]+". ")+'</b>'+(good?q.why:q.wrong)+'</div>';}
    h+="</div>";
  });
  return h;
}
function quizBarHTML(lesson){
  var ans=quizAnswered(lesson),cor=quizCorrect(lesson);
  var msg=ans<lesson.quiz.length?"Answer every question to see your score. Instant feedback explains each answer as you go.":(cor===lesson.quiz.length?"Perfect score — outstanding!":"Review the explanations above for any you missed.");
  return '<div class="quiz-score-bar"><div><b>Quiz: '+cor+" / "+lesson.quiz.length+'</b><small>'+msg+'</small></div><span style="margin-left:auto" class="ph-tag">+10 XP per correct answer</span></div>';
}
function completeHTML(lesson){
  if(isComplete(lesson)){
    return '<div class="complete-banner"><h3>🎉 Lesson '+(lesson.num)+' complete!</h3><p>You finished the work and answered all '+lesson.quiz.length+" quiz questions ("+quizCorrect(lesson)+"/"+lesson.quiz.length+" correct). "+(lesson.num<8?"Head to the next lesson when you're ready.":"You have completed the entire HTML course — now style it with the CSS course!")+'</p></div>';
  }
  return '<div class="complete-banner locked"><h3>Finish this lesson to complete it</h3><p>'+esc(remainingText(lesson))+'</p></div>';
}
function projectHTML(){
  var ms=state.project.ms||{};
  var h='<h3 style="font-family:Space Grotesk,sans-serif;font-size:22px;margin:34px 0 6px">Final project — Alex Rivera portfolio</h3>'
    +'<div class="lesson-body"><p>'+PROJECT.intro+'</p></div>'
    +'<div class="css-editor-label">Your HTML — the whole page (preview adds basic styling)</div>'
    +'<div class="pe-box" style="background:#080d18;border:1px solid var(--border-strong);border-radius:14px;overflow:hidden;margin:10px 0 14px"><textarea class="css-editor" id="projHtml" spellcheck="false" style="min-height:340px" aria-label="Project HTML">'+esc(state.project.html)+'</textarea></div>'
    +'<div class="preview-wrap" style="border:1px solid var(--border-strong);border-radius:14px;overflow:hidden"><div class="preview-lbl"><span class="live-dot"></span> Live preview</div>'
    +'<iframe class="preview-frame tall" id="projPrev" title="Project page preview" sandbox="allow-same-origin"></iframe></div>'
    +'<div class="milestone-list">';
  PROJECT.milestones.forEach(function(m,mi){
    var passed=!!ms["m"+mi];
    h+='<div class="milestone'+(passed?" passed":"")+'" id="ms-'+mi+'"><span class="ms-ico">'+(passed?"✓":String(mi+1))+'</span><div style="flex:1"><b>'+esc(m.title)+'</b><p>'+m.desc+'</p><div id="msres-'+mi+'"></div><button type="button" class="btn btn-ghost btn-sm" style="margin-top:10px" data-ms="'+mi+'">'+(passed?"Re-check milestone":"Check milestone")+'</button></div></div>';
  });
  h+="</div>";
  return h;
}
function showLesson(id,scroll){
  var lesson=lessonById(id);currentId=lesson.id;renderNav();
  var reader=document.getElementById("lessonReader");
  var totalExXP=lesson.exercises.reduce(function(a,e){return a+e.xp;},0)+(lesson.project?PROJECT.milestones.length*25:0);
  var h="";
  h+='<p class="lr-kicker">Lesson '+lesson.num+' of 8 · HTML Course</p>';
  h+="<h2>"+esc(lesson.title)+"</h2>";
  h+='<p class="lr-sub">'+esc(lesson.sub)+"</p>";
  h+='<div class="lr-chips"><span class="lr-chip hl">≈ '+lesson.mins+' minutes</span><span class="lr-chip">'+esc(lesson.breakdown)+'</span><span class="lr-chip">'+lesson.exercises.length+' exercise'+(lesson.exercises.length>1?"s":"")+(lesson.project?" + project":"")+'</span><span class="lr-chip">'+lesson.quiz.length+' quiz questions</span><span class="lr-chip">'+totalExXP+' XP available</span></div>';
  h+='<div class="objectives"><b>By the end you will be able to</b><ul>';
  lesson.objectives.forEach(function(o){h+="<li>"+o+"</li>";});
  h+="</ul></div>";
  h+='<div class="lesson-body">';
  lesson.sections.forEach(function(s){h+=sectionHTML(s);});
  h+="<h3>Practice — write HTML, watch it render</h3><p>Edit the HTML and the preview updates live. When it looks right, press <strong>Check my HTML</strong> — instant feedback tells you exactly what passed and how to fix what didn't.</p>";
  h+="</div>";
  lesson.exercises.forEach(function(ex){h+=exerciseHTML(ex);});
  if(lesson.project)h+=projectHTML();
  h+='<div class="lesson-body"><h3>Quick quiz</h3><p>Three questions, instant feedback — each wrong answer explains the common mistake behind it.</p></div>';
  h+='<div id="quizZone">'+quizHTML(lesson)+quizBarHTML(lesson)+"</div>";
  h+='<div id="completeZone">'+completeHTML(lesson)+"</div>";
  var idx=LESSONS.indexOf(lesson);
  h+='<div class="lesson-footer-nav">'
    +(idx>0?'<button type="button" class="btn btn-ghost" data-nav="prev">&larr; Lesson '+(lesson.num-1)+'</button>':'<span></span>')
    +(idx<LESSONS.length-1?'<button type="button" class="btn btn-primary" data-nav="next">Next lesson &rarr;</button>':'<a class="btn btn-primary" href="courses.html">Browse all courses</a>')
    +"</div>";
  reader.innerHTML=h;
  wireLesson(lesson);
  if(scroll){var y=reader.getBoundingClientRect().top+window.scrollY-84;window.scrollTo({top:Math.max(y,0),behavior:"smooth"});}
}
function wireLesson(lesson){
  lesson.exercises.forEach(function(ex){
    var ta=document.getElementById("html-"+ex.id);var prev=document.getElementById("prev-"+ex.id);
    if(ta){
      setPreview(prev,ta.value);
      var upd=debounce(function(){state.code[ex.id]=ta.value;save();setPreview(prev,ta.value);},350);
      ta.addEventListener("input",function(){state.code[ex.id]=ta.value;save();upd();});
    }
    var hintBtn=document.querySelector('[data-hint="'+ex.id+'"]');var hintIdx=0;
    if(hintBtn)hintBtn.addEventListener("click",function(){
      var hb=document.getElementById("hint-"+ex.id);
      if(hintIdx>=ex.hints.length){hb.hidden=false;hb.innerHTML="<b>Last hint:</b> "+ex.hints[ex.hints.length-1];return;}
      hb.hidden=false;hb.innerHTML="<b>Hint "+(hintIdx+1)+" of "+ex.hints.length+":</b> "+ex.hints[hintIdx];hintIdx++;
    });
    var solBtn=document.querySelector('[data-sol="'+ex.id+'"]');
    if(solBtn)solBtn.addEventListener("click",function(){var sb=document.getElementById("sol-"+ex.id);sb.hidden=!sb.hidden;});
    var loadBtn=document.querySelector('[data-loadsol="'+ex.id+'"]');
    if(loadBtn)loadBtn.addEventListener("click",function(){ta.value=ex.solution;state.code[ex.id]=ex.solution;save();setPreview(prev,ex.solution);});
    var checkBtn=document.querySelector('[data-check="'+ex.id+'"]');
    if(checkBtn)checkBtn.addEventListener("click",function(){
      var codeVal=ta.value;var doc=parseFrag(codeVal);
      var results=ex.checks.map(function(c){var pass=false;try{pass=!!c.test(codeVal,doc);}catch(e){pass=false;}return {pass:pass};});
      var all=results.every(function(r){return r.pass;});
      document.getElementById("res-"+ex.id).innerHTML='<div class="ex-results-inner" style="padding:4px 18px 14px">'+resultsHTML(ex.checks,results)+"</div>";
      if(all&&!state.passed[ex.id]){
        state.passed[ex.id]=true;save();
        var card=document.getElementById("card-"+ex.id);var head=card.querySelector(".ex-head");
        if(head&&!head.querySelector(".done-badge"))head.insertAdjacentHTML("beforeend",'<span class="done-badge">✓ Completed</span>');
      }
      document.getElementById("stat-"+ex.id).textContent=all?"✓ All checks passed · +"+ex.xp+" XP":"Keep going — fix the ✕ items above.";
      refreshChrome(lesson);
    });
  });
  if(lesson.project){
    var pHtml=document.getElementById("projHtml"),pPrev=document.getElementById("projPrev");
    if(pHtml){
      setPreview(pPrev,pHtml.value);
      var updP=debounce(function(){setPreview(pPrev,pHtml.value);},400);
      pHtml.addEventListener("input",function(){state.project.html=pHtml.value;save();updP();});
      document.querySelectorAll("[data-ms]").forEach(function(btn){
        btn.addEventListener("click",function(){
          var mi=parseInt(btn.getAttribute("data-ms"),10);var m=PROJECT.milestones[mi];
          var codeVal=pHtml.value;var doc=parseFrag(codeVal);
          var results=m.checks.map(function(c){var pass=false;try{pass=!!c.test(codeVal,doc);}catch(e){pass=false;}return {pass:pass};});
          var all=results.every(function(r){return r.pass;});
          document.getElementById("msres-"+mi).innerHTML='<div style="margin-top:10px">'+resultsHTML(m.checks,results)+"</div>";
          if(all){state.project.ms["m"+mi]=true;save();var card=document.getElementById("ms-"+mi);card.classList.add("passed");card.querySelector(".ms-ico").textContent="✓";}
          refreshChrome(lesson);
        });
      });
    }
  }
  document.querySelectorAll("[data-quiz]").forEach(function(btn){
    btn.addEventListener("click",function(){
      var qid=btn.getAttribute("data-quiz"),qi=parseInt(btn.getAttribute("data-q"),10),oi=parseInt(btn.getAttribute("data-o"),10);
      state.quiz[qid+":"+qi]=oi;save();
      var card=document.getElementById("quiz-"+qid+"-"+qi);var qobj=lessonById(qid).quiz[qi];
      var letters=["A","B","C","D"];var good=oi===qobj.a;
      card.classList.remove("answered-correct","answered-wrong");card.classList.add(good?"answered-correct":"answered-wrong");
      card.querySelectorAll(".quiz-opt").forEach(function(o){o.disabled=true;var thisOi=parseInt(o.getAttribute("data-o"),10);if(thisOi===qobj.a)o.classList.add("is-correct");else if(thisOi===oi)o.classList.add("is-wrong");});
      var fb=document.createElement("div");fb.className="quiz-feedback "+(good?"good":"bad");
      fb.innerHTML="<b>"+(good?"Correct! ":"Not quite — the correct answer is "+letters[qobj.a]+". ")+"</b>"+(good?qobj.why:qobj.wrong);
      card.appendChild(fb);
      var zone=document.getElementById("quizZone");zone.children[zone.children.length-1].outerHTML=quizBarHTML(lesson);
      refreshChrome(lesson);
    });
  });
  document.querySelectorAll("[data-nav]").forEach(function(b){
    b.addEventListener("click",function(){
      var idx=LESSONS.indexOf(lesson);var target=b.getAttribute("data-nav")==="next"?LESSONS[idx+1]:LESSONS[idx-1];
      if(target)showLesson(target.id,true);
    });
  });
}
function refreshChrome(lesson){renderNav();var cz=document.getElementById("completeZone");if(cz)cz.innerHTML=completeHTML(lesson);}
document.getElementById("resetProgressBtn").addEventListener("click",function(){
  if(!window.confirm("Reset all HTML course progress, saved code and quiz answers?"))return;
  try{localStorage.removeItem(KEY);}catch(e){}
  state=defaultState();state.project.html=PROJECT.starter;save();showLesson("l1",true);
});
refreshDone();save();
var firstIncomplete=null;
for(var i=0;i<LESSONS.length;i++){if(!state.done[LESSONS[i].id]){firstIncomplete=LESSONS[i].id;break;}}
showLesson(firstIncomplete||"l1",false);
})();
