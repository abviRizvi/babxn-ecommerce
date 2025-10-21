"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ShoppingCart, User, Menu, X, ChevronDown } from "lucide-react";
import { categories } from "@/lib/categories";
import { cn } from "@/lib/utils";
import VerticalCategoryMenu, { CategoryMenuButton } from "@/components/ui/VerticalCategoryMenu";
import { useCart } from "@/contexts/CartContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isVerticalMenuOpen, setIsVerticalMenuOpen] = useState(false);
  const { getTotalItems, toggleCart } = useCart();

  return (
    <>
      {/* Vertical Category Menu */}
      <VerticalCategoryMenu 
        isOpen={isVerticalMenuOpen}
        onToggle={() => setIsVerticalMenuOpen(!isVerticalMenuOpen)}
      />

      <header className="bg-white shadow-md sticky top-0 z-40">
        {/* Top Bar */}
        <div className="bg-gray-900 text-white py-2 px-4 text-center text-sm">
          <p>Free shipping on orders over $50 | 24/7 Customer Support</p>
        </div>

        {/* Main Header */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center space-x-3">
                <div className="relative">
                  <img 
                    src="/babaXN-logo.png" 
                    alt="BabaXn Store Logo" 
                    className="h-28 w-auto max-w-[450px] object-contain"
                  />
                </div>
               
              </Link>
            </div>

            {/* Search Bar - Hidden on mobile */}
            <div className="hidden lg:flex flex-1 max-w-lg mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            {/* Search Icon - Mobile */}
            <button className="md:hidden">
              <Search className="h-6 w-6 text-gray-700" />
            </button>

            {/* User Account */}
            <Link href="/account" className="flex items-center space-x-1 text-gray-700 hover:text-orange-600">
              <User className="h-6 w-6" />
              <span className="hidden sm:block text-sm">Account</span>
            </Link>

            {/* Shopping Cart */}
            <button 
              onClick={toggleCart}
              className="flex items-center space-x-1 text-gray-700 hover:text-orange-600 relative"
            >
              <ShoppingCart className="h-6 w-6" />
              <span className="hidden sm:block text-sm">Cart</span>
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 text-gray-700" />
              ) : (
                <Menu className="h-6 w-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="lg:hidden mt-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className={cn(
        "bg-gray-50 border-t",
        isMenuOpen ? "block" : "hidden lg:block"
      )}>
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row lg:items-center">
            {/* All Categories Button - Far Left */}
            <div className="lg:mr-8">
              <CategoryMenuButton onClick={() => setIsVerticalMenuOpen(!isVerticalMenuOpen)} />
            </div>
            
            {/* Navigation Menu */}
            <ul className="flex flex-col lg:flex-row lg:justify-center lg:space-x-8 space-y-0 flex-1">
              <li>
                <Link
                  href="/"
                  className="flex items-center px-4 py-3 text-gray-700 hover:text-orange-600 hover:bg-white lg:hover:bg-gray-100 transition-colors font-medium"
                >
                  Home
                </Link>
              </li>
            <li className="relative group">
              <Link
                href="/shop"
                className="flex items-center justify-between lg:justify-center px-4 py-3 text-gray-700 hover:text-orange-600 hover:bg-white lg:hover:bg-gray-100 transition-colors font-medium"
              >
                <span>Shop</span>
                <ChevronDown className="h-4 w-4 ml-1" />
              </Link>

              {/* Mega Menu */}
              <div className="lg:absolute lg:top-full lg:left-1/2 lg:transform lg:-translate-x-1/2 lg:bg-white lg:shadow-xl lg:border lg:rounded-lg lg:w-screen lg:max-w-4xl lg:opacity-0 lg:invisible lg:translate-y-2 lg:transition-all lg:duration-300 lg:group-hover:opacity-100 lg:group-hover:visible lg:group-hover:translate-y-0 lg:z-50">
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Fashion Category */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
                        Fashion & Accessories
                      </h3>
                      <ul className="space-y-2">
                        <li>
                          <Link href="/category/dresses" className="block text-gray-600 hover:text-orange-600 py-1">
                            Dresses
                          </Link>
                          <ul className="ml-4 mt-1 space-y-1">
                            <li><Link href="/category/dresses/baby" className="block text-sm text-gray-500 hover:text-orange-600">Baby Dresses</Link></li>
                            <li><Link href="/category/dresses/women" className="block text-sm text-gray-500 hover:text-orange-600">Women Dresses</Link></li>
                            <li><Link href="/category/dresses/men" className="block text-sm text-gray-500 hover:text-orange-600">Men Dresses</Link></li>
                          </ul>
                        </li>
                        <li>
                          <Link href="/category/shoes" className="block text-gray-600 hover:text-orange-600 py-1">
                            Shoes
                          </Link>
                          <ul className="ml-4 mt-1 space-y-1">
                            <li><Link href="/category/shoes/baby" className="block text-sm text-gray-500 hover:text-orange-600">Baby Shoes</Link></li>
                            <li><Link href="/category/shoes/ladies" className="block text-sm text-gray-500 hover:text-orange-600">Ladies Shoes</Link></li>
                            <li><Link href="/category/shoes/gents" className="block text-sm text-gray-500 hover:text-orange-600">Gents Shoes</Link></li>
                          </ul>
                        </li>
                        <li>
                          <Link href="/category/handbags" className="block text-gray-600 hover:text-orange-600 py-1">
                            Handbags
                          </Link>
                        </li>
                        <li>
                          <Link href="/category/jewellery" className="block text-gray-600 hover:text-orange-600 py-1">
                            Jewellery
                          </Link>
                        </li>
                      </ul>
                    </div>

                    {/* Home & Personal Category */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
                        Home & Personal
                      </h3>
                      <ul className="space-y-2">
                        <li>
                          <Link href="/category/undergarments" className="block text-gray-600 hover:text-orange-600 py-1">
                            Undergarments
                          </Link>
                          <ul className="ml-4 mt-1 space-y-1">
                            <li><Link href="/category/undergarments/men" className="block text-sm text-gray-500 hover:text-orange-600">Men</Link></li>
                            <li><Link href="/category/undergarments/ladies" className="block text-sm text-gray-500 hover:text-orange-600">Ladies</Link></li>
                          </ul>
                        </li>
                        <li>
                          <Link href="/category/kitchen-accessories" className="block text-gray-600 hover:text-orange-600 py-1">
                            Kitchen Accessories
                          </Link>
                        </li>
                        <li>
                          <Link href="/category/bed-sheets" className="block text-gray-600 hover:text-orange-600 py-1">
                            Bed Sheets
                          </Link>
                        </li>
                        <li>
                          <Link href="/category/mobile-accessories" className="block text-gray-600 hover:text-orange-600 py-1">
                            Mobile Accessories
                          </Link>
                        </li>
                      </ul>
                    </div>

                    {/* Beauty & Health Category */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b border-gray-200 pb-2">
                        Beauty & Health
                      </h3>
                      <ul className="space-y-2">
                        <li>
                          <Link href="/category/cosmetics" className="block text-gray-600 hover:text-orange-600 py-1">
                            Cosmetics
                          </Link>
                        </li>
                        <li>
                          <Link href="/category/organic-products" className="block text-gray-600 hover:text-orange-600 py-1">
                            Organic Products
                          </Link>
                        </li>
                      </ul>

                      {/* Featured Products */}
                      <div className="mt-6 p-4 bg-orange-50 rounded-lg">
                        <h4 className="font-medium text-orange-800 mb-2">🔥 Featured</h4>
                        <p className="text-sm text-orange-700 mb-2">New Collection 2024</p>
                        <Link href="/deals" className="inline-block bg-orange-500 text-white px-3 py-1 rounded text-sm hover:bg-orange-600 transition-colors">
                          Shop Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li>
              <Link
                href="/about"
                className="flex items-center px-4 py-3 text-gray-700 hover:text-orange-600 hover:bg-white lg:hover:bg-gray-100 transition-colors font-medium"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="flex items-center px-4 py-3 text-gray-700 hover:text-orange-600 hover:bg-white lg:hover:bg-gray-100 transition-colors font-medium"
              >
                Contact Us
              </Link>
            </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
    </>
  );
}