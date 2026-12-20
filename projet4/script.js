const categorySelect = document.getElementById("category");
const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("from-unit");
const toSelect = document.getElementById("to-unit");
const result = document.getElementById("result");
const swapButton = document.getElementById("swap-button");
const convertButton = document.getElementById("convert-button");

const unitGroups = {
  length: { m: { label: "Mètre (m)", factor: 1 }, km: { label: "Kilomètre (km)", factor: 1000 }, cm: { label: "Centimètre (cm)", factor: 0.01 }, mm: { label: "Millimètre (mm)", factor: 0.001 } },
  mass: { kg: { label: "Kilogramme (kg)", factor: 1 }, g: { label: "Gramme (g)", factor: 0.001 }, mg: { label: "Milligramme (mg)", factor: 0.000001 }, t: { label: "Tonne (t)", factor: 1000 } },
  temperature: { c: { label: "Celsius (°C)" }, f: { label: "Fahrenheit (°F)" }, k: { label: "Kelvin (K)" } }
};

function fillUnits() {
  const units = unitGroups[categorySelect.value];
  fromSelect.innerHTML = "";
  toSelect.innerHTML = "";
  Object.entries(units).forEach(([value, unit], index) => {
    const first = new Option(unit.label, value);
    const second = new Option(unit.label, value);
    fromSelect.add(first);
    toSelect.add(second);
    if (index === 1) toSelect.value = value;
  });
  result.textContent = "Le résultat apparaîtra ici.";
  result.classList.remove("error");
}

function convertTemperature(value, from, to) {
  let celsius;
  if (from === "c") celsius = value;
  if (from === "f") celsius = (value - 32) * 5 / 9;
  if (from === "k") celsius = value - 273.15;
  if (to === "c") return celsius;
  if (to === "f") return celsius * 9 / 5 + 32;
  return celsius + 273.15;
}

function convert() {
  const rawValue = amountInput.value.trim();
  if (rawValue === "" || !Number.isFinite(Number(rawValue))) {
    result.textContent = "Veuillez saisir une valeur numérique valide.";
    result.classList.add("error");
    return;
  }
  const value = Number(rawValue);
  const from = fromSelect.value;
  const to = toSelect.value;
  let converted;

  if (categorySelect.value === "temperature") {
    converted = convertTemperature(value, from, to);
    if (to === "k" && converted < 0) {
      result.textContent = "Une température en Kelvin ne peut pas être négative.";
      result.classList.add("error");
      return;
    }
  } else {
    converted = value * unitGroups[categorySelect.value][from].factor / unitGroups[categorySelect.value][to].factor;
  }

  result.classList.remove("error");
  result.textContent = `${value} ${fromSelect.selectedOptions[0].text.match(/\((.*?)\)/)?.[1] || ""} = ${Number(converted.toFixed(6))} ${toSelect.selectedOptions[0].text.match(/\((.*?)\)/)?.[1] || ""}`;
}

categorySelect.addEventListener("change", fillUnits);
convertButton.addEventListener("click", convert);
amountInput.addEventListener("keydown", (event) => { if (event.key === "Enter") convert(); });
swapButton.addEventListener("click", () => {
  const previousFrom = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = previousFrom;
  if (amountInput.value.trim() !== "") convert();
});
fillUnits();
