let celsius;
let valido = false;

while (!valido) {
  let entrada = prompt("Ingresa la temperatura en grados Celsius:");

  if (entrada === null) {
    break;
  }

  celsius = Number(entrada);

  if (entrada.trim() === "" || isNaN(celsius)) {
    alert("Error: debes ingresar un valor numérico.");
  } else {
    valido = true;
  }
}

if (valido) {
  let fahrenheit = (celsius * 9 / 5) + 32;
  let kelvin = celsius + 273.15;

  document.getElementById("resultado").innerHTML =
    "<p>Celsius: " + celsius + "</p>" +
    "<p>Kelvin: " + kelvin + "</p>" +
    "<p>Fahrenheit: " + fahrenheit + "</p>";
}