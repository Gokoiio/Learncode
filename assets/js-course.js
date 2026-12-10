(function(){
  "use strict";

  /* ---------- Week activity bars ---------- */
  var weekData = [
    {d:"Mon", v:72}, {d:"Tue", v:45}, {d:"Wed", v:88}, {d:"Thu", v:30},
    {d:"Fri", v:64}, {d:"Sat", v:0},  {d:"Sun", v:52}
  ];
  var todayIdx = (new Date().getDay() + 6) % 7; // Monday = 0
  var weekRow = document.getElementById("weekRow");
  weekData.forEach(function(day, i){
    var done = day.v > 0;
    var cell = document.createElement("div");
    cell.className = "day" + (done ? " done" : "") + (i === todayIdx ? " today" : "");
    cell.innerHTML = '<div class="d-bar"><div class="d-fill" style="height:' + day.v + '%"></div></div><span>' + day.d + "</span>";
    cell.title = day.d + ": " + day.v + "% of daily goal";
    weekRow.appendChild(cell);
  });

  /* ---------- Heatmap (deterministic pattern) ---------- */
  var heat = document.getElementById("heatGrid");
  var seed = 42;
  function rnd(){ seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
  for(var h = 0; h < 98; h++){
    var cell = document.createElement("i");
    var r = rnd();
    var lvl = r < .28 ? 0 : r < .5 ? 1 : r < .72 ? 2 : r < .9 ? 3 : 4;
    if(lvl) cell.className = "l" + lvl;
    cell.title = lvl === 0 ? "No activity" : lvl + " lesson" + (lvl > 1 ? "s" : "") + " completed";
    heat.appendChild(cell);
  }

  /* ---------- Skill bars animate when visible ---------- */
  var skillIO = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.querySelectorAll("[data-progress]").forEach(function(bar){
          var target = bar.getAttribute("data-progress") + "%";
          bar.style.transition = "none";
          bar.style.width = "0";
          void bar.offsetWidth;
          bar.style.transition = "";
          bar.style.width = target;
        });
        skillIO.unobserve(e.target);
      }
    });
  }, {threshold:.35});
  var skillWrap = document.getElementById("skillBars");
  if(skillWrap) skillIO.observe(skillWrap);

  /* ---------- Challenges ---------- */
  var CHALLENGES = {
    double: {
      tag: "Array basics", title: "Double the numbers", xp: "+20 XP", fn: "doubleAll",
      prompt: 'Write <code>doubleAll(numbers)</code> so it returns a new array where every number is multiplied by 2. Leave the original array unchanged.',
      starter: "function doubleAll(numbers) {\n  // Your code here:\n  // Hint: numbers.map(...) is your friend\n  return numbers;\n}",
      tests: [
        {label: "doubleAll([1, 2, 3]) → [2, 4, 6]", args: [[1,2,3]], expected: [2,4,6]},
        {label: "doubleAll([5]) → [10]", args: [[5]], expected: [10]},
        {label: "doubleAll([]) → []", args: [[]], expected: []}
      ]
    },
    greet: {
      tag: "Strings", title: "Greet a learner", xp: "+10 XP", fn: "greet",
      prompt: 'Write <code>greet(name)</code> so it returns <code>"Hello, " + name + "!"</code> — for example, <code>greet("Sam")</code> returns <code>"Hello, Sam!"</code>.',
      starter: "function greet(name) {\n  // Return a friendly greeting\n  return \"\";\n}",
      tests: [
        {label: 'greet("Sam") → "Hello, Sam!"', args: ["Sam"], expected: "Hello, Sam!"},
        {label: 'greet("Alex") → "Hello, Alex!"', args: ["Alex"], expected: "Hello, Alex!"}
      ]
    },
    evens: {
      tag: "Filtering", title: "Keep only the evens", xp: "+20 XP", fn: "evens",
      prompt: 'Write <code>evens(numbers)</code> so it returns only the even numbers from the array, in their original order.',
      starter: "function evens(numbers) {\n  // Your code here:\n  // Hint: numbers.filter(...) with n % 2 === 0\n  return numbers;\n}",
      tests: [
        {label: "evens([1, 2, 3, 4]) → [2, 4]", args: [[1,2,3,4]], expected: [2,4]},
        {label: "evens([7, 9]) → []", args: [[7,9]], expected: []},
        {label: "evens([10, 15, 20]) → [10, 20]", args: [[10,15,20]], expected: [10,20]}
      ]
    },
    grade: {
      tag: "Final project", title: "Grade label maker", xp: "+30 XP", fn: "gradeLabel",
      prompt: 'Write <code>gradeLabel(score)</code> to return <code>"Distinction"</code> for scores of 90 or more, <code>"Pass"</code> for 60–89, and <code>"Keep practising"</code> below 60. This is your mini-project — combine everything: functions, return values and conditions.',
      starter: "function gradeLabel(score) {\n  // Your code here:\n  // if / else if / else on the score\n  return \"\";\n}",
      tests: [
        {label: 'gradeLabel(95) → "Distinction"', args: [95], expected: "Distinction"},
        {label: 'gradeLabel(90) → "Distinction"', args: [90], expected: "Distinction"},
        {label: 'gradeLabel(70) → "Pass"', args: [70], expected: "Pass"},
        {label: 'gradeLabel(40) → "Keep practising"', args: [40], expected: "Keep practising"}
      ]
    }
  };

  var currentChallenge = "double";
  var JSKEY = "lc-js-course-v1";
  var jsState = {code:{}, passed:{}};
  try { var savedJs = JSON.parse(localStorage.getItem(JSKEY)); if(savedJs && savedJs.code) jsState = savedJs; } catch(e){}
  function saveJs(){ try{ localStorage.setItem(JSKEY, JSON.stringify(jsState)); }catch(e){} }
  function passedCount(){ return Object.keys(jsState.passed).filter(function(k){return jsState.passed[k];}).length; }
  function updateJsSkill(){
    var rows = document.querySelectorAll("#skillBars .skill-row");
    rows.forEach(function(row){
      var lbl = row.querySelector(".skill-lbl span");
      if(lbl && /JavaScript/i.test(lbl.textContent)){
        var pct = Math.min(95, 42 + passedCount() * 13);
        var bar = row.querySelector(".skill-bar i");
        if(bar){ bar.style.width = pct + "%"; bar.setAttribute("data-progress", pct); }
        var small = row.querySelector("[data-pct]");
        if(small) small.textContent = pct + "%";
      }
    });
  }
  var codeInput = document.getElementById("codeInput");
  var resultsBox = document.getElementById("testResults");
  var verdict = document.getElementById("testVerdict");
  var statusEl = document.getElementById("practiceStatus");

  function deepEq(a, b){ return JSON.stringify(a) === JSON.stringify(b); }
  function fmt(v){ return JSON.stringify(v); }

  function loadChallenge(key){
    currentChallenge = key;
    var c = CHALLENGES[key];
    document.getElementById("practiceTag").textContent = c.tag;
    document.getElementById("practiceTitle").textContent = c.title;
    document.getElementById("practiceXp").textContent = c.xp;
    document.getElementById("practicePrompt").innerHTML = c.prompt;
    codeInput.value = jsState.code[key] !== undefined ? jsState.code[key] : c.starter;
    resultsBox.innerHTML = "";
    verdict.textContent = "";
    verdict.classList.remove("win");
    statusEl.textContent = jsState.passed[key] ? "Completed ✓ — edit and re-run any time" : "Not run yet";
    document.querySelectorAll(".challenge-item").forEach(function(item){
      var active = item.getAttribute("data-challenge") === key;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  document.querySelectorAll(".challenge-item").forEach(function(item){
    item.addEventListener("click", function(){ loadChallenge(item.getAttribute("data-challenge")); });
  });

  document.getElementById("resetCodeBtn").addEventListener("click", function(){
    loadChallenge(currentChallenge);
  });

  codeInput.addEventListener("keydown", function(e){
    if(e.key === "Tab"){
      e.preventDefault();
      var s = codeInput.selectionStart, en = codeInput.selectionEnd;
      codeInput.value = codeInput.value.slice(0, s) + "  " + codeInput.value.slice(en);
      codeInput.selectionStart = codeInput.selectionEnd = s + 2;
    }
    if((e.ctrlKey || e.metaKey) && e.key === "Enter"){
      document.getElementById("runTestsBtn").click();
    }
  });
  codeInput.addEventListener("input", function(){ jsState.code[currentChallenge] = codeInput.value; saveJs(); statusEl.textContent = "Edited — run tests to check"; });

  document.getElementById("runTestsBtn").addEventListener("click", function(){
    var c = CHALLENGES[currentChallenge];
    resultsBox.innerHTML = "";
    verdict.textContent = "";
    verdict.classList.remove("win");

    var fn = null;
    try {
      fn = new Function(codeInput.value + "\n;return typeof " + c.fn + " === 'function' ? " + c.fn + " : null;")();
    } catch(err) {
      addRow(false, "Your code has an error: " + err.message);
      verdict.textContent = "Fix the error above, then run the tests again.";
      statusEl.textContent = "Syntax error";
      return;
    }
    if(!fn){
      addRow(false, "Couldn't find a function called " + c.fn + "(). Check the name matches the prompt.");
      verdict.textContent = "Define " + c.fn + "(), then run the tests again.";
      statusEl.textContent = "Function not found";
      return;
    }

    var passed = 0;
    c.tests.forEach(function(t){
      var got, ok = false, note = "";
      try {
        got = fn.apply(null, t.args.map(function(a){ return Array.isArray(a) ? a.slice() : a; }));
        ok = deepEq(got, t.expected);
        if(!ok) note = " — got " + fmt(got);
      } catch(err){
        note = " — threw: " + err.message;
      }
      if(ok) passed++;
      addRow(ok, t.label + (ok ? "" : note));
    });

    if(passed === c.tests.length){
      jsState.passed[currentChallenge] = true; jsState.code[currentChallenge] = codeInput.value; saveJs(); updateJsSkill();
      verdict.textContent = "All tests passed — " + c.xp.replace("+","") + " earned. Nice work!";
      verdict.classList.add("win");
      statusEl.textContent = passed + "/" + c.tests.length + " passed";
    } else {
      verdict.textContent = passed + " of " + c.tests.length + " tests passed. Keep going — check the failing case above.";
      statusEl.textContent = passed + "/" + c.tests.length + " passed";
    }
  });

  function addRow(ok, text){
    var row = document.createElement("div");
    row.className = "test-row " + (ok ? "pass" : "fail");
    row.innerHTML = '<span class="t-ico">' + (ok ? "✓" : "✕") + "</span><span></span>";
    row.querySelector("span:last-child").textContent = text;
    resultsBox.appendChild(row);
  }

  loadChallenge("double");
  updateJsSkill();

})();
