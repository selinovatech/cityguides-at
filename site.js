(() => {
const hints = {
  Schachtreinigung: "Flächen getrennt nennen: Grube, Wände, Glas. Bei Glas die Seite, die Haltestellen und die Anlagennummer.",
  Schlüsselbergung: "Adresse, Lift und Stockwerk des Türspalts. Den Gegenstand beschreiben. Die Schachttür nicht selbst öffnen.",
  Wasserschaden: "Standort und Zeitpunkt. Was Sie von außen gesehen haben. Nicht selbst in den Schacht steigen.",
  Schachtanstrich: "Rost, abblätternde Farbe oder den Boden. Schacht und Triebwerksraum getrennt. Der Umfang folgt aus der Besichtigung."
};

const form = document.forms[0];
if (form) {
  const select = form.querySelector("select");
  const area = form.querySelector("textarea");
  const hint = form.querySelector(".hint");
  const apply = () => {
    const text = hints[select.value] || "";
    if (area && !area.value) area.placeholder = text;
    if (hint) hint.textContent = text;
  };
  select.addEventListener("change", apply);
  apply();
}

const dock = document.querySelector(".dock");
const stop = document.querySelector("#kontakt");
const toggleDock = () => {
  if (!dock || !stop) return;
  const top = stop.getBoundingClientRect().top;
  dock.classList.toggle("on", scrollY > 420 && top > innerHeight * 0.82);
};
addEventListener("scroll", toggleDock, { passive: true });
toggleDock();
})();
