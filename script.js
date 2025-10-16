const celsiusInput = document.getElementById('celsius');
const fahrenheitInput = document.getElementById('fahrenheit');
const kelvinInput = document.getElementById('kelvin');
const resultBox = document.getElementById('resultBox');
const convertBtn = document.getElementById('convertBtn');
const clearBtn = document.getElementById('clearBtn');

function convertTemperature() {
  let c = parseFloat(celsiusInput.value);
  let f = parseFloat(fahrenheitInput.value);
  let k = parseFloat(kelvinInput.value);

  if (!isNaN(c)) {
    f = (c * 9/5) + 32;
    k = c + 273.15;
    fahrenheitInput.value = f.toFixed(2);
    kelvinInput.value = k.toFixed(2);
    resultBox.textContent = `Celsius ${c}°C → Fahrenheit ${f.toFixed(2)}°F, Kelvin ${k.toFixed(2)}K`;
  } else if (!isNaN(f)) {
    c = (f - 32) * 5/9;
    k = c + 273.15;
    celsiusInput.value = c.toFixed(2);
    kelvinInput.value = k.toFixed(2);
    resultBox.textContent = `Fahrenheit ${f}°F → Celsius ${c.toFixed(2)}°C, Kelvin ${k.toFixed(2)}K`;
  } else if (!isNaN(k)) {
    c = k - 273.15;
    f = (c * 9/5) + 32;
    celsiusInput.value = c.toFixed(2);
    fahrenheitInput.value = f.toFixed(2);
    resultBox.textContent = `Kelvin ${k}K → Celsius ${c.toFixed(2)}°C, Fahrenheit ${f.toFixed(2)}°F`;
  } else {
    alert('Please enter at least one temperature value.');
  }
}

function clearFields() {
  celsiusInput.value = '';
  fahrenheitInput.value = '';
  kelvinInput.value = '';
  resultBox.textContent = '';
}

convertBtn.addEventListener('click', convertTemperature);
clearBtn.addEventListener('click', clearFields);
