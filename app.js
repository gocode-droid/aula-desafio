
 Nível Iniciante: Condições Simples
Foco em entender a sintaxe básica de if e else.

Par ou Ímpar: Crie um script que receba um número e verifique se ele é par ou ímpar.
let numero = 3

if (numero /2 === 1) {
    console.log("PAR");

} else {
    console.log("ÍMPAR");
}

Maioridade: Escreva um programa que verifique se uma pessoa já pode tirar a carteira de motorista (idade maior ou igual a 18).
let idade = 17

if (idade >= 18) {
    console.log("pode tirar CNH");

} else {
    console.log("não pode tirar CNH");
}

Login Simples: Crie uma variável senha. Se a senha for igual a "1234", exiba "Acesso Permitido". Caso contrário, "Acesso Negado".
let senhaValida = 1235

if(senhaValida === 1234) {
    console.log("senha válida");

} else {
    console.log("senha inválida");
}

 Nível Intermediário: Operadores Lógicos e else if

Aqui você começará a combinar condições e lidar com mais de dois caminhos possíveis.

Aprovação Escolar: Receba três notas de um aluno. Calcule a média:

Se a média for 7 ou mais: "Aprovado".

Entre 5 e 6.9: "Recuperação".

Abaixo de 5: "Reprovado".

let nota1 = 7
let nota2 = 6
let nota3 = 8
let media = (nota1 + nota2 + nota3)/3

if(media >= 7) {
    console.log(`Aprovado`);

} else if (media < 5) {
    console.log(`Reprovado`);
}

else {
    console.log(`Recuperação`);
}

Cálculo de IMC: Com base no peso e altura, calcule o IMC e exiba a categoria (Baixo peso, Peso normal, Sobrepeso, etc.).
let altura = 1.73
let peso = 82
let imc = peso / altura**2

if (imc < 18.5) {
    console.log("Baixo peso");
} else if (imc < 25) {
    console.log("Peso normal");
} else if (imc < 30) {
    console.log("Sobrepeso");
} else {
    console.log("Obesidade");
}

Maior de Três: Receba três números e determine qual deles é o maior.
let valor1 = 10
let valor2 = 20
let valor3 = 22

if (valor1 > valor2 && valor1 > valor3) {
    console.log("valor 1 maior que todos");

} else if (valor2 > valor1 && valor2 > valor3) {
    console.log("valor 2 maior que todos");

} else {
    console.log("valor 3 maior que todos")
}

 Nível Avançado: Lógica de Negócio e Validações


Desafios que exigem pensar em múltiplos cenários simultâneos.

Calculadora de Desconto: Crie um sistema para uma loja:

Compras acima de R$ 500,00: 15% de desconto.

Compras entre R$ 200,00 e R$ 500,00: 10% de desconto.

Abaixo de R$ 200,00: Sem desconto.
let compras = 199;

if (compras > 500) {
    console.log(`Valor com 15% de desconto: R$ ${(0.85 * compras)}`);

} else if (compras >= 200 && compras<=500) {
    console.log(`Valor com 10% de desconto: R$ ${(0.90 * compras)}`);

} else {
    console.log(`Valor sem desconto: R$ ${compras}`);
}

Desafio extra: Se o cliente for "VIP", adicione mais 5% de desconto fixo sobre o valor já com o primeiro desconto aplicado.



