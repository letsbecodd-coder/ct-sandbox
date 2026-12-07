let count = 0;
const out = document.getElementById("out");

document.getElementById("hello").addEventListener("click", () => {
  count += 1;
  out.textContent = count === 10 ? "🎉 10번 달성!" : count + "번 눌렀어요";
});

document.getElementById("reset").addEventListener("click", () => {
  count = 0;
  out.textContent = "";
});

// 다크/라이트 모드 전환 (선택은 localStorage에 저장, 기본은 라이트)
const themeBtn = document.getElementById("theme-toggle");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "☀️ 라이트 모드" : "🌙 다크 모드";
}
let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("theme") === "dark" ? "dark" : "light";
} catch (e) {}
applyTheme(savedTheme);
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch (e) {}
});
