# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a frontend customization project for a Salla e-commerce store. The codebase consists of three main files that work together to create a custom storefront with enhanced sliders, product cards, and UI components.

## File Structure

- **index.html** - Main HTML document (large file, ~848KB)
- **test.css** - Custom styling (19KB) for all UI components
- **test.js** - JavaScript functionality (9KB) for dynamic features

## Key Architecture Components

### 1. Hero Slider System (test.js:2-170)
- Dynamically loads Swiper.js library from CDN
- Rebuilds the default Salla hero slider with custom HTML structure
- Implements coverflow effect with custom navigation
- Extracts slide data from existing DOM and reconstructs with new styling
- **Key function**: `rebuildHeroSlider()` - Transforms default slider into custom implementation

### 2. Product Card Customization
- Custom styling overrides for `custom-salla-product-card` elements
- Dynamic currency icon replacement (test.js:238-258)
- Replaces `.sicon-sar` icons with text "ريال" after page load
- Card design includes hover effects, image containers, and custom "Add to Cart" buttons

### 3. Section Reorganization (test.js:209-235)
- Combines banners section with "Best Offers" slider into single custom section
- Creates new wrapper `#custom-combined-section` and moves DOM elements
- Executes 1.5s after page load to ensure elements are available

### 4. External Dependencies
- **Swiper 8**: Loaded dynamically from `cdn.jsdelivr.net`
- **CSS**: `swiper-bundle.min.css`
- **JS**: `swiper-bundle.min.js`

## Development Notes

### Timing Considerations
- Hero slider initialization uses `setTimeout` delays to wait for DOM and library loading
- Product card modifications run 1000ms after window load
- Section reorganization runs 1500ms after window load
- These delays are critical for proper functionality on Salla platform

### Styling Approach
- Heavy use of `!important` flags to override Salla's default styles
- Responsive breakpoints: 480px, 768px, 1024px
- RTL (right-to-left) text alignment for Arabic content

### Key Selectors
- `.s-block--hero-slider` - Hero slider container
- `.s-block--categories` - Categories section
- `.s-block--logos-slider` - Brand logos section
- `#custom-combined-section` - Merged banners + products section
- `custom-salla-product-card` - Product card web component

## Common Modifications

### Modifying Hero Slider
1. Edit slide data in `test.js:74-93` (default slides)
2. Adjust Swiper config in `test.js:142-163`
3. Update styles in `test.css:1-153`

### Changing Product Card Appearance
1. Styles are in `test.css:397-521`
2. Dynamic text replacement in `test.js:238-258`

### Adjusting Responsive Behavior
1. Mobile styles: `test.css:637-730`
2. Tablet styles: `test.css:592-634`

## WhatsApp Integration

Fixed WhatsApp button created in `test.js:273-283`:
- Default number: `966536833010`
- Icon source: `https://roaaj.sa/svg-image-1.svg`
- Styled with pulse animation (test.css:732-782)
