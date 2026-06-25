document.addEventListener('DOMContentLoaded', function() {

    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            status.textContent = '⏳ Enviando mensaje...';
            status.className = 'form-status';
            
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando...';
            
            fetch(form.action, {
                method: form.method,
                body: new FormData(form),
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    status.textContent = '✅ ¡Mensaje enviado con éxito! Te responderemos pronto.';
                    status.className = 'form-status';
                    form.reset();
                } else {
                    status.textContent = '❌ Hubo un error al enviar. Intenta de nuevo.';
                    status.className = 'form-status error';
                }
            })
            .catch(error => {
                status.textContent = '❌ Error de conexión. Verifica tu internet.';
                status.className = 'form-status