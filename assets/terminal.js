// Tiny interactive shell for the home page
(function () {
  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
  const ll = document.getElementById("lastlogin");
  if (ll) ll.textContent = new Date().toDateString();

  const input = document.getElementById("shell");
  const out = document.getElementById("shell-out");
  if (!input || !out) return;

  const P = '<span class="prompt"><span class="user">guest</span>@<span class="path">reslys</span>:~$</span> ';
  const go = (id) => () => { document.getElementById(id).scrollIntoView({ behavior: "smooth" }); return `<span class="c-muted">→ jumped to #${id}</span>`; };
  const nav = (url, label) => () => { setTimeout(() => (location.href = url), 450); return `<span class="c-muted">opening ${label}…</span>`; };

  const cmds = {
    help: () => [
      "<span class='c-fg'>available commands</span>",
      "  <span class='c-teal'>about</span>     who I am",
      "  <span class='c-teal'>work</span>      career log",
      "  <span class='c-teal'>skills</span>    what I do",
      "  <span class='c-teal'>blog</span>      read my writing",
      "  <span class='c-teal'>arduino</span>   mom &amp; son build log",
      "  <span class='c-teal'>games</span>     kids' games",
      "  <span class='c-teal'>contact</span>   say hello",
      "  <span class='c-teal'>clear</span>     clear the screen",
    ].join("\n"),
    about: go("about"),
    whoami: () => "Resly Suniar · Senior Design Engineer @ Blibli",
    work: go("experience"), experience: go("experience"),
    skills: go("skills"), projects: go("projects"),
    contact: go("contact"),
    blog: nav("blog/index.html", "~/blog"),
    arduino: nav("arduino/index.html", "~/arduino-lab"),
    games: nav("games/index.html", "~/games"),
    ls: () => "about.md  blog/  arduino-lab/  games/  skills/  contact.sh",
    pwd: () => "/home/guest/reslys",
    date: () => new Date().toString(),
    echo: (a) => a.join(" ").replace(/</g, "&lt;"),
    "sudo": (a) => a[0] === "hire-me"
      ? "<span class='c-green'>[sudo] permission granted ✔</span>\nGreat choice. Drop me a line → <a href='#contact'>contact</a>"
      : "<span class='c-red'>guest is not in the sudoers file. This incident will be reported.</span>",
    exit: () => "nice try 😄 there's no escape from good design.",
  };

  const history = []; let hi = 0;

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") { if (hi > 0) input.value = history[--hi]; e.preventDefault(); return; }
    if (e.key === "ArrowDown") { input.value = hi < history.length - 1 ? history[++hi] : (hi = history.length, ""); e.preventDefault(); return; }
    if (e.key === "Tab") {
      const m = Object.keys(cmds).filter((k) => k.startsWith(input.value));
      if (m.length === 1) input.value = m[0];
      e.preventDefault(); return;
    }
    if (e.key !== "Enter") return;

    const raw = input.value.trim(); input.value = "";
    if (raw) { history.push(raw); hi = history.length; }
    const [name, ...args] = raw.split(/\s+/);
    if (name === "clear") { out.innerHTML = ""; return; }

    const safe = raw.replace(/</g, "&lt;");
    let res = "";
    if (!name) res = "";
    else if (cmds[name]) res = cmds[name](args);
    else res = `<span class='c-red'>zsh: command not found: ${safe}</span> — try <span class='c-teal'>help</span>`;

    out.insertAdjacentHTML("beforeend", `<p class="line">${P}${safe}</p>` + (res ? `<p class="line out" style="margin:4px 0 14px">${res}</p>` : ""));
    input.scrollIntoView({ block: "nearest" });
  });

  // focus the prompt when clicking the terminal background
  document.querySelector(".term-body").addEventListener("click", (e) => {
    if (e.target.closest("a, input, summary")) return;
    if (!window.getSelection().toString()) input.focus({ preventScroll: true });
  });
})();
