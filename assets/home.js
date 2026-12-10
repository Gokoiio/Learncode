(function(){
  "use strict";

  /* ---------- Animated counters ---------- */
  function animateCount(el){
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = el.hasAttribute("data-decimal") ? 1 : 0;
    var start = null, dur = 1300;
    function step(ts){
      if(!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if(p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(step);
  }
  var countIO = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ animateCount(e.target); countIO.unobserve(e.target); }
    });
  }, {threshold:.4});
  document.querySelectorAll("[data-count]").forEach(function(el){ countIO.observe(el); });

  /* ---------- Hero: Run code ---------- */
  var runBtn = document.getElementById("runHeroBtn");
  var runLabel = document.getElementById("runHeroLabel");
  var output = document.getElementById("heroOutput");
  var heroDone = false;
  runBtn.addEventListener("click", function(){
    if(heroDone) return;
    runBtn.disabled = true;
    runLabel.textContent = "Running…";
    output.classList.add("show");
    var lines = output.querySelectorAll("[data-line]");
    lines.forEach(function(l){ l.classList.remove("on"); });
    lines.forEach(function(l, i){
      setTimeout(function(){ l.classList.add("on"); }, 450 + i * 650);
    });
    setTimeout(function(){
      heroDone = true;
      runBtn.disabled = false;
      runBtn.classList.add("done");
      runLabel.textContent = "Lesson complete";
      document.getElementById("heroBar").style.width = "100%";
      document.getElementById("heroBarWrap").setAttribute("aria-valuenow","100");
      document.getElementById("heroProgressText").textContent = "100% of this lesson complete";
      document.getElementById("lessonNum").textContent = "4";
      var xp = document.getElementById("xpCard");
      document.getElementById("xpText").textContent = "earned — nice work!";
      xp.classList.remove("pop"); void xp.offsetWidth; xp.classList.add("pop");
    }, 450 + lines.length * 650 + 250);
  });

})();
