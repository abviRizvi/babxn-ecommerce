"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Menu, 
  X, 
  ChevronRight, 
  Grid3X3, 
  Shirt, 
  ShoppingBag, 
  Gem, 
  Footprints, 
  Shield, 
  ChefHat, 
  Bed, 
  Smartphone, 
  Leaf, 
  Sparkles 
} from "lucide-react";
import { categories } from "@/lib/categories";
import { cn } from "@/lib/utils";

interface VerticalMenuProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function VerticalCategoryMenu({ isOpen, onToggle }: VerticalMenuProps) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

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
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onToggle}
        />
      )}

      {/* Vertical Menu */}
      <div className={cn(
        "fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {/* Menu Header */}
        <div className="flex items-center justify-between p-4 bg-orange-500 text-white">
          <div className="flex items-center space-x-2">
            <Grid3X3 className="h-5 w-5" />
            <h2 className="text-lg font-semibold">All Categories</h2>
          </div>
          <button onClick={onToggle} className="p-2 hover:bg-orange-600 rounded-lg transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Menu Content */}
        <div className="h-full overflow-y-auto pb-20">
          {/* Fashion & Style Section */}
          <div className="py-2">
            <div className="px-4 py-2 bg-gray-100">
              <h3 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Fashion & Style
              </h3>
            </div>
            {categories.filter(cat => ['dresses', 'shoes', 'handbags', 'jewellery', 'undergarments'].includes(cat.slug)).map((category) => (
              <div
                key={category.slug}
                className="relative"
                onMouseEnter={() => setHoveredCategory(category.slug)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <Link
                  href={`/category/${category.slug}`}
                  className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 border-b border-gray-100 transition-colors"
                  onClick={onToggle}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                      {React.createElement(getCategoryIcon(category.slug), {
                        className: "w-4 h-4 text-white"
                      })}
                    </div>
                    <span className="font-medium">{category.name}</span>
                  </div>
                  {category.subCategories && (
                    <ChevronRight className="h-4 w-4 text-gray-400" />
                  )}
                </Link>

                {/* Submenu - Opens Downward */}
                {category.subCategories && hoveredCategory === category.slug && (
                  <div className="bg-orange-50 border-l-4 border-orange-400 ml-4 mt-2 mb-2 rounded-r-lg shadow-inner">
                    <div className="p-3 border-b border-orange-200">
                      <h3 className="font-semibold text-orange-800 text-sm">{category.name} Collection</h3>
                      <p className="text-xs text-orange-600 mt-1">Choose your style</p>
                    </div>
                    <div className="py-2">
                      <Link
                        href={`/category/${category.slug}`}
                        className="block px-4 py-2 text-sm text-orange-600 hover:bg-orange-100 font-medium"
                        onClick={onToggle}
                      >
                        🛍️ View All {category.name}
                      </Link>
                      <div className="border-t border-orange-200 my-1 mx-3"></div>
                      {category.subCategories.map((subCategory) => (
                        <Link
                          key={subCategory.slug}
                          href={`/category/${category.slug}/${subCategory.slug}`}
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-orange-100 hover:text-orange-700 transition-colors"
                          onClick={onToggle}
                        >
                          <span className="mr-2 text-orange-500">•</span>
                          {subCategory.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Home & Living Section */}
          <div className="py-2">
            <div className="px-4 py-2 bg-gray-100">
              <h3 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Home & Living
              </h3>
            </div>
            {categories.filter(cat => ['kitchen-accessories', 'bed-sheets', 'mobile-accessories'].includes(cat.slug)).map((category) => (
              <div key={category.slug}>
                <Link
                  href={`/category/${category.slug}`}
                  className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600 border-b border-gray-100 transition-colors"
                  onClick={onToggle}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center">
                      {React.createElement(getCategoryIcon(category.slug), {
                        className: "w-4 h-4 text-white"
                      })}
                    </div>
                    <span className="font-medium">{category.name}</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Health & Beauty Section */}
          <div className="py-2">
            <div className="px-4 py-2 bg-gray-100">
              <h3 className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Health & Beauty
              </h3>
            </div>
            {categories.filter(cat => ['cosmetics', 'organic-products'].includes(cat.slug)).map((category) => (
              <div key={category.slug}>
                <Link
                  href={`/category/${category.slug}`}
                  className="flex items-center justify-between px-4 py-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 border-b border-gray-100 transition-colors"
                  onClick={onToggle}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                      {React.createElement(getCategoryIcon(category.slug), {
                        className: "w-4 h-4 text-white"
                      })}
                    </div>
                    <span className="font-medium">{category.name}</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {/* Quick Links Section */}
          <div className="mt-4 px-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Quick Links
            </h3>
            <div className="space-y-1">
              <Link
                href="/deals"
                className="block py-2 text-red-600 hover:text-red-700 font-medium"
                onClick={onToggle}
              >
                🔥 Today's Deals
              </Link>
              <Link
                href="/new-arrivals"
                className="block py-2 text-green-600 hover:text-green-700 font-medium"
                onClick={onToggle}
              >
                ✨ New Arrivals
              </Link>
              <Link
                href="/bestsellers"
                className="block py-2 text-purple-600 hover:text-purple-700 font-medium"
                onClick={onToggle}
              >
                🏆 Best Sellers
              </Link>
            </div>
          </div>

          {/* Customer Service */}
          <div className="mt-6 px-4 pb-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Customer Service
            </h3>
            <div className="space-y-1">
              <Link
                href="/contact"
                className="block py-1 text-sm text-gray-600 hover:text-blue-600"
                onClick={onToggle}
              >
                Contact Us
              </Link>
              <Link
                href="/shipping"
                className="block py-1 text-sm text-gray-600 hover:text-blue-600"
                onClick={onToggle}
              >
                Shipping Info
              </Link>
              <Link
                href="/returns"
                className="block py-1 text-sm text-gray-600 hover:text-blue-600"
                onClick={onToggle}
              >
                Returns & Exchanges
              </Link>
              <Link
                href="/size-guide"
                className="block py-1 text-sm text-gray-600 hover:text-blue-600"
                onClick={onToggle}
              >
                Size Guide
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Category Menu Toggle Button Component
export function CategoryMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center space-x-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors shadow-md"
    >
      <Menu className="h-5 w-5" />
      <span className="font-medium hidden sm:block">All Categories</span>
      <span className="font-medium sm:hidden">Menu</span>
    </button>
  );
}