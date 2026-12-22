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

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) lightbox.classList.remove('open');
}

// 2. LIGHTBOX Y CONTADOR DE VISITAS
document.addEventListener('DOMContentLoaded', () => {
    // --- Lightbox ---
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    if (lightbox && lightboxImg) {
        galleryImages.forEach(img => {
            img.addEventListener('click', () => {
                lightboxImg.src = img.src;
                lightbox.classList.add('open');
            });
        });
    }

    // --- Contador de visitas ---
    const countElement = document.getElementById('visitor-count');
    if (!countElement) return;

    const namespace = 'venta-casa-san-mateo-soacha-14';
    const key = 'visitas';
    const baseInicial = 153;
    const yaContado = sessionStorage.getItem('visita_casa_14');

    const accion = yaContado ? 'get' : 'hit';
    const apiUrl = `https://jasoncameron.dev{accion}/${namespace}/${key}`;

    fetch(apiUrl)
        .then(res => {
            if (res.status === 404 && accion === 'get') {
                return fetch(`https://jasoncameron.dev{namespace}/${key}`).then(r => r.json());
            }
            if (!res.ok) throw new Error('Error de red');
            return res.json();
        })
        .then(data => {
            if (data && typeof data.value === 'number') {
                const total = data.value + baseInicial;
                countElement.textContent = total.toLocaleString('es-CO');
                localStorage.setItem('ultimo_conteo_visitas', total);
                sessionStorage.setItem('visita_casa_14', 'true');
            } else {
                throw new Error('Dato inválido');
            }
        })
        .catch(() => {
            // Si Brave o AdBlock bloquean la API externa, suma localmente para este visitante
            let localTotal = Number(localStorage.getItem('ultimo_conteo_visitas')) || 154;
            if (!yaContado) {
                localTotal += 1;
                localStorage.setItem('ultimo_conteo_visitas', localTotal);
                sessionStorage.setItem('visita_casa_14', 'true');
            }
            countElement.textContent = localTotal.toLocaleString('es-CO');
        });
});
