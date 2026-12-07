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
