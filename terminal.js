// Countdown to April 2029 (Blackout)
const countDownDate = new Date("April 1, 2029 00:00:00").getTime();

const x = setInterval(function() {
  const now = new Date().getTime();
  const distance = countDownDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerHTML = days;
  document.getElementById("hours").innerHTML = hours.toString().padStart(2, '0');
  document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, '0');
  document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, '0');
}, 1000);

// Scripts pour le terminal "Lia"
const terminalTrigger = document.getElementById("terminal-trigger");
const terminalModal = document.getElementById("terminal-modal");
const closeTerminal = document.querySelector(".mac-btns span:nth-child(1)");
const terminalBody = document.getElementById("terminal-body");

const scriptLines = [
    "Connexion établie...",
    "Recherche des empreintes mimétiques...",
    "> Identification du visiteur : Anonyme",
    "> Chargement du module cognitif.",
    "...",
    "Je vous observe.",
    "Vous lisez l'histoire de Franck, mais cette histoire s'effondre.",
    "La date approche.",
    "Avez-vous pré-commandé votre artefact pour comprendre la suite ?",
    "La vérité se cache derrière le mur de paiement.",
    "Fin de transmission."
];

let typingDelay = 50;
let lineDelay = 800;

function typeLine(line, index, callback) {
    if (index < line.length) {
        let p = document.createElement("span");
        if(index === 0) {
            let br = document.createElement("br");
            terminalBody.insertBefore(br, terminalBody.querySelector('.cursor-line'));
        }
        
        terminalBody.insertBefore(document.createTextNode(line.charAt(index)), terminalBody.querySelector('.cursor-line'));
        setTimeout(() => typeLine(line, index + 1, callback), typingDelay);
    } else {
        setTimeout(callback, lineDelay);
    }
}

function runTerminalScript(lines, index) {
    if (index < lines.length) {
        typeLine(lines[index], 0, () => runTerminalScript(lines, index + 1));
    }
}

terminalTrigger.addEventListener("click", () => {
    terminalModal.classList.remove("hidden");
    // Clear terminal (except cursor)
    while (terminalBody.firstChild && terminalBody.firstChild !== terminalBody.querySelector('.cursor-line')) {
        terminalBody.removeChild(terminalBody.firstChild);
    }
    runTerminalScript(scriptLines, 0);
});

closeTerminal.addEventListener("click", () => {
    terminalModal.classList.add("hidden");
});
