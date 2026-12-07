// ---- Fill in your real contact details here. Empty values stay hidden on the site. ----
const CONTACT = {
  phone: "+977-9851036878",
  phone2: "+977-9849965278", // optional second number
  whatsapp: ["9779851036878", "9779849965278"], // digits only with country code
  email: "widhiagro@gmail.com",      // e.g. "info@example.com"
  facebook: "",   // full page URL
  mapUrl: "https://www.google.com/maps/place/Widhi+Agro+Pvt+Ltd/@27.6817574,84.5055927,17z/data=!4m6!3m5!1s0x3994e571d0cb0c61:0x122c942157943475!8m2!3d27.6817574!4d84.5055927!16s%2Fg%2F11p2w_k0rv"
};
// ---------------------------------------------------------------------------------------

const LANGS = ["en", "ne", "hi", "zh"];
const HTML_LANG = { en: "en", ne: "ne", hi: "hi", zh: "zh-Hans" };

function pickLang() {
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
  return LANGS.includes(nav) ? nav : "en";
}

function setLang(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = HTML_LANG[lang];
  document.title = dict.title;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = dict[el.dataset.i18n] ?? I18N.en[el.dataset.i18n] ?? "";
  });
  document.querySelectorAll("img[data-alt]").forEach(img => {
    img.alt = dict[img.dataset.alt] ?? I18N.en[img.dataset.alt] ?? "";
  });
  const wa = [].concat(CONTACT.whatsapp || [])[0];
  if (wa) document.getElementById("wa-float").href =
    "https://wa.me/" + wa + "?text=" + encodeURIComponent(dict.wa_msg || I18N.en.wa_msg);
  document.querySelectorAll(".lang button").forEach(b =>
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

document.querySelectorAll(".lang button").forEach(b =>
  b.addEventListener("click", () => setLang(b.dataset.lang)));

const menu = document.getElementById("menu"), links = document.getElementById("links");
menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", String(links.classList.toggle("open")));
});
links.addEventListener("click", () => links.classList.remove("open"));

function show(id, text, href) {
  if (!text) return false;
  const a = document.getElementById(id);
  a.textContent = text; a.href = href;
  document.getElementById("row-" + id).hidden = false;
  return true;
}
const any = [
  show("phone", CONTACT.phone, "tel:" + CONTACT.phone.replace(/[^+\d]/g, "")),
  show("email", CONTACT.email, "mailto:" + CONTACT.email),
  show("facebook", CONTACT.facebook && CONTACT.facebook.replace(/^https?:\/\/(www\.)?/, ""), CONTACT.facebook)
].some(Boolean);
if (CONTACT.phone2) {
  const p2 = document.getElementById("phone2");
  p2.textContent = CONTACT.phone2; p2.href = "tel:" + CONTACT.phone2.replace(/[^+\d]/g, "");
  p2.hidden = false;
}
const waList = [].concat(CONTACT.whatsapp || []).filter(Boolean);
if (waList.length) {
  const dd = document.getElementById("whatsapp-list");
  waList.forEach(n => {
    const a = document.createElement("a");
    a.href = "https://wa.me/" + n; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "+" + n.slice(0, 3) + "-" + n.slice(3); a.style.display = "block";
    dd.appendChild(a);
  });
  document.getElementById("row-whatsapp").hidden = false;
  document.getElementById("wa-float").hidden = false;
}
document.getElementById("row-soon").hidden = any || waList.length > 0;
document.getElementById("maplink").href = CONTACT.mapUrl;
document.getElementById("year").textContent = new Date().getFullYear();

setLang(pickLang());
