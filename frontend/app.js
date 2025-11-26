// frontend/app.js

function mostrarMensaje(texto) {
  const alerta = document.getElementById("respuesta");
  alerta.classList.remove("d-none");
  alerta.innerText = texto;
}

// Probar conexión con el backend (misma URL, mismo servidor)
function probarBackend() {
  fetch("/api/mensaje")
    .then(res => res.json())
    .then(data => {
      mostrarMensaje("Respuesta del backend: " + data.msg);
    })
    .catch(err => {
      console.error(err);
      mostrarMensaje("Error al conectar con el backend.");
    });
}

function mostrarInfo() {
  mostrarMensaje("Este proyecto integra un backend en Node.js con un frontend en Bootstrap usando Fetch y JSON.");
}
