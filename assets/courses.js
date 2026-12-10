(function(){
  "use strict";

  /* ---------- Course filters ---------- */
  var filterBtns = document.querySelectorAll("#courseFilters .filter-btn");
  var cards = document.querySelectorAll(".course-card");
  var emptyMsg = document.getElementById("filterEmpty");
  filterBtns.forEach(function(btn){
    btn.addEventListener("click", function(){
      filterBtns.forEach(function(b){ b.classList.remove("active"); });
      btn.classList.add("active");
      var f = btn.getAttribute("data-filter");
      var visible = 0;
      cards.forEach(function(card){
        var tags = (card.getAttribute("data-tags") || "").split(" ");
        var show = f === "all" || tags.indexOf(f) !== -1;
        card.classList.toggle("hidden", !show);
        if(show){
          visible++;
          card.classList.remove("in"); void card.offsetWidth; card.classList.add("in");
        }
      });
      emptyMsg.hidden = visible !== 0;
    });
  });

  /* ---------- Saved progress per course ---------- */
  function readJson(key){
    try { var v = JSON.parse(localStorage.getItem(key)); return v || {}; } catch(e){ return {}; }
  }
  function setProgress(id, done, total, doneText){
    var bar = document.getElementById(id + "-bar");
    var label = document.getElementById(id + "-label");
    var pctEl = document.getElementById(id + "-pct");
    if(!bar) return;
    var pct = total ? Math.round(done / total * 100) : 0;
    bar.style.width = pct + "%";
    if(pctEl) pctEl.textContent = pct + "%";
    if(label) label.textContent = done === 0 ? "Not started" : (pct >= 100 ? "Completed ✓" : doneText);
  }
  var css = readJson("lc-css-course-v1");
  var cssDone = 0;
  if(css.done) { Object.keys(css.done).forEach(function(k){ if(css.done[k]) cssDone++; }); }
  setProgress("prog-css", cssDone, 8, cssDone + " of 8 lessons done");

  var html = readJson("lc-html-course-v1");
  var htmlDone = 0;
  if(html.done) { Object.keys(html.done).forEach(function(k){ if(html.done[k]) htmlDone++; }); }
  setProgress("prog-html", htmlDone, 8, htmlDone + " of 8 lessons done");

  var js = readJson("lc-js-course-v1");
  var jsDone = 0;
  if(js.passed) { Object.keys(js.passed).forEach(function(k){ if(js.passed[k]) jsDone++; }); }
  setProgress("prog-js", jsDone, 4, jsDone + " of 4 challenges passed");
})();
