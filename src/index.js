// =======================================================
//  SISTEMA DE GESTIÓN DE LIBROS
// =======================================================

// Importamos el módulo "readline" para recibir datos del usuario desde la consola.
const readline = require("readline");

// =======================================================
// 🔸 VARIABLES GLOBALES
// =======================================================
// Aquí se almacena la pila (arreglo) de libros.
let pilaLibros = [];

// =======================================================
//  FUNCIÓN CONSTRUCTORA DE LIBRO
// =======================================================
// Crea un objeto "libro" con todas sus propiedades.
// Retorna un objeto con los datos ingresados.
const crearLibro = (
  titulo,
  autor,
  genero,
  idioma,
  precio,
  formato,
  isbn,
  descripcion,
  estado,
  ubicacion,
  fecha_publicacion,
  editorial,
  paginas,
  dimensiones,
  peso
) => ({
  titulo,
  autor,
  genero,
  idioma,
  precio,
  formato,
  isbn,
  descripcion,
  estado,
  ubicacion,
  fecha_publicacion,
  editorial,
  paginas,
  dimensiones,
  peso,
  anio: fecha_publicacion,
  fecha_agregado: new Date().toLocaleString(), // Guarda fecha y hora de creación
});

// =======================================================
//  OPERACIONES DE LA PILA
// =======================================================

// Añade un libro a la pila (al final del arreglo)
const agregarLibro = (libro) => pilaLibros.push(libro);

// Quita el último libro de la pila
const quitarLibro = () => {
  if (pilaLibros.length === 0) return console.log("⚠ No hay libros en la pila.");
  const eliminado = pilaLibros.pop();
  console.log(`Libro eliminado: ${eliminado.titulo}`);
};

// Muestra todos los libros en la pila actual
const mostrarPila = () => {
  console.log("\n📚 LISTA ACTUAL DE LIBROS:");
  if (pilaLibros.length === 0) return console.log("La pila está vacía.");
  pilaLibros.forEach((libro, i) => {
    console.log(`${i + 1}. ${libro.titulo} - ${libro.autor} (${libro.genero})`);
  });
  console.log(`\nTotal: ${pilaLibros.length} libros\n`);
};

// Muestra estadísticas de la colección
const mostrarEstadisticas = () => {
  if (pilaLibros.length === 0) {
    console.log("⚠ La pila está vacía. No hay estadísticas que mostrar.");
    return;
  }

  const total = pilaLibros.length;
  const precioTotal = pilaLibros.reduce((sum, l) => sum + (Number(l.precio) || 0), 0);
  const promedio = (precioTotal / total).toFixed(2);

  console.log("\n📈 ESTADÍSTICAS DE LA COLECCIÓN:");
  console.log(`Total de libros: ${total}`);
  console.log(`Precio total: $${precioTotal.toFixed(2)}`);
  console.log(`Precio promedio: $${promedio}`);

  // Distribución por género (cuántos hay de cada tipo)
  const distribucion = {};
  pilaLibros.forEach((l) => (distribucion[l.genero] = (distribucion[l.genero] || 0) + 1));
  console.log("\n📚 Distribución por género:");
  Object.entries(distribucion).forEach(([g, c]) => console.log(`- ${g}: ${c}`));
};

// =======================================================
//  FUNCIÓN PARA REINICIALIZAR COLECCIÓN CON 20 LIBROS
// =======================================================
// Crea un conjunto de libros predefinidos para pruebas.
const librosIniciales = () => [
  crearLibro("El Señor de los Anillos: La Comunidad del Anillo", "J.R.R. Tolkien", "fantasía", "inglés", 25.0, "tapa dura", "978-0261103573", "Comienzo de la épica trilogía.", "nuevo", "Estante A1", "1954", "Allen & Unwin", 423, "15x22cm", "800g"),
  crearLibro("1984", "George Orwell", "ciencia ficción", "inglés", 15.5, "tapa blanda", "978-0451524935", "Distopía sobre vigilancia y totalitarismo.", "usado", "Estante A2", "1949", "Allen & Unwin", 328, "14x21cm", "500g"),
  crearLibro("Cien años de soledad", "Gabriel García Márquez", "ficción", "español", 18.0, "tapa dura", "978-0307474728", "Realismo mágico en Macondo.", "como nuevo", "Estante B1", "1967", "Allen & Unwin", 417, "15x22cm", "700g"),
  crearLibro("Don Quijote de la Mancha", "Miguel de Cervantes", "ficción", "español", 20.0, "tapa dura", "978-8420476502", "Clásico de la literatura española.", "excelente", "Estante B2", "1605", "Allen & Unwin", 863, "17x24cm", "1kg"),
  crearLibro("Los miserables", "Victor Hugo", "ficción", "francés", 22.0, "ebook", "978-0451419439", "Novela histórica y social.", "nuevo", "Digital", "1862", "Allen & Unwin", 1463, "Digital", "0g"),

  crearLibro("Harry Potter y la piedra filosofal", "J.K. Rowling", "fantasía", "inglés", 12.0, "tapa blanda", "978-0747532699", "Inicio de la saga de Harry Potter.", "nuevo", "Estante C1", "1997", "Bloomsbury", 223, "14x21cm", "400g"),
  crearLibro("El Hobbit", "J.R.R. Tolkien", "fantasía", "inglés", 14.0, "tapa blanda", "978-0547928227", "Aventura de Bilbo Bolsón.", "nuevo", "Estante C2", "1937", "Bloomsbury", 310, "14x21cm", "450g"),
  crearLibro("El nombre del viento", "Patrick Rothfuss", "fantasía", "inglés", 16.5, "tapa blanda", "978-0756404741", "Primera parte de la crónica del asesino de reyes.", "nuevo", "Estante C3", "2007", "Bloomsbury", 662, "15x23cm", "700g"),
  crearLibro("Los juegos del hambre", "Suzanne Collins", "ciencia ficción", "inglés", 13.0, "tapa blanda", "978-0439023528", "Torneo por la supervivencia.", "nuevo", "Estante C4", "2008", "Bloomsbury", 374, "13x20cm", "350g"),
  crearLibro("Fahrenheit 451", "Ray Bradbury", "ciencia ficción", "inglés", 11.0, "tapa blanda", "978-1451673319", "Prohibición e incendio de libros.", "usado", "Estante C5", "1953", "Bloomsbury", 194, "12x19cm", "300g"),

  crearLibro("El código Da Vinci", "Dan Brown", "misterio", "inglés", 14.0, "tapa blanda", "978-0307474271", "Misterio y pistas religiosas.", "nuevo", "Estante D1", "2003", "Planeta", 489, "15x23cm", "500g"),
  crearLibro("La sombra del viento", "Carlos Ruiz Zafón", "ficción", "español", 17.0, "tapa blanda", "978-0143034902", "Novela sobre libros y secretos.", "nuevo", "Estante D2", "2001", "Planeta", 487, "15x23cm", "550g"),
  crearLibro("El alquimista", "Paulo Coelho", "ficción", "español", 10.0, "tapa blanda", "978-0061122415", "Búsqueda personal y leyendas.", "nuevo", "Estante D3", "1988", "Planeta", 208, "13x20cm", "320g"),
  crearLibro("El retrato de Dorian Gray", "Oscar Wilde", "ficción", "inglés", 9.0, "tapa blanda", "978-0141439570", "Pacto por la belleza y corrupción.", "usado", "Estante D4", "1890", "Planeta", 254, "13x20cm", "330g"),
  crearLibro("Dune", "Frank Herbert", "ciencia ficción", "inglés", 19.0, "tapa blanda", "978-0441013593", "Épica en el planeta Arrakis.", "nuevo", "Estante E1", "1965", "Planeta", 412, "15x23cm", "600g"),

  crearLibro("Neuromante", "William Gibson", "ciencia ficción", "inglés", 12.5, "tapa blanda", "978-0441569595", "Ciberpunk clásico.", "nuevo", "Estante E2", "1984", "HarperCollins", 271, "13x20cm", "340g"),
  crearLibro("El perfume", "Patrick Süskind", "ficción", "alemán", 13.5, "tapa blanda", "978-0143039907", "Historia de obsesión olfativa.", "nuevo", "Estante E3", "1985", "HarperCollins", 255, "14x21cm", "360g"),
  crearLibro("El club de la lucha", "Chuck Palahniuk", "ficción", "inglés", 11.5, "tapa blanda", "978-0393327342", "Novela sobre identidad y consumo.", "nuevo", "Estante E4", "1996", "HarperCollins", 208, "13x20cm", "320g"),
  crearLibro("American Gods", "Neil Gaiman", "fantasía", "inglés", 15.0, "tapa blanda", "978-0060558123", "Dioses antiguos en el mundo moderno.", "nuevo", "Estante E5", "2001", "HarperCollins", 465, "15x23cm", "540g"),
  crearLibro("El libro de arena", "Jorge Luis Borges", "ficción", "español", 9.5, "tapa blanda", "978-8420676433", "Colección de cuentos breves.", "usado", "Estante F1", "1975", "HarperCollins", 120, "12x19cm", "200g"),

  crearLibro("La chica del tren", "Paula Hawkins", "misterio", "español", 55, "tapa blanda", "ISBN007", "Thriller psicológico.", "como nuevo", "Estante C2", "2015", "Debolsillo", 496, "15x22cm", "600g"),
  crearLibro("Sapiens: De animales a dioses", "Yuval Noah Harari", "no ficción", "inglés", 70, "ebook", "ISBN008", "Historia de la humanidad.", "nuevo", "Digital", "2011", "Debolsillo", 512, "Digital", "0g"),
  crearLibro("El alquimista", "Paulo Coelho", "ficción", "portugués", 40, "tapa blanda", "ISBN009", "Viaje espiritual y filosófico.", "usado", "Estante C3", "1988", "Debolsillo", 208, "13x20cm", "300g"),
  crearLibro("It", "Stephen King", "terror", "inglés", 90, "tapa dura", "ISBN010", "Un grupo enfrenta a un ser maligno.", "excelente", "Estante C4", "1986", "Debolsillo", 1138, "17x24cm", "1.1kg"),
  crearLibro("Los pilares de la tierra", "Ken Follett", "historia", "inglés", 85, "tapa dura", "ISBN011", "Construcción de una catedral medieval.", "como nuevo", "Estante D1", "1989", "Debolsillo", 1076, "16x24cm", "950g"),

  crearLibro("Orgullo y prejuicio", "Jane Austen", "romance", "inglés", 50, "ebook", "ISBN012", "Amor y crítica social.", "nuevo", "Digital", "1813", "T. Egerton", 432, "Digital", "0g"),
  crearLibro("El código Da Vinci", "Dan Brown", "misterio", "inglés", 60, "tapa blanda", "ISBN013", "Misterio religioso y simbología.", "bueno", "Estante D2", "2003", "T. Egerton", 689, "15x22cm", "700g"),
  crearLibro("La metamorfosis", "Franz Kafka", "ficción", "alemán", 45, "tapa blanda", "ISBN014", "Un hombre se transforma en insecto.", "usado", "Estante D3", "1915", "T. Egerton", 220, "14x20cm", "320g"),
  crearLibro("La casa de los espíritus", "Isabel Allende", "ficción", "español", 65, "tapa dura", "ISBN015", "Saga familiar con elementos mágicos.", "como nuevo", "Estante D4", "1982", "T. Egerton", 480, "15x22cm", "650g"),
  crearLibro("El guardián entre el centeno", "J.D. Salinger", "ficción", "inglés", 30, "tapa blanda", "ISBN016", "Historia de un adolescente rebelde.", "usado", "Estante D5", "1951", "T. Egerton", 277, "14x21cm", "350g"),
];


// =======================================================
// FUNCION DE BÚSQUEDA POR EDITORIAL
// =======================================================
function buscarPorEditorial(editorial) {
  const resultados = pilaLibros.filter(
    (l) => l.editorial.toLowerCase() === editorial.toLowerCase()
  );

  if (resultados.length > 0) {
    console.log(`\n📚 Libros de la editorial "${editorial}":`);
    resultados.forEach((l, i) =>
      console.log(`${i + 1}. ${l.titulo} - ${l.autor} (${l.precio}$)`)
    );
  } else {
    console.log(`\n❌ No se encontraron libros de la editorial "${editorial}"`);
  }
}

// Restaura los 30 libros iniciales
const reinicializarLibros = () => {
  pilaLibros = librosIniciales();
  console.log("🔁 Colección reiniciada con 30 libros.");
};

// =======================================================
//  CONFIGURACIÓN DE ENTRADA (READLINE)
// =======================================================
// Permite hacer preguntas en consola y esperar respuestas del usuario.
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Función auxiliar para usar async/await con readline
const preguntar = (texto) => new Promise((resolve) => rl.question(texto, resolve));

// =======================================================
// 🧩 FUNCIÓN PARA AGREGAR 10 LIBROS UNO A UNO
// =======================================================
// Permite al usuario ingresar manualmente la información de 10 libros.
async function agregar10LibrosUnoAUno() {
  console.log("\nVas a agregar 10 libros. Escribe los datos de cada uno:");

  for (let i = 1; i <= 10; i++) {
    console.log(`\nLibro ${i} de 10`);

    // Se pregunta campo por campo
    const titulo = await preguntar("Título: ");
    const autor = await preguntar("Autor: ");
    const genero = await preguntar("Género: ");
    const idioma = await preguntar("Idioma: ");
    const precio = parseFloat(await preguntar("Precio ($): ")) || 0;
    const formato = await preguntar("Formato (tapa dura, ebook, etc.): ");
    const descripcion = await preguntar("Descripción: ");
    const estado = await preguntar("Estado (nuevo, usado, etc.): ");
    const ubicacion = await preguntar("Ubicación (ej: Estante A1): ");
    const fecha_publicacion = await preguntar("Año de publicación: ");
    const editorial = await preguntar("Editorial: ");
    const paginas = parseInt(await preguntar("Número de páginas: ")) || 0;
    const dimensiones = await preguntar("Dimensiones (ej: 15x22cm): ");
    const peso = await preguntar("Peso (ej: 400g): ");

    // Se crea el nuevo libro con los datos ingresados
    const nuevoLibro = crearLibro(
      titulo,
      autor,
      genero,
      idioma,
      precio,
      formato,
      `978-${Math.floor(Math.random() * 10000000000)}`, // Genera ISBN aleatorio
      descripcion,
      estado,
      ubicacion,
      fecha_publicacion,
      editorial,
      paginas,
      dimensiones,
      peso
    );

    agregarLibro(nuevoLibro);
    console.log(`Libro "${titulo}" agregado correctamente.`);
  }

  console.log("\nSe agregaron los 10 libros a la colección.\n");
}

// =======================================================
//  FUNCIONES DE MAP
// =======================================================
function resumenMapSimple() {
  const resumen = pilaLibros.map(l => ({
    titulo: l.titulo,
    autor: l.autor,
    precio: l.precio
  }));
  console.log("\n📋 Resumen simplificado:");
  resumen.forEach(r => console.log(`${r.titulo} - ${r.autor} ($${r.precio})`));
}

function crear10VariacionesMap() {
  console.log("\n📚 10 primeros libros - Formato resumido:");
  pilaLibros.slice(0, 10).forEach((l, i) => {
    console.log(`${i + 1}. ${l.titulo} (${l.autor}) - ${l.genero}`);
  });
}

// -----------------------------
// =======================================================
//  FUNCIONES DE SPREAD
// =======================================================
function aplicarDescuento20porciento() {
  const conDescuento = pilaLibros.map(l => ({
    ...l,
    descuento: (l.precio * 0.20).toFixed(2),
    precioFinal: (l.precio * 0.80).toFixed(2)
  }));
  console.log("\n🏷 Libros con 20% de descuento:");
  conDescuento.slice(0, 5).forEach(l => {
    console.log(`${l.titulo} - $${l.precio} → $${l.precioFinal} (ahorro: $${l.descuento})`);
  });
}

// =======================================================
//  FUNCIONES DE FILTER
// =======================================================
function filtrarPrecioMayorA50() {
  const caros = pilaLibros.filter(l => l.precio > 50);
  console.log("\n💰 Libros más caros que $50:");
  if (caros.length === 0) console.log("No hay libros en este rango.");
  else caros.forEach(l => console.log(`${l.titulo} - ${l.autor} ($${l.precio})`));
}

function resumenPorPaginasAltas(limit = 5) {
  const altas = pilaLibros
    .sort((a, b) => b.paginas - a.paginas)
    .slice(0, limit);
  console.log(`\n📖 Top ${limit} libros por número de páginas:`);
  altas.forEach(l => console.log(`${l.titulo} - ${l.editorial} (${l.paginas} pág.)`));
}

// =======================================================
//  FUNCIONES DE SORT
// =======================================================
function ordenarPorPaginasDescendente() {
  const copia = [...pilaLibros].sort((a, b) => b.paginas - a.paginas);
  console.log("\n📚 Ordenado por páginas (descendente):");
  copia.slice(0, 5).forEach(l => console.log(`${l.titulo} - ${l.editorial} (${l.paginas} pág.)`));
}

// =======================================================
//  FUNCIONES ENCADENADAS (filter + sort + map)
// =======================================================
function encadenadoLibrosCaros(monto = 11) {
  const resultado = pilaLibros
    .filter(l => l.precio > monto)
    .map(l => ({ titulo: l.titulo, autor: l.autor, precio: l.precio }));
  console.log(`\n💎 Libros más caros que $${monto}:`);
  resultado.slice(0, 5).forEach(r => console.log(`${r.titulo} - ${r.autor} ($${r.precio})`));
}

function encadenadoLibrosMenosDe100pag() {
  const resultado = pilaLibros
    .filter(l => l.paginas < 100)
    .map(l => ({ titulo: l.titulo, paginas: l.paginas }));
  console.log("\n📄 Libros con menos de 100 páginas:");
  resultado.forEach(r => console.log(`${r.titulo} (${r.paginas} pág.)`));
}

function encadenadoCarosOrdenados(monto = 20) {
  const resultado = pilaLibros
    .filter(l => l.precio > monto)
    .sort((a, b) => b.precio - a.precio)
    .map(l => ({ titulo: l.titulo, precio: l.precio }));
  console.log(`\n💰 Libros caros (>${monto}) ordenados por precio:`);
  resultado.slice(0, 5).forEach(r => console.log(`${r.titulo} - $${r.precio}`));
}

function encadenadoTopPaginas() {
  const resultado = pilaLibros
    .sort((a, b) => b.paginas - a.paginas)
    .slice(0, 5)
    .map(l => ({ titulo: l.titulo, paginas: l.paginas, autor: l.autor }));
  console.log("\n🏆 Top 5 libros más largos:");
  resultado.forEach(r => console.log(`${r.titulo} - ${r.autor} (${r.paginas} pág.)`));
}

// =======================================================
//  FUNCIONES DE BÚSQUEDA (find)
// =======================================================
function buscarPorTitulo(titulo) {
  const resultado = pilaLibros.find(l => l.titulo.toLowerCase() === titulo.toLowerCase());
  if (resultado) {
    console.log(`\n✅ Encontrado: ${resultado.titulo} - ${resultado.autor}`);
  } else {
    console.log(`\n❌ No se encontró libro con título: "${titulo}"`);
  }
}

function buscarPorAutor(autor) {
  const resultado = pilaLibros.find(l => l.autor.toLowerCase() === autor.toLowerCase());
  if (resultado) {
    console.log(`\n✅ Encontrado: ${resultado.titulo} - ${resultado.autor}`);
  } else {
    console.log(`\n❌ No se encontró libro del autor: "${autor}"`);
  }
}
function buscarPorFechaPublicacion(fecha) {
  const resultado = pilaLibros.find(l => l.fecha_publicacion === fecha);
  if (resultado) {
    console.log(`\n✅ Encontrado: ${resultado.titulo} (${resultado.fecha_publicacion})`);
  } else {
    console.log(`\n❌ No se encontró libro de ${fecha}`);
  }
}

function buscarPorGenero(genero) {
  const resultado = pilaLibros.find(l => l.genero.toLowerCase() === genero.toLowerCase());
  if (resultado) {
    console.log(`\n✅ Encontrado: ${resultado.titulo} - Género: ${resultado.genero}`);
  } else {
    console.log(`\n❌ No se encontró libro del género: "${genero}"`);
  }
}

function buscarPorIdioma(idioma) {
  const resultado = pilaLibros.find(l => l.idioma.toLowerCase() === idioma.toLowerCase());
  if (resultado) {
    console.log(`\n✅ Encontrado: ${resultado.titulo} - Idioma: ${resultado.idioma}`);
  } else {
    console.log(`\n❌ No se encontró libro en idioma: "${idioma}"`);
  }
}

function crear10Busquedas() {
  console.log("\n🔍 Ejecutando 10 búsquedas de ejemplo...");
  buscarPorAutor("George Orwell");
  buscarPorTitulo("1984");
  buscarPorGenero("fantasía");
  buscarPorIdioma("español");
  buscarPorFechaPublicacion("1954");
}

// =======================================================
// MENÚ PRINCIPAL
// =======================================================
function mostrarMenu() {
  console.log(`
===== MENU DEL SISTEMA =====
1. Mostrar pila actual
2. Agregar 10 libros (uno a uno)
3. Quitar último libro
4. Mostrar estadísticas
5. Reinicializar con 30 libros
6. Resúmenes (.map)
7. Libros con descuento (spread)
8. Libros superiores a 50$()
9. Ordenar por páginas (sort)
10. Resúmenes encadenados
11. Búsquedas (find)
12. Salir
==============================
`);
  rl.question("Seleccione una opción: ", async (opcion) => {
    opcion = (opcion || "").toString().trim();
    switch (opcion) {
      case "1":
        mostrarPila();
        mostrarMenu();
        break;
      case "2":
        await agregar10LibrosUnoAUno();
        mostrarMenu();
        break;
      case "3":
        quitarLibro();
        mostrarMenu();
        break;
      case "4":
        mostrarEstadisticas();
        mostrarMenu();
        break;
      case "5":
        reinicializarLibros();
        mostrarMenu();
        break;
      case "6":
        resumenMapSimple();
        mostrarMenu();
        break;
      case "7":
        aplicarDescuento20porciento();
        mostrarMenu();
        break;
      case "8":
        filtrarPrecioMayorA50();
        mostrarMenu();
        break;
      case "9":
        ordenarPorPaginasDescendente();
        mostrarMenu();
        break;
      case "10":
        encadenadoLibrosCaros();
        encadenadoCarosOrdenados();
        encadenadoTopPaginas();
        mostrarMenu();
        break;
      case "11":
  console.log("\n=== BÚSQUEDAS ===");
  console.log("1. Buscar por título");
  console.log("2. Buscar por autor");
  console.log("3. Buscar por fecha de publicación");
  console.log("4. Buscar por género");
  console.log("5. Buscar por idioma");
  console.log("6. Buscar por editorial");
  rl.question("Elige una opción: ", (op) => {
    op = (op || "").toString().trim();
    switch (op) {
      case "1":
        rl.question("Título del libro: ", (t) => {
          buscarPorTitulo((t || "").toString().trim());
          mostrarMenu();
        });
        break;
      case "2":
        rl.question("Autor del libro: ", (a) => {
          buscarPorAutor((a || "").toString().trim());
          mostrarMenu();
        });
        break;
      case "3":
        rl.question("Año de publicación: ", (f) => {
          buscarPorFechaPublicacion((f || "").toString().trim());
          mostrarMenu();
        });
        break;
      case "4":
        rl.question("Género del libro: ", (g) => {
          buscarPorGenero((g || "").toString().trim());
          mostrarMenu();
        });
        break;
      case "5":
        rl.question("Idioma del libro: ", (i) => {
          buscarPorIdioma((i || "").toString().trim());
          mostrarMenu();
        });
        break;
      default:
        console.log("❌ Opción no válida.");
        mostrarMenu();
    }
  });
  break;
      case "12":
        console.log("Saliendo...");
        rl.close();
        return;
      default:
        console.log("Opción no válida.");
        mostrarMenu();
    }
  });
}

// =======================================================
//  INICIO DEL PROGRAMA
// =======================================================
// Carga automáticamente los 30 libros iniciales al iniciar el sistema.
reinicializarLibros();
mostrarEstadisticas();
mostrarMenu();
