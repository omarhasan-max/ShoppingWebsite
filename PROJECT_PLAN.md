# Men's Grooming Products - Shopping Catalog Website
## Project Planning Document

---

## 1. PROJECT OVERVIEW

**Project Name:** Men's Grooming Products Catalog Website  
**Type:** Static HTML Website (Catalog Only)  
**Target Launch:** Phase 1 - MVP  
**Design Theme:** Dark & Premium/Luxury  

---

## 2. REQUIREMENTS SUMMARY

### 2.1 Target Audience
- **Primary:** Mix of all segments (Budget-conscious to Premium shoppers)
- **Age Range:** 18-50+ years
- **Geography:** Open (can expand)

### 2.2 Product Categories (7 Total)
1. Shaving Products (razors, shaving creams, aftershave)
2. Watches (luxury/affordable)
3. Perfume (colognes, body sprays)
4. Face Wash (cleansers, specialized)
5. Skincare (moisturizers, serums, treatments)
6. Hair Care (shampoos, conditioners, styling)
7. Grooming Tools (clippers, trimmers, kits)

### 2.3 Product Volume
- **Initial Launch:** 15-50 products (estimated ~20-30 for good variety)
- **Distribution:** 3-5 products per category

---

## 3. SCOPE DEFINITION

### 3.1 INCLUDED in Scope
✅ Static HTML/CSS/JavaScript website  
✅ Responsive Design (Mobile, Tablet, Desktop)  
✅ Product Catalog (Browse & View)  
✅ Product Detail Pages  
✅ Product Filtering by Category  
✅ Search Functionality (Basic)  
✅ Home/Landing Page  
✅ About Us Page  
✅ Contact Page  
✅ Premium/Dark Design Aesthetic  
✅ Product Images & Descriptions  
✅ Ratings/Reviews Display (Static)  

### 3.2 NOT in Scope (Phase 1)
❌ Shopping Cart  
❌ Checkout Process  
❌ Payment Integration  
❌ User Accounts/Authentication  
❌ Inventory Management  
❌ Order Tracking  
❌ Backend Database  
❌ Email Integration  
❌ Admin Dashboard  

---

## 4. PAGE STRUCTURE & SITE MAP

```
/
├── index.html (Home/Landing)
├── products.html (Catalog/Listing)
├── product-detail.html (Product Detail - Template)
├── about.html (About Us)
├── contact.html (Contact)
├── css/
│   ├── styles.css (Main Stylesheet)
│   ├── responsive.css (Mobile/Tablet)
│   └── dark-theme.css (Premium Dark Theme)
├── js/
│   ├── main.js (Core Functionality)
│   ├── products.js (Product Data & Filtering)
│   ├── search.js (Search Functionality)
│   └── ui.js (UI Interactions)
├── images/
│   ├── products/ (Product Images)
│   ├── hero/ (Hero Banner Images)
│   ├── icons/ (UI Icons)
│   └── logo/ (Logo & Branding)
└── data/
    └── products.json (Product Database - JSON)
```

---

## 5. WIREFRAME & LAYOUT DESIGN

### 5.1 HOME PAGE (index.html)
```
┌─────────────────────────────────────┐
│        HEADER / NAVIGATION          │
│  Logo | Home | Catalog | About Us |
│        Contact | Search Icon       │
├─────────────────────────────────────┤
│                                     │
│         HERO BANNER SECTION         │
│     (Premium image + CTA)           │
│   "Elevate Your Grooming"           │
│   [Explore Catalog] Button          │
│                                     │
├─────────────────────────────────────┤
│      FEATURED PRODUCTS (4-6)        │
│  ┌─────┐  ┌─────┐  ┌─────┐         │
│  │ Pro │  │ Pro │  │ Pro │         │
│  │duct │  │duct │  │duct │         │
│  └─────┘  └─────┘  └─────┘         │
├─────────────────────────────────────┤
│         CATEGORY SHOWCASE           │
│   [Shaving] [Watches] [Perfume]     │
│   [FaceWash] [Skincare]...          │
├─────────────────────────────────────┤
│         WHY CHOOSE US SECTION       │
│  Premium Quality | Fast Shipping |  │
│  Easy Returns | Best Prices         │
├─────────────────────────────────────┤
│         FOOTER                      │
│  Quick Links | Contact | Social     │
└─────────────────────────────────────┘
```

### 5.2 CATALOG PAGE (products.html)
```
┌─────────────────────────────────────┐
│        HEADER / NAVIGATION          │
├─────────────────────────────────────┤
│ SIDEBAR (Left)     │  MAIN CONTENT  │
│                    │                │
│ Filters:           │ [Search Bar]   │
│ ☐ Shaving          │                │
│ ☐ Watches          │ Showing 15-50  │
│ ☐ Perfume          │ products       │
│ ☐ Face Wash        │                │
│ ☐ Skincare         │ ┌────┐┌────┐  │
│ ☐ Hair Care        │ │Prod││Prod│  │
│ ☐ Grooming Tools   │ └────┘└────┘  │
│                    │ ┌────┐┌────┐  │
│ Price Range:       │ │Prod││Prod│  │
│ $[---●---] $500    │ └────┘└────┘  │
│                    │                │
│ [Reset Filters]    │ Pagination    │
│                    │                │
├─────────────────────────────────────┤
│         FOOTER                      │
└─────────────────────────────────────┘
```

### 5.3 PRODUCT DETAIL PAGE (product-detail.html)
```
┌─────────────────────────────────────┐
│        HEADER / NAVIGATION          │
├─────────────────────────────────────┤
│                                     │
│  [Image Gallery]    │  Product Info │
│  [Main Image]       │                │
│  [Thumb] [Thumb]    │  Product Name  │
│                     │  ★★★★★ (4.5)   │
│                     │  Price: $XX    │
│                     │                │
│                     │  Description   │
│                     │  • Feature 1   │
│                     │  • Feature 2   │
│                     │  • Feature 3   │
│                     │                │
│                     │  Category      │
│                     │  In Stock: Yes │
│                     │                │
│ ┌───────────────────────────────┐   │
│ │  RELATED PRODUCTS (3-4)       │   │
│ │  ┌──────┐ ┌──────┐ ┌──────┐  │   │
│ │  │Prod  │ │Prod  │ │Prod  │  │   │
│ │  └──────┘ └──────┘ └──────┘  │   │
│ └───────────────────────────────┘   │
│                                     │
├─────────────────────────────────────┤
│         FOOTER                      │
└─────────────────────────────────────┘
```

### 5.4 ABOUT US PAGE (about.html)
- Company Story
- Mission & Values
- Why We're Different
- Team Section (Optional)
- Trust Badges

### 5.5 CONTACT PAGE (contact.html)
- Contact Form (Static - no backend submission)
- Contact Information (Email, Phone, Address)
- Social Media Links
- Location Map (Google Maps Embed)

---

## 6. DESIGN SPECIFICATIONS

### 6.1 Color Palette (Dark & Premium)
- **Primary Dark:** #1a1a1a or #0f0f0f
- **Accent Gold:** #d4af37 or #c9a961
- **Accent Silver:** #e8e8e8 or #c0c0c0
- **Text Light:** #f5f5f5
- **Border:** #333333
- **Hover State:** #2a2a2a

### 6.2 Typography
- **Headings:** Modern sans-serif (Poppins, Montserrat, Inter)
- **Body:** Clean sans-serif (Segoe UI, Roboto, Open Sans)
- **Font Sizes:**
  - H1: 48px
  - H2: 36px
  - H3: 24px
  - Body: 16px

### 6.3 Visual Elements
- Minimalist design with ample whitespace
- Gold/Silver accents for premium feel
- Subtle shadows and depth
- High-quality product images
- Smooth transitions and hover effects

---

## 7. PRODUCT DATA STRUCTURE

Each product will have:
```json
{
  "id": "unique-id",
  "name": "Product Name",
  "category": "Shaving Products",
  "price": 49.99,
  "originalPrice": 69.99,
  "image": "products/product-image.jpg",
  "images": ["image1.jpg", "image2.jpg"],
  "description": "Detailed product description",
  "features": ["Feature 1", "Feature 2"],
  "rating": 4.5,
  "reviews": 128,
  "inStock": true,
  "sku": "SKU123"
}
```

---

## 8. TECHNICAL ARCHITECTURE

### 8.1 Technology Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **No Backend Required** (Static Site)
- **Data Storage:** JSON file (products.json)
- **Responsive Framework:** CSS Grid & Flexbox
- **Icons:** Font Awesome or SVG Icons

### 8.2 Browser Compatibility
- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### 8.3 Performance Targets
- Page Load: < 3 seconds
- Mobile Response: Optimized for 4G
- Image Optimization: Compressed & Optimized

---

## 9. PROJECT PHASES & MILESTONES

### Phase 1: Foundation (Week 1)
- [ ] Project structure setup
- [ ] Create base HTML templates
- [ ] Develop CSS framework (dark theme)
- [ ] Create sample product data (products.json)

### Phase 2: Frontend Development (Week 2)
- [ ] Build Home page
- [ ] Build Catalog page with filtering
- [ ] Build Product Detail page
- [ ] Implement search functionality

### Phase 3: Additional Pages & Polish (Week 3)
- [ ] Build About Us page
- [ ] Build Contact page
- [ ] Add animations and interactions
- [ ] Responsive design refinement

### Phase 4: Testing & Deployment (Week 4)
- [ ] Cross-browser testing
- [ ] Mobile responsiveness QA
- [ ] Performance optimization
- [ ] SEO optimization
- [ ] Deploy to hosting

---

## 10. SUCCESS CRITERIA

✅ All pages load successfully  
✅ Product filtering works smoothly  
✅ Search functionality operational  
✅ Fully responsive on mobile/tablet/desktop  
✅ Page load time < 3 seconds  
✅ Premium dark theme implemented  
✅ All product images optimized  
✅ Navigation intuitive and clear  

---

## 11. NEXT STEPS

1. **Finalize Product List** - Create exact product catalog (names, descriptions, prices)
2. **Gather Product Images** - Source or create product images
3. **Design System** - Create detailed design system/component library
4. **Development** - Start with Phase 1

---

**Document Created:** April 22, 2026  
**Status:** Planning Phase Complete - Ready for Development
