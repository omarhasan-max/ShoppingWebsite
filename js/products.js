/* ===========================
   GROOMING PRO - PRODUCTS HELPER
   Phase 2: Product Data Functions
   =========================== */

// Get product by ID
function getProductById(productId) {
    return allProducts.find(p => p.id === productId);
}

// Get products by category
function getProductsByCategory(category) {
    return allProducts.filter(p => p.category === category);
}

// Get all categories
function getAllCategories() {
    return [...new Set(allProducts.map(p => p.category))];
}

// Search products
function searchProducts(searchTerm) {
    const term = searchTerm.toLowerCase();
    return allProducts.filter(product => 
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term)
    );
}

// Filter by price
function filterByPrice(minPrice, maxPrice) {
    return allProducts.filter(p => p.price >= minPrice && p.price <= maxPrice);
}

// Get featured products
function getFeaturedProducts(count = 4) {
    return allProducts.slice(0, count);
}

// Get products with highest rating
function getTopRatedProducts(count = 5) {
    return [...allProducts].sort((a, b) => b.rating - a.rating).slice(0, count);
}

// Get products on sale (where originalPrice > price)
function getOnSaleProducts() {
    return allProducts.filter(p => p.originalPrice > p.price);
}

// Calculate average rating
function getAverageRating() {
    const total = allProducts.reduce((sum, p) => sum + p.rating, 0);
    return (total / allProducts.length).toFixed(1);
}

// Get price range
function getPriceRange() {
    const prices = allProducts.map(p => p.price);
    return {
        min: Math.min(...prices),
        max: Math.max(...prices)
    };
}

console.log('Products.js loaded');
