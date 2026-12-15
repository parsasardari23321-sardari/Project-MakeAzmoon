document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.faq-question').forEach(btn => btn.addEventListener('click', () => { const item = btn.closest('.faq-item'); const open = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', open) }));
});
