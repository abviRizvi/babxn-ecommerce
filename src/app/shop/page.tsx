import React from "react";
import ProductGrid from "@/components/ui/ProductGrid";
import CategoryShowcase from "@/components/ui/CategoryShowcase";
import { Filter, Grid, List, SortAsc } from "lucide-react";

export default function ShopPage() {
  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Shop All Products
          </h1>
          <p className="text-gray-600">
            Discover our complete collection of quality products across all categories
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white rounded-lg shadow-sm border p-4 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:border-orange-500 transition-colors">
                <Filter className="w-4 h-4" />
                <span>Filters</span>
              </button>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">View:</span>
                <button className="p-2 border border-gray-300 rounded hover:border-orange-500">
                  <Grid className="w-4 h-4" />
                </button>
                <button className="p-2 border border-gray-300 rounded hover:border-orange-500">
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Showing 1-24 of 156 products</span>
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option value="">Sort by</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Quick Navigation */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Shop by Category</h2>
          <div className="flex flex-wrap gap-2">
            {[
              "All Products", "Dresses", "Shoes", "Handbags", "Jewellery", 
              "Undergarments", "Kitchen Accessories", "Bed Sheets", 
              "Mobile Accessories", "Organic Products", "Cosmetics"
            ].map((category) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-full border transition-colors ${
                  category === "All Products" 
                    ? "bg-orange-500 text-white border-orange-500" 
                    : "bg-white text-gray-700 border-gray-300 hover:border-orange-500 hover:text-orange-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <ProductGrid title="" />

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium">
            Load More Products
          </button>
        </div>
      </div>

      {/* Category Showcase */}
      <CategoryShowcase />
    </div>
  );
}

export const metadata = {
  title: "Shop All Products - BabaXn Store",
  description: "Browse our complete collection of quality products across fashion, accessories, home & kitchen, beauty, and lifestyle categories.",
};