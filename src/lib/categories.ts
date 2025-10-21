export interface SubCategory {
  name: string;
  slug: string;
}

export interface Category {
  name: string;
  slug: string;
  subCategories?: SubCategory[];
}

export const categories: Category[] = [
  {
    name: "Dresses",
    slug: "dresses",
    subCategories: [
      { name: "Baby", slug: "baby" },
      { name: "Women", slug: "women" },
      { name: "Men", slug: "men" }
    ]
  },
  {
    name: "Handbags",
    slug: "handbags"
  },
  {
    name: "Jewellery",
    slug: "jewellery"
  },
  {
    name: "Shoes",
    slug: "shoes",
    subCategories: [
      { name: "Baby", slug: "baby" },
      { name: "Ladies", slug: "ladies" },
      { name: "Gents", slug: "gents" }
    ]
  },
  {
    name: "Undergarments",
    slug: "undergarments",
    subCategories: [
      { name: "Men", slug: "men" },
      { name: "Ladies", slug: "ladies" }
    ]
  },
  {
    name: "Kitchen Accessories",
    slug: "kitchen-accessories"
  },
  {
    name: "Bed Sheets",
    slug: "bed-sheets"
  },
  {
    name: "Mobile Accessories",
    slug: "mobile-accessories"
  },
  {
    name: "Organic Products",
    slug: "organic-products"
  },
  {
    name: "Cosmetics",
    slug: "cosmetics"
  }
];