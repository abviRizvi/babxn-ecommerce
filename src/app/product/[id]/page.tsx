'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Star, 
  Heart, 
  Share2, 
  ShoppingCart, 
  Plus, 
  Minus, 
  Truck, 
  Shield, 
  RefreshCw, 
  Award,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  MessageCircle,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

// Mock product data (in real app, this would come from API/database)
const getProductData = (id: string) => {
  const products = {
    '1': {
      id: '1',
      name: 'Elegant Summer Dress',
      price: 89.99,
      originalPrice: 120.00,
      discount: 25,
      rating: 4.5,
      totalReviews: 128,
      category: 'Dresses',
      brand: 'Fashion Elite',
      sku: 'FE-SD-001',
      availability: 'In Stock',
      stockCount: 15,
      description: 'A beautiful and elegant summer dress perfect for any occasion. Made from high-quality breathable fabric that keeps you comfortable all day long. Features a flattering silhouette that suits all body types.',
      features: [
        'Premium breathable fabric',
        'Machine washable',
        'Wrinkle resistant',
        'UV protection',
        'Eco-friendly materials'
      ],
      specifications: {
        'Material': '95% Cotton, 5% Elastane',
        'Care Instructions': 'Machine wash cold, tumble dry low',
        'Origin': 'Made in Italy',
        'Fit': 'Regular Fit',
        'Season': 'Spring/Summer'
      },
      images: [
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: [
        { name: 'Navy Blue', hex: '#1e3a8a', available: true },
        { name: 'Rose Pink', hex: '#f43f5e', available: true },
        { name: 'Emerald Green', hex: '#059669', available: false },
        { name: 'Classic Black', hex: '#000000', available: true }
      ],
      reviews: [
        {
          id: 1,
          name: 'Sarah Johnson',
          rating: 5,
          date: '2024-01-15',
          comment: 'Absolutely love this dress! The quality is amazing and it fits perfectly. Highly recommend!',
          helpful: 12,
          verified: true
        },
        {
          id: 2,
          name: 'Emily Davis',
          rating: 4,
          date: '2024-01-10',
          comment: 'Great dress, very comfortable. The color is exactly as shown in the pictures.',
          helpful: 8,
          verified: true
        },
        {
          id: 3,
          name: 'Jessica Wilson',
          rating: 5,
          date: '2024-01-05',
          comment: 'Perfect for summer! The fabric is so soft and breathable. Will definitely buy again.',
          helpful: 15,
          verified: false
        }
      ],
      shipping: {
        freeShipping: true,
        estimatedDays: '3-5 business days',
        expedited: '1-2 business days ($15.99)'
      },
      returnPolicy: '30-day free returns',
      warranty: '1 year manufacturer warranty'
    },
    '2': {
      id: '2',
      name: 'Premium Leather Handbag',
      price: 199.99,
      originalPrice: null,
      discount: 0,
      rating: 4.8,
      totalReviews: 89,
      category: 'Handbags',
      brand: 'Luxury Collection',
      sku: 'LC-LH-002',
      availability: 'In Stock',
      stockCount: 8,
      description: 'Crafted from genuine Italian leather, this premium handbag combines elegance with functionality. Perfect for both professional and casual settings.',
      features: [
        'Genuine Italian leather',
        'Multiple compartments',
        'Adjustable shoulder strap',
        'Dust bag included',
        'Handcrafted details'
      ],
      specifications: {
        'Material': '100% Genuine Leather',
        'Dimensions': '12" x 10" x 4"',
        'Origin': 'Made in Italy',
        'Care Instructions': 'Clean with leather conditioner',
        'Hardware': 'Gold-plated zippers and buckles'
      },
      images: [
        'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      ],
      sizes: ['One Size'],
      colors: [
        { name: 'Classic Black', hex: '#000000', available: true },
        { name: 'Rich Brown', hex: '#8b4513', available: true },
        { name: 'Deep Red', hex: '#8b0000', available: false },
        { name: 'Navy Blue', hex: '#000080', available: true }
      ],
      reviews: [
        {
          id: 1,
          name: 'Maria Rodriguez',
          rating: 5,
          date: '2024-01-18',
          comment: 'Absolutely gorgeous handbag! The leather quality is exceptional and it goes with everything.',
          helpful: 18,
          verified: true
        },
        {
          id: 2,
          name: 'Jennifer Lee',
          rating: 4,
          date: '2024-01-12',
          comment: 'Beautiful bag, very spacious. The leather is soft and the craftsmanship is excellent.',
          helpful: 11,
          verified: true
        }
      ],
      shipping: {
        freeShipping: true,
        estimatedDays: '3-5 business days',
        expedited: '1-2 business days ($15.99)'
      },
      returnPolicy: '30-day free returns',
      warranty: '2 year manufacturer warranty'
    },
    '3': {
      id: '3',
      name: 'Diamond Stud Earrings',
      price: 299.99,
      originalPrice: 350.00,
      discount: 14,
      rating: 4.9,
      totalReviews: 56,
      category: 'Jewellery',
      brand: 'Sparkle & Shine',
      sku: 'SS-DE-003',
      availability: 'In Stock',
      stockCount: 12,
      description: 'Exquisite diamond stud earrings featuring brilliant cut diamonds set in 14k white gold. Perfect for everyday elegance or special occasions.',
      features: [
        'Genuine diamonds (0.5 carat total)',
        '14k white gold setting',
        'Secure butterfly backs',
        'Brilliant cut stones',
        'Hypoallergenic materials'
      ],
      specifications: {
        'Metal': '14k White Gold',
        'Stone': 'Genuine Diamond',
        'Carat Weight': '0.5 total carat weight',
        'Cut': 'Brilliant Round',
        'Clarity': 'SI1-SI2'
      },
      images: [
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1588444650700-6c42ab31e789?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      ],
      sizes: ['One Size'],
      colors: [
        { name: 'White Gold', hex: '#f8f8ff', available: true },
        { name: 'Yellow Gold', hex: '#ffd700', available: true },
        { name: 'Rose Gold', hex: '#e8b4b8', available: false }
      ],
      reviews: [
        {
          id: 1,
          name: 'Amanda Thompson',
          rating: 5,
          date: '2024-01-20',
          comment: 'Stunning earrings! The diamonds sparkle beautifully and the quality is outstanding.',
          helpful: 22,
          verified: true
        },
        {
          id: 2,
          name: 'Lisa Chen',
          rating: 5,
          date: '2024-01-14',
          comment: 'Perfect for daily wear. Very comfortable and elegant. Highly recommend!',
          helpful: 15,
          verified: true
        }
      ],
      shipping: {
        freeShipping: true,
        estimatedDays: '2-3 business days',
        expedited: 'Next day delivery ($25.99)'
      },
      returnPolicy: '30-day free returns',
      warranty: 'Lifetime warranty'
    },
    '4': {
      id: '4',
      name: 'Comfortable Running Shoes',
      price: 129.99,
      originalPrice: null,
      discount: 0,
      rating: 4.7,
      totalReviews: 203,
      category: 'Shoes',
      brand: 'SportMax',
      sku: 'SM-RS-004',
      availability: 'In Stock',
      stockCount: 25,
      description: 'High-performance running shoes designed for comfort and durability. Perfect for daily runs, gym workouts, or casual wear.',
      features: [
        'Breathable mesh upper',
        'Responsive cushioning',
        'Durable rubber outsole',
        'Lightweight design',
        'Arch support technology'
      ],
      specifications: {
        'Material': 'Synthetic mesh and rubber',
        'Weight': '10 oz per shoe',
        'Drop': '10mm heel-to-toe drop',
        'Support': 'Neutral',
        'Surface': 'Road running'
      },
      images: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      ],
      sizes: ['6', '7', '8', '9', '10', '11', '12'],
      colors: [
        { name: 'Classic Black', hex: '#000000', available: true },
        { name: 'Pure White', hex: '#ffffff', available: true },
        { name: 'Navy Blue', hex: '#000080', available: true },
        { name: 'Charcoal Grey', hex: '#36454f', available: false }
      ],
      reviews: [
        {
          id: 1,
          name: 'Mike Johnson',
          rating: 5,
          date: '2024-01-16',
          comment: 'Best running shoes I\'ve ever owned! Super comfortable and great support.',
          helpful: 28,
          verified: true
        },
        {
          id: 2,
          name: 'Rachel Green',
          rating: 4,
          date: '2024-01-08',
          comment: 'Great shoes for the price. Very comfortable for long runs.',
          helpful: 19,
          verified: true
        }
      ],
      shipping: {
        freeShipping: true,
        estimatedDays: '3-5 business days',
        expedited: '1-2 business days ($15.99)'
      },
      returnPolicy: '60-day free returns',
      warranty: '1 year manufacturer warranty'
    },
    '5': {
      id: '5',
      name: 'Organic Face Cream',
      price: 45.99,
      originalPrice: 60.00,
      discount: 23,
      rating: 4.6,
      totalReviews: 145,
      category: 'Cosmetics',
      brand: 'Natural Glow',
      sku: 'NG-FC-005',
      availability: 'In Stock',
      stockCount: 18,
      description: 'Nourishing organic face cream made with natural ingredients. Provides deep hydration and anti-aging benefits for all skin types.',
      features: [
        'Organic ingredients',
        'Paraben-free formula',
        'Suitable for all skin types',
        'Anti-aging properties',
        'Cruelty-free'
      ],
      specifications: {
        'Volume': '50ml / 1.7 fl oz',
        'Skin Type': 'All skin types',
        'Key Ingredients': 'Hyaluronic acid, Vitamin E, Aloe vera',
        'Origin': 'Made in USA',
        'Shelf Life': '24 months'
      },
      images: [
        'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      ],
      sizes: ['50ml'],
      colors: [
        { name: 'Natural', hex: '#f5f5dc', available: true }
      ],
      reviews: [
        {
          id: 1,
          name: 'Sophie Williams',
          rating: 5,
          date: '2024-01-19',
          comment: 'Amazing face cream! My skin feels so soft and hydrated. Love the natural ingredients.',
          helpful: 24,
          verified: true
        },
        {
          id: 2,
          name: 'Emma Davis',
          rating: 4,
          date: '2024-01-11',
          comment: 'Great product for sensitive skin. No irritation and very moisturizing.',
          helpful: 16,
          verified: true
        }
      ],
      shipping: {
        freeShipping: true,
        estimatedDays: '3-5 business days',
        expedited: '1-2 business days ($15.99)'
      },
      returnPolicy: '30-day free returns',
      warranty: 'Satisfaction guarantee'
    },
    '6': {
      id: '6',
      name: 'Kitchen Knife Set',
      price: 79.99,
      originalPrice: null,
      discount: 0,
      rating: 4.4,
      totalReviews: 97,
      category: 'Kitchen Accessories',
      brand: 'ChefMaster',
      sku: 'CM-KS-006',
      availability: 'In Stock',
      stockCount: 14,
      description: 'Professional-grade kitchen knife set with high-carbon stainless steel blades. Includes essential knives for all your cooking needs.',
      features: [
        'High-carbon stainless steel',
        'Ergonomic handles',
        'Sharp precision blades',
        'Wooden storage block',
        'Dishwasher safe'
      ],
      specifications: {
        'Material': 'High-carbon stainless steel',
        'Set Includes': '8" Chef knife, 4" Paring knife, 6" Utility knife, Bread knife',
        'Handle': 'Ergonomic polymer',
        'Storage': 'Bamboo block included',
        'Care': 'Hand wash recommended'
      },
      images: [
        'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1556909114-c71c36be5e38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      ],
      sizes: ['4-piece Set'],
      colors: [
        { name: 'Stainless Steel', hex: '#c0c0c0', available: true },
        { name: 'Black Handle', hex: '#000000', available: true }
      ],
      reviews: [
        {
          id: 1,
          name: 'Chef Robert',
          rating: 5,
          date: '2024-01-17',
          comment: 'Excellent knife set! Sharp blades and comfortable grip. Great value for money.',
          helpful: 21,
          verified: true
        },
        {
          id: 2,
          name: 'Mary Kitchen',
          rating: 4,
          date: '2024-01-09',
          comment: 'Good quality knives. The storage block is a nice addition.',
          helpful: 13,
          verified: true
        }
      ],
      shipping: {
        freeShipping: true,
        estimatedDays: '3-5 business days',
        expedited: '1-2 business days ($15.99)'
      },
      returnPolicy: '30-day free returns',
      warranty: '5 year manufacturer warranty'
    },
    '7': {
      id: '7',
      name: 'Luxury Bed Sheet Set',
      price: 149.99,
      originalPrice: 200.00,
      discount: 25,
      rating: 4.8,
      totalReviews: 74,
      category: 'Bed Sheets',
      brand: 'Sleep Comfort',
      sku: 'SC-BS-007',
      availability: 'In Stock',
      stockCount: 9,
      description: 'Premium Egyptian cotton bed sheet set offering unparalleled comfort and luxury. Thread count of 800 for ultimate softness.',
      features: [
        '100% Egyptian cotton',
        '800 thread count',
        'Deep pocket fitted sheet',
        'Wrinkle resistant',
        'Machine washable'
      ],
      specifications: {
        'Material': '100% Egyptian Cotton',
        'Thread Count': '800',
        'Weave': 'Percale',
        'Set Includes': 'Fitted sheet, flat sheet, 2 pillowcases',
        'Pocket Depth': '16 inches'
      },
      images: [
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1578662996442-48f40103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      ],
      sizes: ['Twin', 'Full', 'Queen', 'King'],
      colors: [
        { name: 'Pure White', hex: '#ffffff', available: true },
        { name: 'Cream', hex: '#f5f5dc', available: true },
        { name: 'Light Grey', hex: '#d3d3d3', available: true },
        { name: 'Navy Blue', hex: '#000080', available: false }
      ],
      reviews: [
        {
          id: 1,
          name: 'Susan Miller',
          rating: 5,
          date: '2024-01-21',
          comment: 'Incredibly soft and comfortable! Best sheets I\'ve ever owned.',
          helpful: 19,
          verified: true
        },
        {
          id: 2,
          name: 'David Brown',
          rating: 5,
          date: '2024-01-13',
          comment: 'Luxury quality at a reasonable price. Very satisfied with the purchase.',
          helpful: 14,
          verified: true
        }
      ],
      shipping: {
        freeShipping: true,
        estimatedDays: '3-5 business days',
        expedited: '1-2 business days ($15.99)'
      },
      returnPolicy: '60-day free returns',
      warranty: '2 year manufacturer warranty'
    },
    '8': {
      id: '8',
      name: 'Wireless Phone Charger',
      price: 34.99,
      originalPrice: null,
      discount: 0,
      rating: 4.3,
      totalReviews: 312,
      category: 'Mobile Accessories',
      brand: 'TechCharge',
      sku: 'TC-WC-008',
      availability: 'In Stock',
      stockCount: 32,
      description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicators and overcharge protection.',
      features: [
        'Qi wireless charging',
        'Fast charging support',
        'LED status indicators',
        'Overcharge protection',
        'Non-slip base'
      ],
      specifications: {
        'Input': '5V/2A, 9V/1.67A',
        'Output': '5W, 7.5W, 10W, 15W',
        'Compatibility': 'Qi-enabled devices',
        'Dimensions': '4 x 4 x 0.4 inches',
        'Cable Length': '3.3 feet'
      },
      images: [
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1558618666-c50c5cd84c88?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1556656793-08538906a9f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
      ],
      sizes: ['Standard'],
      colors: [
        { name: 'Matte Black', hex: '#000000', available: true },
        { name: 'Pure White', hex: '#ffffff', available: true },
        { name: 'Space Grey', hex: '#708090', available: true }
      ],
      reviews: [
        {
          id: 1,
          name: 'Alex Tech',
          rating: 4,
          date: '2024-01-22',
          comment: 'Works great with my phone. Fast charging and good build quality.',
          helpful: 25,
          verified: true
        },
        {
          id: 2,
          name: 'Jessica Mobile',
          rating: 5,
          date: '2024-01-15',
          comment: 'Love the convenience! No more tangled cables. Highly recommended.',
          helpful: 18,
          verified: true
        }
      ],
      shipping: {
        freeShipping: true,
        estimatedDays: '2-4 business days',
        expedited: '1-2 business days ($9.99)'
      },
      returnPolicy: '30-day free returns',
      warranty: '18 month manufacturer warranty'
    }
  };
  
  return products[id as keyof typeof products] || null;
};

// Related products
const relatedProducts = [
  {
    id: '2',
    name: 'Casual Day Dress',
    price: 69.99,
    originalPrice: 89.99,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    rating: 4.3,
    reviews: 89
  },
  {
    id: '3',
    name: 'Evening Gown',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    rating: 4.7,
    reviews: 156
  },
  {
    id: '4',
    name: 'Floral Print Dress',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
    rating: 4.4,
    reviews: 67
  }
];

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = getProductData(params.id);
  const { addToCart } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link href="/" className="text-orange-600 hover:text-orange-700">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const handleQuantityChange = (change: number) => {
    setQuantity(Math.max(1, quantity + change));
  };

  const handleAddToCart = () => {
    if (!product) return;
    
    // Check if size is required (products with multiple sizes)
    if (product.sizes.length > 1 && !selectedSize) {
      alert('Please select a size');
      return;
    }

    // Check if color is required (products with multiple colors)
    if (product.colors.length > 1 && !selectedColor) {
      alert('Please select a color');
      return;
    }

    const cartItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice || undefined,
      image: product.images[0],
      category: product.category,
      brand: product.brand,
      size: selectedSize || (product.sizes.length === 1 ? product.sizes[0] : undefined),
      color: selectedColor?.name || (product.colors.length === 1 ? product.colors[0].name : undefined),
      quantity: quantity,
    };

    addToCart(cartItem);
    alert(`Added ${quantity} ${product.name} to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white py-4 border-b">
        <div className="container mx-auto px-4">
          <nav className="text-sm">
            <Link href="/" className="text-gray-500 hover:text-orange-600">Home</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href="/shop" className="text-gray-500 hover:text-orange-600">Shop</Link>
            <span className="mx-2 text-gray-400">/</span>
            <Link href={`/category/${product.category.toLowerCase()}`} className="text-gray-500 hover:text-orange-600">
              {product.category}
            </Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square bg-white rounded-lg overflow-hidden shadow-lg">
              <Image
                src={product.images[selectedImageIndex]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              
              {/* Discount Badge */}
              {product.discount && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  -{product.discount}%
                </div>
              )}

              {/* Image Navigation */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImageIndex(Math.max(0, selectedImageIndex - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                    disabled={selectedImageIndex === 0}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setSelectedImageIndex(Math.min(product.images.length - 1, selectedImageIndex + 1))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all"
                    disabled={selectedImageIndex === product.images.length - 1}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    index === selectedImageIndex 
                      ? 'border-orange-500 shadow-lg' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-gray-500">{product.brand}</span>
                <span className="text-sm text-gray-400">•</span>
                <span className="text-sm text-gray-500">SKU: {product.sku}</span>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  {product.rating} ({product.totalReviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-gray-900">${product.price}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                )}
                {product.discount && (
                  <span className="bg-green-100 text-green-800 text-sm px-2 py-1 rounded-full">
                    Save ${(product.originalPrice! - product.price).toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Color: {selectedColor?.name}</h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => color.available && setSelectedColor(color)}
                    disabled={!color.available}
                    className={`relative w-12 h-12 rounded-full border-2 transition-all ${
                      selectedColor?.name === color.name
                        ? 'border-orange-500 scale-110 shadow-lg'
                        : 'border-gray-300 hover:border-gray-400'
                    } ${!color.available ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                    style={{ backgroundColor: color.hex }}
                  >
                    {selectedColor?.name === color.name && (
                      <Check className="w-6 h-6 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    )}
                    {!color.available && (
                      <X className="w-6 h-6 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Size</h3>
              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 px-4 border rounded-lg font-medium transition-all ${
                      selectedSize === size
                        ? 'border-orange-500 bg-orange-500 text-white'
                        : 'border-gray-300 hover:border-orange-300 text-gray-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <Link href="/size-guide" className="text-sm text-orange-600 hover:text-orange-700 mt-2 inline-block">
                Size Guide
              </Link>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 font-medium">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-sm text-gray-600">
                  {product.stockCount} items left
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                className="w-full bg-orange-500 text-white py-4 px-6 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`py-3 px-4 border rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                    isWishlisted
                      ? 'border-red-500 bg-red-50 text-red-600'
                      : 'border-gray-300 hover:border-red-300 text-gray-700'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                </button>
                
                <button className="py-3 px-4 border border-gray-300 rounded-lg font-medium hover:border-gray-400 text-gray-700 transition-colors flex items-center justify-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="bg-gray-50 p-6 rounded-lg space-y-4">
              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-orange-600" />
                <div>
                  <p className="font-medium">Free Shipping</p>
                  <p className="text-sm text-gray-600">{product.shipping.estimatedDays}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <RefreshCw className="w-6 h-6 text-orange-600" />
                <div>
                  <p className="font-medium">{product.returnPolicy}</p>
                  <p className="text-sm text-gray-600">Easy returns & exchanges</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-orange-600" />
                <div>
                  <p className="font-medium">{product.warranty}</p>
                  <p className="text-sm text-gray-600">Quality guaranteed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-16">
          {/* Tab Navigation */}
          <div className="border-b">
            <nav className="flex">
              {[
                { id: 'description', label: 'Description' },
                { id: 'specifications', label: 'Specifications' },
                { id: 'reviews', label: `Reviews (${product.totalReviews})` },
                { id: 'shipping', label: 'Shipping & Returns' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-orange-600 border-b-2 border-orange-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'description' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Product Description</h3>
                  <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-600" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div>
                <h3 className="text-xl font-semibold mb-4">Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="bg-gray-50 p-4 rounded-lg">
                      <dt className="font-medium text-gray-900 mb-1">{key}</dt>
                      <dd className="text-gray-700">{value}</dd>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Customer Reviews</h3>
                  <button className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
                    Write a Review
                  </button>
                </div>

                {/* Reviews Summary */}
                <div className="bg-gray-50 p-6 rounded-lg flex items-center gap-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-900">{product.rating}</div>
                    <div className="flex items-center justify-center mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">{product.totalReviews} reviews</p>
                  </div>
                  
                  <div className="flex-1">
                    {[5, 4, 3, 2, 1].map((stars) => (
                      <div key={stars} className="flex items-center gap-2 mb-1">
                        <span className="text-sm w-8">{stars}★</span>
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-yellow-400 h-2 rounded-full" 
                            style={{ width: `${Math.random() * 80 + 10}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600 w-8">{Math.floor(Math.random() * 50)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Individual Reviews */}
                <div className="space-y-6">
                  {product.reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{review.name}</span>
                            {review.verified && (
                              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                                Verified Purchase
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? 'text-yellow-400 fill-current'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-600">{review.date}</span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 mb-3">{review.comment}</p>
                      
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900">
                          <ThumbsUp className="w-4 h-4" />
                          Helpful ({review.helpful})
                        </button>
                        <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900">
                          <MessageCircle className="w-4 h-4" />
                          Reply
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Shipping Information</h3>
                  <div className="space-y-4">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Truck className="w-5 h-5 text-green-600" />
                        <span className="font-medium">Free Standard Shipping</span>
                      </div>
                      <p className="text-sm text-gray-700">Delivery in {product.shipping.estimatedDays}</p>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="w-5 h-5 text-blue-600" />
                        <span className="font-medium">Express Shipping</span>
                      </div>
                      <p className="text-sm text-gray-700">{product.shipping.expedited}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4">Returns & Exchanges</h3>
                  <div className="space-y-3">
                    <p className="text-gray-700">• {product.returnPolicy}</p>
                    <p className="text-gray-700">• Items must be in original condition with tags attached</p>
                    <p className="text-gray-700">• Free return shipping for defective items</p>
                    <p className="text-gray-700">• Exchanges available for different sizes/colors</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8">You May Also Like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Link
                key={relatedProduct.id}
                href={`/product/${relatedProduct.id}`}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-square">
                  <Image
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    fill
                    className="object-cover"
                  />
                  {relatedProduct.originalPrice && (
                    <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      Sale
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">{relatedProduct.name}</h4>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(relatedProduct.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="text-sm text-gray-600 ml-1">({relatedProduct.reviews})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">${relatedProduct.price}</span>
                    {relatedProduct.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">${relatedProduct.originalPrice}</span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}