console.log("menu.js werkt echt");

function toggleMenu() {
  const menu = document.getElementById("menu-links");
  menu.classList.toggle("show");
}

document.addEventListener("DOMContentLoaded", function () {
  // Koppeling tussen Nederlandse en Engelse bestandsnamen
    const paginaKoppeling = [
    { nl: "index.html", en: "index.html", fr: "index.html", es: "index.html", de: "index.html" },
    { nl: "over.html", en: "over.html", fr: "over.html", es: "over.html", de: "over.html" },
    { nl: "missie.html", en: "missie.html", fr: "missie.html", es: "missie.html", de: "missie.html" },
    { nl: "kernwaarden.html", en: "kernwaarden.html", fr: "kernwaarden.html", es: "kernwaarden.html", de: "waarden.html" },
    { nl: "rechtscode.html", en: "rechtscode.html", fr: "rechtscode.html", es: "rechtscode.html", de: "rechtscode.html" },
    { nl: "inzichten.html", en: "inzichten.html", fr: "inzichten.html", es: "inzichten.html", de: "inzichten.html" },
    { nl: "praktijk.html", en: "praktijk.html", fr: "praktijk.html", es: "praktijk.html", de: "praktijk.html" },
    { nl: "reflecties.html", en: "reflecties.html", fr: "reflecties.html", es: "reflecties.html", de: "reflecties.html" },
    { nl: "contact.html", en: "contact.html", fr: "contact.html", es: "contact.html", de: "contact.html" },
    { nl: "essay-economie.html", en: "essay-economie.html", fr: "essay-economie.html", es: "essay-economie.html", de: "essay-economie.html" },
    { nl: "essay-cultuur.html", en: "essay-cultuur.html", fr: "essay-cultuur.html", es: "essay-cultuur.html", de: "essay-cultuur.html" },
    { nl: "essay-harmonie.html", en: "essay-harmonie.html", fr: "essay-harmonie.html", es: "essay-harmonie.html", de: "essay-harmonie.html" },
    { nl: "essay-geluk.html", en: "essay-geluk.html", fr: "essay-geluk.html", es: "essay-geluk.html", de: "essay-geluk.html" },
    { nl: "essay-educatie.html", en: "essay-educatie.html", fr: "essay-educatie.html", es: "essay-educatie.html", de: "essay-educatie.html" },
    { nl: "essay-ecologie.html", en: "essay-ecologie.html", fr: "essay-ecologie.html", es: "essay-ecologie.html", de: "essay-ecologie.html" }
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
