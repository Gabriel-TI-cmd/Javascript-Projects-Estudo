function load_page(){
    var msg = window.document.getElementById("msg")
    var img = window.document.getElementById("img")
    var data = new Date()
    var hora_do_dia = data.getHours()
    msg.innerHTML = `Agora são ${hora_do_dia} horas.`
    if (hora_do_dia >= 0 && hora_do_dia < 12){
        img.src = 'foto_manha.png'
        document.body.style.background = '#e2cd9f'
    } else if(hora_do_dia >= 12 && hora_do_dia <= 18){
        img.src = 'foto_tarde.png'
        document.body.style.background = '#b9846f'
    } else{
        img.src = 'foto_noite.png'
        document.body.style.background = '#515154'
    }
}
