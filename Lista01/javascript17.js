let p1_nome = prompt("Nome da primeira pessoa:");
let p1_idade = Number(prompt("Idade da primeira pessoa:"));
let p2_nome = prompt("Nome da segunda pessoa:");
let p2_idade = Number(prompt("Idade da segunda pessoa:"));
let p3_nome = prompt("Nome da terceira pessoa:");
let p3_idade = Number(prompt("Idade da terceira pessoa:"));
console.log("Média das idades: " + ((p1_idade + p2_idade + p3_idade) / 3).toFixed(2));