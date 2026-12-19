// Motion layer: loader, letters, tilt, magnetic buttons, progress, reveals, project gallery
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
if (calm) document.documentElement.classList.add("calm");
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];

// 1. Loader: name types while a counter runs 0 to 100
(function () {
  const name = "Haidy El_Banby", nm = $("#ldName"), num = $("#ldNum"), bar = $("#ldBar"), t0 = performance.now(), D = calm ? 200 : 1700;
  let gone = false;
  function go() { if (gone) return; gone = true; setTimeout(function () { $("#loader").classList.add("done"); document.body.classList.add("ready"); }, 250); }
  function tick(t) {
    const p = Math.min((t - t0) / D, 1), e = 1 - Math.pow(1 - p, 3);
    num.textContent = Math.round(e * 100); bar.style.transform = "scaleX(" + e + ")"; nm.textContent = name.slice(0, Math.ceil(e * name.length));
    if (p < 1) requestAnimationFrame(tick);
    else if (document.readyState === "complete") go(); else addEventListener("load", go);
  }
  requestAnimationFrame(tick); setTimeout(go, 6000);
})();

// 2. Hero name: letters rise one after another
(function () {
  const h1 = $(".hero h1"); let n = 0; h1.setAttribute("aria-label", h1.textContent);
  [...h1.childNodes].forEach(function (node) {
    if (node.nodeType !== 3) return;
    const f = document.createDocumentFragment();
    [...node.textContent].forEach(function (c) { const s = document.createElement("span"); s.className = "ch"; s.setAttribute("aria-hidden", "true"); s.innerHTML = "<i style=\"--d:" + n++ + "\">" + c + "</i>"; f.appendChild(s); });
    node.replaceWith(f);
  });
})();

// 3. Portrait tilts with the mouse, chips float at different depths
if (fine && !calm) {
  const hero = $(".hero"), ph = $(".hero-photo");
  hero.addEventListener("mousemove", function (e) { const r = hero.getBoundingClientRect(); ph.style.setProperty("--mx", ((e.clientX - r.left) / r.width - .5) * 2); ph.style.setProperty("--my", ((e.clientY - r.top) / r.height - .5) * 2); });
  hero.addEventListener("mouseleave", function () { ph.style.setProperty("--mx", 0); ph.style.setProperty("--my", 0); });
}

// 4. Magnetic buttons and social icons
if (fine && !calm) {
  const mags = $$(".btn, .social a");
  addEventListener("mousemove", function (e) {
    mags.forEach(function (el) {
      const r = el.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      el.style.translate = Math.hypot(dx, dy) < Math.max(r.width, r.height) * .9 ? dx * .3 + "px " + dy * .4 + "px" : "";
    });
  });
}

// 5. Scroll progress bar
const prog = $("#prog");
addEventListener("scroll", function () { prog.style.transform = "scaleX(" + scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) + ")"; }, { passive: true });

// 6. Headings reveal through a mask, content appears one item after another
$$(".reveal h2").forEach(function (h) { h.innerHTML = "<span class=\"mk\"><span>" + h.innerHTML + "</span></span>"; });
$$(".about>*, .reveal>p, .cols>div, .projects li, .timeline>div, .contact>*:not(h2)").forEach(function (el, k, all) {
  el.classList.add("st"); el.style.setProperty("--i", [...el.parentElement.children].indexOf(el));
});

// 9. Skills strip slows down (instead of stopping) when hovered
(function () {
  const sk = $(".skills"), a = $(".track").getAnimations()[0]; if (!a) return;
  let target = 1, rate = 1;
  sk.addEventListener("mouseenter", function () { target = .2; }); sk.addEventListener("mouseleave", function () { target = 1; });
  (function loop() { rate += (target - rate) * .08; a.playbackRate = rate; requestAnimationFrame(loop); })();
})();

// 7. Project hover preview that follows the mouse
if (fine && !calm) {
  const peek = new Image(); peek.className = "peek"; peek.alt = ""; document.body.appendChild(peek);
  const src = { city: "img/app-1.jpg", portfolio: "me.jpg" };
  $$("[data-project]").forEach(function (a) {
    if (!src[a.dataset.project]) return;
    a.addEventListener("mouseenter", function () { peek.src = src[a.dataset.project]; peek.classList.add("on"); });
    a.addEventListener("mouseleave", function () { peek.classList.remove("on"); });
    a.addEventListener("mousemove", function (e) { peek.style.left = e.clientX + "px"; peek.style.top = e.clientY + "px"; peek.style.setProperty("--rot", Math.max(-14, Math.min(14, e.movementX * .8)) + "deg"); });
  });
}

// Smart City card opens a gallery of app screens
(function () {
  const shots = [["Welcome screen, in Arabic"], ["Choose how to sign in: citizen, employee or admin"], ["Citizen: track reports and send a new issue"], ["Employee dashboard with request overview"], ["Admin control panel in English"], ["Admin control panel in Arabic"]];
  const m = $("#modal"), img = $("#mImg"), cap = $("#mCap"), dots = $("#mDots"); let i = 0, opener = null;
  shots.forEach(function () { dots.appendChild(document.createElement("i")); });
  function show(n, dir) {
    i = (n + shots.length) % shots.length; img.src = "img/app-" + (i + 1) + ".jpg"; img.alt = shots[i][0]; cap.textContent = shots[i][0];
    img.style.setProperty("--dir", dir || 1); img.classList.remove("go"); void img.offsetWidth; img.classList.add("go");
    [...dots.children].forEach(function (d, k) { d.classList.toggle("on", k === i); });
  }
  function open() { opener = document.activeElement; $("#mGit").href = CONFIG.projects.city || "#"; m.hidden = false; document.body.style.overflow = "hidden"; show(0); requestAnimationFrame(function () { m.classList.add("on"); $("#mClose").focus(); }); }
  function close() { m.classList.remove("on"); document.body.style.overflow = ""; setTimeout(function () { m.hidden = true; }, 300); if (opener) opener.focus(); }
  $("[data-project=city]").addEventListener("click", function (e) { e.preventDefault(); open(); });
  $("#mClose").addEventListener("click", close); $("#mPrev").addEventListener("click", function () { show(i - 1, -1); }); $("#mNext").addEventListener("click", function () { show(i + 1, 1); });
  m.addEventListener("click", function (e) { if (e.target === m) close(); });
  addEventListener("keydown", function (e) { if (m.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") show(i + 1, 1); if (e.key === "ArrowLeft") show(i - 1, -1); });
})();

// 10. Section labels that type themselves once, then a red line draws
(function () {
  const labels = { about: "01 / who I am", services: "02 / what I do", projects: "03 / selected work", education: "04 / where I learned", contact: "05 / say hello" };
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { io.unobserve(en.target); en.target._run(); } });
  }, { threshold: .2 });
  Object.keys(labels).forEach(function (id) {
    const sec = document.getElementById(id), h = sec && $("h2", sec); if (!h) return;
    const text = labels[id], e = document.createElement("div"); e.className = "eyebrow"; e.setAttribute("aria-label", text);
    e.innerHTML = "<span aria-hidden=\"true\"></span><i class=\"ecur\" aria-hidden=\"true\"></i><b class=\"eline\" aria-hidden=\"true\"></b>";
    h.parentNode.insertBefore(e, h);
    const t = $("span", e);
    sec._run = function () {
      if (calm) { t.textContent = text; e.classList.add("done", "off"); return; }
      let n = 0;
      (function step() {
        t.textContent = text.slice(0, ++n);
        if (n < text.length) setTimeout(step, 50 + Math.random() * 40);
        else { e.classList.add("done"); setTimeout(function () { e.classList.add("off"); }, 1600); }
      })();
    };
    io.observe(sec);
  });
})();
