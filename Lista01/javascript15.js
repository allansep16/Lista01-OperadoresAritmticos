let peso = Number(prompt("Digite seu peso (kg):"));
let altura = Number(prompt("Digite sua altura (m):"));
console.log("IMC: " + (peso / (altura * altura)).toFixed(2));