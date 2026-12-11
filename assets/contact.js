(function(){
  "use strict";

  var form = document.getElementById("contactForm");
  var status = document.getElementById("contactStatus");

  form.addEventListener("submit", function(event){
    event.preventDefault();
    var recipient = document.getElementById("contactRecipient").textContent.trim();
    if(recipient === "[YOUR CONTACT EMAIL]" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)){
      status.textContent = "Please replace [YOUR CONTACT EMAIL] in contact.html with your email address before using this form.";
      return;
    }

    var data = new FormData(form);
    var subject = data.get("subject").toString().trim();
    var body = [
      "Name: " + data.get("name").toString().trim(),
      "Email: " + data.get("email").toString().trim(),
      "",
      data.get("message").toString().trim()
    ].join("\n");
    status.textContent = "Your email app should open with this message ready for you to review and send.";
    window.location.href = "mailto:" + encodeURIComponent(recipient) +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  });
})();
