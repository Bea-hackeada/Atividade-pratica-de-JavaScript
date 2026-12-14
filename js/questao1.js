//QUESTÃO 1: DOBRO DE UMA SOMA
const a = 9
const b = 3

function somar(a, b){
  return a + b;
}

function dobro(a, b){
    return (a + b) * 2;
}

console.log(somar(a, b));
console.log(dobro(a, b));

//QUESTÃO 2: IDADE E MAIORIDADE

let anoNascimento = 2022;
let anoAtual = 2026;

function calcularIdade(anoNascimento, anoAtual){
    return anoAtual - anoNascimento;
}

function varificarMaioridade(anoNascimento, anoAtual){
    const idade = calcularIdade(anoNascimento, anoAtual);
   if (idade >= 18)
        console.log(idade + " - Maior de idade");
   else 
       console.log(idade + " - Menor de idade");
}

varificarMaioridade(anoNascimento, anoAtual);

// QUESTÃO 3: MÉDIA E SITUAÇÃO DO ALUNO

let nota1 = 5;
let nota2 = 5;
let nota3 = 8;

function calcularMedia(nota1, nota2, nota3){
    return (nota1 + nota2 + nota3) / 3
}

function verificarSituacao(nota1, nota2, nota3){
    const media = calcularMedia(nota1, nota2, nota3);
    if(media >= 7){
        console.log(media + " - Aluno aprovado!")
    }else{
        console.log(media + " - Aluno em recuperação :(")
    }
}   

verificarSituacao(nota1, nota2, nota3);

//QUESTÃO 4: DESCONTO EM UM PRODUTO

