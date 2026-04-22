# Men's Grooming Catalog - Phasewise TDD Implementation Plan

**Approach:** Test-Driven Development (TDD)  
**Philosophy:** Keep it Simple, Stupid (KISS)  
**Testing:** Manual Testing for each phase before proceeding  

---

## PHASE 0: SETUP & DATA (Pre-Development)

### Objectives
- ✅ Create project structure
- ✅ Create sample product data
- ✅ Set up basic development environment

### Tasks
- [ ] Initialize git repository (DONE)
- [ ] Create folder structure (DONE)
- [ ] Create products.json with 28 products (7 categories × 4 products)
- [ ] Create simple README.md
- [ ] Verify all folders and files in place

### Deliverables
- `data/products.json` - Product database
- Folder structure ready for development

### Tests
- [ ] JSON is valid (open in browser, should parse)
- [ ] All 28 products present
- [ ] Each product has: id, name, category, price, image, rating, description
- [ ] No duplicate IDs

---

## PHASE 1: FOUNDATION & HTML STRUCTURE

### Objectives
- ✅ Build clean HTML templates
- ✅ Create CSS foundation (dark theme)
- ✅ Zero JavaScript - just HTML/CSS
- ✅ Make it responsive

### Tasks

#### 1.1 Create Base HTML Template (base.html - reference)
- [ ] Header with navigation (no links working yet)
- [ ] Hero section with placeholder
- [ ] Footer with contact info
- [ ] All using semantic HTML5

#### 1.2 Create index.html (Home Page)
- [ ] Base template + Home-specific content
- [ ] Hero banner section
- [ ] Featured products section (static hardcoded for now)
- [ ] Category showcase (7 categories)
- [ ] Why choose us section
- [ ] Footer

#### 1.3 Create products.html (Catalog Page)
- [ ] Left sidebar (empty, for Phase 3)
- [ ] Main content area
- [ ] Product grid (hardcoded 4 products for now)
- [ ] Pagination placeholders

#### 1.4 Create product-detail.html (Template)
- [ ] Product image section
- [ ] Product info section
- [ ] Features & specs
- [ ] Related products section

#### 1.5 Create about.html
- [ ] Story section
- [ ] Mission section
- [ ] Why choose us section
- [ ] Trust badges

#### 1.6 Create contact.html
- [ ] Contact form (static)
- [ ] Contact info
- [ ] Maps embed placeholder
- [ ] Social media icons

#### 1.7 Create CSS files
- [ ] `css/styles.css` - Main stylesheet (all styles in one file, keep simple)
- [ ] Color variables at top
- [ ] Basic responsive grid system
- [ ] Card components
- [ ] Button styles
- [ ] Responsive media queries

### Test Cases (Manual)

**Test 1: Page Navigation**
- [ ] Open index.html in browser - loads without errors
- [ ] Open products.html - loads without errors
- [ ] Open product-detail.html - loads without errors
- [ ] Open about.html - loads without errors
- [ ] Open contact.html - loads without errors

**Test 2: Responsive Design**
- [ ] Desktop view (1024px+) - looks good
- [ ] Tablet view (768px) - sidebar responsive
- [ ] Mobile view (375px) - single column layout

**Test 3: Visual Elements**
- [ ] Dark theme applied (#1a1a1a background)
- [ ] Gold accents visible (#d4af37 buttons/text)
- [ ] Text is readable (light text on dark)
- [ ] Images have proper spacing
- [ ] Footer visible on all pages

**Test 4: HTML Structure**
- [ ] No console errors
- [ ] Proper semantic HTML (header, main, footer, section, article)
- [ ] All pages use consistent header/footer

### Deliverables
```
✅ index.html
✅ products.html
✅ product-detail.html
✅ about.html
✅ contact.html
✅ css/styles.css
✅ All tests passing
```

---

## PHASE 2: JAVASCRIPT & PRODUCT LOADING

### Objectives
- ✅ Load products from products.json
- ✅ Dynamically display products
- ✅ Simple product detail page
- ✅ Navigation between pages works

### Tasks

#### 2.1 Create js/main.js
- [ ] Load products.json data
- [ ] Simple utility functions (filter, search, etc.)
- [ ] Initialize page on load

#### 2.2 Create js/products.js
- [ ] Function to render product cards
- [ ] Function to get product by ID
- [ ] Function to get products by category
- [ ] Store products in memory

#### 2.3 Update products.html
- [ ] Load and display all 28 products dynamically
- [ ] Products fetched from products.json
- [ ] Display product count

#### 2.4 Update product-detail.html
- [ ] Get product ID from URL (query param)
- [ ] Load specific product data
- [ ] Display all product info
- [ ] Show related products from same category

#### 2.5 Update index.html
- [ ] Load featured products (first 4)
- [ ] Load categories dynamically
- [ ] Make category buttons link to products.html with filter

### Test Cases (Manual)

**Test 1: Data Loading**
- [ ] products.json loads successfully
- [ ] Open browser console - no JSON errors
- [ ] All 28 products render on products.html

**Test 2: Product Display**
- [ ] Each product card shows: name, price, rating, image
- [ ] Images load correctly (use placeholder URLs for now)
- [ ] Products grouped by category visually

**Test 3: Product Detail Page**
- [ ] Click on a product → goes to product-detail.html
- [ ] URL includes product ID (e.g., ?id=shaving-001)
- [ ] Product details display correctly
- [ ] Related products show (3-4 from same category)

**Test 4: Home Page**
- [ ] Featured products load (4 products)
- [ ] Categories display correctly (7 categories)
- [ ] Clicking category scrolls to products.html (or links)

**Test 5: Console Errors**
- [ ] No JavaScript errors in console
- [ ] All console.logs for debugging work
- [ ] No 404 errors for missing files

### Deliverables
```
✅ js/main.js
✅ js/products.js
✅ Updated index.html (dynamic content)
✅ Updated products.html (dynamic grid)
✅ Updated product-detail.html (dynamic single product)
✅ All tests passing
```

---

## PHASE 3: FILTERING & SEARCH FUNCTIONALITY

### Objectives
- ✅ Category filtering works
- ✅ Price range filtering works
- ✅ Search functionality works
- ✅ Filters update product display in real-time

### Tasks

#### 3.1 Create js/filter.js
- [ ] Filter products by category
- [ ] Filter products by price range
- [ ] Combine multiple filters
- [ ] Simple, readable code

#### 3.2 Update products.html UI
- [ ] Add category checkboxes in sidebar
- [ ] Add price range slider
- [ ] Add reset filters button
- [ ] Display "Showing X of XX" count

#### 3.3 Create js/search.js
- [ ] Search products by name/description
- [ ] Case-insensitive search
- [ ] Real-time search as user types

#### 3.4 Update products.html for Search
- [ ] Add search input in header/top of page
- [ ] Connect search input to search.js
- [ ] Show search results

### Test Cases (Manual)

**Test 1: Category Filter**
- [ ] Check "Shaving" checkbox → shows only shaving products (4)
- [ ] Check "Watches" checkbox → shows only watches (4)
- [ ] Check "Shaving" + "Perfume" → shows 8 products
- [ ] Uncheck all → shows all 28 products

**Test 2: Price Filter**
- [ ] Drag price slider to $0-$30 → shows only products < $30
- [ ] Drag to $100+ → shows premium products
- [ ] Works with category filter combined

**Test 3: Search**
- [ ] Type "razor" → shows razor products
- [ ] Type "premium" → shows products with "premium" in name/description
- [ ] Clear search → shows all products
- [ ] Search is case-insensitive

**Test 4: Reset Filters**
- [ ] Apply multiple filters
- [ ] Click "Reset Filters" → all products shown again

**Test 5: Results Count**
- [ ] Says "Showing X of 28 products"
- [ ] Updates when filters applied/removed

**Test 6: No Results**
- [ ] Search for "xyz" (doesn't exist) → "No products found"
- [ ] Filter shows 0 products → friendly message

### Deliverables
```
✅ js/filter.js
✅ js/search.js
✅ Updated products.html (sidebar + filters)
✅ Filter state management in memory
✅ All tests passing
```

---

## PHASE 4: POLISH & INTERACTIONS

### Objectives
- ✅ Add smooth animations/transitions
- ✅ Improve user experience
- ✅ Fix any responsive issues
- ✅ Optimize performance

### Tasks

#### 4.1 Add Animations (css/animations.css or in styles.css)
- [ ] Fade in product cards on page load
- [ ] Hover effects on cards (scale, shadow)
- [ ] Smooth transitions on filters
- [ ] Button hover animations

#### 4.2 Create js/ui.js
- [ ] Smooth scroll navigation
- [ ] Active nav link highlighting
- [ ] Mobile menu toggle (if needed)
- [ ] Simple animations

#### 4.3 Polish Details
- [ ] Ensure footer sticks to bottom on short pages
- [ ] Improve form styling (contact form)
- [ ] Add loading state for images
- [ ] Pagination logic (if needed)

#### 4.4 Performance Optimization
- [ ] Minify CSS and JS (optional for simple site)
- [ ] Optimize image paths
- [ ] Check for unused CSS

### Test Cases (Manual)

**Test 1: Animations**
- [ ] Products fade in smoothly on load
- [ ] Hover product card → scales slightly, shadow appears
- [ ] Click filter → products update smoothly

**Test 2: Mobile Experience**
- [ ] Navigate on mobile (375px) - responsive and smooth
- [ ] Touch interactions work well
- [ ] No horizontal scroll

**Test 3: Performance**
- [ ] Page load < 3 seconds
- [ ] Smooth scrolling
- [ ] No lag when filtering (instant update)

**Test 4: Accessibility**
- [ ] Links are keyboard navigable (Tab)
- [ ] Buttons have visible focus states
- [ ] Form inputs are usable

### Deliverables
```
✅ Enhanced css/styles.css with animations
✅ js/ui.js for interactions
✅ Updated all HTML files with smooth UX
✅ All tests passing
✅ Responsive and performant
```

---

## PHASE 5: FINAL TESTING & DEPLOYMENT

### Objectives
- ✅ Cross-browser testing
- ✅ Mobile responsiveness QA
- ✅ SEO optimization
- ✅ Ready for deployment

### Tasks

#### 5.1 Cross-Browser Testing
- [ ] Chrome (Latest)
- [ ] Firefox (Latest)
- [ ] Safari (Latest)
- [ ] Edge (Latest)
- [ ] Mobile Chrome
- [ ] Mobile Safari

#### 5.2 Responsive Testing
- [ ] 375px (Mobile)
- [ ] 768px (Tablet)
- [ ] 1024px (Desktop)
- [ ] 1440px (Large Desktop)

#### 5.3 SEO & Meta
- [ ] Add meta descriptions to all pages
- [ ] Add keywords
- [ ] Create sitemap.xml
- [ ] Add robots.txt

#### 5.4 Final QA Checklist
- [ ] All pages load correctly
- [ ] No broken links
- [ ] No console errors
- [ ] All features work (filter, search, product detail)
- [ ] Responsive on all devices
- [ ] Fast load times
- [ ] Looks good visually

### Test Cases (Comprehensive)

**Test 1: All Browsers**
- [ ] Site looks identical across browsers
- [ ] All features work in all browsers

**Test 2: Mobile Responsiveness**
- [ ] Readable text (no zooming needed)
- [ ] Touch-friendly buttons
- [ ] No horizontal scroll
- [ ] Images scale properly

**Test 3: Feature Coverage**
- [ ] Home page → All sections render
- [ ] Products page → Filtering works
- [ ] Search → Returns results
- [ ] Product detail → Shows all info
- [ ] About → Readable content
- [ ] Contact → Form present

### Deliverables
```
✅ QA checklist completed
✅ All browsers tested
✅ All devices tested
✅ SEO optimized
✅ Ready for production
```

---

## SIMPLE CODE PRINCIPLES

### Keep It Simple
- ✅ Vanilla JavaScript (no frameworks)
- ✅ No build tools required
- ✅ All CSS in one file (or max 2-3)
- ✅ Minimal dependencies
- ✅ Readable variable names
- ✅ Comments where needed

### Code Structure
```
js/
├── main.js (initialization & page setup)
├── products.js (product data & fetching)
├── filter.js (filtering logic)
├── search.js (search logic)
└── ui.js (UI interactions)

css/
└── styles.css (all styles in one file)

html/
├── index.html
├── products.html
├── product-detail.html
├── about.html
└── contact.html
```

### No Complexity
- ❌ No webpack/bundlers
- ❌ No npm dependencies (max 1-2 if really needed)
- ❌ No TypeScript
- ❌ No frameworks (React, Vue, etc.)
- ❌ No backend required
- ❌ No database

---

## TESTING PHILOSOPHY

### Manual Testing
- Open in browser
- Click around
- Check console for errors
- Test on mobile/tablet

### Automated Testing (Optional)
- Simple console tests if desired
- Verify JSON is valid
- Check for 404 errors

### No Complexity
- Keep tests simple
- No Jest, Mocha, or complex testing frameworks
- Just check "does it work?"

---

## TIMELINE ESTIMATE

| Phase | Duration | Status |
|-------|----------|--------|
| Phase 0 | 1 day | ✅ DONE |
| Phase 1 | 2-3 days | ⏳ Next |
| Phase 2 | 2-3 days | Coming |
| Phase 3 | 2-3 days | Coming |
| Phase 4 | 1-2 days | Coming |
| Phase 5 | 1-2 days | Coming |
| **Total** | **~2 weeks** | - |

---

## BRANCHING STRATEGY (Git)

```
main (production-ready)
├── phase-0-setup (✅ DONE)
├── phase-1-foundation (Current)
├── phase-2-javascript
├── phase-3-filtering
├── phase-4-polish
└── phase-5-deployment
```

After each phase passes all tests → merge to main

---

## IN-CONTEXT TODO LIST

Each phase will have its own detailed todo list managed in memory.

**Current Phase:** Phase 1 - Foundation & HTML Structure

Start here: [See Phase 1 Tasks](#phase-1-foundation--html-structure)

---

**Plan Created:** April 22, 2026  
**Status:** Ready to Start Phase 1
