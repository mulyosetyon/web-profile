// Toggle mobile menu
const mobileMenu = document.getElementById('mobile-menu');
const openButton = document.getElementById('mobile-menu-button');
const closeButton = document.getElementById('mobile-menu-close');

openButton.addEventListener('click', () => {
    mobileMenu.classList.remove('hidden');
});

closeButton.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
});

// Tutup menu saat klik link
document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});
