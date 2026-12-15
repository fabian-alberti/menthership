// ---- Edit these when the forms / contact are ready ----
// Form links are the embed addresses: in Microsoft Forms choose Share → Embed
// and copy the address inside src="…".
const CONFIG = {
  menteeFormUrl: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=WS4mp1YbWk-kEm8HGB9I7loWz9dudwJHuEXtZEHSQ35UM1E1NEYzM0JYVUxOTkYzVFhJVUgwVlZMNy4u&embed=true",
  mentorFormUrl: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=WS4mp1YbWk-kEm8HGB9I7oSYHWHEbu9Htunw7Go_TCJURUZHREgwNlBVMDRPSkk3TkpNM1RMWlZYMi4u&embed=true",
  contactEmail: "menthershiphsg@gmail.com",
};
// --------------------------------------------------------

const forms = {
  mentee: { url: CONFIG.menteeFormUrl, title: "Mentee application" },
  mentor: { url: CONFIG.mentorFormUrl, title: "Mentor application" },
};
const applyNote = document.getElementById("apply-note");
const applyForm = document.getElementById("apply-form");
const applyFrame = document.getElementById("apply-form-frame");

function openForm(kind) {
  const form = forms[kind];
  if (!form) return;
  document.querySelectorAll("[data-form]").forEach((el) => {
    el.classList.toggle("is-active", Boolean(form.url) && el.dataset.form === kind);
  });
  if (!form.url) {
    applyForm.hidden = true;
    applyNote.hidden = false;
    document.getElementById("apply").scrollIntoView();
    return;
  }
  applyNote.hidden = true;
  if (applyFrame.getAttribute("src") !== form.url) applyFrame.src = form.url;
  applyFrame.title = form.title;
  document.getElementById("apply-form-title").textContent = form.title;
  document.getElementById("apply-form-link").href = form.url.replace("&embed=true", "");
  applyForm.hidden = false;
  applyForm.scrollIntoView();
}

document.querySelectorAll('a[href^="#apply-"]').forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    history.replaceState(null, "", el.getAttribute("href"));
    openForm(el.getAttribute("href").slice("#apply-".length));
  });
});
// A shared link such as /#apply-mentor opens the form straight away
if (location.hash.startsWith("#apply-")) openForm(location.hash.slice("#apply-".length));

const contact = document.getElementById("contact-link");
if (CONFIG.contactEmail) {
  contact.href = "mailto:" + CONFIG.contactEmail;
  contact.textContent = CONFIG.contactEmail;
}
else document.getElementById("contact").remove();

document.getElementById("year").textContent = new Date().getFullYear();

const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") links.classList.remove("open");
});
