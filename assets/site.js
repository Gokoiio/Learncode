(function(){
  "use strict";

  /* ---------- Year ---------- */
  var year = document.getElementById("year");
  if(year) year.textContent = new Date().getFullYear();

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");
  navToggle.addEventListener("click", function(){
    var open = mobileMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  mobileMenu.querySelectorAll("a").forEach(function(a){
    a.addEventListener("click", function(){
      mobileMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded","false");
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealIO = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add("in"); revealIO.unobserve(e.target); }
    });
  }, {threshold:.12});
  document.querySelectorAll(".reveal").forEach(function(el){ revealIO.observe(el); });


  /* ---------- Login modal ---------- */
  var modal = document.getElementById("loginModal");
  var loginForm = document.getElementById("loginForm");
  var loginMsg = document.getElementById("loginMsg");
  var lastFocus = null;

  function openLogin(){
    lastFocus = document.activeElement;
    modal.hidden = false;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(function(){ document.getElementById("loginEmail").focus(); }, 30);
  }
  function closeLogin(){
    modal.classList.remove("open");
    modal.hidden = true;
    document.body.style.overflow = "";
    loginMsg.className = "modal-msg";
    loginMsg.textContent = "";
    if(lastFocus) lastFocus.focus();
  }
  document.querySelectorAll("[data-open-login]").forEach(function(b){
    b.addEventListener("click", function(){
      mobileMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded","false");
      openLogin();
    });
  });
  document.getElementById("loginClose").addEventListener("click", closeLogin);
  document.getElementById("loginSignupLink").addEventListener("click", closeLogin);
  modal.addEventListener("click", function(e){ if(e.target === modal) closeLogin(); });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape" && modal.classList.contains("open")) closeLogin();
  });
  loginForm.addEventListener("submit", function(e){
    e.preventDefault();
    var email = document.getElementById("loginEmail").value.trim();
    loginMsg.className = "modal-msg ok";
    loginMsg.textContent = "Welcome back! (Demo login — in the real app you'd be signed in as " + email + ".)";
    setTimeout(closeLogin, 1600);
  });
})();
