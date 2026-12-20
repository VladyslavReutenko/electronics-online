// Спільна логіка сайту: кошик, меню, форматування
function formatPrice(n) { return n.toLocaleString('uk-UA') + ' грн'; }

function getCart() {
    try { return JSON.parse(localStorage.getItem('cart') || '{}'); } catch (e) { return {}; }
}
function saveCart(cart) {
    try { localStorage.setItem('cart', JSON.stringify(cart)); } catch (e) { /* ігноруємо */ }
    updateCartCount();
}
function addToCart(id) {
    const cart = getCart();
    cart[id] = (cart[id] || 0) + 1;
    saveCart(cart);
}
function updateCartCount() {
    const total = Object.values(getCart()).reduce((a, b) => a + b, 0);
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = total);
}
function productCard(p) {
    return `<article class="product">
        <img src="images/${p.image}.svg" alt="${p.name}" width="300" height="300" loading="lazy">
        <span class="tag">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <p class="rating">★ ${p.rating.toFixed(1)}</p>
        <div class="buy"><span class="price">${formatPrice(p.price)}</span>
        <button class="btn btn-small" data-add="${p.id}">У кошик</button></div>
    </article>`;
}
function bindAddButtons(root) {
    root.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => {
        addToCart(Number(b.dataset.add));
        const old = b.textContent; b.textContent = '✓ Додано'; b.disabled = true;
        setTimeout(() => { b.textContent = old; b.disabled = false; }, 900);
    }));
}
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    const toggle = document.querySelector('.nav-toggle'), nav = document.querySelector('.main-nav');
    if (toggle) toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', open);
    });
});
