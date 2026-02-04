// ShopHub JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initializeApp();
});

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('products.html')) return 'products';
    if (path.includes('categories.html')) return 'categories';
    if (path.includes('product-detail.html')) return 'product-detail';
    if (path.includes('cart.html')) return 'cart';
    if (path.includes('wishlist.html')) return 'wishlist';
    return 'index';
}

function initializeApp() {
    const currentPage = getCurrentPage();

    switch(currentPage) {
        case 'index':
            loadCategories();
            loadFeaturedProducts();
            loadTrendingProducts();
            break;
        case 'products':
            loadAllProducts();
            setupFilters();
            break;
        case 'categories':
            loadAllCategories();
            break;
        case 'product-detail':
            loadProductDetail();
            break;
        case 'cart':
            loadCartItems();
            setupCartEventListeners();
            break;
        case 'wishlist':
            loadWishlistItems();
            break;
    }

    setupEventListeners();
    updateCartBadge();
    updateWishlistBadge();
}

function loadCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return;

    categoriesGrid.innerHTML = '';

    categories.forEach(category => {
        const categoryCard = createCategoryCard(category);
        categoriesGrid.appendChild(categoryCard);
    });
}

function createCategoryCard(category) {
    const div = document.createElement('div');
    div.className = 'category-card';
    div.innerHTML = `
        <img src="${category.image}" alt="${category.name}" class="category-image">
        <div class="category-info">
            <h3 class="category-title">${category.name}</h3>
            <p class="category-count">${category.productCount} products</p>
        </div>
    `;

    div.addEventListener('click', () => {
        window.location.href = `products.html?category=${category.name.toLowerCase().replace(' & ', '-').replace(' ', '-')}`;
    });

    return div;
}

function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featuredProducts');
    if (!featuredContainer) return;

    const featuredProducts = products.filter(product => product.featured);
    displayProducts(featuredContainer, featuredProducts.slice(0, 4));
}

function loadAllProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    // Get URL parameters for filtering
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const search = urlParams.get('search');

    let filteredProducts = products;

    if (category) {
        filteredProducts = products.filter(product => product.category.toLowerCase() === category.toLowerCase());
    }

    if (search) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(search.toLowerCase()) ||
            product.description.toLowerCase().includes(search.toLowerCase())
        );
    }

    displayProducts(productsGrid, filteredProducts);
    updateProductCount(filteredProducts.length);
}

function loadAllCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return;

    categoriesGrid.innerHTML = '';

    categories.forEach(category => {
        const categoryCard = createCategoryCard(category);
        categoriesGrid.appendChild(categoryCard);
    });
}

function loadProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));

    if (!productId) {
        window.location.href = 'products.html';
        return;
    }

    const product = products.find(p => p.id === productId);
    if (!product) {
        window.location.href = 'products.html';
        return;
    }

    displayProductDetail(product);
}

function displayProductDetail(product) {
    const container = document.getElementById('productDetail');
    if (!container) return;

    container.innerHTML = `
        <div class="product-detail-container">
            <div class="product-images">
                <img src="${product.image}" alt="${product.name}" class="main-image">
            </div>
            <div class="product-info">
                <h1 class="product-title">${product.name}</h1>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-count">(${product.reviews} reviews)</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice > product.price ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                </div>
                <div class="product-description">
                    <h3>Description</h3>
                    <p>${product.description}</p>
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id})">
                        <span class="icon">🛒</span> Add to Cart
                    </button>
                    <button class="btn btn-secondary btn-lg" onclick="toggleWishlist(${product.id})">
                        <span class="icon">❤️</span> Add to Wishlist
                    </button>
                </div>
                <div class="product-meta">
                    <div class="meta-item">
                        <strong>Category:</strong> ${product.category}
                    </div>
                    <div class="meta-item">
                        <strong>SKU:</strong> SH-${product.id.toString().padStart(3, '0')}
                    </div>
                </div>
            </div>
        </div>
    `;

    // Load related products
    loadRelatedProducts(product);
}

function loadRelatedProducts(currentProduct) {
    const relatedContainer = document.getElementById('relatedProducts');
    if (!relatedContainer) return;

    const relatedProducts = products
        .filter(p => p.id !== currentProduct.id && p.category === currentProduct.category)
        .slice(0, 4);

    displayProducts(relatedContainer, relatedProducts);
}

function loadCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    if (!cartItemsContainer) return;

    const cart = JSON.parse(localStorage.getItem('shophub_cart') || '[]');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty</p>
                <a href="products.html" class="btn btn-primary">Start Shopping</a>
            </div>
        `;
        updateCartSummary(0, 0, 0);
        return;
    }

    cartItemsContainer.innerHTML = '';

    cart.forEach(item => {
        const cartItem = createCartItem(item);
        cartItemsContainer.appendChild(cartItem);
    });

    updateCartSummary();
}

function createCartItem(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
        <div class="cart-item-image">
            <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-details">
            <h3 class="cart-item-title">${item.name}</h3>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <div class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">×</button>
    `;

    return div;
}

function loadWishlistItems() {
    const wishlistContainer = document.getElementById('wishlistItems');
    const emptyWishlist = document.getElementById('emptyWishlist');
    if (!wishlistContainer) return;

    const wishlist = JSON.parse(localStorage.getItem('shophub_wishlist') || '[]');

    if (wishlist.length === 0) {
        wishlistContainer.style.display = 'none';
        if (emptyWishlist) emptyWishlist.style.display = 'block';
        return;
    }

    if (emptyWishlist) emptyWishlist.style.display = 'none';
    wishlistContainer.style.display = 'grid';

    const wishlistProducts = products.filter(product => wishlist.includes(product.id));
    displayProducts(wishlistContainer, wishlistProducts, true);
}

function updateCartQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    let cart = JSON.parse(localStorage.getItem('shophub_cart') || '[]');
    const itemIndex = cart.findIndex(item => item.id === productId);

    if (itemIndex > -1) {
        cart[itemIndex].quantity = newQuantity;
        localStorage.setItem('shophub_cart', JSON.stringify(cart));
        loadCartItems();
        updateCartBadge();
    }
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('shophub_cart') || '[]');
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('shophub_cart', JSON.stringify(cart));
    loadCartItems();
    updateCartBadge();
    showNotification('Item removed from cart!');
}

function updateCartSummary() {
    const cart = JSON.parse(localStorage.getItem('shophub_cart') || '[]');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 10; // Free shipping over $50
    const discount = 0; // Could be implemented later with coupons
    const total = subtotal + shipping - discount;

    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const discountElement = document.getElementById('discount');
    const discountRowElement = document.getElementById('discountRow');
    const totalElement = document.getElementById('total');

    if (subtotalElement) subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    if (shippingElement) shippingElement.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
    if (discountElement) discountElement.textContent = `-$${discount.toFixed(2)}`;
    if (discountRowElement) discountRowElement.style.display = discount > 0 ? 'flex' : 'none';
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
}

function setupCartEventListeners() {
    const applyCouponBtn = document.getElementById('applyCoupon');
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', applyCoupon);
    }
}

function applyCoupon() {
    const couponCode = document.getElementById('couponCode').value.toUpperCase();
    // Simple coupon logic - could be expanded
    if (couponCode === 'SAVE10') {
        showNotification('10% discount applied!');
        // Implement discount logic here
    } else {
        showNotification('Invalid coupon code');
    }
}

function setupFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const minPriceInput = document.getElementById('minPrice');
    const maxPriceInput = document.getElementById('maxPrice');
    const ratingFilter = document.getElementById('ratingFilter');
    const sortFilter = document.getElementById('sortFilter');
    const clearFiltersBtn = document.getElementById('clearFilters');

    // Populate category filter
    if (categoryFilter) {
        const categoriesList = [...new Set(products.map(p => p.category))];
        categoryFilter.innerHTML = '<option value="">All Categories</option>';
        categoriesList.forEach(cat => {
            categoryFilter.innerHTML += `<option value="${cat}">${cat}</option>`;
        });
    }

    // Add event listeners
    [categoryFilter, minPriceInput, maxPriceInput, ratingFilter, sortFilter].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });

    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', clearFilters);
    }
}

function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const minPriceInput = document.getElementById('minPrice');
    const maxPriceInput = document.getElementById('maxPrice');
    const ratingFilter = document.getElementById('ratingFilter');
    const sortFilter = document.getElementById('sortFilter');

    let filteredProducts = [...products];

    // Category filter
    if (categoryFilter && categoryFilter.value) {
        filteredProducts = filteredProducts.filter(p => p.category === categoryFilter.value);
    }

    // Price filter
    if (minPriceInput && minPriceInput.value) {
        filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPriceInput.value));
    }
    if (maxPriceInput && maxPriceInput.value) {
        filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPriceInput.value));
    }

    // Rating filter
    if (ratingFilter && ratingFilter.value) {
        filteredProducts = filteredProducts.filter(p => p.rating >= parseFloat(ratingFilter.value));
    }

    // Sort
    if (sortFilter && sortFilter.value) {
        switch(sortFilter.value) {
            case 'price-low':
                filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                filteredProducts.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
            default:
                filteredProducts.sort((a, b) => b.id - a.id);
                break;
        }
    }

    const productsGrid = document.getElementById('productsGrid');
    displayProducts(productsGrid, filteredProducts);
    updateProductCount(filteredProducts.length);
}

function clearFilters() {
    const categoryFilter = document.getElementById('categoryFilter');
    const minPriceInput = document.getElementById('minPrice');
    const maxPriceInput = document.getElementById('maxPrice');
    const ratingFilter = document.getElementById('ratingFilter');
    const sortFilter = document.getElementById('sortFilter');

    if (categoryFilter) categoryFilter.value = '';
    if (minPriceInput) minPriceInput.value = '';
    if (maxPriceInput) maxPriceInput.value = '';
    if (ratingFilter) ratingFilter.value = '';
    if (sortFilter) sortFilter.value = 'newest';

    applyFilters();
}

function displayProducts(container, productsToDisplay, isWishlist = false) {
    container.innerHTML = '';

    if (productsToDisplay.length === 0) {
        container.innerHTML = '<p class="no-products">No products found.</p>';
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = createProductCard(product, isWishlist);
        container.appendChild(productCard);
    });
}

function createProductCard(product, isWishlist = false) {
    const div = document.createElement('div');
    div.className = 'product-card';
    div.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            <div class="product-badges">
                ${product.featured ? '<span class="badge featured">Featured</span>' : ''}
                ${product.trending ? '<span class="badge trending">Trending</span>' : ''}
            </div>
            <div class="product-actions">
                ${isWishlist ?
                    `<button class="action-btn remove-wishlist-btn" data-product-id="${product.id}" title="Remove from Wishlist">
                        ❌
                    </button>` :
                    `<button class="action-btn wishlist-btn" data-product-id="${product.id}" title="Add to Wishlist">
                        ❤️
                    </button>`
                }
                <button class="action-btn cart-btn" data-product-id="${product.id}" title="Add to Cart">
                    🛒
                </button>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <div class="product-rating">
                <div class="stars">
                    ${generateStars(product.rating)}
                </div>
                <span class="rating-count">(${product.reviews})</span>
            </div>
            <div class="product-price">
                <span class="current-price">$${product.price}</span>
                ${product.originalPrice > product.price ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
            </div>
        </div>
    `;

    // Add event listeners
    const wishlistBtn = div.querySelector('.wishlist-btn, .remove-wishlist-btn');
    const cartBtn = div.querySelector('.cart-btn');

    if (wishlistBtn) {
        if (isWishlist) {
            wishlistBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleWishlist(product.id);
                loadWishlistItems(); // Reload wishlist after removal
            });
        } else {
            wishlistBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleWishlist(product.id);
            });
        }
    }

    if (cartBtn) {
        cartBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(product.id);
        });
    }

    div.addEventListener('click', () => {
        window.location.href = `product-detail.html?id=${product.id}`;
    });

    return div;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let stars = '';

    for (let i = 0; i < fullStars; i++) {
        stars += '★';
    }

    if (hasHalfStar) {
        stars += '★'; // Use full star for half as well for simplicity
    }

    for (let i = 0; i < emptyStars; i++) {
        stars += '☆';
    }

    return stars;
}

function setupEventListeners() {
    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');

    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            performSearch(searchInput.value);
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(searchInput.value);
            }
        });
    }

    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
}

function performSearch(query) {
    if (!query.trim()) return;

    // Redirect to products page with search query
    window.location.href = `products.html?search=${encodeURIComponent(query)}`;
}

function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
    }
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;

    if (email) {
        alert('Thank you for subscribing! You will receive our latest updates.');
        e.target.reset();
    }
}

// Cart functionality
function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('shophub_cart') || '[]');
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const product = products.find(p => p.id === productId);
        if (product) {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
    }

    localStorage.setItem('shophub_cart', JSON.stringify(cart));
    updateCartBadge();
    showNotification('Product added to cart!');
}

function updateCartBadge() {
    const cartBadge = document.getElementById('cartBadge');
    if (cartBadge) {
        const cart = JSON.parse(localStorage.getItem('shophub_cart') || '[]');
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartBadge.textContent = totalItems;
    }
}

// Wishlist functionality
function toggleWishlist(productId) {
    let wishlist = JSON.parse(localStorage.getItem('shophub_wishlist') || '[]');
    const index = wishlist.indexOf(productId);

    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification('Removed from wishlist!');
    } else {
        wishlist.push(productId);
        showNotification('Added to wishlist!');
    }

    localStorage.setItem('shophub_wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
}

function updateWishlistBadge() {
    const wishlistBadge = document.getElementById('wishlistBadge');
    if (wishlistBadge) {
        const wishlist = JSON.parse(localStorage.getItem('shophub_wishlist') || '[]');
        wishlistBadge.textContent = wishlist.length;
    }
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;

    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}
