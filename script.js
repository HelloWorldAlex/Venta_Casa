// 1. CAMBIO DE PESTAÑAS POR PISOS
function showFloor(floorId, button) {
    const floors = document.querySelectorAll('.floor-content');
    floors.forEach(floor => floor.classList.remove('active-floor'));

    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    const targetFloor = document.getElementById(floorId);
    if (targetFloor) targetFloor.classList.add('active-floor');
    if (button) button.classList.add('active');
}

// 2. LIGHTBOX Y CONTADOR DE VISITAS
document.addEventListener('DOMContentLoaded', () => {
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightbox.classList.add('open');
        });
    });

    // 3. CONTADOR DE VISITAS GLOBAL EN VERCEL
    const countElement = document.getElementById('visitor-count');
    const namespace = 'venta-casa-san-mateo-soacha-14';
    const key = 'visitas';
    const yaContado = sessionStorage.getItem('visita_casa_14');

    const accion = yaContado ? 'get' : 'hit';
    const url = 'https://jasoncameron.dev' + accion + '/' + namespace + '/' + key;

    fetch(url)
        .then(res => {
            if (!res.ok) throw new Error('Error en la API');
            return res.json();
        })
        .then(data => {
            if (data && typeof data.value === 'number') {
                // Suma 153 de base para continuar desde tu conteo actual
                const total = data.value + 153;
                countElement.textContent = total.toLocaleString('es-CO');
                localStorage.setItem('ultimo_conteo_visitas', total);
                sessionStorage.setItem('visita_casa_14', 'true');
            } else {
                throw new Error('Dato inválido');
            }
        })
        .catch(() => {
            const guardado = localStorage.getItem('ultimo_conteo_visitas') || '154';
            countElement.textContent = guardado;
        });
});

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('open');
}
