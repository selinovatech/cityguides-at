document.querySelectorAll(".compare").forEach((box) => {
  const range = box.querySelector(".compare-range");
  const top = box.querySelector(".compare-new img");
  const read = () => (range ? Number(range.value) : 50);
  const set = (pct) => {
    const n = Math.max(0, Math.min(100, pct));
    const rounded = Math.round(n);
    box.style.setProperty("--position", n + "%");
    box.setAttribute("aria-valuenow", String(rounded));
    const width = box.clientWidth;
    // The clipped layer must stay as wide as the whole photo, or the two pictures drift apart.
    if (top && width) top.style.width = width + "px";
    if (range && Number(range.value) !== rounded) range.value = String(rounded);
  };
  const fromX = (clientX) => {
    const rect = box.getBoundingClientRect();
    if (!rect.width) return;
    set(((clientX - rect.left) / rect.width) * 100);
  };
  let active = null;
  const end = (event) => {
    if (active !== event.pointerId) return;
    active = null;
  };
  set(read());
  box.addEventListener("pointerdown", (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    active = event.pointerId;
    try { box.setPointerCapture(event.pointerId); } catch (error) {}
    fromX(event.clientX);
  });
  addEventListener("pointermove", (event) => {
    if (active !== event.pointerId) return;
    fromX(event.clientX);
  });
  addEventListener("pointerup", end);
  addEventListener("pointercancel", end);
  box.addEventListener("keydown", (event) => {
    const current = read();
    if (event.key === "ArrowLeft") {
      set(current - 5);
      event.preventDefault();
    }
    if (event.key === "ArrowRight") {
      set(current + 5);
      event.preventDefault();
    }
    if (event.key === "Home") {
      set(0);
      event.preventDefault();
    }
    if (event.key === "End") {
      set(100);
      event.preventDefault();
    }
  });
  if (range) range.addEventListener("input", () => set(Number(range.value)));
  box.querySelectorAll("img").forEach((img) => {
    if (!img.complete) img.addEventListener("load", () => set(read()), { once: true });
  });
  if (window.ResizeObserver) new ResizeObserver(() => set(read())).observe(box);
  else addEventListener("resize", () => set(read()));
});
