import { Videojuego } from "./models/Videojuego.js";
import { Reseña } from "./models/Reseña.js";
// ================== DATOS QUEMADOS ==================
// Se crean algunos objetos de tipo Videojuego de ejemplo
const juego1 = new Videojuego(1, "Silkson", "Metroidvania", "Tim Cherri", 2025, "Todas", "Juego 2d de bichos que pelean con aguijones", 50000, "Digital", 9.9, true);
const juego2 = new Videojuego(2, "Blasphemous", "Metroidvania", "Gueim Quitchen", 2019, "Todas", "Juego 2d de un penitente que mata y busca monjas", 60000, "Digital", 9.9, true);
const juego3 = new Videojuego(3, "Elden Ring", "Souls", "From Software", 2022, "Todas", "Juego de mundo abierto de volverse el señor del anillo", 300000, "Digital", 9.999, true);
// Lista que almacena los videojuegos
let listaVideojuegos = [
    juego1,
    juego2,
    juego3
];
// Se crean objetos de tipo Reseña de ejemplo
const reseña1 = new Reseña(1, "Nigerilo", "Dislike, es muy dificil (me gusta el tubo)", 5.8, "11-09-2025", true);
const reseña2 = new Reseña(2, "sebs.wav", "Masterpiece, historia gooood", 9.99, "11-09-2025", true);
// Lista que almacena las reseñas
let listaReseñas = [
    reseña1,
    reseña2
];
// ================== INTERFAZ (PRIMERO) ==================
// Función para mostrar en el HTML la lista de juegos en tarjetas
function mostrarJuegos(juegos, contenedorId) {
    const contenedor = document.getElementById(contenedorId);
    if (!juegos || juegos.length === 0) {
        contenedor.innerHTML = '<div class="no-results">No se encontraron juegos.</div>';
        return;
    }
    contenedor.innerHTML = juegos.map(juego => `
        <div class="game-card">
            <h4>${juego.getTítulo()}</h4>
            <div class="game-info">
                <div class="info-item"><span class="info-label">ID:</span> ${juego.getId()}</div>
                <div class="info-item"><span class="info-label">Género:</span> ${juego.getGenero()}</div>
                <div class="info-item"><span class="info-label">Desarrollador:</span> ${juego.getDesarrollador()}</div>
                <div class="info-item"><span class="info-label">Año:</span> ${juego.getAñoLanzamiento()}</div>
                <div class="info-item"><span class="info-label">Plataforma:</span> ${juego.getPlataforma()}</div>
                <div class="info-item"><span class="info-label">Estado:</span> ${juego.getEstado()}</div>
                <div class="info-item price"><span class="info-label">Precio:</span> $${juego.getPrecio().toLocaleString()}</div>
                <div class="info-item rating"><span class="info-label">Rating:</span> ${juego.getRating()}</div>
            </div>
            <div class="info-item" style="margin-top: 10px;"><span class="info-label">Descripción:</span> ${juego.getDescripcion()}</div>
        </div>
    `).join("");
}
// Función para mostrar en el HTML la lista de reseñas en tarjetas
function mostrarReseñas(reseñas, contenedorId) {
    const contenedor = document.getElementById(contenedorId);
    if (!reseñas || reseñas.length === 0) {
        contenedor.innerHTML = '<div class="no-results">No se encontraron reseñas.</div>';
        return;
    }
    contenedor.innerHTML = reseñas.map(r => `
        <div class="review-card">
            <h4>Reseña de ${r.getUsuario()}</h4>
            <div class="review-info">
                <div class="info-item"><span class="info-label">ID:</span> ${r.getIdReseña()}</div>
                <div class="info-item rating"><span class="info-label">Calificación:</span> ${r.getCalificacion()}</div>
                <div class="info-item"><span class="info-label">Fecha:</span> ${r.getFecha()}</div>
            </div>
            <div class="info-item" style="margin-top: 10px;"><span class="info-label">Comentario:</span> ${r.getComentario()}</div>
        </div>
    `).join("");
}
// ================== CRUD VIDEOJUEGOS ==================
// Agregar un nuevo videojuego a la lista
function agregarVideojuego(nuevoJuego) {
    listaVideojuegos.push(nuevoJuego);
}
// Obtener todos los videojuegos activos
function obtenerAllVideojuegos() {
    return listaVideojuegos.filter(j => j.getActivo());
}
// Buscar un videojuego por su ID
function obtenerVideojuegoPorID(id) {
    return listaVideojuegos.find(j => j.getId() === id && j.getActivo()) || null;
}
// Eliminar (desactivar) un videojuego por ID
function eliminarVideojuego(id) {
    const juego = listaVideojuegos.find(j => j.getId() === id && j.getActivo());
    if (juego)
        juego.setActivo(false);
}
// ================== CRUD RESEÑAS ==================
// Agregar una nueva reseña a la lista
function agregarReseña(nuevaReseña) {
    listaReseñas.push(nuevaReseña);
}
// Actualizar una reseña existente usando Object.assign
function actualizarReseña(id, datosActualizados) {
    const r = listaReseñas.find(r => r.getIdReseña() === id && r.getActivo());
    if (r) {
        Object.assign(r, datosActualizados);
    }
}
// Eliminar (desactivar) una reseña por ID
function eliminarReseña(id) {
    const r = listaReseñas.find(r => r.getIdReseña() === id && r.getActivo());
    if (r)
        r.setActivo(false);
}
// Buscar reseña por ID e imprimir el resultado en pantalla
function buscarReseñaPorId() {
    const id = parseInt(document.getElementById('buscarReseñaId').value);
    const reseña = listaReseñas.find(r => r.getIdReseña() === id && r.getActivo());
    if (reseña) {
        mostrarReseñas([reseña], "resultadoBusquedaReseña");
    }
    else {
        document.getElementById("resultadoBusquedaReseña").innerHTML = "<div class='no-results'>No se encontró la reseña</div>";
    }
}
// Filtrar reseñas por calificación mínima
function filtrarPorCalificacion() {
    const calificacionMinima = parseFloat(document.getElementById('filtroCalificacion').value);
    const reseñasFiltradas = listaReseñas.filter(r => r.getCalificacion() >= calificacionMinima && r.getActivo());
    mostrarReseñas(reseñasFiltradas, "resultadoFiltroCalificacion");
}
// ================== FUNCIONES VINCULADAS A BOTONES ==================
// Mostrar todos los juegos activos
function mostrarTodosLosJuegos() {
    mostrarJuegos(obtenerAllVideojuegos(), "todosJuegos");
}
// Agregar un nuevo videojuego leyendo los datos desde el formulario
function agregarNuevoJuego() {
    const Id = parseInt(document.getElementById('nuevoId').value);
    const título = document.getElementById('nuevoTitulo').value;
    const genero = document.getElementById('nuevoGenero').value;
    const desarrollador = document.getElementById('nuevoDesarrollador').value;
    const añoLanzamiento = parseInt(document.getElementById('nuevoAño').value);
    const plataforma = document.getElementById('nuevaPlataforma').value;
    const descripcion = document.getElementById('nuevaDescripcion').value;
    const precio = parseInt(document.getElementById('nuevoPrecio').value);
    const estado = document.getElementById('nuevoEstado').value;
    const rating = parseFloat(document.getElementById('nuevoRating').value);
    const activo = true;
    const nuevoJuego = new Videojuego(Id, título, genero, desarrollador, añoLanzamiento, plataforma, descripcion, precio, estado, rating, activo);
    agregarVideojuego(nuevoJuego);
    alert("Juego agregado!");
}
// Buscar un juego por su ID desde el formulario
function buscarPorId() {
    const id = parseInt(document.getElementById('buscarId').value);
    const juego = obtenerVideojuegoPorID(id);
    if (juego) {
        mostrarJuegos([juego], "resultadoBusqueda");
    }
    else {
        document.getElementById("resultadoBusqueda").innerHTML = "<div class='no-results'>No se encontró el juego</div>";
    }
}
// Buscar videojuegos por género
function buscarPorGenero() {
    const genero = document.getElementById('buscarGenero').value.toLowerCase();
    const juegos = listaVideojuegos.filter(j => j.getGenero().toLowerCase().includes(genero) && j.getActivo());
    mostrarJuegos(juegos, "resultadoGenero");
}
// Actualizar los datos de un videojuego existente
function actualizarJuego() {
    const id = parseInt(document.getElementById('actualizarId').value);
    const juego = listaVideojuegos.find(j => j.getId() === id && j.getActivo());
    if (juego) {
        const titulo = document.getElementById('actualizarTitulo').value;
        if (titulo)
            juego.setTítulo(titulo);
        const genero = document.getElementById('actualizarGenero').value;
        if (genero)
            juego.setGenero(genero);
        const desarrollador = document.getElementById('actualizarDesarrollador').value;
        if (desarrollador)
            juego.setDesarrollador(desarrollador);
        const precio = document.getElementById('actualizarPrecio').value;
        if (precio)
            juego.setPrecio(parseInt(precio));
        const rating = document.getElementById('actualizarRating').value;
        if (rating)
            juego.setRating(parseFloat(rating));
        mostrarJuegos([juego], "resultadoActualizacion");
        alert("Juego actualizado!");
    }
    else {
        document.getElementById("resultadoActualizacion").innerHTML = "<div class='no-results'>No se encontró el videojuego con ese ID</div>";
    }
}
// Eliminar un videojuego (marcarlo como inactivo)
function eliminarJuego() {
    const id = parseInt(document.getElementById('eliminarId').value);
    eliminarVideojuego(id);
    alert("Juego eliminado!");
}
// Agregar una reseña nueva leyendo los datos desde el formulario
function agregarNuevaReseña() {
    const idReseña = parseInt(document.getElementById('nuevaReseñaId').value);
    const usuario = document.getElementById('nuevoUsuario').value;
    const comentario = document.getElementById('nuevoComentario').value;
    const calificación = parseFloat(document.getElementById('nuevaCalificacion').value);
    const fecha = document.getElementById('nuevaFecha').value;
    const activo = true;
    const nuevaReseña = new Reseña(idReseña, usuario, comentario, calificación, fecha, activo);
    agregarReseña(nuevaReseña);
    alert("Reseña agregada!");
}
// Mostrar todas las reseñas activas
function mostrarTodasLasReseñas() {
    mostrarReseñas(listaReseñas.filter(r => r.getActivo()), "todasReseñas");
}
// Actualizar todos los datos de una reseña existente
function actualizarReseñaCompleta() {
    const id = parseInt(document.getElementById('actualizarReseñaId').value);
    const reseña = listaReseñas.find(r => r.getIdReseña() === id && r.getActivo());
    if (reseña) {
        const usuario = document.getElementById('actualizarUsuario').value;
        if (usuario)
            reseña.setUsuario(usuario);
        const comentario = document.getElementById('actualizarComentario').value;
        if (comentario)
            reseña.setComentario(comentario);
        const calificacion = document.getElementById('actualizarCalificacion').value;
        if (calificacion)
            reseña.setCalificacion(parseFloat(calificacion));
        alert("Reseña actualizada!");
    }
    else {
        alert("No se encontró la reseña con ese ID");
    }
}
// Eliminar una reseña (marcarla como inactiva)
function eliminarReseñaCompleta() {
    const id = parseInt(document.getElementById('eliminarReseñaId').value);
    eliminarReseña(id);
    alert("Reseña eliminada!");
}
// ================== EXPONER FUNCIONES AL HTML ==================
// Se exponen las funciones al objeto window para ser llamadas desde botones en el HTML
window.mostrarTodosLosJuegos = mostrarTodosLosJuegos;
window.agregarNuevoJuego = agregarNuevoJuego;
window.buscarPorId = buscarPorId;
window.buscarPorGenero = buscarPorGenero;
window.actualizarJuego = actualizarJuego;
window.eliminarJuego = eliminarJuego;
window.buscarReseñaPorId = buscarReseñaPorId;
window.filtrarPorCalificacion = filtrarPorCalificacion;
window.agregarNuevaReseña = agregarNuevaReseña;
window.mostrarTodasLasReseñas = mostrarTodasLasReseñas;
window.actualizarReseñaCompleta = actualizarReseñaCompleta;
window.eliminarReseñaCompleta = eliminarReseñaCompleta;
