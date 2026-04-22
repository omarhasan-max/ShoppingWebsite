/* ===========================
   GROOMING PRO - MAIN JAVASCRIPT
   Phase 2: Core Functionality
   =========================== */

// Global products data
let allProducts = [];

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    initializePages();
});

// Load products from JSON
function loadProducts() {
    fetch('data/products.json')
        .then(response => response.json())
        .then(data => {
            allProducts = data;
            console.log('Products loaded:', allProducts.length);
            
            // Initialize based on current page
            if (document.getElementById('featuredProducts')) {
                renderFeaturedProducts();
                renderCategories();
            }
            
            if (document.getElementById('productsGrid')) {
                renderAllProducts(allProducts);
                initializeFilters();
            }
            
            // Check if this is product detail page
            const productId = getQueryParameter('id');
            if (productId && document.getElementById('productDetailContent')) {
                renderProductDetail(productId);
            }
        })
        .catch(error => console.error('Error loading products:', error));
}

// Get query parameters from URL
function getQueryParameter(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Render featured products (first 4)
function renderFeaturedProducts() {
    const featured = allProducts.slice(0, 4);
    const container = document.getElementById('featuredProducts');
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
    
    // Add click listeners
    container.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const productId = this.dataset.productId;
            window.location.href = `product-detail.html?id=${productId}`;
        });
    });
}

// Render all categories
function renderCategories() {
    const categories = [...new Set(allProducts.map(p => p.category))];
    const container = document.getElementById('categoriesGrid');
    
    container.innerHTML = categories.map(category => `
        <div class="category-card" onclick="goToCategory('${category}')">
            <div class="category-icon">📦</div>
            <div class="category-name">${category}</div>
        </div>
    `).join('');
}

// Navigate to category
function goToCategory(category) {
    window.location.href = `products.html?category=${encodeURIComponent(category)}`;
}

// Create product card HTML
function createProductCard(product) {
    const discount = calculateDiscount(product.price, product.originalPrice);
    
    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/250x250?text=${encodeURIComponent(product.name)}'">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-rating">
                    <span class="stars">${renderStars(product.rating)}</span>
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="price-current">$${product.price.toFixed(2)}</span>
                    <span class="price-original">$${product.originalPrice.toFixed(2)}</span>
                </div>
            </div>
        </div>
    `;
}

// Render star rating
function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalf) stars += '☆';
    return stars;
}

// Calculate discount percentage
function calculateDiscount(current, original) {
    return Math.round(((original - current) / original) * 100);
}

// Render all products (for products page)
function renderAllProducts(products) {
    const container = document.getElementById('productsGrid');
    
    if (products.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #b0b0b0;">No products found</p>';
        return;
    }
    
    container.innerHTML = products.map(product => createProductCard(product)).join('');
    
    // Add click listeners
    container.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', function() {
            const productId = this.dataset.productId;
            window.location.href = `product-detail.html?id=${productId}`;
        });
    });
    
    // Update product count
    const count = document.getElementById('productCount');
    if (count) count.textContent = products.length;
}

// Render product detail page
function renderProductDetail(productId) {
    const product = allProducts.find(p => p.id === productId);
    
    if (!product) {
        document.getElementById('productDetailContent').innerHTML = '<p>Product not found</p>';
        return;
    }
    
    // Update breadcrumb
    document.getElementById('breadcrumbProduct').textContent = product.name;
    
    // Render product detail
    const detailHTML = `
        <div class="product-gallery">
            <div class="gallery-main">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/400x400?text=${encodeURIComponent(product.name)}'">
            </div>
            <div class="gallery-thumbs">
                ${product.images.map((img, idx) => `
                    <div class="gallery-thumb ${idx === 0 ? 'active' : ''}" onclick="changeGalleryImage('${img}')">
                        <img src="${img}" alt="">
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div class="product-details">
            <div class="product-detail-header">
                <div class="product-detail-category">${product.category}</div>
                <h1 class="product-detail-name">${product.name}</h1>
                <div class="product-detail-rating">
                    <span class="stars">${renderStars(product.rating)}</span>
                    <span>(${product.reviews} reviews)</span>
                </div>
                <div class="product-detail-price">
                    <span class="price-large">$${product.price.toFixed(2)}</span>
                    <span class="price-large-original">$${product.originalPrice.toFixed(2)}</span>
                </div>
            </div>
            
            <div class="product-description">
                <p>${product.description}</p>
            </div>
            
            <div class="product-features">
                <h4>Key Features:</h4>
                <ul>
                    ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            
            <div class="product-specs">
                <table>
                    <tr>
                        <td>SKU</td>
                        <td>${product.sku}</td>
                    </tr>
                    <tr>
                        <td>Category</td>
                        <td>${product.category}</td>
                    </tr>
                    <tr>
                        <td>Stock Status</td>
                        <td>${product.inStock ? '<span style="color: #90EE90;">In Stock</span>' : '<span style="color: #FF6B6B;">Out of Stock</span>'}</td>
                    </tr>
                </table>
            </div>
        </div>
    `;
    
    document.getElementById('productDetailContent').innerHTML = detailHTML;
    
    // Render related products
    renderRelatedProducts(product.category, productId);
}

// Change gallery image
window.changeGalleryImage = function(imageUrl) {
    document.querySelector('.gallery-main img').src = imageUrl;
    
    // Update active thumbnail
    document.querySelectorAll('.gallery-thumb').forEach(thumb => {
        thumb.classList.remove('active');
        if (thumb.querySelector('img').src === imageUrl) {
            thumb.classList.add('active');
        }
    });
};

// Render related products (same category)
function renderRelatedProducts(category, currentProductId) {
    const related = allProducts.filter(p => 
        p.category === category && p.id !== currentProductId
    ).slice(0, 4);
    
    const container = document.getElementById('relatedProductsGrid');
    if (container) {
        container.innerHTML = related.map(product => createProductCard(product)).join('');
        
        container.querySelectorAll('.product-card').forEach(card => {
            card.addEventListener('click', function() {
                const productId = this.dataset.productId;
                window.location.href = `product-detail.html?id=${productId}`;
            });
        });
    }
}

// Initialize filters
function initializeFilters() {
    // Category filters
    const categories = [...new Set(allProducts.map(p => p.category))];
    const categoryContainer = document.getElementById('categoryFilters');
    
    categoryContainer.innerHTML = categories.map(category => `
        <div class="filter-checkbox">
            <input type="checkbox" id="cat-${category}" value="${category}" onchange="applyFilters()">
            <label for="cat-${category}">${category}</label>
        </div>
    `).join('');
    
    // Price range
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    
    priceRange.addEventListener('input', function() {
        priceValue.textContent = this.value;
        applyFilters();
    });
    
    // Search
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', applyFilters);
    
    // Sort
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', applyFilters);
    
    // Reset filters
    document.getElementById('resetFilters').addEventListener('click', resetFilters);
}

// Apply all filters
window.applyFilters = function() {
    // Get selected categories
    const selectedCategories = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
        .map(cb => cb.value);
    
    // Get price limit
    const maxPrice = parseInt(document.getElementById('priceRange').value);
    
    // Get search term
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    // Filter products
    let filtered = allProducts.filter(product => {
        const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        const priceMatch = product.price <= maxPrice;
        const searchMatch = product.name.toLowerCase().includes(searchTerm) || 
                          product.description.toLowerCase().includes(searchTerm);
        return categoryMatch && priceMatch && searchMatch;
    });
    
    // Sort products
    const sortValue = document.getElementById('sortSelect').value;
    filtered = sortProducts(filtered, sortValue);
    
    // Render filtered products
    renderAllProducts(filtered);
};

// Sort products
function sortProducts(products, sortBy) {
    const sorted = [...products];
    
    switch(sortBy) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            // Assume newer products are later in the list
            sorted.reverse();
            break;
        case 'popular':
        default:
            sorted.sort((a, b) => b.reviews - a.reviews);
    }
    
    return sorted;
}

// Reset filters
window.resetFilters = function() {
    // Reset checkboxes
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    
    // Reset price
    document.getElementById('priceRange').value = 500;
    document.getElementById('priceValue').textContent = '500';
    
    // Reset search
    document.getElementById('searchInput').value = '';
    
    // Reset sort
    document.getElementById('sortSelect').value = 'popular';
    
    // Re-render
    renderAllProducts(allProducts);
};

// Initialize based on page
function initializePages() {
    // Check if category parameter exists (from home page)
    const categoryParam = getQueryParameter('category');
    if (categoryParam && document.getElementById('categoryFilters')) {
        const checkbox = document.querySelector(`input[value="${categoryParam}"]`);
        if (checkbox) {
            checkbox.checked = true;
            applyFilters();
        }
    }
}

console.log('Main.js loaded');
