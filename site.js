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
  const hint = form.querySelector(".hint");
  const clean = form.querySelector(".clean");
  const keys = form.querySelector(".keys");
  const water = form.querySelector(".water");
  const paint = form.querySelector(".paint");
  const shot = form.querySelector(".shot");
  const output = form.querySelector("output");
  const blocks = {
    Schachtreinigung: clean,
    Schlüsselbergung: keys,
    Wasserschaden: water,
    Schachtanstrich: paint
  };
  const apply = () => {
    const text = hints[select.value] || "";
    if (hint) hint.textContent = text;
    Object.entries(blocks).forEach(([name, block]) => {
      if (block) block.hidden = select.value !== name;
    });
    if (shot) shot.hidden = select.value === "Schachtreinigung";
  };
  select.addEventListener("change", apply);
  apply();
  form.querySelectorAll("input[type=file]").forEach((input) => {
    input.addEventListener("change", () => {
      const picked = input.parentElement.querySelector(".picked");
      if (picked) picked.textContent = [...input.files].map((file) => file.name).join(", ");
    });
  });
  const value = (name) => {
    const el = form.elements.namedItem(name);
    return el && "value" in el ? el.value : "";
  };
  const add = (lines, label, name) => {
    const text = String(value(name)).trim();
    if (text) lines.push(label + ": " + text);
  };
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const lines = ["Anfrage für " + value("leistung"), "PLZ " + value("plz")];
    add(lines, "Name", "name");
    add(lines, "Objekt", "objekt");
    add(lines, "Lifte", "lifte");
    add(lines, "Stockwerk", "stock");
    if (clean && !clean.hidden) {
      const areas = [...form.querySelectorAll("input[name=flaeche]:checked")].map((box) => box.value);
      if (areas.length) lines.push("Flächen: " + areas.join(", "));
      add(lines, "Art des Schmutzes", "grad");
      add(lines, "Stärke", "staerke");
      add(lines, "Seite bei Glas", "seite");
      add(lines, "Haltestellen", "halte");
      add(lines, "Anlagennummer", "anlage");
    }
    if (keys && !keys.hidden) {
      add(lines, "Gegenstand", "gegenstand");
      add(lines, "Lage", "lage");
    }
    if (water && !water.hidden) {
      add(lines, "Zeitpunkt", "zeit");
      add(lines, "Sichtbar", "sicht");
    }
    if (paint && !paint.hidden) {
      add(lines, "Sicht", "sehen");
      add(lines, "Bereich", "bereich");
    }
    const note = value("text").trim();
    if (note) lines.push(note);
    const files = [...form.querySelectorAll("input[type=file]")]
      .filter((input) => !input.closest("[hidden]"))
      .flatMap((input) => [...input.files]);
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
    const extra = files.length ? "\n\nBitte die Dateien in diesem Chat anhängen." : "";
    output.textContent = files.length ? "WhatsApp öffnet den Text. Die Dateien dort anhängen." : "WhatsApp öffnet die Anfrage.";
    location.href = "https://wa.me/436606528023?text=" + encodeURIComponent(text + extra);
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
