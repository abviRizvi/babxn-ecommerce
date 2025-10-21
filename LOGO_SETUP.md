# Logo Setup Instructions for BabaXn Store

## 📁 How to Add Your Logo Image

### Step 1: Prepare Your Logo
- **Recommended Format**: PNG with transparent background
- **Recommended Size**: 150-200px wide, 50-80px height
- **File Name**: `logo.png` (or you can use `logo.jpg`, `logo.svg`)

### Step 2: Place Logo in Public Folder
1. Navigate to your project folder: `d:\babaXn\babaXn-e-commerce\`
2. Open the `public` folder
3. Copy your logo image file into the `public` folder
4. Rename it to `logo.png` (or update the src path in Header.tsx)

### Step 3: File Structure Should Look Like:
```
d:\babaXn\babaXn-e-commerce\
├── public\
│   ├── logo.png          ← Your logo file here
│   └── ...
├── src\
└── ...
```

### Step 4: Alternative Logo Formats
If you want to use different formats, update the Header.tsx file:

**For SVG logo:**
```tsx
<img 
  src="/logo.svg" 
  alt="BabaXn Store Logo" 
  className="h-12 w-auto max-w-[150px] object-contain"
/>
```

**For JPG logo:**
```tsx
<img 
  src="/logo.jpg" 
  alt="BabaXn Store Logo" 
  className="h-12 w-auto max-w-[150px] object-contain"
/>
```

### Step 5: Logo Styling Options

**Current Settings:**
- Height: 48px (h-12)
- Width: Auto scaling
- Max Width: 150px
- Object Fit: Contain (maintains aspect ratio)

**To Make Logo Larger:**
Change `h-12` to `h-16` (64px) or `h-20` (80px)

**To Remove Text Logo:**
Remove or hide the "BabaXn Store" text span in Header.tsx

## 🎨 Logo Design Tips

### Recommended Logo Characteristics:
- **Clear Brand Name**: Should include "BabaXn" or "BabaXn Store"
- **E-commerce Theme**: Shopping bag, cart, or retail elements
- **Orange Accent**: Match your site's orange color scheme (#f97316)
- **Simple Design**: Works well at small sizes
- **High Contrast**: Readable on white background

### Logo Placement:
- ✅ **Header**: Currently implemented
- ✅ **Footer**: You can add it to Footer.tsx as well
- ✅ **Favicon**: Consider creating a 32x32px version for browser tab
- ✅ **Loading Screen**: Optional for branding

## 🔧 Technical Notes

- Logo loads from `/public/logo.png`
- Responsive design included
- Fallback text logo if image fails to load
- Next.js automatic image optimization
- Mobile-friendly sizing

## 🚀 After Adding Logo

1. Place your logo file in the `public` folder
2. Refresh your browser at http://localhost:3002
3. Your logo should appear in the header
4. Test on mobile devices for responsive behavior

If you encounter any issues or want to customize the logo further, let me know!