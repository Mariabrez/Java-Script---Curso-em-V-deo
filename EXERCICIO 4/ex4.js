function calcular() {
    var numero = parseInt(document.getElementById('numero').value)
    var calculando = document.getElementById('calcul')
    calculando.innerHTML = ""

    for (var i = 0; i <= 10; i++) {
        let item = document.createElement('option')
        item.textContent = `${numero} × ${i} = ${numero * i}`
        calculando.appendChild(item)
    }
}