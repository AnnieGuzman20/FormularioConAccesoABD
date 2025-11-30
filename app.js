// CONFIG DE SUPABASE
const SUPABASE_URL = "https://zngbyenmowujuhxfesjs.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpuZ2J5ZW5tb3d1anVoeGZlc2pzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1MDEzNTEsImV4cCI6MjA4MDA3NzM1MX0.orIiB4fpIef5bSfMyM4UCng9Qmc8_Burc1WQ1tTZEpU";

// Crear cliente de Supabase
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// INSERTAR
document.getElementById("formInsertar").addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const correo = document.getElementById("correo").value;

    await sb.from("alumnos").insert([{ nombre, apellido, correo }]);

    cargarTabla();
    e.target.reset();
});

// BUSCAR POR ID
document.getElementById("formBuscar").addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("buscarId").value;

    const { data } = await sb.from("alumnos").select("*").eq("id", id);

    if (!data || data.length === 0) {
        document.getElementById("resultado").innerHTML = "<p>No se encontró el alumno.</p>";
        return;
    }

    mostrarFormularioEditar(data[0]);
});

// FORMULARIO DE EDICIÓN
function mostrarFormularioEditar(alumno) {
    document.getElementById("resultado").innerHTML = `
        <h3>Alumno Encontrado</h3>
        <form id="formEditar">
            <input type="hidden" id="editId" value="${alumno.id}">
            <label>Nombre:</label>
            <input type="text" id="editNombre" value="${alumno.nombre}">
            <label>Apellido:</label>
            <input type="text" id="editApellido" value="${alumno.apellido}">
            <label>Correo:</label>
            <input type="email" id="editCorreo" value="${alumno.correo}">
            <button type="submit">Modificar</button>
            <button type="button" id="btnBorrar">Borrar</button>
        </form>
    `;

    document.getElementById("formEditar").addEventListener("submit", modificar);
    document.getElementById("btnBorrar").addEventListener("click", borrar);
}

// MODIFICAR
async function modificar(e) {
    e.preventDefault();

    const id = document.getElementById("editId").value;
    const nombre = document.getElementById("editNombre").value;
    const apellido = document.getElementById("editApellido").value;
    const correo = document.getElementById("editCorreo").value;

    await sb.from("alumnos").update({ nombre, apellido, correo }).eq("id", id);

    cargarTabla();
    document.getElementById("resultado").innerHTML = "";
}

// BORRAR
async function borrar() {
    const id = document.getElementById("editId").value;
    await sb.from("alumnos").delete().eq("id", id);

    cargarTabla();
    document.getElementById("resultado").innerHTML = "";
}

// CONSULTAR TODOS
async function cargarTabla() {
    const { data } = await sb.from("alumnos").select("*").order("id", { ascending: true });

    const tbody = document.querySelector("#tablaAlumnos tbody");
    tbody.innerHTML = "";

    if (!data) return;

    data.forEach(a => {
        tbody.innerHTML += `
            <tr>
                <td>${a.id}</td>
                <td>${a.nombre}</td>
                <td>${a.apellido}</td>
                <td>${a.correo}</td>
            </tr>
        `;
    });
}

// Cargar la tabla al iniciar
cargarTabla();

