window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('muncul');
    } else {
        navbar.classList.remove('muncul');
    }
});