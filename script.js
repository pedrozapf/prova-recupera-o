const grupos = [[], [], [], []];
let pessoa = 1;

function sortear() {
    const i = Math.floor(Math.random() * 4);
    grupos[i].push(pessoa);
    document.getElementById("g" + i).innerHTML += "<li>Jogador " + pessoa + "</li>";
    pessoa++;

    if (grupos[i].length === 10) {
        document.getElementById("btn").disabled = true;
        document.getElementById("msg").textContent = "Time " + (i + 1) + " venceu!";
    }
}

