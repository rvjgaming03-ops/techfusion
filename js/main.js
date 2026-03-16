// TechFusion E-commerce Website - Main JavaScript

// Product Database
const products = [
    {
        id: 1,
        name: "MacBook Pro 16-inch M3",
        price: 2499.99,
        category: "laptops",
        brand: "apple",
        rating: 5,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop",
        description: "The most powerful MacBook Pro ever with the M3 chip. Features a stunning Liquid Retina XDR display, advanced camera and audio, and all-day battery life.",
        specs: {
            "Processor": "Apple M3 Pro chip",
            "RAM": "18GB Unified Memory",
            "Storage": "512GB SSD",
            "Display": "16.2-inch Liquid Retina XDR",
            "Graphics": "18-core GPU",
            "Battery": "Up to 22 hours"
        },
        images: [
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 2,
        name: "iPhone 15 Pro Max",
        price: 1199.99,
        category: "smartphones",
        brand: "apple",
        rating: 5,
        reviews: 256,
        image: "https://images.unsplash.com/photo-1592286927505-b0e2cv1c5bf9?w=500&h=500&fit=crop",
        description: "The ultimate iPhone with titanium design, A17 Pro chip, advanced camera system, and all-day battery life.",
        specs: {
            "Display": "6.7-inch Super Retina XDR",
            "Processor": "A17 Pro chip",
            "Camera": "48MP Main, 12MP Ultra Wide",
            "Storage": "256GB",
            "Battery": "Up to 29 hours video",
            "Material": "Titanium frame"
        },
        images: [
            "https://images.unsplash.com/photo-1592286927505-b0e2cv1c5bf9?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1556656793-02715d8dd660?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 3,
        name: "Sony WH-1000XM5",
        price: 399.99,
        category: "headphones",
        brand: "sony",
        rating: 5,
        reviews: 342,
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop",
        description: "Industry-leading noise canceling headphones with exceptional sound quality, crystal-clear hands-free calling, and up to 30-hour battery life.",
        specs: {
            "Type": "Over-ear",
            "Noise Canceling": "Active (Industry-leading)",
            "Battery Life": "Up to 30 hours",
            "Connectivity": "Bluetooth 5.2",
            "Weight": "250g",
            "Charging": "USB-C, Quick charge"
        },
        images: [
            "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 4,
        name: "Dell XPS 15",
        price: 1799.99,
        category: "laptops",
        brand: "dell",
        rating: 4,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop",
        description: "Premium laptop with InfinityEdge display, 12th Gen Intel processors, and stunning performance for creators and professionals.",
        specs: {
            "Processor": "Intel Core i7-12700H",
            "RAM": "16GB DDR5",
            "Storage": "512GB NVMe SSD",
            "Display": "15.6-inch OLED 3.5K",
            "Graphics": "NVIDIA RTX 3050 Ti",
            "Weight": "2.0 kg"
        },
        images: [
            "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1588872657578-a3d119703743?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 5,
        name: "Samsung Galaxy S24 Ultra",
        price: 1299.99,
        category: "smartphones",
        brand: "samsung",
        rating: 5,
        reviews: 178,
        image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop",
        description: "The ultimate Samsung smartphone with AI-powered features, S Pen, 200MP camera, and titanium build.",
        specs: {
            "Display": "6.8-inch Dynamic AMOLED 2X",
            "Processor": "Snapdragon 8 Gen 3",
            "Camera": "200MP Quad Camera",
            "Storage": "512GB",
            "Battery": "5000mAh",
            "Features": "S Pen included"
        },
        images: [
            "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1556656793-02715d8dd660?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 6,
        name: "Logitech MX Master 3S",
        price: 99.99,
        category: "gaming",
        brand: "logitech",
        rating: 5,
        reviews: 445,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
        description: "Advanced wireless mouse designed for productivity with customizable buttons, ultra-fast scrolling, and ergonomic design.",
        specs: {
            "Type": "Wireless Mouse",
            "DPI": "Up to 8000",
            "Battery": "Up to 70 days",
            "Connectivity": "Bluetooth, USB-C",
            "Buttons": "7 programmable",
            "Weight": "141g"
        },
        images: [
            "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1615663245857-acda5b2b1588?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 7,
        name: "AirPods Pro (2nd Gen)",
        price: 249.99,
        category: "headphones",
        brand: "apple",
        rating: 5,
        reviews: 512,
        image: "https://images.unsplash.com/photo-1603351154351-5cf99bc75067?w=500&h=500&fit=crop",
        description: "Next-level sound with Active Noise Cancellation, Adaptive Transparency, and Personalized Spatial Audio.",
        specs: {
            "Type": "True Wireless Earbuds",
            "Noise Canceling": "Active (2x better)",
            "Battery": "Up to 6 hours (ANC on)",
            "Case": "MagSafe Charging Case",
            "Chip": "Apple H2",
            "Water Resistance": "IPX4"
        },
        images: [
            "https://images.unsplash.com/photo-1603351154351-5cf99bc75067?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1572569028738-411a2963cc5b?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 8,
        name: "Amazon Echo Dot (5th Gen)",
        price: 49.99,
        category: "smart-devices",
        brand: "amazon",
        rating: 4,
        reviews: 1234,
        image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=500&h=500&fit=crop",
        description: "Smart speaker with Alexa, improved audio, and built-in temperature sensor for smarter home control.",
        specs: {
            "Speaker": "1.73-inch front-firing",
            "Voice Assistant": "Alexa",
            "Connectivity": "Wi-Fi, Bluetooth",
            "Sensors": "Temperature sensor",
            "Dimensions": "3.9 x 3.5 inches",
            "Audio": "3.5mm output"
        },
        images: [
            "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1543512214-318c77a07292?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1558002038-1091a1661116?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 9,
        name: "Razer DeathAdder V3 Pro",
        price: 149.99,
        category: "gaming",
        brand: "razer",
        rating: 5,
        reviews: 267,
        image: "https://images.unsplash.com/photo-1615663245857-acda5b2b1588?w=500&h=500&fit=crop",
        description: "Lightweight wireless gaming mouse with Focus Pro 30K sensor, optical switches, and up to 90 hours of battery life.",
        specs: {
            "Type": "Wireless Gaming Mouse",
            "Sensor": "Focus Pro 30K",
            "DPI": "Up to 30,000",
            "Battery": "Up to 90 hours",
            "Weight": "63g",
            "Switches": "Optical Gen-3"
        },
        images: [
            "https://images.unsplash.com/photo-1615663245857-acda5b2b1588?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 10,
        name: "Samsung 49-inch Odyssey G9",
        price: 1399.99,
        category: "gaming",
        brand: "samsung",
        rating: 5,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop",
        description: "Ultra-wide curved gaming monitor with 240Hz refresh rate, 1ms response time, and immersive 1000R curve.",
        specs: {
            "Screen Size": "49 inches",
            "Resolution": "5120 x 1440",
            "Refresh Rate": "240Hz",
            "Response Time": "1ms",
            "Curvature": "1000R",
            "Panel Type": "VA QLED"
        },
        images: [
            "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 11,
        name: "Google Nest Hub Max",
        price: 229.99,
        category: "smart-devices",
        brand: "google",
        rating: 4,
        reviews: 389,
        image: "https://images.unsplash.com/photo-1558002038-1091a1661116?w=500&h=500&fit=crop",
        description: "Smart display with Google Assistant, 10-inch HD screen, premium sound, and built-in Nest Cam.",
        specs: {
            "Display": "10-inch HD touchscreen",
            "Assistant": "Google Assistant",
            "Camera": "6.5 MP with auto-framing",
            "Audio": "2x 10W speakers",
            "Connectivity": "Wi-Fi, Bluetooth",
            "Smart Home": "Built-in hub"
        },
        images: [
            "https://images.unsplash.com/photo-1558002038-1091a1661116?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1543512214-318c77a07292?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=500&h=500&fit=crop"
        ]
    },
    {
        id: 12,
        name: "Sony PlayStation 5",
        price: 499.99,
        category: "gaming",
        brand: "sony",
        rating: 5,
        reviews: 892,
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&h=500&fit=crop",
        description: "Next-gen gaming console with ultra-high speed SSD, ray tracing, 4K gaming, and haptic feedback controller.",
        specs: {
            "CPU": "AMD Zen 2-based Ryzen",
            "GPU": "AMD RDNA 2-based",
            "Memory": "16GB GDDR6",
            "Storage": "825GB Custom SSD",
            "Resolution": "Up to 8K",
            "Frame Rate": "Up to 120fps"
        },
        images: [
            "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=500&h=500&fit=crop",
            "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=500&h=500&fit=crop"
        ]
    }
];

// Shopping Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Update account link in navigation
    updateAccountLink();
    
    // Load featured products on home page
    if (document.getElementById('featured-products')) {
        loadFeaturedProducts();
    }
    
    // Load best sellers on home page
    if (document.getElementById('best-sellers')) {
        loadBestSellers();
    }
    
    // Load products grid on products page
    if (document.getElementById('products-grid')) {
        displayProducts(products);
    }
});

// Update cart count in navigation
function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCountElement.textContent = totalItems;
    }
}

// Update account link to point to login page
function updateAccountLink() {
    const accountLinks = document.querySelectorAll('.nav-icons a[title="Account"]');
    accountLinks.forEach(link => {
        link.setAttribute('href', 'login.html');
    });
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Create product card HTML
function createProductCard(product) {
    return `
        <div class="product-card" onclick="window.location.href='product-details.html?id=${product.id}'">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    <span class="stars">${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}

// Load featured products
function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (container) {
        const featured = products.slice(0, 4);
        container.innerHTML = featured.map(product => createProductCard(product)).join('');
    }
}

// Load best sellers
function loadBestSellers() {
    const container = document.getElementById('best-sellers');
    if (container) {
        const bestSellers = products.sort((a, b) => b.reviews - a.reviews).slice(0, 4);
        container.innerHTML = bestSellers.map(product => createProductCard(product)).join('');
    }
}

// Display all products
function displayProducts(productsToDisplay) {
    const container = document.getElementById('products-grid');
    if (container) {
        container.innerHTML = productsToDisplay.map(product => createProductCard(product)).join('');
    }
}

// Filter products
function filterProducts() {
    const searchTerm = document.getElementById('main-search')?.value.toLowerCase() || 
                      document.getElementById('product-search')?.value.toLowerCase() || '';
    
    // Get selected categories
    const categoryCheckboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    const selectedCategories = Array.from(categoryCheckboxes)
        .filter(cb => ['laptops', 'smartphones', 'headphones', 'gaming', 'smart-devices'].includes(cb.value))
        .map(cb => cb.value);
    
    // Get selected brands
    const brandCheckboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    const selectedBrands = Array.from(brandCheckboxes)
        .filter(cb => ['apple', 'samsung', 'sony', 'dell', 'logitech'].includes(cb.value))
        .map(cb => cb.value);
    
    // Get selected price range
    const priceRadio = document.querySelector('input[name="price"]:checked');
    const selectedPrice = priceRadio ? priceRadio.value : 'all';
    
    let filtered = products;
    
    // Filter by search term
    if (searchTerm) {
        filtered = filtered.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Filter by category
    if (selectedCategories.length > 0) {
        filtered = filtered.filter(product => selectedCategories.includes(product.category));
    }
    
    // Filter by brand
    if (selectedBrands.length > 0) {
        filtered = filtered.filter(product => selectedBrands.includes(product.brand));
    }
    
    // Filter by price
    if (selectedPrice !== 'all') {
        if (selectedPrice === '0-100') {
            filtered = filtered.filter(product => product.price < 100);
        } else if (selectedPrice === '100-500') {
            filtered = filtered.filter(product => product.price >= 100 && product.price < 500);
        } else if (selectedPrice === '500-1000') {
            filtered = filtered.filter(product => product.price >= 500 && product.price < 1000);
        } else if (selectedPrice === '1000+') {
            filtered = filtered.filter(product => product.price >= 1000);
        }
    }
    
    displayProducts(filtered);
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    showNotification('Product added to cart!');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: var(--success-green);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s reverse';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Display cart
function displayCart() {
    const container = document.getElementById('cart-content');
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h2>Your cart is empty</h2>
                <p>Add some products to get started!</p>
                <a href="products.html" class="btn mt-2">Browse Products</a>
            </div>
        `;
        return;
    }
    
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = subtotal > 500 ? 0 : 29.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    container.innerHTML = `
        <div class="cart-container">
            <div class="cart-items">
                ${cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                        <div class="cart-item-info">
                            <h3>${item.name}</h3>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)" style="width: 30px; height: 30px;">-</button>
                                <span style="font-weight: 600; margin: 0 1rem;">${item.quantity}</span>
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)" style="width: 30px; height: 30px;">+</button>
                            </div>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-size: 1.25rem; font-weight: 700; color: var(--accent-electric-blue); margin-bottom: 0.5rem;">
                                $${(item.price * item.quantity).toFixed(2)}
                            </div>
                            <button class="remove-btn" onclick="removeFromCart(${item.id})">
                                Remove
                            </button>
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div class="cart-summary">
                <h3 style="margin-bottom: 1.5rem;">Order Summary</h3>
                <div class="summary-row">
                    <span>Subtotal (${cart.reduce((total, item) => total + item.quantity, 0)} items)</span>
                    <span>$${subtotal.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Shipping</span>
                    <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Tax (8%)</span>
                    <span>$${tax.toFixed(2)}</span>
                </div>
                <div class="summary-row total-row" style="font-size: 1.5rem; margin-top: 1.5rem; padding-top: 1.5rem; border-top: 2px solid var(--border-color);">
                    <span>Total</span>
                    <span style="color: var(--accent-electric-blue);">$${total.toFixed(2)}</span>
                </div>
                <button class="checkout-btn" onclick="window.location.href='checkout.html'">
                    Proceed to Checkout
                </button>
            </div>
        </div>
    `;
}

// Update cart item quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveCart();
    displayCart();
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    displayCart();
    showNotification('Item removed from cart');
}

// Load product details
function loadProductDetails(productId) {
    const product = products.find(p => p.id == productId);
    if (!product) {
        window.location.href = 'products.html';
        return;
    }
    
    // Update product info
    document.getElementById('product-title').textContent = product.name;
    document.getElementById('product-price').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('product-description').textContent = product.description;
    document.getElementById('product-stars').textContent = '★'.repeat(product.rating) + '☆'.repeat(5 - product.rating);
    document.getElementById('product-reviews').textContent = `(${product.reviews} reviews)`;
    document.getElementById('main-image').src = product.image;
    
    // Load specifications
    const specList = document.getElementById('spec-list');
    specList.innerHTML = Object.entries(product.specs).map(([key, value]) => `
        <div class="spec-item">
            <span class="spec-label">${key}</span>
            <span class="spec-value">${value}</span>
        </div>
    `).join('');
    
    // Load thumbnails
    const thumbnailContainer = document.getElementById('thumbnail-images');
    thumbnailContainer.innerHTML = product.images.map((img, index) => `
        <img src="${img}" alt="Thumbnail ${index + 1}" class="thumbnail ${index === 0 ? 'active' : ''}" 
             onclick="changeMainImage('${img}', this)">
    `).join('');
    
    // Load related products
    const relatedContainer = document.getElementById('related-products');
    const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    relatedContainer.innerHTML = related.map(p => createProductCard(p)).join('');
}

// Change main product image
function changeMainImage(imageSrc, thumbnailElement) {
    document.getElementById('main-image').src = imageSrc;
    
    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
    thumbnailElement.classList.add('active');
}

// Increase quantity
function increaseQuantity() {
    const input = document.getElementById('quantity');
    if (input.value < 10) {
        input.value = parseInt(input.value) + 1;
    }
}

// Decrease quantity
function decreaseQuantity() {
    const input = document.getElementById('quantity');
    if (input.value > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

// Add to cart from product detail page
function addToCartFromDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const quantity = parseInt(document.getElementById('quantity').value);
    
    const product = products.find(p => p.id == productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id == productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    saveCart();
    showNotification(`Added ${quantity} item(s) to cart!`);
}

// Display order summary on checkout
function displayOrderSummary() {
    const container = document.getElementById('order-summary');
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty</p>';
        document.getElementById('checkout-total').textContent = '$0.00';
        return;
    }
    
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    container.innerHTML = `
        ${cart.map(item => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                <div>
                    <div style="font-weight: 600;">${item.name}</div>
                    <div style="color: var(--text-light); font-size: 0.9rem;">Qty: ${item.quantity}</div>
                </div>
                <div style="font-weight: 600; color: var(--accent-electric-blue);">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
            </div>
        `).join('')}
        <div class="summary-row">
            <span>Subtotal</span>
            <span>$${subtotal.toFixed(2)}</span>
        </div>
    `;
    
    const shipping = subtotal > 500 ? 0 : 29.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    document.getElementById('checkout-total').textContent = `$${total.toFixed(2)}`;
}

// Handle checkout form submission
function handleCheckout(event) {
    event.preventDefault();
    
    // Get form values
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    
    // Simulate order processing
    showNotification('Processing your order...');
    
    setTimeout(() => {
        // Clear cart
        cart = [];
        saveCart();
        
        // Show success message
        alert(`Thank you for your order, ${firstName}!\n\nYour order has been placed successfully. A confirmation email has been sent to ${email}.\n\nEstimated delivery: 3-5 business days.`);
        
        // Redirect to home page
        window.location.href = 'index.html';
    }, 2000);
}

// Newsletter subscription
document.addEventListener('DOMContentLoaded', function() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            showNotification('Thank you for subscribing! Check your email for 10% off code.');
            emailInput.value = '';
        });
    }
});
