// ===== Fade-in on scroll (extra credit) =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('is-visible');
    });
}, { threshold: 0.15 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ===== Simple image modal =====
const modal = document.getElementById('imgModal');
const modalImg = document.getElementById('modalImg');
const modalClose = document.getElementById('modalClose');

function openModal(src) {
    modalImg.src = src;
    modal.classList.remove('hidden');
    document.documentElement.classList.add('lock');
}
function closeModal() {
    modal.classList.add('hidden');
    modalImg.src = '';
    document.documentElement.classList.remove('lock');
}

document.querySelectorAll('[data-modal-src]').forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.modalSrc));
});
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal(); });
