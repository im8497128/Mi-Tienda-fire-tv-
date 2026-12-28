// 1. CAMBIA ESTOS DATOS
const WHATSAPP = "18095906397";

// precio en RD$. Si es 0, muestra "Consultar precio"
const productos = [
  { nombre: "Fire TV Stick", precio: 2500, imagen: "imagenes/firetv.jpg",
    texto: "Convierte tu televisor en Smart TV para ver tus apps de streaming." },
  { nombre: "Echo Dot Max", precio: 6000, imagen: "imagenes/echo-max.jpg",
    texto: "Bocina inteligente con Alexa, con sonido más potente para la sala." },
  { nombre: "Echo Dot (5ta generación)", precio: 3500, imagen: "imagenes/echo-dot5.jpg",
    texto: "Bocina compacta con Alexa para música, alarmas y preguntas." }
];

// 2. LÓGICA DE LA TIENDA
const carrito = [];
const el = id => document.getElementById(id);
const dinero = n => n > 0 ? "RD$ " + n.toLocaleString("es-DO") : "Consultar precio";

productos.forEach((p, i) => {
  el("lista").innerHTML += `
    <article class="producto">
      <img src="${p.imagen}" alt="Foto de ${p.nombre}">
      <h3>${p.nombre}</h3>
      <p>${p.texto}</p>
      <p class="precio">${dinero(p.precio)}</p>
      <button class="boton" data-agregar="${i}">Agregar al pedido</button>
    </article>`;
});

function mostrarCarrito() {
  el("contador").textContent = carrito.length;
  el("carrito").innerHTML = carrito.length
    ? carrito.map((p, i) =>
        `<li><span>${p.nombre}: ${dinero(p.precio)}</span><button data-quitar="${i}">Quitar</button></li>`
      ).join("")
    : "<li>Tu pedido está vacío. Agrega un producto.</li>";

  const suma = carrito.reduce((t, p) => t + p.precio, 0);
  const faltaPrecio = carrito.some(p => p.precio === 0);
  el("total").textContent = !carrito.length ? ""
    : faltaPrecio ? "Total: se confirma por WhatsApp" : "Total: " + dinero(suma);
}

document.addEventListener("click", e => {
  const { agregar, quitar } = e.target.dataset;
  if (agregar !== undefined) carrito.push(productos[agregar]);
  if (quitar !== undefined) carrito.splice(quitar, 1);
  if (agregar !== undefined || quitar !== undefined) {
    el("aviso").textContent = "";
    mostrarCarrito();
  }
});

el("enviar").addEventListener("click", () => {
  const nombre = el("nombre").value.trim();
  if (!carrito.length || !nombre) {
    el("aviso").textContent = "Agrega un producto y escribe tu nombre.";
    return;
  }
  const mensaje = `Hola, soy ${nombre}. Quiero pedir:\n` +
    carrito.map(p => "- " + p.nombre).join("\n");
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`, "_blank");
});

mostrarCarrito();
