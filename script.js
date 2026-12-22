// 1. CAMBIO DE PESTAÑAS POR PISOS
function showFloor(floorId, button) {
    const floors = document.querySelectorAll('.floor-content');
    floors.forEach(floor => {
        floor.classList.remove('active-floor');
    });

    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    const targetFloor = document.getElementById(floorId);
    if (targetFloor) {
        targetFloor.classList.add('active-floor');
    }
    if (button) {
        button.classList.add('active');
    }
}

// 2. LIGHTBOX PARA AMPLIAR FOTOS AL HACER CLIC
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

    // 3. CONTADOR DE VISITAS REAL EN VERCEL
    const countElement = document.getElementById('visitor-count');
    fetch('https://api.counterapi.dev/v1/sindy-ramos-team-4844/visitas/up')
        .then(response => response.json())
        .then(data => {
            if (data && typeof data.count === 'number') {
                countElement.textContent = data.count;
            } else {
                countElement.textContent = '153';
            }
        })
        .catch(error => {
            console.error('Error al cargar el contador:', error);
            countElement.textContent = '153';
        });
});

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('open');
}
