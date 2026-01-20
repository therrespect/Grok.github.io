function toggleMenu() {
    const nav = document.querySelector('.header__nav');
    nav.classList.toggle('active');
    const burger = document.querySelector('.header__burger');
    burger.classList.toggle('animate');
    burger.textContent = nav.classList.contains('active') ? '✕' : '☰';
}

export { toggleMenu };