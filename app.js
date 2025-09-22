let listaDeAmigos = [];

// Agregar amigo
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  if (nombre === "") {
    alert("⚠️ Por favor, escribe un nombre válido.");
    return;
  }

  if (listaDeAmigos.includes(nombre)) {
    alert(`⚠️ El nombre "${nombre}" ya está en la lista.`);
    input.value = "";
    return;
  }

  listaDeAmigos.push(nombre);
  mostrarLista();
  input.value = "";
}

// Mostrar lista en pantalla
function mostrarLista() {
  const ul = document.getElementById("listaAmigos");
  ul.innerHTML = "";

  listaDeAmigos.forEach((nombre) => {
    const li = document.createElement("li");
    li.textContent = nombre;
    ul.appendChild(li);
  });
}

// Asignar amigos secretos sin repeticiones ni autoasignaciones
function asignarAmigosSecretos(nombres) {
  let asignaciones = {};
  let disponibles = [...nombres];

  for (let nombre of nombres) {
    let posibles = disponibles.filter(n => n !== nombre);

    if (posibles.length === 0) {
      return asignarAmigosSecretos(nombres); // Reinicia si no hay opciones válidas
    }

    let elegido = posibles[Math.floor(Math.random() * posibles.length)];
    asignaciones[nombre] = elegido;
    disponibles = disponibles.filter(n => n !== elegido);
  }

  return asignaciones;
}

// Mostrar lista completa de asignaciones
function mostrarAmigoSecreto() {
  if (listaDeAmigos.length < 2) {
    alert("⚠️ Necesitas al menos dos amigos para hacer el sorteo.");
    return;
  }

  const resultado = document.getElementById("resultado");
  resultado.innerHTML = "<h3>Asignaciones:</h3><ul>";

  const asignaciones = asignarAmigosSecretos(listaDeAmigos);
  for (let [persona, amigo] of Object.entries(asignaciones)) {
    const li = document.createElement("li");
    li.textContent = `${persona} → ${amigo}`;
    resultado.appendChild(li);
  }

  resultado.innerHTML += "</ul>";
}

// Reiniciar juego
function reiniciarJuego() {
  listaDeAmigos = [];
  document.getElementById("amigo").value = "";
  document.getElementById("listaAmigos").innerHTML = "";
  document.getElementById("resultado").innerHTML = "";
}
