'use client';

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Heart, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/contexts/CartContext";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isOnSale?: boolean;
}

const featuredProducts: Product[] = [
  {
    id: 1,
    name: "Elegant Summer Dress",
    price: 89.99,
    originalPrice: 120.00,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Dresses",
    rating: 4.5,
    reviews: 128,
    isNew: true,
    isOnSale: true
  },
  {
    id: 2,
    name: "Premium Leather Handbag",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Handbags",
    rating: 4.8,
    reviews: 89,
    isNew: false
  },
  {
    id: 3,
    name: "Diamond Stud Earrings",
    price: 299.99,
    originalPrice: 350.00,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Jewellery",
    rating: 4.9,
    reviews: 56,
    isOnSale: true
  },
  {
    id: 4,
    name: "Comfortable Running Shoes",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Shoes",
    rating: 4.7,
    reviews: 203,
    isNew: true
  },
  {
    id: 5,
    name: "Organic Face Cream",
    price: 45.99,
    originalPrice: 60.00,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Cosmetics",
    rating: 4.6,
    reviews: 145,
    isOnSale: true
  },
  {
    id: 6,
    name: "Kitchen Knife Set",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Kitchen Accessories",
    rating: 4.4,
    reviews: 97
  },
  {
    id: 7,
    name: "Luxury Bed Sheet Set",
    price: 149.99,
    originalPrice: 200.00,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Bed Sheets",
    rating: 4.8,
    reviews: 74,
    isOnSale: true
  },
  {
    id: 8,
    name: "Wireless Phone Charger",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    category: "Mobile Accessories",
    rating: 4.3,
    reviews: 312,
    isNew: true
  }
];

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Add to wishlist logic here
    console.log('Added to wishlist:', product.name);
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const cartItem = {
      id: product.id.toString(),
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      category: product.category,
      brand: 'Default Brand', // Add brand field if not available
      quantity: 1,
    };

    addToCart(cartItem);
    alert(`Added ${product.name} to cart!`);
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Quick view logic here
    console.log('Quick view:', product.name);
  };

  return (
    <div className="group relative bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      <Link href={`/product/${product.id}`} className="block">
        {/* Product Image */}
        <div className="relative aspect-3/4 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                New
              </span>
            )}
            {product.isOnSale && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                -{discountPercentage}%
              </span>
            )}
          </div>

          {/* Quick View */}
          <div className="absolute inset-x-0 bottom-0 bg-black/70 text-white p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button 
              onClick={handleQuickViewClick}
              className="w-full text-sm font-medium z-10"
            >
              Quick View
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="text-xs text-gray-500 mb-1">{product.category}</div>
          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "w-3 h-3",
                    i < Math.floor(product.rating)
                      ? "text-yellow-400 fill-current"
                      : "text-gray-300"
                  )}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">({product.reviews})</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </Link>
      
      {/* Action Buttons - Outside the Link to avoid nesting interactive elements */}
      <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
        <button 
          onClick={handleWishlistClick}
          className="bg-white p-2 rounded-full shadow-md hover:bg-orange-50 transition-colors"
        >
          <Heart className="w-4 h-4 text-gray-600 hover:text-orange-500" />
        </button>
        <button 
          onClick={handleAddToCartClick}
          className="bg-white p-2 rounded-full shadow-md hover:bg-orange-50 transition-colors"
        >
          <ShoppingCart className="w-4 h-4 text-gray-600 hover:text-orange-500" />
        </button>
      </div>
    </div>
  );
}

interface ProductGridProps {
  title: string;
  products?: Product[];
  className?: string;
}

export default function ProductGrid({ 
  title, 
  products = featuredProducts, 
  className 
}: ProductGridProps) {
  return (
    <section className={cn("py-12", className)}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our curated collection of high-quality products across all categories
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}