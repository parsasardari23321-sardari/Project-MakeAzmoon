document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.close-testimonial').forEach(b => b.addEventListener('click', () => b.closest('.testimonial').remove()));
});
