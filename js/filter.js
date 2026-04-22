/* ===========================
   GROOMING PRO - FILTER FUNCTIONS
   Phase 3: Filtering & Search
   =========================== */

// Combine multiple filters
function applyMultipleFilters(products, filters) {
    let result = [...products];
    
    // Category filter
    if (filters.categories && filters.categories.length > 0) {
        result = result.filter(p => filters.categories.includes(p.category));
    }
    
    // Price filter
    if (filters.minPrice !== undefined && filters.maxPrice !== undefined) {
        result = result.filter(p => p.price >= filters.minPrice && p.price <= filters.maxPrice);
    }
    
    // Rating filter
    if (filters.minRating !== undefined) {
        result = result.filter(p => p.rating >= filters.minRating);
    }
    
    // Search filter
    if (filters.searchTerm) {
        const term = filters.searchTerm.toLowerCase();
        result = result.filter(p =>
            p.name.toLowerCase().includes(term) ||
            p.description.toLowerCase().includes(term)
        );
    }
    
    return result;
}

// Filter state management
const filterState = {
    categories: [],
    minPrice: 0,
    maxPrice: 500,
    minRating: 0,
    searchTerm: ''
};

// Update filter state
function updateFilterState(newState) {
    Object.assign(filterState, newState);
    console.log('Filter state updated:', filterState);
}

// Get current filter state
function getFilterState() {
    return { ...filterState };
}

// Reset all filters
function resetAllFilters() {
    filterState.categories = [];
    filterState.minPrice = 0;
    filterState.maxPrice = 500;
    filterState.minRating = 0;
    filterState.searchTerm = '';
    console.log('Filters reset');
}

console.log('Filter.js loaded');
