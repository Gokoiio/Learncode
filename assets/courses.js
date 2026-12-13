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

  function updateJavascriptProgress(){
    var js = readJson("lc-javascript-course-v1");
    var jsDone = 0, exerciseDone = 0, bestScore = 0;
    if(js.completedLessons) Object.keys(js.completedLessons).forEach(function(k){ if(js.completedLessons[k]) jsDone++; });
    if(js.completedExercises) Object.keys(js.completedExercises).forEach(function(k){ if(js.completedExercises[k]) exerciseDone++; });
    if(Array.isArray(js.quizScores)) js.quizScores.forEach(function(score){ if(typeof score === "number" && score > bestScore) bestScore = score; });
    var quizDone = bestScore >= 7 ? 10 : bestScore;
    var activityTotal = typeof js.activityTotal === "number" && js.activityTotal > 0 ? js.activityTotal : 35;
    var pct = Math.round((jsDone + exerciseDone + quizDone) / activityTotal * 100);
    var bar = document.getElementById("prog-js-bar");
    if(!bar) return;
    bar.style.width = pct + "%";
    document.getElementById("prog-js-pct").textContent = pct + "%";
    document.getElementById("prog-js-label").textContent = pct === 100 ? "Completed ✓" : (jsDone || exerciseDone || quizDone ? "In progress · " + jsDone + " of 7 lessons" : "Not started");
  }
  updateJavascriptProgress();
  window.addEventListener("pageshow", updateJavascriptProgress);
  window.addEventListener("storage", function(event){ if(event.key === "lc-javascript-course-v1") updateJavascriptProgress(); });

})();
