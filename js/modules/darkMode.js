import { loadFromLocalStorage, saveToLocalStorage } from './localStorage.js';

function toggleDarkMode() {
    const toggle = document.querySelector('.header__dark-mode-toggle');
    const isDark = loadFromLocalStorage('darkMode') || false;
    document.body.classList.toggle('dark', isDark);
    toggle.textContent = isDark ? '☀️' : '🌙';
    toggle.addEventListener('click', () => {
        const newMode = !document.body.classList.contains('dark');
        document.body.classList.toggle('dark');
        toggle.textContent = newMode ? '☀️' : '🌙';
        saveToLocalStorage('darkMode', newMode);
    });
}

export { toggleDarkMode };