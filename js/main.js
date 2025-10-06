// Funcionalidades generales del sitio
document.addEventListener('DOMContentLoaded', function() {
    // Actualizar fecha actual
    actualizarFecha();
    
    // Inicializar tooltips de Bootstrap
    inicializarTooltips();
    
    // Configurar formularios
    configurarFormularios();
    
    // Cargar noticias destacadas
    cargarNoticiasDestacadas();
});

// Actualizar fecha en formato venezolano
function actualizarFecha() {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const fechaElement = document.getElementById('fecha-actual');
    if (fechaElement) {
        fechaElement.textContent = new Date().toLocaleDateString('es-VE', options);
    }
}

// Inicializar tooltips de Bootstrap
function inicializarTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// Configurar validación de formularios
function configurarFormularios() {
    // Seleccionar todos los formularios que necesitan validación
    const forms = document.querySelectorAll('.needs-validation');
    
    // Iterar sobre ellos y prevenir el envío si no son válidos
    Array.from(forms).forEach(function(form) {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            
            form.classList.add('was-validated');
        }, false);
    });
}

// Cargar noticias destacadas desde API o JSON
function cargarNoticiasDestacadas() {
    // En una implementación real, esto haría fetch a una API
    console.log('Cargando noticias destacadas...');
    
    // Ejemplo de carga dinámica de noticias
    /*
    fetch('/api/noticias-destacadas')
        .then(response => response.json())
        .then(data => {
            renderizarNoticias(data);
        })
        .catch(error => {
            console.error('Error al cargar noticias:', error);
        });
    */
}

// Renderizar noticias en el DOM
function renderizarNoticias(noticias) {
    // Implementación para renderizar noticias dinámicamente
    const contenedor = document.getElementById('contenedor-noticias');
    if (!contenedor) return;
    
    let html = '';
    noticias.forEach(noticia => {
        html += `
            <div class="col-md-4">
                <div class="card h-100">
                    <img src="${noticia.imagen}" class="card-img-top" alt="${noticia.titulo}">
                    <div class="card-body">
                        <span class="badge bg-rojo mb-2">${noticia.categoria}</span>
                        <h3 class="h5">${noticia.titulo}</h3>
                        <p class="card-text">${noticia.descripcion}</p>
                        <a href="${noticia.enlace}" class="btn btn-sm btn-patria">Leer más</a>
                    </div>
                    <div class="card-footer">
                        <small class="text-muted"><i class="bi bi-clock"></i> ${noticia.fecha}</small>
                    </div>
                </div>
            </div>
        `;
    });
    
    contenedor.innerHTML = html;
}

// Función para descargar documentos
function descargarDocumento(url, nombre) {
    // Crear enlace temporal
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.download = nombre || 'documento';
    enlace.target = '_blank';
    
    // Simular clic
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
}

// Exportar funciones para uso global
window.utils = {
    actualizarFecha,
    descargarDocumento
};