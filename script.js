function updateClock() {
  const now = new Date();
  document.getElementById("time").innerHTML = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);

function random(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}

function updateMeters() {
  document.querySelector(".cpu").style.width = random(20, 95) + "%";
  document.querySelector(".gpu").style.width = random(10, 90) + "%";
  document.querySelector(".ram").style.width = random(40, 100) + "%";
  document.querySelector(".vram").style.width = random(30, 95) + "%";
}
setInterval(updateMeters, 2000);

const messages = [
  "System stable.",
  "Unauthorized signal detected.",
  "Network security active.",
  "Scanning nearby devices..."
];

setInterval(() => {
  document.getElementById("ai-message").innerHTML =
    messages[random(0, messages.length)];
}, 3000);

const terminal = document.getElementById("terminal");

const logs = [
  "> Accessing neural network...",
  "> Firewall bypassed...",
  "> Encrypting system nodes...",
  "> Satellite uplink connected..."
];

function addLog() {
  const div = document.createElement("div");
  div.innerText = logs[random(0, logs.length)];
  terminal.appendChild(div);
  terminal.scrollTop = terminal.scrollHeight;
}
setInterval(addLog, 1000);

const ctx = document.getElementById("trafficChart");

new Chart(ctx, {
  type: "line",
  data: {
    labels: ["1","2","3","4","5","6"],
    datasets: [{
      label: "Traffic",
      data: [12,19,3,5,2,10],
      borderColor: "#00ffff",
      backgroundColor: "rgba(0,255,255,.2)",
      tension: .4
    }]
  }
});

const notifications = [
  "WARNING: SIGNAL INTERFERENCE",
  "NEW DEVICE DETECTED",
  "ACCESS GRANTED"
];

function showNotification() {
  const note = document.createElement("div");
  note.className = "notification";
  note.innerHTML = notifications[random(0, notifications.length)];
  document.getElementById("notifications").appendChild(note);

  setTimeout(() => {
    note.remove();
  }, 4000);
}
setInterval(showNotification, 6000);

particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    color: { value: "#00ffff" },
    shape: { type: "circle" },
    move: { enable: true, speed: 2 }
  }
});

gsap.from(".widget", {
  opacity: 0,
  y: 50,
  stagger: 0.2,
  duration: 1.5
});
