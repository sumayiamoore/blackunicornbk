{
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

$("pSlides").textContent = $("eSlides").textContent = `$${SHOP.slidesPrice}`;
$("pPoms").textContent = $("ePoms").textContent = `$${SHOP.extraPomsPrice}`;
/* ---------- Book a consultation ---------- */
document.querySelectorAll(".book").forEach(book => {
if (SHOP.bookingLink) { book.href = SHOP.bookingLink; book.target = "_blank"; book.rel = "noopener"; }
else book.href = `mailto:${SHOP.email}?subject=${encodeURIComponent("Zoom consultation")}&body=${encodeURIComponent("Hi! I'd like to talk about a custom pair.\n\nDays and times that work for me:\n\nWhat I have in mind:\n")}`;
});

/* ---------- Gallery of past work ---------- */
SHOP.works.forEach((w, i) => {
  const view = el("button", { type: "button", className: "view" }, el("img", { src: w.photo, alt: w.title, width: w.w, height: w.h, loading: i ? "lazy" : "eager" }));
  view.setAttribute("aria-label", `View full screen: ${w.title}`);
  view.onclick = () => open(i);
  $(w.place === "main" ? "opening" : "works").append(el("figure", { className: w.place }, view));
});

/* ---------- Full screen view ---------- */
const viewer = $("viewer"); let seen = 0;
function face() {
  const w = SHOP.works[seen];
  $("vImg").src = w.photo; $("vImg").alt = w.title;
  $("vCount").textContent = `${seen + 1} of ${SHOP.works.length}`;
}
const turn = d => { seen = (seen + d + SHOP.works.length) % SHOP.works.length; face(); };
function open(i) { seen = i; face(); viewer.showModal(); document.documentElement.style.overflow = "hidden"; }
viewer.onclose = () => document.documentElement.style.overflow = "";
$("vClose").onclick = () => viewer.close();
$("vPrev").onclick = () => turn(-1); $("vNext").onclick = () => turn(1);
viewer.addEventListener("keydown", e => { if (e.key === "ArrowRight") turn(1); if (e.key === "ArrowLeft") turn(-1); });
let swipe = null;
$("vImg").addEventListener("touchstart", e => swipe = e.touches.length === 1 ? e.touches[0].clientX : null, { passive: true });
$("vImg").addEventListener("touchend", e => { if (swipe === null) return; const d = e.changedTouches[0].clientX - swipe; if (Math.abs(d) > 50) turn(d < 0 ? 1 : -1); swipe = null; });
$("vLike").onclick = () => {
  viewer.close(); document.documentElement.style.overflow = "";
  reopen(); $(`like-${seen}`).checked = true; update(); $("preorder").scrollIntoView();
};

/* ---------- Order form ---------- */
const form = $("form");
SHOP.works.forEach((w, i) => $("likes").append(el("label", { title: w.title }, el("input", { type: "checkbox", id: `like-${i}`, ariaLabel: w.title }), el("img", { src: w.photo, alt: "", loading: "lazy", width: w.w, height: w.h }))));
$("size").append(el("option", { value: "", textContent: "Choose a size" }), ...SHOP.sizes.map(s => el("option", { textContent: s })), el("option", { textContent: "Not sure" }));
const soon = new Date(); soon.setDate(soon.getDate() + SHOP.leadDays);
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const nice = s => new Date(s + "T12:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
$("date").min = iso(soon); $("dateHint").textContent = `${nice(iso(soon))} or later`;

const get = n => form.elements[n].value;
function set(n, v) { form.elements[n].value = v; }
const num = n => Math.min(50, Math.max(0, parseInt(get(n)) || 0));
const total = () => num("slides") * SHOP.slidesPrice + num("poms") * SHOP.extraPomsPrice;
const liked = () => SHOP.works.map((_, i) => i).filter(i => $(`like-${i}`).checked);
document.querySelectorAll(".step button").forEach(b => b.onclick = () => { const n = b.dataset.for; set(n, Math.min(50, Math.max(0, num(n) + Number(b.dataset.by)))); $("error").textContent = ""; $(n).removeAttribute("aria-invalid"); update(); });
function update() {
  $("price").textContent = `$${total().toLocaleString("en-US")}`;
  const asap = $("asap").checked;
  $("date").disabled = asap; $("date").required = !asap; $("dateHint").hidden = asap;
  if (asap) $("date").removeAttribute("aria-invalid");
  const slides = num("slides") > 0;
  $("sizeBox").hidden = !slides; $("size").required = slides;
  save();
}
/* Keep a half-filled form if the page reloads (this tab only). */
const KEEP = ["design", "slides", "poms", "size", "date", "name", "email", "phone"];
function save() { try { sessionStorage.setItem("bu-preorder", JSON.stringify({ ...Object.fromEntries(KEEP.map(k => [k, get(k)])), likes: liked(), asap: $("asap").checked })); } catch {} }
try { const o = JSON.parse(sessionStorage.getItem("bu-preorder")) || {}; for (const k of KEEP) if (o[k]) { const v = get(k); set(k, o[k]); if (!get(k)) set(k, v); } $("asap").checked = !!o.asap; (o.likes || []).forEach(i => { if ($(`like-${i}`)) $(`like-${i}`).checked = true; }); } catch {}
form.addEventListener("input", e => { e.target.removeAttribute("aria-invalid"); $("error").textContent = ""; update(); });
update();

/* ---------- Photo of their cloth ---------- */
let photo = "", reading = Promise.resolve(), turnNo = 0;
function showPhoto(data) {
  photo = data;
  $("clothShow").hidden = $("clothOff").hidden = !data;
  if (data) $("clothShow").src = data; else $("clothShow").removeAttribute("src");
  $("clothText").textContent = data ? "Change photo" : "Upload photo";
}
/* Shrinks the photo so it sends quickly from a phone. */
async function shrink(file) {
  const url = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(file); });
  const pic = new Image(); pic.src = url; await pic.decode();
  const s = Math.min(1, 1600 / Math.max(pic.naturalWidth, pic.naturalHeight));
  const c = el("canvas", { width: Math.max(1, Math.round(pic.naturalWidth * s)), height: Math.max(1, Math.round(pic.naturalHeight * s)) }), x = c.getContext("2d");
  x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(pic, 0, 0, c.width, c.height);
  const out = c.toDataURL("image/jpeg", 0.82);
  if (!out.startsWith("data:image/jpeg;base64,/9j/")) throw new Error("not a photo");
  return out;
}
function takePhoto(file) {
  if (!file) return;
  const mine = ++turnNo;
  $("clothNote").textContent = "";
  reading = shrink(file).then(d => { if (mine === turnNo) showPhoto(d); })
    .catch(() => { if (mine === turnNo) { showPhoto(""); $("clothNote").textContent = "That photo wouldn't open. Try a JPG or PNG."; } });
}
$("cloth").onchange = e => { takePhoto(e.target.files[0]); e.target.value = ""; };
$("clothOff").onclick = () => { turnNo++; showPhoto(""); $("cloth").focus(); };
const box = $("clothBox");
box.addEventListener("dragover", e => { e.preventDefault(); box.classList.add("over"); });
box.addEventListener("dragleave", () => box.classList.remove("over"));
box.addEventListener("drop", e => { e.preventDefault(); box.classList.remove("over"); takePhoto(e.dataTransfer.files[0]); });

/* ---------- Send ---------- */
const says = {
  design: "Tell us what you want your poms to look like.", slides: "Enter a number from 0 to 50.", poms: "Enter a number from 0 to 50.",
  size: "Choose a shoe size, or pick Not sure.", date: () => `Pick a date on or after ${nice($("date").min)}, or choose As soon as possible.`,
  name: "Enter your name.", email: "Enter an email like name@example.com."
};
function order() {
  return {
    design: get("design").trim(), inspiration: liked().map(i => SHOP.works[i].title).join(", "),
    slides: num("slides"), extraPoms: num("poms"), total: `$${total()}`, size: num("slides") ? get("size") : "", wantedBy: $("asap").checked ? "ASAP" : get("date"),
    name: get("name").trim(), email: get("email").trim(), phone: get("phone").trim(), website: get("website"), photo: photo.split(",")[1] || ""
  };
}
const asText = o => [["Design", o.design], ["Photos they like", o.inspiration], ["Slides with poms", String(o.slides)], ["Extra poms", String(o.extraPoms)], ["Total", o.total], ["Size", o.size && `${o.size}${/\d/.test(o.size) ? " (US women's)" : ""}`], ["Wanted by", o.wantedBy === "ASAP" ? "As soon as possible" : nice(o.wantedBy)], ["Name", o.name], ["Email", o.email], ["Phone", o.phone], ["Cloth photo", o.photo && "Yes"]]
  .filter(r => r[1]).map(r => r.join(": ")).join("\n");

function finish(o, gotPhoto) {
  form.hidden = true; $("done").hidden = false;
  $("doneText").textContent = `Thanks, ${o.name.split(" ")[0]}. We'll email ${o.email} to go over your design.${o.photo && !gotPhoto ? ` Your cloth photo didn't come through, so please email it to ${SHOP.email}.` : ""}`;
  $("summary").textContent = asText(o);
  $("done").focus({ preventScroll: true }); $("done").scrollIntoView({ block: "start" });
  set("design", ""); set("date", ""); $("asap").checked = false; set("slides", 1); set("poms", 0); liked().forEach(i => $(`like-${i}`).checked = false); showPhoto(""); update();
}
/* The form stays filled in, so they can try again or email the same order. */
function notSent(o) {
  const mail = el("a", { href: `mailto:${SHOP.email}?subject=${encodeURIComponent("Pre-order from " + o.name)}&body=${encodeURIComponent(asText(o))}`, textContent: "email it to us" });
  $("error").replaceChildren("Your pre-order didn't go through. Try again, or ", mail, o.photo ? " and attach your cloth photo." : ".");
}
function reopen() { form.hidden = false; $("done").hidden = true; }
$("again").onclick = () => { reopen(); update(); $("preorder").scrollIntoView(); };
form.addEventListener("submit", async e => {
  e.preventDefault();
  const bad = [...form.querySelectorAll("input,select,textarea")].filter(f => {
    const no = !f.checkValidity() || (f.required && !f.value.trim());
    if (no) f.setAttribute("aria-invalid", "true"); else f.removeAttribute("aria-invalid");
    return no;
  });
  if (bad.length) { const m = says[bad[0].name]; $("error").textContent = typeof m === "function" ? m() : m; bad[0].focus(); return; }
  if (!total()) { $("error").textContent = "Add at least one pair of slides or extra poms."; $("slides").focus(); return; }
  const send = $("send");
  if (send.disabled) return;
  $("error").textContent = "";
  send.disabled = true; send.textContent = "Sending your pre-order";
  await reading;
  const o = order();
  let ok = false, gotPhoto = false;
  if (SHOP.orderLink) try {
    // Plain text on purpose: Google Apps Script does not accept a JSON content type from a browser.
    const r = await fetch(SHOP.orderLink, { method: "POST", body: JSON.stringify(o), signal: AbortSignal.timeout(o.photo ? 60000 : 20000) }), a = await r.json();
    ok = a.ok === true; gotPhoto = a.photo === true;
  } catch {}
  send.disabled = false; send.textContent = "Send pre-order";
  if (ok) finish(o, gotPhoto); else notSent(o);
});
}
