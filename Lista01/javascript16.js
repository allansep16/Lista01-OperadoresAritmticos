let produto = prompt("Digite o nome do produto:");
let preco = Number(prompt("Digite o preço:"));
console.log(produto + " com 10% de desconto: R$ " + (preco * 0.9).toFixed(2));