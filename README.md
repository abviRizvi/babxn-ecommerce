# BabaXn Store - E-Commerce Website

A modern, responsive e-commerce website built with Next.js 15, TypeScript, and Tailwind CSS. Features a comprehensive product catalog across multiple categories including fashion, accessories, home & kitchen, beauty, and lifestyle products.

## ✨ Features

- **Modern Design**: Clean, professional layout with responsive design
- **Product Categories**: 10 main categories with subcategories
  - Dresses (Baby, Women, Men)
  - Handbags
  - Jewellery
  - Shoes (Baby, Ladies, Gents)
  - Undergarments (Men, Ladies)
  - Kitchen Accessories
  - Bed Sheets
  - Mobile Accessories
  - Organic Products
  - Cosmetics

- **Interactive Components**:
  - Hero slider with auto-play
  - Product grid with hover effects
  - Dropdown navigation menus
  - Search functionality
  - Shopping cart
  - Newsletter signup

- **Professional Layout**:
  - Sticky header with navigation
  - Category showcase
  - Featured products section
  - Footer with company info and links

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd babaxn-e-commerce
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

```
src/
├── app/                    # Next.js 15 App Router pages
│   ├── about/             # About page
│   ├── category/[slug]/   # Dynamic category pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout with header/footer
│   └── page.tsx           # Homepage
├── components/
│   ├── layout/            # Layout components
│   │   ├── Header.tsx     # Main navigation header
│   │   └── Footer.tsx     # Site footer
│   └── ui/                # UI components
│       ├── CategoryShowcase.tsx  # Category display
│       ├── HeroSlider.tsx        # Homepage hero slider
│       └── ProductGrid.tsx       # Product listing grid
└── lib/
    ├── categories.ts      # Category data and types
    └── utils.ts          # Utility functions
```

## 🛠️ Built With

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Font**: Geist Sans & Geist Mono
- **Build Tool**: Turbopack (development)

## 📦 Dependencies

### Core Dependencies
- Next.js 15.5.6
- React 19
- TypeScript
- Tailwind CSS

### UI & Styling
- `lucide-react` - Modern icon library
- `tailwind-merge` - Utility for merging Tailwind classes
- `clsx` - Utility for constructing className strings

## 🎨 Customization

### Adding New Categories
Edit `src/lib/categories.ts` to add new product categories:

```typescript
export const categories: Category[] = [
  {
    name: "New Category",
    slug: "new-category",
    subCategories: [
      { name: "Subcategory 1", slug: "sub-1" },
      { name: "Subcategory 2", slug: "sub-2" }
    ]
  }
];
```

### Styling
The project uses Tailwind CSS. Global styles are in `src/app/globals.css`.

### Components
All reusable components are in `src/components/` with clear separation between layout and UI components.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy on Vercel
The easiest way to deploy is using [Vercel](https://vercel.com/new):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Deploy with zero configuration

### Other Deployment Options
- [Netlify](https://www.netlify.com/)
- [AWS Amplify](https://aws.amazon.com/amplify/)
- [Digital Ocean App Platform](https://www.digitalocean.com/products/app-platform/)

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📧 Support

For support, email support@babaxnstore.com or create an issue in the repository.
