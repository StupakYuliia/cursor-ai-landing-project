document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.querySelector('.menu-grid');
    const navLinks = document.querySelector('.nav-links');

    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation(); 
        navLinks.classList.toggle('is-open');
        menuBtn.classList.toggle('active');
    });
   
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('is-open');
            menuBtn.classList.remove('active');
        });
    });

    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
            navLinks.classList.remove('is-open');
            menuBtn.classList.remove('active');
        }
    });
});