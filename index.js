// criei variáveis para armazenar os valores de saldo e rank
// e uma função rankFinal que determina o nível do herói com base no saldo
let rankPontos = ["Ferro", "Bronze", "Prata", "Ouro", "Diamante", "Lendário", "Imortal"];
let vitoria = 1000;
let derrota = 0;
let saldo = vitoria - derrota;

rankFinal()

function rankFinal() {
    if (saldo <= 10) {
        console.log("O Heroi tem de saldo de " + saldo + " está no nível de " + rankPontos[0]);
    }
    else if (saldo > 10 && saldo <= 20) {
        console.log("O Heroi tem de saldo de " + saldo + " está no nível de " + rankPontos[1]);
    }
    else if (saldo > 21 && saldo <= 50) {
        console.log("O Heroi tem de saldo de " + saldo + " está no nível de " + rankPontos[2]);
    }
    else if (saldo > 51 && saldo <= 80) {
        console.log("O Heroi tem de saldo de " + saldo + " está no nível de " + rankPontos[3]);
    }
    else if (saldo > 81 && saldo <= 90) {
        console.log("O Heroi tem de saldo de " + saldo + " está no nível de " + rankPontos[4]);
    }
    else if (saldo > 91 && saldo <= 100) {
        console.log("O Heroi tem de saldo de " + saldo + " está no nível de " + rankPontos[5]);
    }
    else (saldo > 101) 
        console.log("O Heroi tem de saldo de " + saldo + " está no nível de " + rankPontos[6]);
    return rankFinal;
} 