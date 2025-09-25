function cargarVista(ruta) {
    fetch(ruta)
    .then(res => res.text)
    .then(html => document.getElementById("conte").innerHTML = html)
    .catch(err => console.error("error al cargar la vista", err)
    );
}