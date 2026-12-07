// "Start" flow: any element with data-start="<service>" opens a short form.
// Sending it opens WhatsApp with the answers filled in, so the brief lands straight in Leslie's chat.
(function () {
  var WA = "2349032991927";
  var services = ["Free X presence check", "Engine Setup", "Engine Run", "Engine Quarter", "Community management", "AMA and Space recaps", "Telegram guard", "AI data work", "Not sure yet"];
  var d = document.createElement("dialog");
  d.setAttribute("aria-labelledby", "st-title");
  d.innerHTML =
    '<div class="dlg">' +
    '<button class="x" type="button" aria-label="Close">&times;</button>' +
    '<div class="brief"><h2 id="st-title">Let\'s get you started</h2>' +
    '<p class="mu">Five quick answers. Sending opens WhatsApp with your brief filled in, so it reaches me directly.</p>' +
    '<form novalidate>' +
    '<div class="field"><label for="st-svc">What you\'d like</label><select id="st-svc" name="svc"></select></div>' +
    '<div class="field"><label for="st-name">Your name</label><input id="st-name" name="name" autocomplete="name" required></div>' +
    '<div class="field"><label for="st-proj">Project or company, and its X handle</label><input id="st-proj" name="proj" placeholder="e.g. Harbor, @harbor_fi" required></div>' +
    '<div class="field"><label for="st-when">Anything coming up, and when?</label><input id="st-when" name="when" placeholder="e.g. token launch in February"></div>' +
    '<div class="field"><label for="st-goal">What would you like to change?</label><textarea id="st-goal" name="goal" placeholder="e.g. our posts get a few hundred views on 20K followers"></textarea></div>' +
    '<div class="cta" style="margin-top:6px"><button class="btn wa" type="submit">Send on WhatsApp</button>' +
    '<a class="btn ghost" href="https://x.com/ObitoDontMiss" target="_blank" rel="noopener">Prefer X? DM me</a></div>' +
    '<p class="small st-err" role="alert" style="margin-top:10px"></p>' +
    '</form></div>' +
    '<div class="next" aria-live="polite"><h2>Brief sent. Here\'s what happens next</h2><ol>' +
    '<li>I reply on WhatsApp within 24 hours, usually much sooner.</li>' +
    '<li>For a paid package, a short call (about 20 minutes) on what you\'re launching and who approves the work.</li>' +
    '<li>You get a written scope with your options and prices in one message.</li>' +
    '<li>Work starts once the first half is paid against the invoice, in USDC or USDT. The wallet address is only ever on that invoice, and I\'ll never send one to you unprompted.</li>' +
    '</ol><p class="small">WhatsApp didn\'t open? Message +234 903 299 1927 or DM <a href="https://x.com/ObitoDontMiss" target="_blank" rel="noopener">@ObitoDontMiss</a>.</p>' +
    '<div class="cta"><button class="btn ghost st-close" type="button">Back to the site</button></div></div>' +
    '</div>';
  document.body.appendChild(d);
  var sel = d.querySelector("#st-svc");
  services.forEach(function (s) { var o = document.createElement("option"); o.textContent = s; sel.appendChild(o); });
  var brief = d.querySelector(".brief"), next = d.querySelector(".next"), err = d.querySelector(".st-err");
  function open(svc) {
    brief.style.display = ""; next.classList.remove("on"); err.textContent = "";
    if (svc && services.indexOf(svc) >= 0) sel.value = svc;
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
    setTimeout(function () { d.querySelector("#st-name").focus(); }, 30);
  }
  function close() { if (d.close) d.close(); else d.removeAttribute("open"); }
  d.querySelector(".x").addEventListener("click", close);
  d.querySelector(".st-close").addEventListener("click", close);
  d.addEventListener("click", function (e) { if (e.target === d) close(); });
  d.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, name = f.name.value.trim(), proj = f.proj.value.trim();
    if (!name || !proj) { err.textContent = "Please add your name and your project so I know who I'm talking to."; return; }
    var lines = ["Hi Leslie, I'd like to start: " + f.svc.value, "", "Name: " + name, "Project: " + proj];
    if (f.when.value.trim()) lines.push("Coming up: " + f.when.value.trim());
    if (f.goal.value.trim()) lines.push("What we'd like to change: " + f.goal.value.trim());
    lines.push("", "(Sent from your website)");
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    brief.style.display = "none"; next.classList.add("on");
  });
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-start]");
    if (t) { e.preventDefault(); open(t.getAttribute("data-start")); }
  });
  if (location.hash === "#start") open("");
})();
