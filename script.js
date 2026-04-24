let productos = [
  {
    id: 1,
    nombre: "Arroz Extra",
    precio: 4.50,
    stock: 30,
    categoria: "Granos",
    fecha: "2026-04-10"
  }
];

function mostrarPantalla(id) {
  document.querySelectorAll(".pantalla").forEach(p => {
    p.classList.remove("activa");
  });

  document.getElementById(id).classList.add("activa");
}

function volverInicio() {
  mostrarPantalla("pantalla-inicio");
  listarProductos();
}

function abrirAgregar() {
  mostrarPantalla("pantalla-agregar");
}

function abrirReporte() {
  mostrarPantalla("pantalla-reporte");
  document.getElementById("tabla-reporte").innerHTML = "";
}

function listarProductos() {
  const tabla = document.getElementById("tabla-productos");
  tabla.innerHTML = "";

  productos.forEach(producto => {
    tabla.innerHTML += `
      <tr>
        <td>${producto.id}</td>
        <td>${producto.nombre}</td>
        <td>S/. ${producto.precio.toFixed(2)}</td>
        <td>${producto.stock}</td>
        <td>${producto.categoria}</td>
        <td>${producto.fecha}</td>
        <td>
          <button class="accion" onclick="editarProducto(${producto.id})">Editar</button>
          <button class="accion" onclick="eliminarProducto(${producto.id})">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

function guardarProducto() {
  const nombre = document.getElementById("nombre").value;
  const precio = parseFloat(document.getElementById("precio").value);
  const stock = parseInt(document.getElementById("stock").value);
  const categoria = document.getElementById("categoria").value;

  if (!nombre || !precio || !stock || !categoria) {
    alert("Complete todos los campos");
    return;
  }

  const nuevoProducto = {
    id: productos.length + 1,
    nombre,
    precio,
    stock,
    categoria,
    fecha: new Date().toISOString().split("T")[0]
  };

  productos.push(nuevoProducto);

  document.getElementById("nombre").value = "";
  document.getElementById("precio").value = "";
  document.getElementById("stock").value = "";
  document.getElementById("categoria").value = "";

  volverInicio();
}

function editarProducto(id) {
  const producto = productos.find(p => p.id === id);

  document.getElementById("editar-id").value = producto.id;
  document.getElementById("editar-nombre").value = producto.nombre;
  document.getElementById("editar-precio").value = producto.precio;
  document.getElementById("editar-stock").value = producto.stock;
  document.getElementById("editar-categoria").value = producto.categoria;

  mostrarPantalla("pantalla-editar");
}

function actualizarProducto() {
  const id = parseInt(document.getElementById("editar-id").value);

  const producto = productos.find(p => p.id === id);

  producto.nombre = document.getElementById("editar-nombre").value;
  producto.precio = parseFloat(document.getElementById("editar-precio").value);
  producto.stock = parseInt(document.getElementById("editar-stock").value);
  producto.categoria = document.getElementById("editar-categoria").value;

  volverInicio();
}

function eliminarProducto(id) {
  productos = productos.filter(p => p.id !== id);
  listarProductos();
}

function buscarReporte() {
  const desde = document.getElementById("fecha-desde").value;
  const hasta = document.getElementById("fecha-hasta").value;
  const tabla = document.getElementById("tabla-reporte");

  tabla.innerHTML = "";

  const filtrados = productos.filter(p => {
    return (!desde || p.fecha >= desde) && (!hasta || p.fecha <= hasta);
  });

  filtrados.forEach(producto => {
    tabla.innerHTML += `
      <tr>
        <td>${producto.id}</td>
        <td>${producto.nombre}</td>
        <td>S/. ${producto.precio.toFixed(2)}</td>
        <td>${producto.stock}</td>
        <td>${producto.categoria}</td>
        <td>${producto.fecha}</td>
      </tr>
    `;
  });
}

function exportarCSV() {
  let csv = "ID,Nombre,Precio,Stock,Categoria,Fecha\n";

  productos.forEach(p => {
    csv += `${p.id},${p.nombre},${p.precio},${p.stock},${p.categoria},${p.fecha}\n`;
  });

  const archivo = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(archivo);

  const a = document.createElement("a");
  a.href = url;
  a.download = "reporte_productos.csv";
  a.click();
}

listarProductos();