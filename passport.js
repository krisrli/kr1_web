const button = document.getElementById("latin-button");
const fields = document.querySelectorAll(".passport-info strong");
const original = Array.from(fields, field => field.textContent);
const latin = ["Rumiantseva", "Kristina", "MMVII"];
let changed = false;

button.onclick = function () {
  changed = !changed;
  const values = changed ? latin : original;
  for (let i = 0; i < fields.length; i++) {
    fields[i].textContent = values[i];
  }
  button.textContent = changed ? "Вернуть кириллицу" : "Показать латиницей";
  button.setAttribute("aria-pressed", changed);
};
