const countEl = document.getElementById("count");
const targetEl = document.getElementById("target");
const tasbeehBtn = document.getElementById("tasbeeh-btn");
const resetBtn = document.getElementById("reset-btn");
const targetBtn = document.getElementById("target-btn");
const dhikrSelect = document.getElementById("dhikr-select");

let count = Number(localStorage.getItem("tasbeeh_count")) || 0;
let target = Number(localStorage.getItem("tasbeeh_target")) || 33;

function updateUI() {
  countEl.textContent = count;
  targetEl.textContent = target;
  localStorage.setItem("tasbeeh_count", count);
  localStorage.setItem("tasbeeh_target", target);
}

tasbeehBtn.addEventListener("click", () => {
  count++;
  if (navigator.vibrate) navigator.vibrate(30);
  if (count === target && navigator.vibrate) {
    navigator.vibrate([100, 50, 100]);
  }
  updateUI();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateUI();
});

targetBtn.addEventListener("click", () => {
  target = target === 33 ? 100 : 33;
  updateUI();
});

dhikrSelect.addEventListener("change", () => {
  count = 0;
  updateUI();
});

updateUI();
