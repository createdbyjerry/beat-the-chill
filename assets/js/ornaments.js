/* ornaments.js
   Panel corner ornaments: adds the four root corners to every .panel inside `root`.
   Sizes and offsets come from the size-root-* tokens; add .small-roots or .hud-roots
   to a panel for the smaller variants. */

const CORNERS = ["tl", "tr", "bl", "br"];

export function addOrnaments(root = document) {
  for (const panel of root.querySelectorAll(".panel")) {
    if (panel.querySelector(":scope > .root")) continue;
    panel.insertAdjacentHTML("afterbegin", CORNERS.map((c) => `<i class="root ${c}" aria-hidden="true"></i>`).join(""));
  }
}
