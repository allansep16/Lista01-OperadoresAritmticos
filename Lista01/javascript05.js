let n1 = Number(prompt("Digite o primeiro número:"));
let n2 = Number(prompt("Digite o segundo número:"));
if (n2 === 0) {
    console.log("ERRO: Divisão por zero não é permitida!");
} else {
    console.log("Divisão: " + (n1 / n2));
}