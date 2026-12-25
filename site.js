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
  const clean = form.querySelector(".clean");
  const shot = form.querySelector(".shot");
  const output = form.querySelector("output");
  const apply = () => {
    const text = hints[select.value] || "";
    const cleaning = select.value === "Schachtreinigung";
    if (area && !area.value) area.placeholder = text;
    if (hint) hint.textContent = text;
    if (clean) clean.hidden = !cleaning;
    if (shot) shot.hidden = cleaning;
  };
  select.addEventListener("change", apply);
  apply();
  form.querySelectorAll("input[type=file]").forEach((input) => {
    input.addEventListener("change", () => {
      const picked = input.parentElement.querySelector(".picked");
      if (picked) picked.textContent = [...input.files].map((file) => file.name).join(", ");
    });
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const lines = [
      "Anfrage für " + form.leistung.value,
      "PLZ " + form.plz.value,
      form.text.value.trim()
    ];
    if (form.grad && form.grad.value) lines.push("Art des Schmutzes: " + form.grad.value);
    if (form.staerke && form.staerke.value) lines.push("Stärke: " + form.staerke.value);
    const files = [...form.querySelectorAll("input[type=file]")].flatMap((input) => [...input.files]);
    if (files.length > 8) {
      output.textContent = "Höchstens 8 Dateien.";
      return;
    }
    if (files.some((file) => file.size > 12 * 1024 * 1024)) {
      output.textContent = "Eine Datei ist größer als 12 MB.";
      return;
    }
    if (files.length) lines.push("Dateien: " + files.map((file) => file.name).join(", "));
    const text = lines.filter(Boolean).join("\n");
    if (files.length && navigator.canShare && navigator.canShare({ files })) {
      try {
        await navigator.share({ text, files });
        output.textContent = "Freigabe ist offen. WhatsApp wählen und senden.";
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }
    const note = files.length ? "\n\nBitte die Dateien in diesem Chat anhängen." : "";
    output.textContent = files.length ? "WhatsApp öffnet den Text. Die Dateien dort anhängen." : "WhatsApp öffnet die Anfrage.";
    location.href = "https://wa.me/436606528023?text=" + encodeURIComponent(text + note);
  });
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
