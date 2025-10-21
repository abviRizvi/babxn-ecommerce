import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  Shirt, 
  ShoppingBag, 
  Gem, 
  Footprints, 
  Shield, 
  ChefHat, 
  Bed, 
  Smartphone, 
  Leaf, 
  Sparkles,
  Grid3X3 
} from "lucide-react";
import { categories } from "@/lib/categories";

interface CategoryShowcaseItem {
  name: string;
  slug: string;
  image: string;
  productCount: number;
  description: string;
  featured?: boolean;
}

const showcaseCategories: CategoryShowcaseItem[] = [
  {
    name: "Dresses",
    slug: "dresses",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    productCount: 150,
    description: "Trendy dresses for every occasion",
    featured: true
  },
  {
    name: "Shoes", 
    slug: "shoes",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    productCount: 89,
    description: "Comfortable and stylish footwear"
  },
  {
    name: "Handbags",
    slug: "handbags", 
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    productCount: 76,
    description: "Premium bags and accessories"
  },
  {
    name: "Jewellery",
    slug: "jewellery",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", 
    productCount: 45,
    description: "Elegant jewelry for special moments",
    featured: true
  },
  {
    name: "Cosmetics",
    slug: "cosmetics",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    productCount: 128,
    description: "Beauty products for radiant skin"
  },
  {
    name: "Kitchen Accessories",
    slug: "kitchen-accessories",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
    productCount: 67,
    description: "Essential tools for modern kitchens"
  }
];

export default function CategoryShowcase() {
  // Function to get appropriate icon for each category
  const getCategoryIcon = (slug: string) => {
    const iconMap: Record<string, React.ComponentType<any>> = {
      'dresses': Shirt,
      'handbags': ShoppingBag,
      'jewellery': Gem,
      'shoes': Footprints,
      'undergarments': Shield,
      'kitchen-accessories': ChefHat,
      'bed-sheets': Bed,
      'mobile-accessories': Smartphone,
      'organic-products': Leaf,
      'cosmetics': Sparkles
    };
    return iconMap[slug] || Grid3X3;
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Shop By Category
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our diverse range of products carefully curated for your lifestyle needs
          </p>
        </div>

        {/* Featured Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {showcaseCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${
                category.featured 
                  ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' 
                  : ''
              }`}
            >
              <div className={`relative ${
                category.featured 
                  ? 'h-80 md:h-96' 
                  : 'h-64'
              }`}>
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className={`font-bold mb-2 ${
                      category.featured ? 'text-2xl md:text-3xl' : 'text-xl'
                    }`}>
                      {category.name}
                    </h3>
                    <p className="text-gray-200 mb-3 opacity-90">
                      {category.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-300">
                        {category.productCount} products
                      </span>
                      <div className="flex items-center space-x-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span>Shop Now</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Featured Badge */}
                {category.featured && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-yellow-400 text-black text-xs px-3 py-1 rounded-full font-medium">
                      Featured
                    </span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* All Categories List */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            All Categories
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="group flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 transition-colors duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  {React.createElement(getCategoryIcon(category.slug), {
                    className: "w-8 h-8 text-white"
                  })}
                </div>
                <span className="text-sm font-medium text-gray-700 text-center group-hover:text-orange-600 transition-colors duration-300">
                  {category.name}
                </span>
                {category.subCategories && (
                  <span className="text-xs text-gray-500 mt-1">
                    {category.subCategories.length} subcategories
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}