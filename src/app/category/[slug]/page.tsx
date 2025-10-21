import React from "react";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/ui/ProductGrid";
import { categories } from "@/lib/categories";

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = categories.find(cat => cat.slug === params.slug);

  if (!category) {
    notFound();
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Category Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {category.name}
          </h1>
          <p className="text-gray-600">
            Discover our collection of {category.name.toLowerCase()}
          </p>
        </div>

        {/* Subcategories */}
        {category.subCategories && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Shop by Subcategory</h2>
            <div className="flex flex-wrap gap-2">
              {category.subCategories.map((subCategory) => (
                <a
                  key={subCategory.slug}
                  href={`/category/${category.slug}/${subCategory.slug}`}
                  className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors"
                >
                  {subCategory.name}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Filters and Sort */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 bg-gray-50 p-4 rounded-lg">
          <div className="mb-4 sm:mb-0">
            <span className="text-gray-600">Showing products for {category.name}</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">Sort by</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
              <option value="popular">Most Popular</option>
            </select>
            <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option value="">All Prices</option>
              <option value="0-50">$0 - $50</option>
              <option value="50-100">$50 - $100</option>
              <option value="100-200">$100 - $200</option>
              <option value="200+">$200+</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <ProductGrid title={""} />
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export function generateMetadata({ params }: CategoryPageProps) {
  const category = categories.find(cat => cat.slug === params.slug);
  
  if (!category) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${category.name} - BabaXn Store`,
    description: `Shop the best ${category.name.toLowerCase()} at BabaXn Store. Quality products with fast shipping and excellent customer service.`,
  };
}