const form = document.querySelector("form")

const tableBody = document.querySelector("tbody")

const nameForm = document.getElementById("game")
const genreForm = document.getElementById("genre")
const hoursForm = document.getElementById("hours")

form.addEventListener("submit", (event) => {
    event.preventDefault()

    const name = nameForm.value
    const genre = genreForm.value
    const hours = Number(hoursForm.value)

    if(!name || !hours || !genre){
        window.alert("Preencha todos os campos")
    } else if(isNaN(hours) || hours <= 0){
        window.alert("Horas devem ser números positivos")
    } else{
        generateRow(name, genre, hours)
        clearForm()

        insertOnTable(hours, genre)
    }
})

function generateRow(name, genre, hours){
    const row = document.createElement("tr")

    const nameDetail = document.createElement("td")
    nameDetail.textContent = name

    const genreDetail = document.createElement("td")
    genreDetail.textContent = genre

    const hoursDetail = document.createElement("td")
    hoursDetail.textContent = hours

    switch(genre){
        case "Aventura":
            genreDetail.style.backgroundColor = "lime"
            hoursDetail.classList.add("adventure-hours")
            break
        case "Combate":
            genreDetail.style.backgroundColor = "red"
            hoursDetail.classList.add("combat-hours")
            break
        case "Estratégia":
            genreDetail.style.backgroundColor = "yellow"
            hoursDetail.classList.add("strategy-hours")
            break
    }
    

    row.append(nameDetail, genreDetail, hoursDetail)

    tableBody.appendChild(row)
}

function clearForm(){
    nameForm.value = ""
    genreForm.value = "Aventura"
    hoursForm.value = 0
}

function insertOnTable(hours, genre){
    let playedHours
    if(genre === "Aventura"){
        playedHours = document.getElementById("adventure-hour")
    } else if(genre === "Combate"){
        playedHours = document.getElementById("combat-hour")
    } else if(genre === "Estratégia"){
        playedHours = document.getElementById("strategy-hour")
    }

    const currentHours = Number(playedHours.textContent)

    if(isNaN(currentHours)){
        window.alert("Ocorreu um erro, favor atualize a página")
    }

    playedHours.textContent = hours + currentHours
}