/* =====================================================
   Exercício 1: O Cupom de Desconto
   Situação: Um sistema de mercado aplica um desconto
   se o valor for alto.

   Resposta:
   Não mostraria se o console.log estivesse fora do bloco,
   pois "let" tem escopo de BLOCO.
   Para funcionar, o console.log deve ficar dentro do if.
===================================================== */

if (true) {
    let desconto = 10;
    console.log(desconto); // Funciona, pois está no mesmo bloco
}

// console.log(desconto); ❌ Erro: desconto não existe fora do bloco



/* =====================================================
   Exercício 2: Escopo de Função vs. Global
   Situação: Variável que armazena o nome da unidade SENAI
===================================================== */

// Variável global
let unidade = "São Paulo";

function alterarUnidade() {
    // Nova variável com o mesmo nome (escopo de função)
    let unidade = "SBC";
    console.log(unidade); // SBC
}

alterarUnidade();
console.log(unidade); // São Paulo

/*
Explicação:
A variável criada dentro da função NÃO altera a global,
pois "let" respeita o escopo de função.
*/


/* =====================================================
   Exercício 3: O Erro do Sensor de Temperatura
   Situação: Criar alerta de temperatura sem erros
===================================================== */

function verificarClima(temp) {
    // Variável declarada fora do if (escopo da função)
    let mensagem;

    if (temp > 30) {
        mensagem = "Alerta: Temperatura Alta!";
    } else {
        mensagem = "Temperatura Normal.";
    }

    console.log(mensagem); // Agora funciona corretamente
}

verificarClima(32);


/* =====================================================
   Exercício 4: Vazamento de Memória
   Situação: Variável i vazando para fora do loop
===================================================== */

// Forma correta usando let (escopo de bloco)
for (let i = 0; i < 5; i++) {
    console.log("i dentro do loop:", i);
}

// console.log(i); ❌ Erro: i não existe fora do loop

/*
Explicação:
Usando "let", o contador i só existe dentro do laço for,
evitando vazamento de memória.
*/


/* =====================================================
   Exercício 5: O Desafio do Hoisting
   Situação: Prever o que aparece no console
===================================================== */

// Exemplo com var
var setor;
console.log(setor); // undefined (var sofre hoisting)
setor = "Manutenção";
console.log(setor); // Manutenção


// Exemplo com let
// console.log(maquina); ❌ Erro: Cannot access before initialization
let maquina = "Torno CNC";
console.log(maquina); // Torno CNC

/*
Explicação:
- var é içada (hoisting) e inicializada como undefined.
- let também sofre hoisting, mas NÃO pode ser usada
  antes da declaração.
*/
