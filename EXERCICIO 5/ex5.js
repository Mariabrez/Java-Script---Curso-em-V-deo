let valores = [];

function adicionar() {
    let numero = Number(document.getElementById("numero").value);
    
if (numero < 1 || numero > 100) {
        alert("Por favor, digite um número entre 1 e 100.");
    } else if (valores.includes(numero)) {
        alert("Número repetido.");
    } else {
        valores.push(numero);
        document.getElementById("calcul").innerHTML += `<option>${numero}.</option>`;
        document.getElementById("numero").value = "";
        document.getElementById("numero").focus();
    }
    numero.focus();
}

function finalizar() {
    if (valores.length === 0) {
        alert("Nenhum número foi adicionado.");
    } else {
        let total = valores.length;
        let maior = Math.max(...valores);
        let menor = Math.min(...valores);
        let soma = valores.reduce((acc, val) => acc + val, 0);
        let media = soma / valores.length;
        
        document.getElementById("res").innerHTML = `
            <p>Total de valores: ${total}</p>
            <p>Maior valor: ${maior}</p>
            <p>Menor valor: ${menor}</p>
            <p>Soma: ${soma}</p>
            <p>Média: ${media.toFixed(2)}</p>`;
    }
}
