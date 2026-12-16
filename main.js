const prompt = require("prompt-sync")();

let jogadores = [
    { nome: "Fallen", pontuacao: 2500 }
];

function cadastrarJogador() {
    let nome = prompt("Nome do jogador: ");
    let pontuacao = Number(prompt("Pontuação inicial: "));
    jogadores.push({ nome: nome, pontuacao: pontuacao });
    console.log("Jogador cadastrado!");
}

function listarJogadores() {
    console.log("--- LISTA DE JOGADORES ---");
    for (let i = 0; i < jogadores.length; i++) {
        console.log(jogadores[i].nome + " - " + jogadores[i].pontuacao + " pontos");
    }
}

function buscarJogador() {
    let nomeBusca = prompt("Qual jogador deseja buscar? ");
    let encontrado = false;

    for (let i = 0; i < jogadores.length; i++) {
        if (jogadores[i].nome === nomeBusca) {
            console.log(jogadores[i].nome + " - " + jogadores[i].pontuacao + " pontos");
            encontrado = true;
        }
    }

    if (encontrado === false) {
        console.log("ERRO: jogador não encontrado.");
    }
}

function atualizarPontuacao() {
    console.log("--- ATUALIZAÇÃO DE RANKING ---");
    let nomeBusca = prompt("Qual jogador deseja atualizar? ");
    let encontrado = false;

    for (let i = 0; i < jogadores.length; i++) {
        let jogadorAtual = jogadores[i];

        if (jogadorAtual.nome === nomeBusca) {
            let pontosNovos = Number(prompt("Quantos pontos ele ganhou hoje? "));
            jogadorAtual.pontuacao += pontosNovos;
            console.log("SUCESSO! A pontuação de " + jogadorAtual.nome + " subiu para " + jogadorAtual.pontuacao + " pontos!");
            encontrado = true;
        }
    }

    if (encontrado === false) {
        console.log("ERRO: jogador não encontrado.");
    }
}

let opcao = "";

while (opcao !== "4") {
    console.log("\n=== GAMERTEAM MANAGER ===");
    console.log("1 - Cadastrar Jogador");
    console.log("2 - Listar Jogadores");
    console.log("3 - Buscar Jogador");
    console.log("4 - Sair");
    console.log("5 - Atualizar Pontos");
    opcao = prompt("Escolha uma opção do menu: ");

    if (opcao === "1") {
        cadastrarJogador();
    } else if (opcao === "2") {
        listarJogadores();
    } else if (opcao === "3") {
        buscarJogador();
    } else if (opcao === "5") {
        atualizarPontuacao();
    } else if (opcao !== "4") {
        console.log("Opção inválida.");
    }
}
