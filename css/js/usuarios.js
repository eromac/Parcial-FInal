const tabla = document.getElementById("tablaUsuarios");

const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

if (usuarios.length === 0) {
  tabla.innerHTML = `
        <tr>
            <td colspan="3" class="text-center">
                No hay usuarios registrados
            </td>
        </tr>
    `;
} else {
  usuarios.forEach(function (usuario) {
    tabla.innerHTML += `
                <tr>
                    <td>${usuario.nombre}</td>
                    <td>${usuario.correo}</td>
                    <td>${usuario.telefono}</td>
                </tr>
            `;
  });
}
