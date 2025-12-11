let recetas = [];

// =========================
// 1. Cargar Recetas desde la API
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
    $("#contenedor").empty();

    lista.forEach(r => {
        let instrucciones = r.strInstructions.substring(0, 100) + "...";

        let card = `
        <div class="col-12 col-md-6 col-lg-4">
            <div class="card h-100 shadow-sm">
                <img src="${r.strMealThumb}" class="card-img-top" alt="">
                <div class="card-body">
                    <h5 class="card-title">${r.strMeal}</h5>

                    <span class="badge bg-primary">${r.strCategory}</span>
                    <span class="badge bg-success">${r.strArea}</span>

                    <p class="mt-3 small text-muted">${instrucciones}</p>

                    <button class="btn btn-outline-primary btn-sm mt-2"
                        onclick='agregarSQL(${JSON.stringify(r)})'>
                        Agregar al Menú Local
                    </button>
                </div>
            </div>
        </div>
        `;

        $("#contenedor").append(card);
    });
}

// =========================
// CATEGORÍAS PARA SELECT
// =========================
function renderCategorias() {
    const categorias = [...new Set(recetas.map(r => r.strCategory))];

    categorias.forEach(cat => {
        $("#filtroCategoria").append(`<option value="${cat}">${cat}</option>`);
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
// MODAL SQL
// =========================
function agregarSQL(data) {
    $("#jsonSeleccionado").text(JSON.stringify(data, null, 2));

    const modal = new bootstrap.Modal(document.getElementById("modalSQL"));
    modal.show();

    console.log("SQL SIMULADO:", data);

}

// =========================
// POST SIMULADO
// =========================
$("#formSugerencia").on("submit", function (e) {
    e.preventDefault();

    const payload = {
        title: $("#nombreReceta").val(),
        body: $("#descReceta").val()
    };

    $.post("https://jsonplaceholder.typicode.com/posts", payload, function (resp) {

        Swal.fire({
            icon: 'success',
            title: 'Sugerencia enviada',
            text: 'Gracias por tu aporte, ha sido enviada correctamente (simulado).',
            timer: 2500,
            showConfirmButton: false
        });

        console.log(resp);
        $("#formSugerencia")[0].reset();
    });
});

cargarRecetas();
