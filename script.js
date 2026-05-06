// 3DP JULIACA - Catálogo interactivo
// Script para cotizador automático

document.addEventListener('DOMContentLoaded', function() {
    // WhatsApp click tracking
    const waButtons = document.querySelectorAll('.btn-whatsapp');
    waButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            console.log('WhatsApp click registrado');
        });
    });

    // Tiempo de disponibilidad
    const now = new Date();
    const hours = now.getHours();
    const mins = now.getMinutes();
    const totalMins = hours * 60 + mins;
    const availableFrom = 15 * 60 + 30; // 3:30 PM

    const badge = document.querySelector('.badge');
    if (badge && totalMins >= availableFrom && totalMins < 23 * 60) {
        badge.textContent = '🟢 Disponible ahora';
        badge.style.background = '#22c55e';
    }
});
