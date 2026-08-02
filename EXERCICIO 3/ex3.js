function contar() {

var inicio = parseInt (document.getElementById("numeroi").value);
var fim = parseInt (document.getElementById("numerof").value);
var passo = parseInt (document.getElementById("numerop").value);
var contagem = document.getElementById("contagem");
var res = "";

if (inicio < fim) {
for (var i = inicio; i <= fim; i += passo) {
    res += i + " \u{1F415} ";
}
} else {
for (var i = inicio; i >= fim; i -= passo) {
    res += i + " \u{1F415} ";
}
}

res += "\u{1F3C1}";
contagem.innerHTML = res;

if (numeroi.value.length == 0 || numerof.value.length == 0 || numerop.value.length == 0) {
    alert("[ERRO] Faltam dados!");
    contagem.innerHTML = "Impossível contar!"; }
}