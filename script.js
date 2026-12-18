// ============================================================
// EDIT THIS BLOCK ONLY: put your real links here.
// Anything left empty ("") is hidden automatically.
// ============================================================
const CONFIG = {
  email: "hidyehab86@gmail.com",        // e.g. "haidy@gmail.com"  (the contact form uses it)
  github: "https://github.com/hidyehab86-ops",       // e.g. "https://github.com/yourname"
  linkedin: "https://www.linkedin.com/in/hidy-ehab-790b00357",     // e.g. "https://www.linkedin.com/in/yourname"
  instagram: "https://www.instagram.com/_haidyelbanby_",
  cv: "",           // e.g. "Haidy-CV.pdf" (put the file next to index.html)
  formEndpoint: "", // optional: Formspree link, e.g. "https://formspree.io/f/xxxxxxxx"
  projects: {       // link for each project (GitHub repo or live demo). Empty = not clickable
    city: "https://github.com/hidyehab86-ops/smart-city-services-app",
    parking: "",
    portfolio: ""
  }
};

// Loading screen
window.addEventListener("load", function () {
  setTimeout(function () { document.getElementById("loader").classList.add("done"); }, 900);
});

// Header changes when you scroll
const header = document.querySelector("header");
window.addEventListener("scroll", function () {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

// Typing effect with changing roles
const roles = ["AI Mobile App Developer", "UI/UX Designer", "AI Student"];
const typed = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false;
function type() {
  const word = roles[roleIndex];
  typed.textContent = word.slice(0, charIndex);
  if (!deleting && charIndex < word.length) { charIndex++; setTimeout(type, 90); }
  else if (!deleting) { deleting = true; setTimeout(type, 1500); }
  else if (charIndex > 0) { charIndex--; setTimeout(type, 45); }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(type, 300); }
}
type();

// Sections appear while scrolling
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add("show"); });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });

// Highlight the current section in the menu
const links = document.querySelectorAll("nav a");
const spy = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) {
      links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });

// Red glow that follows the mouse
const glow = document.getElementById("glow");
window.addEventListener("mousemove", function (e) {
  glow.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px)";
});

// Social links, CV and direct email come from CONFIG
document.querySelectorAll("[data-social]").forEach(function (a) {
  const url = CONFIG[a.dataset.social];
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.hidden = false; }
});
if (CONFIG.cv) { const cv = document.getElementById("cvBtn"); cv.href = CONFIG.cv; cv.hidden = false; }
if (CONFIG.email) {
  const direct = document.getElementById("direct"), dm = document.getElementById("directMail");
  dm.href = "mailto:" + CONFIG.email; dm.textContent = CONFIG.email; direct.hidden = false;
}

// Project cards open the real link, or are plain cards when no link is set
document.querySelectorAll("[data-project]").forEach(function (a) {
  const url = CONFIG.projects[a.dataset.project];
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; }
  else { a.removeAttribute("href"); a.classList.add("no-link"); }
});

// Contact form: really sends (Formspree if set, otherwise opens your email app with the message ready)
const form = document.getElementById("contactForm");
const status = document.getElementById("status");
function show(msg, bad) { status.className = "status" + (bad ? " error" : ""); status.textContent = msg; }
form.addEventListener("submit", async function (event) {
  event.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (d._gotcha) return; // spam bots fill this hidden field
  if (!d.name.trim() || !d.email.trim() || !d.subject.trim() || !d.message.trim()) { show("Please fill in all fields.", true); return; }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email.trim())) { show("Please enter a valid email address.", true); return; }
  const btn = form.querySelector("button");
  if (CONFIG.formEndpoint) {
    btn.disabled = true; show("Sending...");
    try {
      const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(d) });
      if (!r.ok) throw new Error();
      show("Thank you! Your message was sent. I will reply soon."); form.reset();
    } catch (e) { show("Could not send right now. Please email me directly.", true); }
    btn.disabled = false;
  } else if (CONFIG.email) {
    const body = d.message + "\n\nFrom: " + d.name + " (" + d.email + ")";
    window.location.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(d.subject) + "&body=" + encodeURIComponent(body);
    show("Your email app is opening with the message ready. Press send there.");
  } else {
    show("Contact is not set up yet.", true);
  }
});
