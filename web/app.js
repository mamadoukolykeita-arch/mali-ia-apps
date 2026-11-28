const APPS = {
  sahel: {
    title: "SAHEL-THERM AI",
    subtitle: "Températures de surface au Mali · 2000-2026",
    url: "https://sahel-therm-ai.onrender.com/",
  },
  maliagri: {
    title: "MaliAgri AI",
    subtitle: "Recommandations agronomiques par parcelle",
    url: "https://maliagri-ai.onrender.com/",
  },
};

let current = "sahel";
const frame = document.getElementById("frame");
const loader = document.getElementById("loader");
const loaderHint = document.getElementById("loader-hint");
const toast = document.getElementById("toast");
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function load(key, cacheBust = false) {
  const app = APPS[key];
  if (!app) return;
  current = key;
  document.getElementById("app-title").textContent = app.title;
  document.getElementById("app-subtitle").textContent = app.subtitle;
  document.querySelectorAll(".nav-item").forEach((b) =>
    b.classList.toggle("active", b.dataset.app === key)
  );
  loader.classList.remove("hidden");
  loaderHint.textContent = "Première visite : ~50 secondes (serveur gratuit).";
  const url = cacheBust ? `${app.url}?_=${Date.now()}` : app.url;
  frame.src = url;
  setTimeout(() => {
    if (!loader.classList.contains("hidden")) {
      loaderHint.textContent = "Le serveur gratuit met parfois 50 s à se réveiller…";
    }
  }, 12000);
}

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.app !== current) load(button.dataset.app);
  });
});

frame.addEventListener("load", () => {
  loader.classList.add("hidden");
});

document.getElementById("refresh").addEventListener("click", () => {
  load(current, true);
  notify("Actualisation…");
});

document.getElementById("external").addEventListener("click", () => {
  const url = APPS[current].url;
  if (window.desktop?.openExternal) {
    window.desktop.openExternal(url);
  } else {
    window.open(url, "_system") || window.open(url, "_blank");
  }
});

function updateStatus() {
  const dot = document.getElementById("dot");
  const text = document.getElementById("status-text");
  if (navigator.onLine) {
    dot.className = "dot online";
    text.textContent = "En ligne";
  } else {
    dot.className = "dot offline";
    text.textContent = "Hors ligne";
    loaderHint.textContent = "Pas d’internet : reconnecte-toi puis touche ↻.";
  }
}

window.addEventListener("online", () => { updateStatus(); load(current, true); });
window.addEventListener("offline", updateStatus);

updateStatus();
load("sahel");
