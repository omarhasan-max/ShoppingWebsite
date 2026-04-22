# Website Wireframes & Visual Layout

## COLOR PALETTE
```
Dark Premium Theme

Primary Dark Background:  #1a1a1a (Almost Black)
Secondary Dark:          #0f0f0f (Darker accents)
Light Gray Background:   #2a2a2a (Card backgrounds)
Gold Accent:             #d4af37 (Premium feel - buttons, hover)
Silver Accent:           #e8e8e8 (Secondary highlights)
Text Primary:            #f5f5f5 (Off-white)
Text Secondary:          #b0b0b0 (Gray)
Border Color:            #333333 (Subtle dividers)
```

---

## LAYOUT DETAILS

### HEADER (All Pages)
```
Height: 80px (fixed/sticky)
Background: #1a1a1a with subtle shadow

Layout:
[Logo/Brand] [Nav Links] [Search Icon]

Nav Links: Home | Products | About Us | Contact
Search: Icon that opens search overlay
```

### HOME PAGE SECTIONS

#### 1. HERO BANNER
```
Height: 600px
Background: Dark image or gradient
Content (Centered):
  - Headline: "Elevate Your Grooming" (48px, bold)
  - Subheading: "Premium men's grooming products & accessories" (20px)
  - CTA Button: "Explore Catalog" (Gold #d4af37)
```

#### 2. FEATURED PRODUCTS
```
Section Title: "Featured Products" (36px)
Grid: 4 columns (responsive to 2 on tablet, 1 on mobile)
Card Height: 300px per product

Product Card:
  [Image - 250x250]
  Product Name (20px)
  ★★★★☆ Rating (16px)
  Price: $XX (Gold text, 24px, bold)
  Category label (12px, silver)
```

#### 3. CATEGORY SHOWCASE
```
Title: "Shop by Category"
Grid: 7 equal columns (7 categories)
Each Category Button:
  Background: Dark with gold border on hover
  Icon or Image
  Category Name
  "Explore" Link
```

#### 4. WHY CHOOSE US
```
Layout: 4 columns (responsive)
Cards with Icons:
  ✓ Premium Quality
  ✓ Fast Shipping
  ✓ Easy Returns
  ✓ Best Prices
  
Each with description (14px)
```

---

### PRODUCTS CATALOG PAGE

#### LEFT SIDEBAR (300px width)
```
Filters:
- Category Filter (Checkboxes for 7 categories)
- Price Range (Slider $0-$500)
- Rating Filter (Stars)
- [Reset Filters Button] (Gold)
```

#### MAIN CONTENT AREA
```
Top: 
  - Sort Dropdown (Default: "Popular")
  - Results Count: "Showing X of XX products"

Grid: 
  - 4 columns on desktop
  - 2 columns on tablet  
  - 1 column on mobile
  
Each Card: 300px height
  [Image - 250x250]
  Name
  Price
  Category
  Rating + Review Count
  Hover: "View Details" overlay
```

#### PAGINATION
```
Bottom: 
  [Previous] [1] [2] [3] ... [10] [Next]
  Links in Gold, active page highlighted
```

---

### PRODUCT DETAIL PAGE

#### LAYOUT (2 COLUMNS)

**LEFT COLUMN (50% - Image Gallery)**
```
Main Image: 400x400 (with zoom on hover)
Below: 4 thumbnail images (100x100 each)

Thumbnails scrollable horizontally on mobile
```

**RIGHT COLUMN (50% - Product Info)**
```
Product Name (36px, bold)
Category (12px, gray)
Rating: ★★★★★ (4.5) with review count link
Price Section:
  Current Price: $XX (28px, Gold, bold)
  Original Price: $YY (16px, strikethrough, gray)
  Discount Badge: -20% (Red background)

Description (16px, gray text)

Features List:
  • Feature 1
  • Feature 2
  • Feature 3
  
Specs Table:
  SKU: XXXXX
  Category: XXX
  Stock: In Stock (Green)
  
Social Share Buttons (top right)
```

#### RELATED PRODUCTS SECTION (Below)
```
Title: "You Might Also Like"
Horizontal scroll or 4-column grid
Same card format as catalog
```

---

### ABOUT US PAGE

```
Hero Section (similar to home)
  Headline: "About Us"
  Image/Background

Content Sections:
1. Our Story (Text + Image)
2. Our Mission (Icon + Text)
3. Why Choose Us (3-4 feature cards)
4. Trust Badges (Certificates/Logos)
5. Social Proof (Testimonials or Stats)
```

---

### CONTACT PAGE

```
2-Column Layout:

LEFT: Contact Form
  - Name (Input)
  - Email (Input)
  - Subject (Dropdown)
  - Message (Textarea)
  - [Send Message] Button (Gold)
  
RIGHT: Contact Info
  - Email: contact@example.com
  - Phone: +1-XXX-XXX-XXXX
  - Address: Full Address
  - Hours: Mon-Fri 9AM-6PM
  
Below: Google Maps Embed
  (Showing business location)

Footer: Social Media Icons
```

---

## RESPONSIVE BREAKPOINTS

```
Desktop:   1024px+ (Full layout)
Tablet:    768px - 1023px (2-column sidebar)
Mobile:    < 768px (Single column, sidebar becomes dropdown)
```

---

## TYPOGRAPHY HIERARCHY

```
H1 (Headings): 48px, Bold, #f5f5f5
H2 (Section Titles): 36px, Bold, #f5f5f5
H3 (Subsections): 24px, Semi-bold, #f5f5f5
Body Text: 16px, Regular, #b0b0b0
Small Text: 14px, Regular, #808080
Labels: 12px, Semi-bold, #d4af37
```

---

## BUTTON STYLES

```
PRIMARY (Gold):
  Background: #d4af37
  Text: #1a1a1a (Dark)
  Hover: Darken background, add shadow
  Padding: 12px 32px
  Border-radius: 4px

SECONDARY (Outline):
  Background: Transparent
  Border: 2px solid #d4af37
  Text: #d4af37
  Hover: Background #d4af37, Text #1a1a1a
  Padding: 12px 32px

HOVER EFFECT:
  Transform: translateY(-2px)
  Box-shadow: 0 8px 16px rgba(212, 175, 55, 0.3)
  Transition: 0.3s ease
```

---

## SPACING SCALE

```
xs: 8px
sm: 16px
md: 24px
lg: 32px
xl: 48px
xxl: 64px

Section Padding: lg (32px) horizontal, xl (48px) vertical
Card Padding: md (24px)
Gap between items: sm (16px) to md (24px)
```

---

## ANIMATION & TRANSITIONS

```
Standard Transition: 0.3s ease-in-out
Hover Effects: 0.2s ease-out
Fade In: 0.4s ease-out on page load
Smooth Scroll: Enabled globally

Hover States:
- Images: Slight zoom (1.05) + brightness shift
- Buttons: Transform + shadow
- Cards: Shadow increase + slight lift
```
