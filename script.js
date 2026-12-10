// Mobile navigation
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    });
  });
}

// Footer year
const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}
// Mindset switcher
const mindsetNotes = [
    {
        html: "Stay curious.<br>Build consistently.<br>Improve every version.",
        meta: "SH / 2026"
    },
    {
        html: "Practising C & Python logic<br>while shipping interactive<br>web pages.",
        meta: "B.TECH (IT) LOG"
    },
    {
        html: "Ship a small working build,<br>spot what broke,<br>and make v2 cleaner.",
        meta: "BUILD LOOP"
    }
];

let mindsetIdx = 0;
const mindsetText = document.getElementById("mindsetText");
const mindsetMeta = document.getElementById("mindsetMeta");
document.getElementById("nextMindsetBtn")?.addEventListener("click", () => {
    mindsetIdx = (mindsetIdx + 1) % mindsetNotes.length;
    mindsetText.innerHTML = mindsetNotes[mindsetIdx].html;
    mindsetMeta.textContent = mindsetNotes[mindsetIdx].meta;
});

// Skill proof display
const skillProofBox = document.getElementById("skillProofBox");
document.querySelectorAll(".skill-card[data-proof]").forEach((card) => {
    card.addEventListener("click", () => {
        skillProofBox.textContent = card.dataset.proof;
    });
});

// Quick Reaction Test widget
const reactionPad = document.getElementById("reactionPad");
const reactionResult = document.getElementById("reactionResult");
let rxState = "idle";
let rxTimer = null;
let rxStart = 0;

reactionPad?.addEventListener("click", () => {
    if (rxState === "idle") {
        rxState = "waiting";
        reactionPad.className = "mini-btn waiting";
        reactionPad.textContent = "Wait for blue...";
        rxTimer = setTimeout(() => {
            rxState = "ready";
            reactionPad.className = "mini-btn ready";
            reactionPad.textContent = "CLICK NOW!";
            rxStart = performance.now();
        }, 1500 + Math.random() * 2500);
    } else if (rxState === "waiting") {
        clearTimeout(rxTimer);
        rxState = "idle";
        reactionPad.className = "mini-btn";
        reactionPad.textContent = "Too early! Click to retry";
    } else {
        const sec = ((performance.now() - rxStart) / 1000).toFixed(2);
        rxState = "idle";
        reactionPad.className = "mini-btn";
        reactionPad.textContent = "Play again";
        reactionResult.textContent =
            Number(sec) < 0.24 ? `Your time: ${sec}s (Beat 0.24s!)` : `Your time: ${sec}s (Target: 0.24s)`;
    }
});

// Study Planner notes toggle
document.getElementById("togglePlannerNotes")?.addEventListener("click", () => {
    const notes = document.getElementById("plannerNotes");
    if (notes) notes.hidden = !notes.hidden;
});

// Terminal modal
const terminalModal = document.getElementById("terminalModal");
const termInput = document.getElementById("termInput");
const termOutput = document.getElementById("termOutput");

const termCommands = {
    help: "Commands: about, skills, projects, clear",
    about: "Shourya — B.Tech (IT) student building web & programming projects.",
    skills: "HTML & CSS, JavaScript, C Programming, Python.",
    projects: "Personal Portfolio, Tic Tac Toe, Reaction Test, Student Study Planner."
};

function appendTermLine(text) {
    const div = document.createElement("div");
    div.textContent = text;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
}

document.getElementById("openTerminalBtn")?.addEventListener("click", () => {
    terminalModal.hidden = false;
    termInput.focus();
});

document.getElementById("closeTerminalBtn")?.addEventListener("click", () => {
    terminalModal.hidden = true;
});

document.getElementById("termForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const cmd = termInput.value.trim().toLowerCase();
    termInput.value = "";
    if (!cmd) return;
    appendTermLine(`$ ${cmd}`);
    if (cmd === "clear") {
        termOutput.innerHTML = "";
        return;
    }
    appendTermLine(termCommands[cmd] || `Unknown command: ${cmd}. Type 'help'.`);
});
