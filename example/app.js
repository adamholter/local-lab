const v = window.LAB_V || 0, $ = (s) => document.querySelector(s);
let items = [{ name: "Passport" }, { name: "Phone charger" }], nights = 3;
const lastTrip = ["Toothbrush", "Sunglasses", "Rain jacket", "Headphones", "Swimsuit", "Water bottle", "Book"];
const perNight = { "T-shirts": 1, Socks: 1, Underwear: 1, Trousers: 0.34 };

const add = (names) => { for (const n of names.map((x) => x.trim()).filter(Boolean)) if (!items.some((i) => i.name.toLowerCase() === n.toLowerCase())) items.push({ name: n }); draw(); };
const form = {
  0: () => `<input placeholder="Add an item" aria-label="Add an item"><button class="main">Add</button>`,
  1: () => `<textarea placeholder="Add items, one per line or with commas" aria-label="Add items"></textarea><button class="main">Add</button>`,
  2: () => { const rest = lastTrip.filter((n) => !items.some((i) => i.name === n)); return `<input placeholder="Add an item" aria-label="Add an item"><button class="main">Add</button>${rest.length ? `<div class="last"><p>From your last trip</p>${rest.map((n) => `<button type="button" data-add="${n}">${n}</button>`).join("")}</div>` : ""}`; },
  3: () => `<div class="nights"><button type="button" data-n="-1" aria-label="One night less">&minus;</button><output>${nights} night${nights > 1 ? "s" : ""}</output><button type="button" data-n="1" aria-label="One night more">+</button></div><input placeholder="Add something else" aria-label="Add something else"><button class="main">Add</button>`,
};
function draw() {
  if (v === 3) for (const [name, rate] of Object.entries(perNight)) { const count = Math.ceil(nights * rate), it = items.find((i) => i.name === name); if (it) it.count = count; else items.push({ name, count }); }
  const ul = $("#list"); ul.replaceChildren(...items.map((i) => { const li = document.createElement("li"), l = document.createElement("label"), c = Object.assign(document.createElement("input"), { type: "checkbox", checked: !!i.done }), s = document.createElement("span"); s.textContent = i.name; c.onchange = () => { i.done = c.checked; left(); }; l.append(c, s); if (i.count) l.append(Object.assign(document.createElement("b"), { textContent: `× ${i.count}` })); li.append(l); return li; }));
  $("#add").innerHTML = form[v](); left();
}
const left = () => { const n = items.filter((i) => !i.done).length; $("#left").textContent = n ? `${n} left` : "All packed"; };
$("#add").onsubmit = (e) => { e.preventDefault(); const f = e.target.querySelector("input, textarea"); add(v === 1 ? f.value.split(/[\n,]/) : [f.value]); e.target.querySelector("input, textarea").focus(); };
$("#add").onclick = (e) => { const b = e.target.closest("button"); if (b?.dataset.add) add([b.dataset.add]); if (b?.dataset.n) { nights = Math.max(1, Math.min(21, nights + Number(b.dataset.n))); draw(); } };
draw();
