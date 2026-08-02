function carregar() {
    var msg = window.document.getElementById("msg")
    var img = window.document.getElementById("imagem")
    var data = new Date()
    var hora = data.getHours()
    //var hora = 16
    msg.innerHTML = `Agora são ${hora} horas.`
    if (hora >= 0 && hora < 12) {
        // BOM DIA!
        img.src = "manha.jpg"
        document.body.style.background = "#e2c586"
    } 
    else if (hora >= 12 && hora < 18) {
        // BOA TARDE!
        img.src = "tarde.jpg"
        document.body.style.background = "#6cc3d4"
    } 
    else {
        // BOA NOITE!
        img.src = "noite.jpg"
        document.body.style.background = "#24323f"
    }
}