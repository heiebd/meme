/**
 * ============================================================================
 * COIN CONFIGURATION — Edit this object to customize your Meme Coin!
 * ============================================================================
 */
const COIN_CONFIG = {
  name: "$LOAF",
  ticker: "$LOAF",
  contractAddress: "0xLOAF9999BREADCAT42069FRESHBAKED001",
  links: {
    buy: "https://app.uniswap.org/",
    chart: "https://dexscreener.com/",
    twitter: "https://x.com/",
    telegram: "https://t.me/",
  },
};

const LOAF_LEVELS = [
  { min: 0, rank: "Status: Warm Dough", quote: '"In crust we trust. Click to bake!"' },
  { min: 5, rank: "Status: Rising Fast 🥖", quote: '"Whoa, the yeast is waking up!"' },
  { min: 15, rank: "Status: Golden Crust 🍞", quote: '"Crispy outside, pure alpha inside."' },
  { min: 30, rank: "Status: Giga Loaf 👑", quote: '"Certified Bakery Whale. Send it!"' },
];

function applyCoinConfig() {
  document.querySelectorAll("[data-coin-name]").forEach((el) => {
    el.textContent = COIN_CONFIG.name;
  });
  document.querySelectorAll("[data-coin-ticker]").forEach((el) => {
    el.textContent = COIN_CONFIG.ticker;
  });

  const caEl = document.getElementById("ca-text");
  if (caEl) caEl.textContent = COIN_CONFIG.contractAddress;

  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    if (COIN_CONFIG.links[key]) {
      el.setAttribute("href", COIN_CONFIG.links[key]);
    }
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function spawnConfetti(originX, originY, count = 18) {
  const container = document.getElementById("confetti-container");
  if (!container) return;

  const colors = ["#FF9F1C", "#FFE66D", "#FF6B9D", "#4ECDC4", "#FFFFFF"];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.backgroundColor = colors[i % colors.length];

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const distance = 60 + Math.random() * 110;
    piece.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * distance - 30}px`);
    piece.style.setProperty("--rot", `${Math.floor(Math.random() * 540 - 270)}deg`);

    container.appendChild(piece);
    setTimeout(() => piece.remove(), 950);
  }
}

function initCopyContract() {
  const copyBtn = document.getElementById("copy-ca-btn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(COIN_CONFIG.contractAddress);
      showToast(`Copied ${COIN_CONFIG.ticker} Contract! 🍞`);
      const rect = e.currentTarget.getBoundingClientRect();
      spawnConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
    } catch {
      showToast("Copy failed — select and copy manually.");
    }
  });
}

function initBoopClicker() {
  const boopBtn = document.getElementById("boop-btn");
  const countEl = document.getElementById("boop-count");
  const rankEl = document.getElementById("loaf-rank");
  const quoteEl = document.getElementById("loaf-quote");
  if (!boopBtn || !countEl || !rankEl || !quoteEl) return;

  let boops = Number(localStorage.getItem("loaf_boops") || 0);

  const renderLevel = () => {
    countEl.textContent = String(boops);
    const level = [...LOAF_LEVELS].reverse().find((l) => boops >= l.min) || LOAF_LEVELS[0];
    rankEl.textContent = level.rank;
    quoteEl.textContent = level.quote;
  };

  renderLevel();

  boopBtn.addEventListener("click", (e) => {
    boops += 1;
    localStorage.setItem("loaf_boops", String(boops));
    renderLevel();

    boopBtn.classList.remove("booped");
    void boopBtn.offsetWidth;
    boopBtn.classList.add("booped");

    const rect = boopBtn.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    spawnConfetti(x, y, boops % 10 === 0 ? 24 : 10);
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isHidden = menu.hasAttribute("hidden");
    if (isHidden) {
      menu.removeAttribute("hidden");
      toggle.setAttribute("aria-expanded", "true");
    } else {
      menu.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyCoinConfig();
  initCopyContract();
  initBoopClicker();
  initMobileMenu();
});
