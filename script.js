// Paste your form service URL here (e.g. a Formspree endpoint).
const FORM_ENDPOINT = "";
// Add only true pairs of the same spot: {before:"images/a.jpg", after:"images/a2.jpg", title:"Driveway"}
const PAIRS = [];
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

// If a resized photo fails, load the original file.
const fallback = i => { if (i.src.includes("/v1/")) i.src = i.src.split("/v1/")[0]; };
document.addEventListener("error", e => e.target.tagName === "IMG" && fallback(e.target), true);
$$("img[src]").forEach(i => i.complete && !i.naturalWidth && fallback(i));

const menu = $("#menu"), nav = $("#nav");
const setMenu = o => { nav.classList.toggle("open", o); menu.setAttribute("aria-expanded", o); };
menu.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = e => e.target.tagName === "A" && setMenu(false);

PAIRS.forEach(p => {
  const d = document.createElement("div"); d.className = "ba";
  d.innerHTML = `<img src="${p.after}" alt="${p.title} after"><img src="${p.before}" alt="${p.title} before" style="clip-path:inset(0 50% 0 0)"><span style="left:12px">Before</span><span style="right:12px">After</span><input type="range" aria-label="Compare ${p.title}">`;
  d.querySelector("input").oninput = e => d.children[1].style.clipPath = `inset(0 ${100 - e.target.value}% 0 0)`;
  $("#pairs").append(d);
});

const box = $("#box"), shots = $$(".shot"); let at = 0;
const show = n => { at = (n + shots.length) % shots.length; box.querySelector("img").src = shots[at].dataset.full; };
shots.forEach((s, n) => s.onclick = () => { show(n); box.showModal(); });
box.onclick = e => { if (e.target.dataset.step) show(at + +e.target.dataset.step); else if (e.target === box || "close" in e.target.dataset) box.close(); };

$$("[data-pack]").forEach(a => a.onclick = () => {
  $("#quote textarea").value = "Package: " + a.dataset.pack;
});

$("#quote").onsubmit = async e => {
  e.preventDefault();
  const f = new FormData(e.target), status = $("#status");
  if (!FORM_ENDPOINT) {
    const body = ["name", "phone", "email", "address", "details"].map(k => `${k}: ${f.get(k)}`).join("\n") + `\nservices: ${f.getAll("services").join(", ")}`;
    location.href = `mailto:contact@whiterockpressurewashing.com?subject=Quote%20request&body=${encodeURIComponent(body)}`;
    status.textContent = "Your request is not sent yet. Press send in your email app, or text or call 214-390-3377.";
    return;
  }
  status.textContent = "Sending…";
  try {
    const r = await fetch(FORM_ENDPOINT, { method: "POST", body: f, headers: { Accept: "application/json" } });
    if (!r.ok) throw new Error();
    e.target.reset(); status.textContent = "Thank you. Your request was sent.";
  } catch { status.textContent = "That did not send. Please text or call 214-390-3377."; }
};
