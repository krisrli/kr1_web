const form = document.getElementById("algorithm-form");
const answer = document.getElementById("answer");

function solve() {
  const a = form.elements.a.valueAsNumber;
  const b = form.elements.b.valueAsNumber;
  const c = form.elements.c.valueAsNumber;
  const d = form.elements.d.valueAsNumber;

  if (!form.reportValidity()) return false;
  if (a <= 0 || b <= 0 || c <= 0 || d <= 0) {
    answer.textContent = "Введите числа больше нуля.";
    return false;
  }

  let result = "Не поместится.";
  if (a <= c && b <= d) {
    result = "Поместится без поворота.";
  } else if (a <= d && b <= c) {
    result = "Поместится при повороте на 90°.";
  }
  answer.textContent = result;
  form.elements.result.value = result;
  return true;
}

document.getElementById("solve").onclick = solve;
form.onsubmit = solve;
form.oninput = function () {
  answer.textContent = "Нажмите «Решить»";
  form.elements.result.value = "";
};
