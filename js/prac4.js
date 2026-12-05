const tbody = document.getElementById("tbody");
const mensaje = document.getElementById("mensaje");

function peticion() {
    let albumId = document.getElementById("albumId").value;
    let url = 'https://jsonplaceholder.typicode.com/photos?albumId=' + albumId;

    fetch(url, { method: 'GET' })
        .then(response => response.json())
        .then(data => {
            mostrarFotos(data);
        })
        .catch(error => {
            mensaje.textContent = "Error al consultar el servicio web.";
            console.error("Error al obtener los datos:", error);
        });
}

// El API regresa urls de via.placeholder.com (servicio que ya no existe).
// Si la imagen no carga, se usa el mismo color con placehold.co.
function imagenRespaldo(urlOriginal) {
    let color = urlOriginal.split("/").pop();
    return "https://placehold.co/150x150/" + color + "/ffffff?text=" + color;
}

function mostrarFotos(data) {
    tbody.innerHTML = "";
    mensaje.textContent = data.length + " fotos encontradas";

    data.forEach(foto => {
        const fila = document.createElement("tr");

        const cId = document.createElement("td");
        cId.textContent = foto.id;
        fila.appendChild(cId);

        const cAlbum = document.createElement("td");
        cAlbum.textContent = foto.albumId;
        fila.appendChild(cAlbum);

        const cTitle = document.createElement("td");
        cTitle.textContent = foto.title;
        fila.appendChild(cTitle);

        const cImagen = document.createElement("td");
        const img = document.createElement("img");
        img.src = foto.url;
        img.alt = foto.title;
        img.width = 100;
        img.className = "rounded";
        img.onerror = () => {
            img.onerror = null;
            img.src = imagenRespaldo(foto.url);
        };
        cImagen.appendChild(img);
        fila.appendChild(cImagen);

        tbody.appendChild(fila);
    });
}

document.addEventListener('DOMContentLoaded', peticion);
