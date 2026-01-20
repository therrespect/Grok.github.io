function openModal(product) {
    const modal = document.getElementById('quick-view');
    modal.innerHTML = `
        <div class="modal__content">
            <h2>${product.name}</h2>
            <img src="${product.image}" alt="${product.name}">
            <p>${product.price} руб</p>
            <p>Вес: ${product.weight} г</p>
            <button class="modal__close">Закрыть</button>
        </div>
    `;
    modal.classList.add('active');
    modal.querySelector('.modal__close').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
}

function closeModal() {
    const modal = document.getElementById('quick-view');
    modal.classList.remove('active');
    modal.innerHTML = '';
}

export { openModal, closeModal };