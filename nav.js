// =========================================================
//  The wiki's menu. It is drawn on every page from this list,
//  so a new page only needs adding here, once.
//
//  Each line is [file name, text in the menu].
//  Lines with "" as the file name show as "coming soon".
//
//  After changing this file or style.css, raise the number in
//  "nav.js?v=3" and "style.css?v=3" on every page (v=4, v=5...),
//  or visitors' browsers may keep showing the old menu and look.
// =========================================================
const MENU = [
  { heading: "Start", links: [
    ["index.html", "Front page"],
  ]},
  { heading: "Events", links: [
    ["christmas.html", "🎅 Christmas"],
    ["fishing-contest.html", "🏆 Fishing contest"],
  ]},
  { heading: "The road north", links: [
    ["hinterlands.html", "1 · Hinterlands"],
    ["forest.html", "2 · Forest"],
    ["lake-district.html", "3 · Lake District"],
    ["boglands.html", "4 · Boglands"],
    ["rocky-wilderness.html", "5 · Rocky Wilderness"],
    ["rapids.html", "6 · Rapids"],
    ["ancient-forest.html", "7 · Ancient Forest"],
    ["fells.html", "8 · Fells"],
    ["frozen-north.html", "9 · Frozen North"],
    ["pohjola.html", "10 · Pohjola"],
  ]},
];

// ---------------------------------------------------------
//  Below this line: the code that draws the menu.
//  You don't need to change it to add pages.
// ---------------------------------------------------------
const here = location.pathname.split("/").pop() || "index.html";
let html = '<a class="brand" href="index.html"><img src="images/logo.png" alt="">Road to the North</a>';

for (const section of MENU) {
  html += `<h4>${section.heading}</h4>`;
  for (const [file, text] of section.links) {
    if (file === "") {
      html += `<span class="soon">${text}</span>`;
    } else {
      const current = file === here ? " here" : "";
      html += `<a class="link${current}" href="${file}">${text}</a>`;
    }
  }
}

document.getElementById("menu").innerHTML = html;
