// TEMP GUESSING

const textBox = document.getElementById("textBox");
const toFahrenhite = document.getElementById("toFahrenhite");
const toCelsius = document.getElementById("toCelsius");
const results = document.getElementById("result");
let temp;

function convert(){
    if(toFahrenhite.checked){
        let temp = Number(textBox.value);
        temp = temp * 9 / 5 + 32;
        results.textContent = temp.toFixed(1) + "°F";
    }
    else if(toCelsius.checked){
        let temp = Number(textBox.value);
        temp = (temp - 32) * (5 / 9);
        results.textContent = temp.toFixed(1) + "°C";
    }
    else{
        results.textContent = "Select a unit";
    }
}