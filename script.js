// script.js
const products = [
    { id: 1, name: 'Smartphone', price: 299, category: 'electronics', image: 'https://via.placeholder.com/250?text=Smartphone' },
    { id: 2, name: 'Laptop', price: 799, category: 'electronics', image: 'https://via.placeholder.com/250?text=Laptop' },
    { id: 3, name: 'T-Shirt', price: 19, category: 'fashion', image: 'https://via.placeholder.com/250?text=T-Shirt' },
    { id: 4, name: 'Jeans', price: 49, category: 'fashion', image: 'https://via.placeholder.com/250?text=Jeans' },
    { id: 5, name: 'Book: JS Guide', price: 29, category: 'books', image: 'https://via.placeholder.com/250?text=Book' },
    { id: 6, name: 'Book: CSS Mastery', price: 24, category: 'books', image: 'https://via.placeholder.com/250?text=Book' },
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function displayProducts(filteredProducts) {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';
    filteredProducts.forEach(product => {
        const productItem = document.createElement('div');
        productItem.classList.add('product-item');
        productItem.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productList.appendChild(productItem);
    });
}

function filterProducts(category) {
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    displayProducts(filtered);
}

function searchProducts() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(query));
    displayProducts(filtered);
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const cartItem = cart.find(item => item.id === id);
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    document.getElementById('cart-count').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <span>${item.name} x ${item.quantity} - $${item.price * item.quantity}</span>
            <button onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartItems.appendChild(cartItem);
        total += item.price * item.quantity;
    });
    document.getElementById('cart-total').textContent = total;
}

function showSection(sectionId) {
    document.querySelectorAll('section').forEach(section => {
        section.style.display = 'none';
    });
    document.getElementById(sectionId).style.display = 'block';
}

function checkout() {
    showSection('checkout');
}

document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('order-confirmation').style.display = 'block';
    cart = [];
    updateCart();
    setTimeout(() => {
        showSection('home');
        document.getElementById('order-confirmation').style.display = 'none';
    }, 3000);
});

// Navigation
document.querySelector('a[href="#home"]').addEventListener('click', (e) => {
    e.preventDefault();
    showSection('home');
});
document.querySelector('a[href="#products"]').addEventListener('click', (e) => {
    e.preventDefault();
    showSection('products');
});
document.querySelector('a[href="#cart"]').addEventListener('click', (e) => {
    e.preventDefault();
    showSection('cart');
    updateCart();
});

// Initial load
displayProducts(products);
updateCart();
showSection('home');