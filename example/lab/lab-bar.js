// The strip for switching versions. Load it before the app, which reads window.LAB_V.
(() => {
  const q = new URLSearchParams(location.search), keep = (k, d) => { const v = q.get(k) ?? sessionStorage.getItem(`lab-${k}`) ?? d; sessionStorage.setItem(`lab-${k}`, v); return v; };
  const v = (window.LAB_V = Number(keep("v", "0")));
  if (keep("bar", "1") === "0") return;
  addEventListener("DOMContentLoaded", async () => {
    const { area, ideas } = await (await fetch("lab/ideas.json")).json(), bar = document.createElement("nav");
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:6px 12px;background:#222;color:#ccc;font:14px system-ui";
    bar.append(Object.assign(document.createElement("b"), { textContent: area, style: "margin-right:12px;color:#fff" }));
    ["Today", ...ideas.map((x) => x.title)].forEach((t, i) => { const a = Object.assign(document.createElement("a"), { href: `?v=${i}`, textContent: t }); a.style.cssText = `padding:8px 12px;border-radius:6px;text-decoration:none;${i === v ? "background:#fff;color:#222" : "color:inherit"}`; bar.append(a); });
    document.body.prepend(bar);
  });
})();
