// Sample product data
const products = [
    { id: 1, name: 'Classic Sneakers', category: 'sneakers', price: 59.99, img: 'https://via.placeholder.com/300x200?text=Sneakers' },
    { id: 2, name: 'Leather Boots', category: 'boots', price: 89.99, img: 'https://via.placeholder.com/300x200?text=Boots' },
    { id: 3, name: 'Casual Sandals', category: 'sandals', price: 39.99, img: 'https://via.placeholder.com/300x200?text=Sandals' },
    { id: 4, name: 'Running Sneakers', category: 'sneakers', price: 79.99, img: 'https://via.placeholder.com/300x200?text=Running+Sneakers' },
    // Add more as needed
];

let cart = [];
let filteredProducts = [...products];

// Load products on page load
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(filteredProducts);
});

// Display products
function displayProducts(list) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';
    list.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product';
        div.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        grid.appendChild(div);
    });
}

// Add to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

// Update cart count
function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

// Show cart modal
function showCart() {
    const modal = document.getElementById('cart-modal');
    const items = document.getElementById('cart-items');
    const total = document.getElementById('cart-total');
    items.innerHTML = '';
    let sum = 0;
    cart.forEach((item, index) => {
        sum += item.price;
        items.innerHTML += `<p>${item.name} - $${item.price} <button onclick="removeFromCart(${index})">Remove</button></p>`;
    });
    total.textContent = sum.toFixed(2);
    modal.style.display = 'block';
}

// Close cart
function closeCart() {
    document.getElementById('cart-modal').style.display = 'none';
}

// Remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    showCart();
}

// Checkout (placeholder)
function checkout() {
    alert('Checkout functionality requires backend integration (e.g., Stripe).');
}

// Filter by category
function filterCategory(cat) {
    if (cat === 'all') {
        filteredProducts = [...products];
    } else {
        filteredProducts = products.filter(p => p.category === cat);
    }
    displayProducts(filteredProducts);
}

// Search products
function searchProducts() {
    const query = document.getElementById('search').value.toLowerCase();
    const results = products.filter(p => p.name.toLowerCase().includes(query));
    displayProducts(results);
}