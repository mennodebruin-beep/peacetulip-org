console.log("menu.js werkt echt");

function toggleMenu() {
  const menu = document.getElementById("menu-links");
  menu.classList.toggle("show");
}

document.addEventListener("DOMContentLoaded", function () {
  // Koppeling tussen Nederlandse en Engelse bestandsnamen
   const paginaKoppeling = [
    { nl: "index.html", en: "index.html" },
    { nl: "over.html", en: "over.html" },
    { nl: "missie.html", en: "missie.html" },
    { nl: "kernwaarden.html", en: "kernwaarden.html" },
    { nl: "universeel-recht.html", en: "universeel-recht.html" },
    { nl: "inzichten.html", en: "inzichten.html" },
    { nl: "praktijk.html", en: "praktijk.html" },
    { nl: "rechtscode.html", en: "rechtscode.html" },
    { nl: "reflecties.html", en: "reflecties.html" },
    { nl: "contact.html", en: "contact.html" },
    { nl: "essay-economie.html", en: "essay-economie.html" },
    { nl: "essay-cultuur.html", en: "essay-cultuur.html" },
    { nl: "essay-harmonie.html", en: "essay-harmonie.html" },
    { nl: "essay-geluk.html", en: "essay-geluk.html" },
    { nl: "essay-onderwijs.html", en: "essay-onderwijs.html" },
    { nl: "essay-ecologie.html", en: "essay-ecologie.html" }
  ];
// Beschikbare talen
const talen = [
  { code: "nl", label: "Nederlands", map: "" },
  { code: "en", label: "English", map: "en" },
  { code: "de", label: "Deutsch", map: "de" },
  { code: "fr", label: "Français", map: "fr" },
  { code: "es", label: "Español", map: "es" }
];


  // Bepaal huidige taal en bestandsnaam op basis van het pad
  const padDelen = window.location.pathname.split("/").filter(Boolean);
  const bestandsnaam = padDelen[padDelen.length - 1] || "index.html";
  const mogelijkeMap = padDelen.length > 1 ? padDelen[padDelen.length - 2] : "";
  const isSubmap = ["en", "de", "fr", "es"].includes(mogelijkeMap);
  const huidigeTaal = isSubmap ? mogelijkeMap : "nl";
  const naarRoot = isSubmap ? "../" : "";

  // Zoek de bijbehorende bestandsnamen voor NL en EN
  const match = paginaKoppeling.find(
    (p) => (huidigeTaal === "nl" ? p.nl === bestandsnaam : p.en === bestandsnaam)
  ) || { nl: "index.html", en: "index.html" };

  // Bouw het <select>-keuzemenu
  function maakTaalSelect() {
    const wrapper = document.createElement("div");
    wrapper.className = "taal-kiezer";

    const select = document.createElement("select");
    select.setAttribute("aria-label", "Kies taal / Choose language");

    talen.forEach((taal) => {
      const option = document.createElement("option");
      const doelBestand = taal.code === "nl" ? match.nl : match.en;
      option.value = taal.map ? `${naarRoot}${taal.map}/${doelBestand}` : `${naarRoot}${doelBestand}`;
      option.textContent = taal.label;
      if (taal.code === huidigeTaal) {
        option.selected = true;
      }
      select.appendChild(option);
    });

    select.addEventListener("change", function () {
      if (this.value) {
        window.location.href = this.value;
      }
    });

    wrapper.appendChild(select);
    return wrapper;
  }

  // Vervang de bestaande losse taallink (NL of EN) in de zijbalk en header
  const menuContainers = document.querySelectorAll(".sidebar nav, #menu-links");
  menuContainers.forEach((container) => {
    const links = container.querySelectorAll("a");
    if (links.length > 0) {
      const laatsteLink = links[links.length - 1];
      const tekst = laatsteLink.textContent.trim().toUpperCase();
      if (["NL", "EN", "DE", "FR", "ES"].includes(tekst)) {
        laatsteLink.replaceWith(maakTaalSelect());
      }
    }
  });
});
