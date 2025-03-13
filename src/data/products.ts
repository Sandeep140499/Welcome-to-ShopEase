
import { Product, Category } from '@/types/product';

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    description: "Experience crystal clear sound with these premium wireless headphones. Perfect for music lovers and professionals alike.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
    category: "electronics",
    inStock: true,
    rating: 4.8
  },
  {
    id: "2",
    name: "Smart Watch",
    description: "Stay connected and track your fitness with this latest generation smart watch. Features heart rate monitoring, sleep tracking, and more.",
    price: 249.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
    category: "electronics",
    inStock: true,
    rating: 4.6
  },
  {
    id: "3",
    name: "Genuine Leather Wallet",
    description: "Handcrafted from premium genuine leather, this wallet combines style with functionality. Multiple card slots and a sleek design.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
    category: "accessories",
    inStock: true,
    rating: 4.5
  },
  {
    id: "4",
    name: "Designer Sunglasses",
    description: "Protect your eyes in style with these designer sunglasses. UV protection and premium build quality.",
    price: 159.99,
    image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
    category: "accessories",
    inStock: true,
    rating: 4.3
  },
  {
    id: "5",
    name: "Sports Running Shoes",
    description: "Engineered for performance and comfort. These running shoes feature responsive cushioning and breathable materials.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHByb2R1Y3R8ZW58MHx8MHx8fDA%3D",
    category: "footwear",
    inStock: true,
    rating: 4.7
  },
  {
    id: "6",
    name: "Smartphone Stand",
    description: "Adjustable aluminum smartphone stand for desk or bedside. Perfect for video calls, watching content, or as a charging station.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1553456558-aff63285bdd1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHByb2R1Y3R8ZW58MHx8MHx8fDA%3D",
    category: "electronics",
    inStock: true,
    rating: 4.2
  },
  {
    id: "7",
    name: "Aromatherapy Diffuser",
    description: "Create a relaxing atmosphere with this ultrasonic aromatherapy diffuser. Features multiple mist settings and LED lighting.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHByb2R1Y3R8ZW58MHx8MHx8fDA%3D",
    category: "home",
    inStock: true,
    rating: 4.4
  },
  {
    id: "8",
    name: "Travel Backpack",
    description: "Durable and water-resistant backpack with multiple compartments, perfect for daily commute or weekend adventures.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHByb2R1Y3R8ZW58MHx8MHx8fDA%3D",
    category: "bags",
    inStock: true,
    rating: 4.6
  }
];

export const CATEGORIES: Category[] = [
  {
    id: "all",
    name: "All Products",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHByb2R1Y3RzfGVufDB8fDB8fHww"
  },
  {
    id: "electronics",
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZWxlY3Ryb25pY3N8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: "accessories",
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWNjZXNzb3JpZXN8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: "footwear",
    name: "Footwear",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D"
  },
  {
    id: "home",
    name: "Home",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG9tZSUyMGRlY29yfGVufDB8fDB8fHww"
  },
  {
    id: "bags",
    name: "Bags",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YmFnc3xlbnwwfHwwfHx8MA%3D%3D"
  }
];
