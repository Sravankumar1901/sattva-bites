# Sattva Bites - Premium Healthy Laddus Website

## 🌟 Features Implemented

### ✅ Logo & Branding
- Custom SVG logo with animated elements
- Logo appears in navbar and footer
- Consistent brand colors throughout

### ✅ Visual Seed Illustrations
- Custom SVG illustrations for each ingredient:
  - Flax Seeds
  - Pumpkin Seeds
  - Groundnuts
  - Sesame Seeds
  - Sunflower Seeds
  - Coconut
  - Jaggery

### ✅ Website Sections
1. **Navigation Bar** - Fixed header with smooth scroll links
2. **Hero Section** - Eye-catching landing with WhatsApp CTA
3. **Ingredients** - Interactive cards with custom seed illustrations
4. **Products** - 4 laddu variants with pricing
5. **Benefits** - Health benefits showcase
6. **Testimonials** - Customer reviews carousel
7. **Footer** - Complete contact info with logo

### ✅ Animations
- Slide-in animations for hero content
- Floating effect on hero image
- Hover effects on all interactive elements
- Smooth transitions throughout

### ✅ WhatsApp Integration
- Multiple CTAs throughout the site
- Floating WhatsApp button
- Direct order links for each product

## 🚀 How to Run

1. **Development Server** (Already running on http://localhost:5173/)
   ```bash
   npm run dev
   ```

2. **Build for Production**
   ```bash
   npm run build
   ```

3. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 📱 Important: Update WhatsApp Number

Replace the placeholder number in these files:
- `src/components/Hero.jsx` (line 6)
- `src/components/Navbar.jsx`
- `src/components/Products.jsx`
- `src/components/Footer.jsx`
- `src/components/Benefits.jsx`
- `src/components/Ingredients.jsx`

Change from: `+919999999999`
To: Your actual WhatsApp business number

## 🖼️ Adding Real Images

### For Products:
1. Add your laddu images to `public/images/`
2. Update the product cards in `src/components/Products.jsx`
3. Replace `<div className="image-placeholder-product">` with:
   ```jsx
   <img src="/images/your-laddu.jpg" alt="Product Name" />
   ```

### For Ingredients:
You can either:
- Use the custom SVG illustrations (already implemented)
- OR replace with real photos by updating `src/components/Ingredients.jsx`

## 🎨 Customization

### Colors
Main colors are defined in:
- `src/App.css` - Global styles
- Component-specific CSS files

Current color scheme:
- Primary: `#f39c12` (Golden orange)
- Secondary: `#e67e22` (Darker orange)
- Text: `#2c1810` (Dark brown)
- WhatsApp: `#25D366` (WhatsApp green)

### Content
Update text content directly in component files:
- Product names, prices, descriptions
- Testimonials
- Business hours and location

## 📦 Deployment

### Option 1: Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

### Option 2: Vercel
1. Connect your GitHub repo
2. Vercel will auto-deploy on push

### Option 3: Static Hosting
1. Build: `npm run build`
2. Upload `dist` folder to any static host

## 🔧 Technical Stack
- React 18
- Vite 7
- Custom CSS with animations
- SVG illustrations
- Mobile-responsive design

## 📞 Support
For any issues or customization needs, feel free to modify the components directly. The code is well-structured and easy to understand.

---
Made with ❤️ for Sattva Bites - Wholesome Energy in Every Bite!