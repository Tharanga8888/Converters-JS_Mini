const conversionType = document.getElementById("conversionType");
const unitFrom = document.getElementById("unitFrom");
const unitTo = document.getElementById("unitTo");
const inputValue = document.getElementById("inputValue");
const result = document.getElementById("result");

const units = {
  length: [
    { name: "Kilometers", value: "km" },
    { name: "Miles", value: "mi" }
  ],
  weight: [
    { name: "Pounds", value: "lbs" },
    { name: "Kilograms", value: "kg" }
  ],
  volume: [
    { name: "Liters", value: "liters" },
    { name: "Gallons", value: "gallons" }
  ]
};

const conversionRates = {
  km_mi: 0.621371,
  mi_km: 1 / 0.621371,
  lbs_kg: 0.453592,
  kg_lbs: 1 / 0.453592,
  liters_gallons: 0.264172,
  gallons_liters: 1 / 0.264172,
};

function populateUnits() {
  const selectedType = conversionType.value;
  unitFrom.innerHTML = "";
  unitTo.innerHTML = "";

  units[selectedType].forEach(unit => {
    const optionFrom = document.createElement("option");
    optionFrom.value = unit.value;
    optionFrom.textContent = unit.name;
    unitFrom.appendChild(optionFrom);

    const optionTo = document.createElement("option");
    optionTo.value = unit.value;
    optionTo.textContent = unit.name;
    unitTo.appendChild(optionTo);
  });

  if (unitFrom.options.length > 1) {
    unitTo.selectedIndex = 1;
  }
}

function convert() {
  const value = parseFloat(inputValue.value);
  if (isNaN(value)) {
    result.textContent = "Please enter a valid number";
    return;
  }

  const from = unitFrom.value;
  const to = unitTo.value;
  if (from === to) {
    result.textContent = "Please select different units";
    return;
  }

  let converted;

  if (from === "km" && to === "mi") {
    converted = value * conversionRates.km_mi;
  } else if (from === "mi" && to === "km") {
    converted = value * conversionRates.mi_km;
  } else if (from === "lbs" && to === "kg") {
    converted = value * conversionRates.lbs_kg;
  } else if (from === "kg" && to === "lbs") {
    converted = value * conversionRates.kg_lbs;
  } else if (from === "liters" && to === "gallons") {
    converted = value * conversionRates.liters_gallons;
  } else if (from === "gallons" && to === "liters") {
    converted = value * conversionRates.gallons_liters;
  } else {
    result.textContent = "Conversion not supported";
    return;
  }

  result.textContent = `${value} ${from} = ${converted.toFixed(4)} ${to}`;
}


conversionType.addEventListener("change", populateUnits);
window.onload = () => {
  populateUnits();
};
