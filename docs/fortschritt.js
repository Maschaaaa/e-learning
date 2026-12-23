(function () {
  var SPEICHER = "laborpraktikum-erledigt";

  function laden() {
    try { return JSON.parse(localStorage.getItem(SPEICHER)) || []; }
    catch (e) { return []; }
  }

  function speichern(liste) {
    try { localStorage.setItem(SPEICHER, JSON.stringify(liste)); }
    catch (e) {}
  }

  function markieren(karte, link) {
    karte.classList.add("erledigt");
    if (!karte.querySelector(".erledigt-badge")) {
      var haken = document.createElement("span");
      haken.className = "erledigt-badge";
      haken.textContent = "✓ Erledigt";
      karte.appendChild(haken);
    }
    link.textContent = "Wiederholen";
  }

  document.querySelectorAll('.card a[href^="schritt"]').forEach(function (link) {
    var nr = link.getAttribute("href").match(/schritt(\d+)/)[1];
    var karte = link.closest(".card");

    // Bereits erledigte Schritte beim Laden der Startseite markieren
    if (laden().indexOf(nr) !== -1) {
      markieren(karte, link);
    }

    // Beim Klick auf "Start" den Schritt als erledigt speichern
    link.addEventListener("click", function () {
      var liste = laden();
      if (liste.indexOf(nr) === -1) {
        liste.push(nr);
        speichern(liste);
      }
    });
  });
})();