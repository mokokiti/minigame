// ============================
// CORE : app.js
// 全体初期化・UI制御
// ============================

document.addEventListener("DOMContentLoaded", () => {
  initLang();
  initOpening();
  updateCoreStatus();
});

// ----------------------------
// 言語反映
// ----------------------------
function initLang() {
  const title = document.getElementById("title");
  const subtitle = document.getElementById("subtitle");

  if (title) title.textContent = t("title");
  if (subtitle) subtitle.textContent = t("subtitle");
}

// ----------------------------
// オープニング制御（初回のみ）
// ----------------------------
function initOpening() {
  const opening = document.getElementById("opening");
  if (!opening) return;

  const opened = localStorage.getItem("opened");

  // テキスト反映
  const opTitle = document.getElementById("opTitle");
  const opSub = document.getElementById("opSub");
  const langLabel = document.getElementById("langLabel");

  if (opTitle) opTitle.textContent = t("title");
  if (opSub) opSub.textContent = t("subtitle");
  if (langLabel) langLabel.textContent = "LANGUAGE";

  if (opened) {
    opening.style.display = "none";
  }
}

// 言語設定
function setLang(lang) {
  localStorage.setItem("lang", lang);
  initLang();
  initOpening();
}

// STARTボタン
function startApp() {
  localStorage.setItem("opened", "yes");
  const opening = document.getElementById("opening");
  if (opening) opening.style.display = "none";
}

// ----------------------------
// CORE表示更新
// ----------------------------
function updateCoreStatus() {
  if (typeof loadCore !== "function") return;

  const status = document.getElementById("coreStatus");
  if (!status) return;

  const core = loadCore();
  status.textContent = `CORE Lv ${core.level} | EXP ${core.exp}`;
}