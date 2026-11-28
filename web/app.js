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

// ---------- Mise a jour automatique (application desktop uniquement) ----------
const RELEASE_API = "https://api.github.com/repos/mamadoukolykeita-arch/mali-ia-apps/releases/latest";

function isNewer(latest, current) {
  const a = String(latest).split(".").map(Number);
  const b = String(current).split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    if ((a[i] || 0) > (b[i] || 0)) return true;
    if ((a[i] || 0) < (b[i] || 0)) return false;
  }
  return false;
}

function assetFor(assets, platform, arch) {
  const list = assets || [];
  const name = (a) => a.name.toLowerCase();
  if (platform === "darwin") {
    return list.find((a) => name(a).includes("arm64") && name(a).endsWith(".dmg") && arch === "arm64")
      || list.find((a) => name(a).includes(".dmg") && !name(a).includes("arm64") && arch !== "arm64")
      || list.find((a) => name(a).endsWith(".dmg"));
  }
  if (platform === "win32") return list.find((a) => name(a).includes("setup") && name(a).endsWith(".exe"));
  return list.find((a) => name(a).endsWith(".appimage"));
}

async function checkUpdate() {
  if (!window.desktop?.version) return;
  try {
    const response = await fetch(RELEASE_API, { cache: "no-store" });
    if (!response.ok) return;
    const release = await response.json();
    const latest = String(release.tag_name || "").replace(/^v/, "");
    if (!isNewer(latest, window.desktop.version)) return;

    const banner = document.getElementById("update-banner");
    banner.hidden = false;
    const asset = assetFor(release.assets, window.desktop.platform, window.desktop.arch);
    document.getElementById("update-download").onclick = () => {
      const url = asset?.browser_download_url || release.html_url;
      if (window.desktop.openExternal) window.desktop.openExternal(url);
      else window.open(url, "_blank");
    };
    document.getElementById("update-close").onclick = () => { banner.hidden = true; };
  } catch (_) {
    // Pas d'internet : on continue normalement.
  }
}

updateStatus();
load("sahel");
checkUpdate();
