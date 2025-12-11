let recetas = [];

// =========================
// Cargar Recetas desde la API
// =========================
function cargarRecetas() {
    $.get("https://www.themealdb.com/api/json/v1/1/search.php?s=", function (data) {
        recetas = data.meals || [];

        renderCategorias();
        renderRecetas(recetas);
    });
}

// =========================
// RENDER DE TARJETAS
// =========================
function renderRecetas(lista) {
    const contenedor = $("#contenedor");
    contenedor.empty();

    lista.forEach(r => {
        let instrucciones = r.strInstructions.substring(0, 120) + "...";

        const card = `
            <div class="bg-white shadow rounded overflow-hidden flex flex-col">

                <img src="${r.strMealThumb}" class="w-full h-48 object-cover">

                <div class="p-4 flex flex-col flex-grow">
                    <h3 class="text-lg font-semibold mb-2">${r.strMeal}</h3>

                    <div class="flex items-center space-x-2 mb-3">
                        <span class="bg-blue-600 text-white px-2 py-1 text-xs rounded">${r.strCategory}</span>
                        <span class="bg-green-600 text-white px-2 py-1 text-xs rounded">${r.strArea}</span>
                    </div>

                    <p class="text-gray-600 text-sm mb-4 flex-grow">${instrucciones}</p>

                    <button
                        class="bg-indigo-600 text-white w-full py-2 rounded hover:bg-indigo-700 transition"
                        onclick='agregarSQL(${JSON.stringify(r)})'>
                        Agregar al menú
                    </button>
                </div>
            </div>
        `;

        contenedor.append(card);
    });
}

// =========================
// CATEGORÍAS DINÁMICAS
// =========================
function renderCategorias() {
    const categorias = [...new Set(recetas.map(r => r.strCategory))];

    const select = $("#filtroCategoria");
    select.empty();
    select.append(`<option value="all">Todas</option>`);

    categorias.forEach(cat => {
        select.append(`<option value="${cat}">${cat}</option>`);
    });
}

// =========================
// FILTRO EN CLIENTE
// =========================
$("#filtroCategoria").on("change", function () {
    const categoria = $(this).val();

    if (categoria === "all") renderRecetas(recetas);
    else renderRecetas(recetas.filter(r => r.strCategory === categoria));
});

// =========================
// MODAL JSON
// =========================
function agregarSQL(data) {
    $("#jsonSeleccionado").text(JSON.stringify(data, null, 2));
    $("#modalSQL").removeClass("hidden");

    Swal.fire({
        icon: "success",
        title: "Agregado",
        text: `${data.strMeal} fue agregado al menú`,
        timer: 1500,
        showConfirmButton: false
    });
}

function closeSQLModal() {
    $("#modalSQL").addClass("hidden");
}

// =========================
// MODAL AGREGAR RECETA
// =========================
function openAgregarModal() {
    $("#modalAgregar").removeClass("hidden");
}

function closeAgregarModal() {
    $("#modalAgregar").addClass("hidden");
}

// =========================
// FORM NUEVA RECETA
// =========================
$("#formSugerencia").on("submit", function (e) {
    e.preventDefault();

    const nombre = $("#nombreReceta").val().trim();
    const desc = $("#descReceta").val().trim();

    if (!nombre || !desc) {
        Swal.fire({ icon: "error", title: "Completa todos los campos" });
        return;
    }

    const nueva = {
        strMeal: nombre,
        strInstructions: desc,
        strCategory: "Personal",
        strArea: "N/A",
        strMealThumb: "https://via.placeholder.com/300x200.png?text=Receta"
    };

    recetas.push(nueva);
    renderRecetas(recetas);
    closeAgregarModal();

    agregarSQL(nueva);

    $("#nombreReceta").val("");
    $("#descReceta").val("");
});

// =========================
// INICIALIZAR APP
// =========================
cargarRecetas();
