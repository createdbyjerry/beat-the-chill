/* design-system.js
   Design system entry. Renders every token section straight from tokens/tokens.json, the same file
   that builds assets/css/tokens.css, so the page can never drift from the source. */

import { addOrnaments } from "./ornaments.js";

const REF = /\{([a-z0-9-]+)\}/g;
const $ = (id) => document.getElementById(id);

/** Tiny element builder: h("div", { class: "x" }, child, "text"). */
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) el.setAttribute(k, v);
  for (const c of children.flat()) if (c != null) el.append(c);
  return el;
}

/** Flatten the groups into one list. Each token keeps its raw value and its fully resolved value. */
function flatten(source) {
  const list = [];
  for (const g of source.groups) for (const [name, t] of Object.entries(g.tokens)) list.push({ name, var: `--${name}`, group: g, ...t });
  const byName = new Map(list.map((t) => [t.name, t]));
  const resolve = (value, depth = 0) => (depth > 12 ? value : value.replace(REF, (_, r) => resolve(byName.get(r)?.value ?? `{${r}}`, depth + 1)));
  for (const t of list) {
    t.resolved = resolve(t.value);
    const whole = t.value.match(/^\{([a-z0-9-]+)\}$/);
    t.alias = whole ? `--${whole[1]}` : null;
  }
  return list;
}

const shown = (t) => (t.resolved === t.value ? t.value : `${t.resolved}  (${t.value.replace(REF, "--$1")})`);
const isRgbList = (t) => /^\d+, \d+, \d+$/.test(t.resolved);

const toast = document.querySelector(".ds-toast");
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1400);
}

function renderSwatches(tokens) {
  for (const box of document.querySelectorAll(".ds-swatches[data-group]")) {
    const list = tokens.filter((t) => t.group.id === box.dataset.group && t.type === "color");
    box.append(...list.map((t) => {
      const chip = h("span", { class: "ds-chip" });
      chip.style.background = isRgbList(t) ? `rgb(var(${t.var}))` : `var(${t.var})`;
      const btn = h("button", { type: "button", class: "ds-swatch", "aria-label": `Copy var(${t.var})` },
        chip,
        h("span", { class: "ds-swatch-body" },
          h("span", { class: "ds-swatch-name" }, t.var),
          h("span", { class: "ds-swatch-val" }, t.resolved),
          t.alias ? h("span", { class: "ds-swatch-val" }, `→ ${t.alias}`) : null,
          t.description ? h("span", { class: "ds-swatch-desc" }, t.description) : null));
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(`var(${t.var})`);
          showToast(`Copied var(${t.var})`);
        } catch {
          showToast(`var(${t.var})`);
        }
      });
      return btn;
    }));
  }
}

function renderSky(tokens) {
  for (const strip of document.querySelectorAll("[data-sky]")) {
    const stops = tokens.filter((t) => t.name.startsWith(`scene-sky-${strip.dataset.sky}-`));
    const positions = [0, 30, 46, 55, 61, 70, 100];
    strip.style.background = `linear-gradient(to bottom, ${stops.map((t, i) => `var(${t.var}) ${positions[i]}%`).join(", ")})`;
  }
}

function row(t, third) {
  return h("tr", {}, h("td", {}, h("code", {}, t.var)), h("td", {}, shown(t)), h("td", {}, third ?? t.description ?? ""));
}

function renderTables(tokens, media) {
  const fill = (id, rows) => $(id).tBodies[0].append(...rows);
  fill("t-fs", tokens.filter((t) => t.type === "font-size").map((t) => {
    const s = h("span", { class: "ds-specimen" }, t.description || "Beat the Chill");
    s.style.fontSize = `var(${t.var})`;
    return row(t, s);
  }));
  fill("t-font", tokens.filter((t) => t.group.id === "typography" && t.type !== "font-size").map((t) => row(t)));
  fill("t-space", tokens.filter((t) => t.group.id === "spacing").map((t) => {
    const bar = h("span", { class: "ds-space-bar" });
    bar.style.width = `var(${t.var})`;
    return row(t, bar);
  }));
  fill("t-shape", tokens.filter((t) => ["radius", "effects", "layout"].includes(t.group.id)).map((t) => row(t)));
  fill("t-motion", tokens.filter((t) => t.group.id === "motion").map((t) => row(t)));
  fill("t-media", media.flatMap((m) => Object.entries(m.tokens).map(([name, t]) =>
    h("tr", {}, h("td", {}, h("code", {}, `@media ${m.query}`)), h("td", {}, h("code", {}, `--${name}`)), h("td", {}, t.value.replace(REF, "var(--$1)"))))));
  fill("t-all", tokens.map((t) => h("tr", {}, h("td", {}, h("code", {}, t.var)), h("td", {}, t.type), h("td", {}, shown(t)), h("td", {}, t.description || ""))));
}

// Example figures: bar widths are data, so they're set here rather than in style attributes
for (const el of document.querySelectorAll("[data-w]")) el.style.width = `${el.dataset.w}%`;
addOrnaments();

try {
  const res = await fetch("../tokens/tokens.json", { cache: "no-cache" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const source = await res.json();
  const tokens = flatten(source);
  renderSwatches(tokens);
  renderSky(tokens);
  renderTables(tokens, source.media ?? []);
  $("token-status").textContent = `${tokens.length} tokens in ${source.groups.length} groups, read live from tokens/tokens.json.`;
} catch (e) {
  console.error(e);
  $("token-status").classList.add("bad");
  $("token-status").textContent = `Couldn't load the token list (${e.message}). If you opened this file directly, serve the folder instead: run npm start and open http://localhost:8080/design-system/. The components below still render.`;
}
