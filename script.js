// Product data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 79.99,
        image: "🎧",
        description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
        rating: 4.8
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 199.99,
        image: "⌚",
        description: "Advanced fitness tracking smartwatch with heart rate monitor and water resistance.",
        rating: 4.6
    },
    {
        id: 3,
        name: "USB-C Cable",
        price: 12.99,
        image: "🔌",
        description: "Durable USB-C charging cable compatible with all devices.",
        rating: 4.9
    },
    {
        id: 4,
        name: "Phone Stand",
        price: 24.99,
        image: "📱",
        description: "Adjustable phone stand perfect for desk and travel.",
        rating: 4.7
    },
    {
        id: 5,
        name: "Portable Speaker",
        price: 59.99,
        image: "🔊",
        description: "Waterproof portable speaker with 360-degree sound and 12-hour battery.",
        rating: 4.5
    },
    {
        id: 6,
        name: "Power Bank",
        price: 44.99,
        image: "🔋",
        description: "20000mAh power bank with fast charging technology.",
        rating: 4.8
    },
    {
        id: 7,
        name: "Screen Protector",
        price: 9.99,
        image: "🛡️",
        description: "Tempered glass screen protector for phone protection.",
        rating: 4.6
    },
    {
        id: 8,
        name: "Phone Case",
        price: 19.99,
        image: "📦",
        description: "Shockproof phone case with stylish design.",
        rating: 4.7
    }
];

// Cart array
let cart = [];

// Current product for modal
let currentProduct = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    document.getElementById('cartBtn').addEventListener('click', openCart);
    loadCartFromStorage();
});

// Load products to the grid
function loadProducts() {
    const productGrid = document.getElementById('productGrid');
    productGrid.innerHTML = '';

    products.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.style.animationDelay = `${index * 0.1}s`;
        productCard.innerHTML = `
            <div class="product-image" onclick="openProductModal(${product.id})">
                ${product.image}
            </div>
            <div class="product-content">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description.substring(0, 50)}...</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="product-footer">
                    <span class="product-rating">⭐ ${product.rating}</span>
                    <button onclick="addToCart(${product.id})" class="btn-add">Add to Cart</button>
                </div>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}

// Add to cart
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }

    updateCartCount();
    saveCartToStorage();
    showNotification(`${product.name} added to cart!`);
}

// Add to cart from modal
function addToCartFromModal() {
    const quantity = parseInt(document.getElementById('modalQuantity').value) || 1;
    addToCart(currentProduct.id, quantity);
    closeProductModal();
}

// Update cart count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Open cart modal
function openCart() {
    const cartModal = document.getElementById('cartModal');
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center text-gray-500 py-16 text-lg">🛒 Your cart is empty. Start shopping!</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
                <div class="cart-controls">
                    <button onclick="updateQuantity(${item.id}, -1)" class="btn-qty">−</button>
                    <span class="font-bold min-w-8 text-center">${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" class="btn-qty">+</button>
                    <span class="font-bold min-w-24 text-right">$${(item.price * item.quantity).toFixed(2)}</span>
                    <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700 font-bold text-lg">✕</button>
                </div>
            </div>
        `).join('');
    }

    updateCartTotal();
    cartModal.classList.add('active');
}

// Close cart
function closeCart() {
    document.getElementById('cartModal').classList.add('hidden');
}
remove('active
// Update cart total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = '$' + total.toFixed(2);
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(p => p.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartCount();
            saveCartToStorage();
            openCart();
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    saveCartToStorage();
    openCart();
}

// Open product modal
function openProductModal(productId) {
    currentProduct = products.find(p => p.id === productId);
    document.getElementById('modalTitle').textContent = currentProduct.name;
    document.getElementById('modalDescription').textContent = currentProduct.description;
    document.getElementById('modalPrice').textContent = currentProduct.price.toFixed(2);
    document.getElementById('modalRating').textContent = currentProduct.rating;
    document.getElementById('modalImage').textContent = currentProduct.image;
    document.getElementById('modalImage').style.fontSize = '100px';
    
    const modalImage = document.getElementById('modalImage');
    modalImage.textContent = currentProduct.image;
    modalImage.className = 'product-detail-image';
    
    document.getElementById('modalQuantity').value = 1;
    document.getElementById('productModal').classList.add('active');
}

// Close product modal
function closeProductModal() {
    document.getElementById('productModal').classList.remove('active

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Save cart to local storage
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from local storage
function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Close modals when clicking outside
window.addEventListener('click', (e) => {
    const cartModal = document.getElementById('cartModal');
    const productModal = document.getElementById('productModal');
    
    if (e.target === cartModal) {
        closeCart();
    }
    if (e.target === productModal) {
        closeProductModal();
    }
});

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
