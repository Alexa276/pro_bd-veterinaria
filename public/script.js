const form = document.getElementById("animalForm");
const mensaje = document.getElementById("mensaje");
const tabla = document.getElementById("animalesTable").querySelector("tbody");

// URL de la API
const API_URL = "/api/datos";

// Cargar animales al iniciar la página
document.addEventListener("DOMContentLoaded", cargarAnimales);

// Enviar formulario (POST)
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const datos = Object.fromEntries(new FormData(form).entries());
  datos.edad = Number(datos.edad);

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos),
    });

    if (res.ok) {
      mensaje.textContent = "✅ Animal registrado correctamente.";
      mensaje.style.color = "green";
      form.reset();
      cargarAnimales();
    } else {
      mensaje.textContent = "❌ Error al registrar el animal.";
      mensaje.style.color = "red";
    }
  } catch (error) {
    mensaje.textContent = "⚠️ Error de conexión con el servidor.";
    mensaje.style.color = "red";
    console.error(error);
  }
});

// Obtener y mostrar animales (GET)
async function cargarAnimales() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    tabla.innerHTML = ""; 

    data.forEach((a) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${a.nombre}</td>
        <td>${a.especie}</td>
        <td>${a.edad}</td>
        <td>${a.propietario}</td>
        <td>${a.telefono}</td>
      `;
      tabla.appendChild(fila);
    });
  } catch (error) {
    console.error("Error al obtener los animales:", error);
  }
}
