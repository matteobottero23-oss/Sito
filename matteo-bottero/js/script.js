
document.addEventListener("DOMContentLoaded", function () {

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  // Verifica che gli elementi del menu esistano
  if (!menuToggle || !navLinks) {
    return;
  }

  // Apertura e chiusura del menu
  menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "×" : "☰";

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Chiudi menu" : "Apri menu"
    );

  });

  // Chiusura del menu quando si seleziona una pagina
  const menuLinks = navLinks.querySelectorAll("a");

  menuLinks.forEach(function (link) {

    link.addEventListener("click", function () {

      navLinks.classList.remove("active");

      menuToggle.textContent = "☰";

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Apri menu");

    });

  });

});
