import { Videojuego } from "./models/Videojuego.js";
import { Reseña } from "./models/Reseña.js";

// ================== DATOS QUEMADOS ==================
// Se crean algunos objetos de tipo Videojuego de ejemplo
const juego1 = new Videojuego(1, "Silkson", "Metroidvania", "Tim Cherri", 2025, "Todas", "Juego 2d de bichos que pelean con aguijones", 50000, "Digital", 9.9, true);
const juego2 = new Videojuego(2, "Blasphemous", "Metroidvania", "Gueim Quitchen", 2019, "Todas", "Juego 2d de un penitente que mata y busca monjas", 60000, "Digital", 9.9, true);
const juego3 = new Videojuego(3, "Elden Ring", "Souls", "From Software", 2022, "Todas", "Juego de mundo abierto de volverse el señor del anillo", 300000, "Digital", 9.999, true);

// Lista que almacena los videojuegos
let listaVideojuegos: Videojuego[] = [
    juego1,
    juego2,
    juego3
];
 
// Se crean objetos de tipo Reseña de ejemplo
const reseña1 = new Reseña(1, "Nigerilo", "Dislike, es muy dificil (me gusta el tubo)", 5.8, "11-09-2025", true);
const reseña2 = new Reseña(2, "sebs.wav", "Masterpiece, historia gooood", 9.99, "11-09-2025", true);

// Lista que almacena las reseñas
let listaReseñas: Reseña[] = [
    reseña1,
    reseña2
];

// ================== INTERFAZ (PRIMERO) ==================
// Función para mostrar en el HTML la lista de juegos en tarjetas
function mostrarJuegos(juegos: Videojuego[], contenedorId: string): void {
    const contenedor = document.getElementById(contenedorId)!;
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
function mostrarReseñas(reseñas: Reseña[], contenedorId: string): void {
    const contenedor = document.getElementById(contenedorId)!;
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
function agregarVideojuego(nuevoJuego: Videojuego): void {
    listaVideojuegos.push(nuevoJuego);
}

// Obtener todos los videojuegos activos
function obtenerAllVideojuegos(): Videojuego[] {
    return listaVideojuegos.filter(j => j.getActivo());
}

// Buscar un videojuego por su ID
function obtenerVideojuegoPorID(id: number): Videojuego | null {
    return listaVideojuegos.find(j => j.getId() === id && j.getActivo()) || null;
}

// Eliminar (desactivar) un videojuego por ID
function eliminarVideojuego(id: number): void {
    const juego = listaVideojuegos.find(j => j.getId() === id && j.getActivo());
    if (juego) juego.setActivo(false);
}

// ================== CRUD RESEÑAS ==================
// Agregar una nueva reseña a la lista
function agregarReseña(nuevaReseña: Reseña): void {
    listaReseñas.push(nuevaReseña);
}

// Actualizar una reseña existente usando Object.assign
function actualizarReseña(id: number, datosActualizados: Partial<Reseña>): void {
    const r = listaReseñas.find(r => r.getIdReseña() === id && r.getActivo());
    if (r) {
        Object.assign(r, datosActualizados);
    }
}

// Eliminar (desactivar) una reseña por ID
function eliminarReseña(id: number): void {
    const r = listaReseñas.find(r => r.getIdReseña() === id && r.getActivo());
    if (r) r.setActivo(false);
}

// Buscar reseña por ID e imprimir el resultado en pantalla
function buscarReseñaPorId(): void {
    const id = parseInt((document.getElementById('buscarReseñaId') as HTMLInputElement).value);
    const reseña = listaReseñas.find(r => r.getIdReseña() === id && r.getActivo());
    
    if (reseña) {
        mostrarReseñas([reseña], "resultadoBusquedaReseña");
    } else {
        document.getElementById("resultadoBusquedaReseña")!.innerHTML = "<div class='no-results'>No se encontró la reseña</div>";
    }
}

// Filtrar reseñas por calificación mínima
function filtrarPorCalificacion(): void {
    const calificacionMinima = parseFloat((document.getElementById('filtroCalificacion') as HTMLInputElement).value);
    const reseñasFiltradas = listaReseñas.filter(r => r.getCalificacion() >= calificacionMinima && r.getActivo());
    mostrarReseñas(reseñasFiltradas, "resultadoFiltroCalificacion");
}

// ================== FUNCIONES VINCULADAS A BOTONES ==================
// Mostrar todos los juegos activos
function mostrarTodosLosJuegos(): void {
    mostrarJuegos(obtenerAllVideojuegos(), "todosJuegos");
}

// Agregar un nuevo videojuego leyendo los datos desde el formulario
function agregarNuevoJuego(): void {
    const Id = parseInt((document.getElementById('nuevoId') as HTMLInputElement).value);
    const título = (document.getElementById('nuevoTitulo') as HTMLInputElement).value;
    const genero = (document.getElementById('nuevoGenero') as HTMLInputElement).value;
    const desarrollador = (document.getElementById('nuevoDesarrollador') as HTMLInputElement).value;
    const añoLanzamiento = parseInt((document.getElementById('nuevoAño') as HTMLInputElement).value);
    const plataforma = (document.getElementById('nuevaPlataforma') as HTMLInputElement).value;
    const descripcion = (document.getElementById('nuevaDescripcion') as HTMLTextAreaElement).value;
    const precio = parseInt((document.getElementById('nuevoPrecio') as HTMLInputElement).value);
    const estado = (document.getElementById('nuevoEstado') as HTMLSelectElement).value;
    const rating = parseFloat((document.getElementById('nuevoRating') as HTMLInputElement).value);
    const activo = true;

    const nuevoJuego = new Videojuego(
        Id,
        título,
        genero,
        desarrollador,
        añoLanzamiento,
        plataforma,
        descripcion,
        precio,
        estado,
        rating,
        activo
    );

    agregarVideojuego(nuevoJuego);
    alert("Juego agregado!");
}

// Buscar un juego por su ID desde el formulario
function buscarPorId(): void {
    const id = parseInt((document.getElementById('buscarId') as HTMLInputElement).value);
    const juego = obtenerVideojuegoPorID(id);
    if (juego) {
        mostrarJuegos([juego], "resultadoBusqueda");
    } else {
        document.getElementById("resultadoBusqueda")!.innerHTML = "<div class='no-results'>No se encontró el juego</div>";
    }
}

// Buscar videojuegos por género
function buscarPorGenero(): void {
    const genero = (document.getElementById('buscarGenero') as HTMLInputElement).value.toLowerCase();
    const juegos = listaVideojuegos.filter(j => j.getGenero().toLowerCase().includes(genero) && j.getActivo());
    mostrarJuegos(juegos, "resultadoGenero");
}

// Actualizar los datos de un videojuego existente
function actualizarJuego(): void {
    const id = parseInt((document.getElementById('actualizarId') as HTMLInputElement).value);
    const juego = listaVideojuegos.find(j => j.getId() === id && j.getActivo());

    if (juego) {
        const titulo = (document.getElementById('actualizarTitulo') as HTMLInputElement).value;
        if (titulo) juego.setTítulo(titulo);

        const genero = (document.getElementById('actualizarGenero') as HTMLInputElement).value;
        if (genero) juego.setGenero(genero);

        const desarrollador = (document.getElementById('actualizarDesarrollador') as HTMLInputElement).value;
        if (desarrollador) juego.setDesarrollador(desarrollador);

        const precio = (document.getElementById('actualizarPrecio') as HTMLInputElement).value;
        if (precio) juego.setPrecio(parseInt(precio));

        const rating = (document.getElementById('actualizarRating') as HTMLInputElement).value;
        if (rating) juego.setRating(parseFloat(rating));

        mostrarJuegos([juego], "resultadoActualizacion");
        alert("Juego actualizado!");
    } else {
        document.getElementById("resultadoActualizacion")!.innerHTML = "<div class='no-results'>No se encontró el videojuego con ese ID</div>";
    }
}

// Eliminar un videojuego (marcarlo como inactivo)
function eliminarJuego(): void {
    const id = parseInt((document.getElementById('eliminarId') as HTMLInputElement).value);
    eliminarVideojuego(id);
    alert("Juego eliminado!");
}

// Agregar una reseña nueva leyendo los datos desde el formulario
function agregarNuevaReseña(): void {
    const idReseña = parseInt((document.getElementById('nuevaReseñaId') as HTMLInputElement).value);
    const usuario = (document.getElementById('nuevoUsuario') as HTMLInputElement).value;
    const comentario = (document.getElementById('nuevoComentario') as HTMLTextAreaElement).value;
    const calificación = parseFloat((document.getElementById('nuevaCalificacion') as HTMLInputElement).value);
    const fecha = (document.getElementById('nuevaFecha') as HTMLInputElement).value;
    const activo = true;
    const nuevaReseña = new Reseña(idReseña, usuario, comentario, calificación, fecha, activo);
    agregarReseña(nuevaReseña);
    alert("Reseña agregada!");
}

// Mostrar todas las reseñas activas
function mostrarTodasLasReseñas(): void {
    mostrarReseñas(listaReseñas.filter(r => r.getActivo()), "todasReseñas");
}

// Actualizar todos los datos de una reseña existente
function actualizarReseñaCompleta(): void {
    const id = parseInt((document.getElementById('actualizarReseñaId') as HTMLInputElement).value);
    const reseña = listaReseñas.find(r => r.getIdReseña() === id && r.getActivo());

    if (reseña) {
        const usuario = (document.getElementById('actualizarUsuario') as HTMLInputElement).value;
        if (usuario) reseña.setUsuario(usuario);

        const comentario = (document.getElementById('actualizarComentario') as HTMLTextAreaElement).value;
        if (comentario) reseña.setComentario(comentario);

        const calificacion = (document.getElementById('actualizarCalificacion') as HTMLInputElement).value;
        if (calificacion) reseña.setCalificacion(parseFloat(calificacion));

        alert("Reseña actualizada!");
    } else {
        alert("No se encontró la reseña con ese ID");
    }
}

// Eliminar una reseña (marcarla como inactiva)
function eliminarReseñaCompleta(): void {
    const id = parseInt((document.getElementById('eliminarReseñaId') as HTMLInputElement).value);
    eliminarReseña(id);
    alert("Reseña eliminada!");
}

// ================== EXPONER FUNCIONES AL HTML ==================
// Se exponen las funciones al objeto window para ser llamadas desde botones en el HTML
(window as any).mostrarTodosLosJuegos = mostrarTodosLosJuegos;
(window as any).agregarNuevoJuego = agregarNuevoJuego;
(window as any).buscarPorId = buscarPorId;
(window as any).buscarPorGenero = buscarPorGenero;
(window as any).actualizarJuego = actualizarJuego;
(window as any).eliminarJuego = eliminarJuego;
(window as any).buscarReseñaPorId = buscarReseñaPorId;
(window as any).filtrarPorCalificacion = filtrarPorCalificacion;
(window as any).agregarNuevaReseña = agregarNuevaReseña;
(window as any).mostrarTodasLasReseñas = mostrarTodasLasReseñas;
(window as any).actualizarReseñaCompleta = actualizarReseñaCompleta;
(window as any).eliminarReseñaCompleta = eliminarReseñaCompleta;
