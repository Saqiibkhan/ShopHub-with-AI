// Sample product data for ShopHub
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        price: 89.99,
        originalPrice: 129.99,
        rating: 4.5,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
        category: "Electronics",
        featured: true,
        trending: true,
        description: "High-quality wireless headphones with noise cancellation and premium sound quality."
    },
    {
        id: 2,
        name: "Smart Watch Series 5",
        price: 299.99,
        originalPrice: 399.99,
        rating: 4.7,
        reviews: 256,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        category: "Electronics",
        featured: true,
        trending: true,
        description: "Advanced smartwatch with health monitoring, GPS, and long battery life."
    },
    {
        id: 3,
        name: "Organic Cotton T-Shirt",
        price: 24.99,
        originalPrice: 34.99,
        rating: 4.3,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        category: "Clothing",
        featured: false,
        trending: true,
        description: "Comfortable organic cotton t-shirt available in multiple colors."
    },
    {
        id: 4,
        name: "Professional Camera Lens",
        price: 599.99,
        originalPrice: 799.99,
        rating: 4.8,
        reviews: 67,
        image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=400",
        category: "Electronics",
        featured: true,
        trending: false,
        description: "85mm f/1.4 professional lens for stunning portrait photography."
    },
    {
        id: 5,
        name: "Ergonomic Office Chair",
        price: 349.99,
        originalPrice: 499.99,
        rating: 4.6,
        reviews: 145,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
        category: "Furniture",
        featured: false,
        trending: true,
        description: "Adjustable ergonomic chair with lumbar support for all-day comfort."
    },
    {
        id: 6,
        name: "Stainless Steel Water Bottle",
        price: 19.99,
        originalPrice: 29.99,
        rating: 4.4,
        reviews: 203,
        image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400",
        category: "Home & Kitchen",
        featured: false,
        trending: true,
        description: "Insulated stainless steel bottle that keeps drinks cold for 24 hours."
    },
    {
        id: 7,
        name: "Wireless Gaming Mouse",
        price: 49.99,
        originalPrice: 69.99,
        rating: 4.5,
        reviews: 178,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400",
        category: "Electronics",
        featured: true,
        trending: false,
        description: "High-precision wireless gaming mouse with customizable RGB lighting."
    },
    {
        id: 8,
        name: "Yoga Mat Premium",
        price: 39.99,
        originalPrice: 59.99,
        rating: 4.7,
        reviews: 92,
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400",
        category: "Sports & Fitness",
        featured: false,
        trending: true,
        description: "Non-slip premium yoga mat with carrying strap and alignment guides."
    },
    {
        id: 9,
        name: "Leather Crossbody Bag",
        price: 79.99,
        originalPrice: 109.99,
        rating: 4.6,
        reviews: 134,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
        category: "Fashion",
        featured: false,
        trending: false,
        description: "Genuine leather crossbody bag with multiple compartments and adjustable strap."
    },
    {
        id: 10,
        name: "4K Ultra HD Monitor",
        price: 399.99,
        originalPrice: 549.99,
        rating: 4.8,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400",
        category: "Electronics",
        featured: true,
        trending: false,
        description: "27-inch 4K UHD monitor with HDR support and ultra-thin bezels."
    },
    {
        id: 11,
        name: "Running Shoes Pro",
        price: 129.99,
        originalPrice: 159.99,
        rating: 4.7,
        reviews: 312,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        category: "Sports & Fitness",
        featured: false,
        trending: true,
        description: "Professional running shoes with advanced cushioning and breathable mesh."
    },
    {
        id: 12,
        name: "Coffee Maker Deluxe",
        price: 89.99,
        originalPrice: 119.99,
        rating: 4.4,
        reviews: 167,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
        category: "Home & Kitchen",
        featured: false,
        trending: false,
        description: "Programmable coffee maker with thermal carafe and grind-and-brew technology."
    },
    {
        id: 13,
        name: "Wireless Earbuds Pro",
        price: 149.99,
        originalPrice: 199.99,
        rating: 4.6,
        reviews: 245,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
        category: "Electronics",
        featured: true,
        trending: true,
        description: "Premium wireless earbuds with active noise cancellation and 30-hour battery."
    },
    {
        id: 14,
        name: "Designer Sunglasses",
        price: 159.99,
        originalPrice: 229.99,
        rating: 4.5,
        reviews: 98,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
        category: "Fashion",
        featured: false,
        trending: false,
        description: "Luxury designer sunglasses with UV protection and polarized lenses."
    },
    {
        id: 15,
        name: "Standing Desk Converter",
        price: 199.99,
        originalPrice: 279.99,
        rating: 4.3,
        reviews: 76,
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400",
        category: "Furniture",
        featured: false,
        trending: false,
        description: "Height-adjustable standing desk converter for ergonomic workspace setup."
    },
    {
        id: 16,
        name: "Bluetooth Speaker Portable",
        price: 59.99,
        originalPrice: 89.99,
        rating: 4.4,
        reviews: 189,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
        category: "Electronics",
        featured: false,
        trending: true,
        description: "Waterproof portable Bluetooth speaker with 360-degree sound and 12-hour battery."
    },
    {
        id: 17,
        name: "Winter Jacket Premium",
        price: 189.99,
        originalPrice: 249.99,
        rating: 4.7,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
        category: "Clothing",
        featured: false,
        trending: false,
        description: "Water-resistant winter jacket with down insulation and multiple pockets."
    },
    {
        id: 18,
        name: "Smart Home Hub",
        price: 129.99,
        originalPrice: 179.99,
        rating: 4.5,
        reviews: 203,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400",
        category: "Electronics",
        featured: true,
        trending: false,
        description: "Voice-controlled smart home hub compatible with all major smart devices."
    },
    {
        id: 19,
        name: "Dumbbell Set 20kg",
        price: 79.99,
        originalPrice: 109.99,
        rating: 4.6,
        reviews: 134,
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
        category: "Sports & Fitness",
        featured: false,
        trending: false,
        description: "Adjustable dumbbell set with ergonomic grip and storage rack included."
    },
    {
        id: 20,
        name: "Ceramic Dinner Set",
        price: 149.99,
        originalPrice: 199.99,
        rating: 4.4,
        reviews: 87,
        image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=400",
        category: "Home & Kitchen",
        featured: false,
        trending: false,
        description: "16-piece ceramic dinner set with modern design and microwave safe."
    }
];

// Categories data
const categories = [
    {
        id: 1,
        name: "Electronics",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400",
        productCount: products.filter(p => p.category === "Electronics").length
    },
    {
        id: 2,
        name: "Clothing",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400",
        productCount: products.filter(p => p.category === "Clothing").length
    },
    {
        id: 3,
        name: "Home & Kitchen",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400",
        productCount: products.filter(p => p.category === "Home & Kitchen").length
    },
    {
        id: 4,
        name: "Sports & Fitness",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
        productCount: products.filter(p => p.category === "Sports & Fitness").length
    },
    {
        id: 5,
        name: "Furniture",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400",
        productCount: products.filter(p => p.category === "Furniture").length
    },
    {
        id: 6,
        name: "Fashion",
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400",
        productCount: products.filter(p => p.category === "Fashion").length
    }
];
