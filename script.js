document.addEventListener("DOMContentLoaded", () => {
  const loadingScreen = document.getElementById("loading-screen");
  const game = document.getElementById("game");
  const clickBtn = document.getElementById("click-btn");
  const coinsEl = document.getElementById("coins");
  const viewsEl = document.getElementById("views");
  const subsEl = document.getElementById("subs");
  const rewardBox = document.getElementById("reward-box");
  const panel = document.getElementById("panel");
  const panelContent = document.getElementById("panel-content");
  const closePanel = document.getElementById("close-panel");

  let coins = 0, views = 0, subs = 0;

  // Fake loading
  setTimeout(() => {
    loadingScreen.classList.add("hidden");
    game.classList.remove("hidden");
  }, 2000);

  clickBtn.addEventListener("click", () => {
    coins += 10;
    views += 50;
    subs += 1;
    coinsEl.textContent = coins;
    viewsEl.textContent = views;
    subsEl.textContent = subs;
  });

  // Rewards popup every 30s
  setInterval(() => {
    rewardBox.classList.remove("hidden");
  }, 30000);

  rewardBox.addEventListener("click", () => {
    coins += 500;
    rewardBox.classList.add("hidden");
    coinsEl.textContent = coins;
  });

  // Panel buttons
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      panel.classList.remove("hidden");
      panelContent.textContent = btn.dataset.tab + " content coming soon...";
    });
  });
  closePanel.addEventListener("click", () => panel.classList.add("hidden"));
});
