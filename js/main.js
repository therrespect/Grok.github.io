import { initCart, updateCartCount } from './modules/cart.js';
import { products } from './modules/products.js';
import { initFilters } from './modules/filters.js';
import { saveToLocalStorage, loadFromLocalStorage } from './modules/localStorage.js';
import { openModal, closeModal } from './modules/modal.js';
import { toggleMenu } from './modules/menu.js';
import { toggleDarkMode } from './modules/darkMode.js';

// Loader
window.addEventListener('load', () => {
    document.querySelector('.loader').style.display = 'none';
});

// Dark Mode
toggleDarkMode();

// Menu
document.querySelector('.header__burger').addEventListener('click', toggleMenu);

// Cart
initCart();
updateCartCount();

// Hero CTA
if (document.querySelector('.hero__cta')) {
    document.querySelector('.hero__cta').addEventListener('click', () => location.href = 'pages/catalog.html');
}

// Hits on main page
if (document.querySelector('.hits__grid')) {
    const hitsGrid = document.querySelector('.hits__grid');
    products.filter(p => p.popular).slice(0, 4).forEach(product => {
        hitsGrid.appendChild(createProductCard(product));
    });
}

// Reviews slider
if (document.querySelector('.reviews__slider')) {
    const slider = document.querySelector('.reviews__slider');
    const reviews = ['Отзыв 1', 'Отзыв 2', 'Отзыв 3']; // Mock
    reviews.forEach(r => {
        const item = document.createElement('div');
        item.classList.add('reviews__item');
        item.textContent = r;
        slider.appendChild(item);
    });
    let index = 0;
    document.querySelector('.reviews__next').addEventListener('click', () => {
        index = (index + 1) % reviews.length;
        slider.style.transform = `translateX(-${index * 100}%)`;
    });
    document.querySelector('.reviews__prev').addEventListener('click', () => {
        index = (index - 1 + reviews.length) % reviews.length;
        slider.style.transform = `translateX(-${index * 100}%)`;
    });
}

// Catalog page
if (document.querySelector('.catalog')) {
    initFilters(products);
}

// About timeline animation
if (document.querySelector('.about__timeline')) {
    const items = document.querySelectorAll('.timeline__item');
    window.addEventListener('scroll', () => {
        items.forEach(item => {
            if (item.getBoundingClientRect().top < window.innerHeight) {
                item.classList.add('animate');
            }
        });
    });
}

// Contacts form
if (document.querySelector('.contacts__form')) {
    const form = document.querySelector('.contacts__form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        if (!email.match(/^\S+@\S+\.\S+$/)) {
            alert('Неверный email');
            return;
        }
        document.querySelector('.contacts__success').style.display = 'block';
        form.reset();
    });
}

// Function to create product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.innerHTML = `
        <img class="product-card__img" src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.price} руб</p>
        <button class="product-card__add" data-id="${product.id}">В корзину</button>
        <button class="product-card__quick" data-id="${product.id}">Быстрый просмотр</button>
    `;
    card.querySelector('.product-card__add').addEventListener('click', () => {
        addToCart(product.id);
        showToast('Товар добавлен в корзину');
    });
    card.querySelector('.product-card__quick').addEventListener('click', () => {
        openModal(product);
    });
    return card;
}

function addToCart(id) {
    let cart = loadFromLocalStorage('cart') || [];
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity++;
    } else {
        cart.push({ id, quantity: 1 });
    }
    saveToLocalStorage('cart', cart);
    updateCartCount();
}

function showToast(message) {
    const toast = document.querySelector('.toast');
    toast.textContent = message;
    toast.style.display = 'block';
    setTimeout(() => toast.style.display = 'none', 3000);
}

// Export if needed
export { createProductCard };