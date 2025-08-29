document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling untuk navigasi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Efek saat scroll untuk navbar (opsional)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(44, 62, 80, 0.9)'; // Warna gelap saat scroll
        } else {
            navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.5)'; // Kembali transparan
        }
    });

    // Contoh sederhana "Load More" untuk galeri
    const loadMoreBtn = document.querySelector('.load-more-btn');
    const galleryGrid = document.querySelector('.gallery-grid');
    const allGalleryImages = [
        'https://via.placeholder.com/400x300/F08080/FFFFFF?text=Payung+7',
        'https://via.placeholder.com/400x300/87CEFA/FFFFFF?text=Payung+8',
        'https://via.placeholder.com/400x300/FFB6C1/FFFFFF?text=Payung+9',
        'https://via.placeholder.com/400x300/DDA0DD/FFFFFF?text=Payung+10'
    ];
    let loadedImageCount = 6; // Sudah ada 6 di HTML

    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            const imagesToLoad = allGalleryImages.slice(loadedImageCount - 6, loadedImageCount - 6 + 4); // Load 4 images at a time (adjust logic as needed)

            if (imagesToLoad.length > 0) {
                imagesToLoad.forEach(src => {
                    const img = document.createElement('img');
                    img.src = src;
                    img.alt = `Galeri Payung ${loadedImageCount + 1}`;
                    galleryGrid.appendChild(img);
                    loadedImageCount++;
                });
            } else {
                loadMoreBtn.textContent = 'Semua foto sudah ditampilkan!';
                loadMoreBtn.disabled = true;
                loadMoreBtn.style.opacity = 0.7;
                loadMoreBtn.style.cursor = 'not-allowed';
            }
        });
    }

    // Contoh validasi form sederhana (bisa diperluas)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Mencegah reload halaman
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;

            if (name && email && message) {
                alert(`Pesan dari ${name} (${email}) telah terkirim! Isinya: "${message}". (Ini hanya simulasi)`);
                contactForm.reset(); // Mengosongkan form
            } else {
                alert('Mohon lengkapi semua kolom formulir.');
            }
        });
    }

});