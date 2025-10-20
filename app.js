document.addEventListener('DOMContentLoaded', function() {
    // A. Elementos del DOM
    const body = document.body;
    const btnCambiarColor = document.getElementById('btn-cambiar-color');
    const form = document.getElementById('formulario-principal');

    // B. Funcionalidad de Cambio de Color (Modo Oscuro/Claro)
    btnCambiarColor.addEventListener('click', function() {
        // Toggle (Alternar) la clase 'modo-oscuro' en el body
        body.classList.toggle('modo-oscuro');
        
        // Cambiar el texto del botón basado en el estado actual
        if (body.classList.contains('modo-oscuro')) {
            btnCambiarColor.textContent = 'Cambiar a Modo Claro';
        } else {
            btnCambiarColor.textContent = 'Cambiar a Modo Oscuro';
        }
    });

    // C. Funcionalidad de Envío del Formulario
    form.addEventListener('submit', function(event) {
        // 1. ¡CLAVE! Prevenir que el formulario se envíe y recargue la página
        event.preventDefault(); 
        
        // 2. Obtener los valores de los campos
        const nombre = document.getElementById('txt').value;
        const email = document.getElementById('em').value;

        // 3. Mostrar el mensaje de JavaScript (cuadro de diálogo)
        // Usamos \n para saltos de línea dentro del mensaje de alerta
        alert(`¡Formulario enviado correctamente! ¡Gracias ${nombre}! Por enviar tu informacion con (${email}) a nuestro servicio`);

    });
});