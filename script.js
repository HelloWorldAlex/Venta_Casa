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
    // Lightbox para ampliar fotos
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');

    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            lightboxImg.src = img.src;
            lightbox.classList.add('open');
        });
    });

    // 3. CONTADOR DE VISITAS EN VERCEL
    const countElement = document.getElementById('visitor-count');
    const namespace = 'casa-san-mateo-soacha-14';
    const key = 'visitas';
    
    const yaContado = sessionStorage.getItem('visita_registrada');
    const endpoint = yaContado 
        ? `https://counterapi.dev{namespace}/${key}`
        : `https://counterapi.dev{namespace}/${key}/up`;

    fetch(endpoint)
        .then(response => {
            if (!response.ok) throw new Error('Error de red');
            return response.json();
        })
        .then(data => {
            if (data && typeof data.count === 'number') {
                const total = data.count + 150;
                countElement.textContent = total.toLocaleString('es-CO');
                localStorage.setItem('ultimo_conteo_visitas', total);
                sessionStorage.setItem('visita_registrada', 'true');
            } else {
                throw new Error('Respuesta inválida');
            }
        })
        .catch(() => {
            const guardado = localStorage.getItem('ultimo_conteo_visitas') || '153';
            countElement.textContent = guardado;
        });
});

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
}
