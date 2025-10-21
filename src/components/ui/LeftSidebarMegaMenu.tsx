'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { categories } from '@/lib/categories';

export default function LeftSidebarMegaMenu() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleCategory = (categorySlug: string) => {
    setExpandedCategory(expandedCategory === categorySlug ? null : categorySlug);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-20 left-4 z-50 bg-orange-500 text-white p-2 rounded-lg shadow-lg"
      >
        {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 h-full w-80 bg-white shadow-xl z-40 transform transition-transform duration-300 ease-in-out
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:z-auto
          overflow-y-auto
        `}
        style={{ marginTop: '80px' }} // Account for header height
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4">
          <h2 className="text-xl font-bold flex items-center">
            <Menu className="mr-2 h-6 w-6" />
            All Categories
          </h2>
          <p className="text-orange-100 text-sm mt-1">Browse by category</p>
        </div>

        {/* Categories */}
        <div className="py-2">
          {/* Fashion & Style Section */}
          <div className="border-b border-gray-200">
            <div className="px-4 py-3 bg-gray-50">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                👗 Fashion & Style
              </h3>
            </div>
            {categories
              .filter((cat) =>
                ['dresses', 'shoes', 'handbags', 'jewellery', 'undergarments'].includes(cat.slug)
              )
              .map((category) => (
                <div key={category.slug} className="border-b border-gray-100 last:border-b-0">
                  <div
                    className="flex items-center justify-between px-4 py-3 hover:bg-orange-50 cursor-pointer transition-colors"
                    onClick={() => category.subCategories && toggleCategory(category.slug)}
                  >
                    <Link
                      href={`/category/${category.slug}`}
                      className="flex items-center space-x-3 flex-1"
                      onClick={() => setIsMobileOpen(false)}
                    >
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">
                          {category.name.charAt(0)}
                        </span>
                      </div>
                      <span className="font-medium text-gray-800">{category.name}</span>
                    </Link>
                    {category.subCategories && (
                      <div className="ml-2">
                        {expandedCategory === category.slug ? (
                          <ChevronDown className="h-4 w-4 text-gray-500" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-gray-500" />
                        )}
                      </div>
                    )}
                  </div>

                  {/* Subcategories */}
                  {category.subCategories && expandedCategory === category.slug && (
                    <div className="bg-orange-50 border-l-4 border-orange-400 ml-4 mr-2 mb-2 rounded-r-lg">
                      <div className="py-2">
                        <Link
                          href={`/category/${category.slug}`}
                          className="block px-4 py-2 text-sm text-orange-600 hover:bg-orange-100 font-medium"
                          onClick={() => setIsMobileOpen(false)}
                        >
                          🛍️ View All {category.name}
                        </Link>
                        <div className="border-t border-orange-200 my-1 mx-3"></div>
                        {category.subCategories.map((subCategory) => (
                          <Link
                            key={subCategory.slug}
                            href={`/category/${category.slug}/${subCategory.slug}`}
                            className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-orange-100 hover:text-orange-700 transition-colors"
                            onClick={() => setIsMobileOpen(false)}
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
          <div className="border-b border-gray-200">
            <div className="px-4 py-3 bg-gray-50">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                🏠 Home & Living
              </h3>
            </div>
            {categories
              .filter((cat) =>
                ['kitchen-accessories', 'bed-sheets', 'mobile-accessories'].includes(cat.slug)
              )
              .map((category) => (
                <div key={category.slug} className="border-b border-gray-100 last:border-b-0">
                  <Link
                    href={`/category/${category.slug}`}
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-blue-50 transition-colors"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {category.name.charAt(0)}
                      </span>
                    </div>
                    <span className="font-medium text-gray-800">{category.name}</span>
                  </Link>
                </div>
              ))}
          </div>

          {/* Health & Beauty Section */}
          <div>
            <div className="px-4 py-3 bg-gray-50">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                💄 Health & Beauty
              </h3>
            </div>
            {categories
              .filter((cat) => ['cosmetics', 'organic-products'].includes(cat.slug))
              .map((category) => (
                <div key={category.slug} className="border-b border-gray-100 last:border-b-0">
                  <Link
                    href={`/category/${category.slug}`}
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-pink-50 transition-colors"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {category.name.charAt(0)}
                      </span>
                    </div>
                    <span className="font-medium text-gray-800">{category.name}</span>
                  </Link>
                </div>
              ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="border-t border-gray-200 p-4 bg-gray-50">
          <h4 className="font-semibold text-gray-800 mb-3">Quick Links</h4>
          <div className="space-y-2">
            <Link
              href="/shop"
              className="block text-sm text-gray-600 hover:text-orange-600 transition-colors"
              onClick={() => setIsMobileOpen(false)}
            >
              🛒 All Products
            </Link>
            <Link
              href="/contact"
              className="block text-sm text-gray-600 hover:text-orange-600 transition-colors"
              onClick={() => setIsMobileOpen(false)}
            >
              📞 Contact Us
            </Link>
            <Link
              href="/about"
              className="block text-sm text-gray-600 hover:text-orange-600 transition-colors"
              onClick={() => setIsMobileOpen(false)}
            >
              ℹ️ About Us
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}