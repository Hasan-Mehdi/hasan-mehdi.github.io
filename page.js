// ?hi=Siobhan&heard=She+Vaughan greets that person or company. Without it the page only introduces Hasan.
(() => {
  const q = new URLSearchParams(location.search), clean = (k) => (q.get(k) || "").replace(/\s+/g, " ").trim().slice(0, 40);
  const name = clean("hi"), heard = clean("heard"), hi = document.getElementById("hi"), note = document.getElementById("note"), meet = document.getElementById("meet");
  const el = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
  if (name) {
    meet.classList.add("named");
    const miss = heard && heard.toLowerCase() !== name.toLowerCase();
    hi.replaceChildren("Hi ", ...(miss ? [el("del", heard), " "] : []), el("b", name + ","), document.createElement("br"));
    if (miss) note.textContent = "A speech model wrote the crossed-out names.";
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    // show the mistake first, then the correction
    meet.classList.add("raw");
    const wrong = [...meet.querySelectorAll("del")];
    wrong.forEach((d, i) => setTimeout(() => d.classList.add("caught"), 1000 + i * 800));
    setTimeout(() => meet.classList.remove("raw"), 1000 + wrong.length * 800);
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())), { threshold: 0.25 });
    document.querySelectorAll("main video").forEach((v) => io.observe(v));
  }
})();
