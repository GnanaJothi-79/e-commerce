// 1. PRODUCT DATA
const products = [
    { id: 1, name: 'Smart Watch', price: 150.00, image: 'https://via.placeholder.com/250x180/007bff/ffffff?text=Watch' },
    { id: 2, name: 'Noise Cancelling Headphones', price: 220.50, image: 'https://via.placeholder.com/250x180/28a745/ffffff?text=Headphones' },
    { id: 3, name: 'Portable Charger', price: 35.99, image: 'https://via.placeholder.com/250x180/ffc107/333333?text=Charger' },
    { id: 4, name: 'Mini Drone', price: 89.00, image: 'https://via.placeholder.com/250x180/dc3545/ffffff?text=Drone' }
];

// --- CORE UTILITIES ---

// Load cart items from localStorage
const getCart = () => JSON.parse(localStorage.getItem('simpleCart')) || [];

// Save cart items to localStorage
const saveCart = (cart) => {
    localStorage.setItem('simpleCart', JSON.stringify(cart));
    updateCartCount();
};

// Update the cart count in the header navigation
const updateCartCount = () => {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        const cart = getCart();
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
    }
};

// --- SHOP PAGE LOGIC ---

const renderProducts = (productList, containerId) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = productList.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
    `).join('');

    // Attach event listeners
    container.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', handleAddToCart);
    });
};

const handleAddToCart = (event) => {
    const productId = parseInt(event.target.dataset.id);
    const product = products.find(p => p.id === productId);

    if (!product) return;

    let cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    saveCart(cart);
    alert(`${product.name} added to cart!`);
};


// --- CART PAGE LOGIC ---

const renderCart = () => {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');

    if (!cartItemsContainer || !cartTotalElement) return;

    const cart = getCart();
    let total = 0;

    cartItemsContainer.innerHTML = ''; 

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center;">Your cart is empty.</p>';
        cartTotalElement.textContent = '0.00';
        return;
    }

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div class="cart-item-info">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h4>${item.name}</h4>
                    <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
                </div>
            </div>
            <div class="cart-item-actions">
                <strong>$${itemTotal.toFixed(2)}</strong>
                <button class="remove-btn" data-id="${item.id}">Remove</button>
            </div>
        `;
        cartItemsContainer.appendChild(itemElement);
    });

    cartTotalElement.textContent = total.toFixed(2);

    // Attach remove listeners
    cartItemsContainer.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', handleRemoveFromCart);
    });
};

const handleRemoveFromCart = (event) => {
    const productId = parseInt(event.target.dataset.id);
    let cart = getCart();
    
    // Remove the item from the cart array
    cart = cart.filter(item => item.id !== productId);

    saveCart(cart);
    renderCart(); // Re-render the cart page
};

const handleCheckout = () => {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Your cart is empty.');
        return;
    }
    
    // Simple Checkout Alert
    alert(`Order placed successfully! Total: $${document.getElementById('cart-total').textContent}.`);
    
    localStorage.removeItem('simpleCart'); // Clear the cart
    renderCart(); // Update UI
};

// Run the core utility on load to ensure the cart count is displayed correctly
document.addEventListener('DOMContentLoaded', updateCartCount);