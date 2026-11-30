// Easter egg for anyone who opens DevTools 👀
(function () {
  if (window.__reslysHello) return;
  window.__reslysHello = true;

  // the same 8-bit girl that peeks over the home terminal
  const rows = [
    "......HHHHHHHH......",
    "....HHHHHHHHHHHH....",
    "...HHHHHHHHHHHHHh...",
    "..HHHHHHHHHHHHHHhh..",
    "..HHHSSSSSSSSSSHHh..",
    ".HHHSSSSSSSSSSSSHhh.",
    ".HHSSwESSSSSSwESSHh.",
    ".HHSSEESSSSSSEESSHh.",
    ".HHSPPSSSSSSSSPPSHh.",
    ".HHHSSSSSssSSSSSHHh.",
    "KSSK.HHHHHHHHHh.KSSK",
    "SsSs............SsSs",
  ].map((r) => r.split(""));
  // curly lashes
  [[4, 6], [3, 5], [3, 4], [5, 5], [15, 6], [16, 5], [16, 4], [14, 5]].forEach(([x, y]) => (rows[y][x] = "E"));

  const color = { H: "#2dd4bf", h: "#0f9488", S: "#f5c89a", s: "#d9a06b", K: "#d9a06b", P: "#f28b9b", E: "#10202a", w: "#ffffff" };
  let fmt = "", styles = [];
  rows.forEach((r) => {
    r.forEach((c) => {
      fmt += "%c  ";
      styles.push(color[c] ? `background:${color[c]};line-height:12px;font-size:12px` : "background:transparent;font-size:12px");
    });
    fmt += "\n";
  });

  const teal = "color:#2dd4bf;font:700 16px/1.6 'JetBrains Mono',monospace";
  const dim = "color:#8fb3af;font:13px/1.6 'JetBrains Mono',monospace";
  const hl = "color:#ffd166;font:700 13px/1.6 'JetBrains Mono',monospace";

  try {
    console.log(fmt, ...styles);
    console.log("%cHey there, curious dev 👋", teal);
    console.log(
      "%cI see you poking under the hood. Respect.\n" +
      "This site is hand-written HTML, CSS and a little vanilla JS. No framework, no build step.\n\n" +
      "I'm Resly, a Senior Design Engineer at Blibli (Vue 3 · Playwright · web performance · visual regression).\n" +
      "And yes, I'm at home in Chromium: the very DevTools you have open right now are part of my toolbox.",
      dim
    );
    console.log("%c→ source:   https://github.com/reslys/reslys.github.io\n→ linkedin: https://www.linkedin.com/in/reslys\n→ email:    reslysuniar@gmail.com", dim);
    console.log("%cPsst… type  hello()  and press Enter.", hl);
  } catch (e) {}

  window.hello = function () {
    const facts = [
      "My son my son and I build Arduino projects together. Our lab notebook lives at /arduino.",
      "No images on the home page: the banner is plain text and the pixel girl is 20×12 SVG squares.",
      "Try the terminal at the bottom of the home page: type  sudo hire-me",
      "Akuarium Ceria (/games) was made so my son could practise counting and reading with fish.",
    ];
    const f = facts[Math.floor(Math.random() * facts.length)];
    console.log("%c✨ " + f, teal);
    return "Thanks for stopping by! Say hi: reslysuniar@gmail.com";
  };
})();
