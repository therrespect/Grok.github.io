import { products } from './products.js';
import { createProductCard } from '../main.js';

let currentPage = 1;
const perPage = 8;

function initFilters(allProducts) {
    const grid = document.querySelector('.catalog__grid');
    const categorySelect = document.querySelector('.catalog__category');
    const allergenSelect = document.querySelector('.catalog__allergen');
    const searchInput = document.querySelector('.catalog__search');
    const sortSelect = document.querySelector('.catalog__sort');
    const loadMore = document.querySelector('.catalog__load-more');

    function renderProducts(filtered) {
        grid.innerHTML = '';
        currentPage = 1;
        showPage(filtered);
    }

    function showPage(filtered) {
        const start = (currentPage - 1) * perPage;
        const end = start + perPage;
        filtered.slice(start, end).forEach(p => grid.appendChild(createProductCard(p)));
        loadMore.style.display = end < filtered.length ? 'block' : 'none';
    }

    function filterProducts() {
        let filtered = [...allProducts];
        const category = categorySelect.value;
        const allergen = allergenSelect.value;
        const search = searchInput.value.toLowerCase();
        const sort = sortSelect.value;

        if (category) filtered = filtered.filter(p => p.category === category);
        if (allergen === 'gluten-free') filtered = filtered.filter(p => !p.allergens.includes('gluten'));
        if (allergen === 'lactose-free') filtered = filtered.filter(p => !p.allergens.includes('lactose'));
        if (allergen === 'vegan') filtered = filtered.filter(p => p.vegan);
        if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search));

        if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
        if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
        if (sort === 'popular') filtered.sort((a, b) => b.popular - a.popular);
        if (sort === 'new') filtered.sort((a, b) => b.new - a.new);

        renderProducts(filtered);
        return filtered;
    }

    categorySelect.addEventListener('change', () => filterProducts());
    allergenSelect.addEventListener('change', () => filterProducts());
    searchInput.addEventListener('input', () => filterProducts());
    sortSelect.addEventListener('change', () => filterProducts());
    loadMore.addEventListener('click', () => {
        currentPage++;
        showPage(filterProducts());
    });

    filterProducts(); // Initial
}

export { initFilters };