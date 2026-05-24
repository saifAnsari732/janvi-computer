export interface Product {
  id: number;
  title: string;
  category: string;
  brand: string;
  price: number;
  displayPrice: string;
  originalPrice?: string;
  discount?: string;
  rating: number;
  reviews: string;
  image: string;
  badge?: string;
  badgeColor?: string;
  emi?: string;
  specs: string[];
  tags: string[];
  inStock: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "MacBook Pro M4 Max",
    category: "laptops",
    brand: "Apple",
    price: 2499,
    displayPrice: "₹2,499",
    originalPrice: "₹2,699",
    discount: "7% OFF",
    rating: 5.0,
    reviews: "128",
    image: "/images/products/eniko-kis-1ITneZfxFgU-unsplash.jpg",
    badge: "NEW LAUNCH",
    badgeColor: "from-blue-500 to-cyan-400",
    emi: "EMI from ₹115/mo",
    specs: ["M4 Max Chip", "48GB Unified RAM", "1TB SSD", "16-core CPU"],
    tags: ["Apple", "Pro", "Laptop"],
    inStock: true,
  },
  {
    id: 2,
    title: "Asus ROG Zephyrus G14",
    category: "laptops",
    brand: "Asus",
    price: 1449,
    displayPrice: "₹1,449",
    originalPrice: "₹1,649",
    discount: "12% OFF",
    rating: 4.9,
    reviews: "96",
    image: "/images/products/frankie-VghbBAYqUJ0-unsplash.jpg",
    badge: "HOT DEAL",
    badgeColor: "from-orange-500 to-red-400",
    emi: "EMI from ₹68/mo",
    specs: ["Ryzen 9 8945HS", "RTX 4070 8GB", "32GB DDR5", "1TB Gen4 SSD"],
    tags: ["Gaming", "Asus", "ROG"],
    inStock: true,
  },
  {
    id: 3,
    title: "Janvi Extreme Liquid PC",
    category: "gaming",
    brand: "Janvi",
    price: 1899,
    displayPrice: "₹1,899",
    rating: 4.9,
    reviews: "42",
    image: "/images/products/liquid_pc.png",
    badge: "CUSTOM BUILD",
    badgeColor: "from-violet-500 to-purple-600",
    emi: "EMI from ₹90/mo",
    specs: ["Core i9-14900K", "RTX 4090 24GB", "64GB DDR5", "Liquid Cooling"],
    tags: ["Custom", "Gaming", "PC"],
    inStock: true,
  },
  {
    id: 4,
    title: "HP Pavilion 15 Core i5",
    category: "laptops",
    brand: "HP",
    price: 499,
    displayPrice: "₹499",
    originalPrice: "₹579",
    discount: "14% OFF",
    rating: 4.5,
    reviews: "210",
    image: "/images/products/hp_pavilion.png",
    badge: "POPULAR",
    badgeColor: "from-emerald-500 to-teal-400",
    emi: "EMI from ₹24/mo",
    specs: ["13th Gen i5", "16GB RAM", "512GB NVMe", "FHD IPS Display"],
    tags: ["HP", "Budget", "Student"],
    inStock: true,
  },
  {
    id: 5,
    title: "Keychron Q1 Max Keyboard",
    category: "accessories",
    brand: "Keychron",
    price: 134,
    displayPrice: "₹134",
    rating: 4.8,
    reviews: "64",
    image: "/images/products/keychron_keyboard.png",
    badge: "NEW",
    badgeColor: "from-blue-500 to-indigo-500",
    emi: "No-cost EMI",
    specs: ["CNC Aluminum", "Gateron Switches", "Tri-mode BT", "QMK/VIA"],
    tags: ["Keyboard", "Mechanical", "Wireless"],
    inStock: true,
  },
  {
    id: 6,
    title: "Logitech MX Master 3S",
    category: "accessories",
    brand: "Logitech",
    price: 94,
    displayPrice: "₹94",
    originalPrice: "₹109",
    discount: "14% OFF",
    rating: 4.7,
    reviews: "180",
    image: "/images/products/logitech_mouse.png",
    badge: "RESTOCKED",
    badgeColor: "from-cyan-500 to-blue-400",
    emi: "No-cost EMI",
    specs: ["8K DPI Darkfield", "Quiet Clicks", "MagSpeed Scroll", "USB-C"],
    tags: ["Mouse", "Wireless", "Logitech"],
    inStock: true,
  },
  {
    id: 7,
    title: "Dell XPS 15 OLED",
    category: "laptops",
    brand: "Dell",
    price: 1799,
    displayPrice: "₹1,799",
    originalPrice: "₹1,999",
    discount: "10% OFF",
    rating: 4.8,
    reviews: "75",
    image: "/images/products/maxim-hopman-Hin-rzhOdWs-unsplash.jpg",
    badge: "EDITOR'S CHOICE",
    badgeColor: "from-amber-500 to-yellow-400",
    emi: "EMI from ₹85/mo",
    specs: ["Core i9-13900H", "32GB DDR5", "RTX 4070", "4K OLED 60Hz"],
    tags: ["Dell", "OLED", "Creative"],
    inStock: true,
  },
  {
    id: 8,
    title: "Samsung 27\" 4K IPS Monitor",
    category: "accessories",
    brand: "Samsung",
    price: 329,
    displayPrice: "₹329",
    originalPrice: "₹389",
    discount: "15% OFF",
    rating: 4.6,
    reviews: "142",
    image: "/images/products/ryan-putra-j4PqlNVZ4Bc-unsplash.jpg",
    badge: "BEST VALUE",
    badgeColor: "from-blue-600 to-blue-400",
    emi: "EMI from ₹16/mo",
    specs: ["27\" 4K IPS", "144Hz", "HDR600", "USB-C 90W"],
    tags: ["Monitor", "4K", "Samsung"],
    inStock: false,
  },
];

export const CATEGORIES = [
  { id: "all", label: "All Products", count: PRODUCTS.length },
  { id: "laptops", label: "Laptops", count: PRODUCTS.filter((p) => p.category === "laptops").length },
  { id: "gaming", label: "Gaming PCs", count: PRODUCTS.filter((p) => p.category === "gaming").length },
  { id: "accessories", label: "Accessories", count: PRODUCTS.filter((p) => p.category === "accessories").length },
];

export const BRANDS = ["Apple", "Asus", "Dell", "HP", "Janvi", "Keychron", "Logitech", "Samsung"];

export const PRICE_RANGES = [
  { id: "all", label: "All Prices", min: 0, max: Infinity },
  { id: "budget", label: "Under ₹50,000", min: 0, max: 50000 },
  { id: "mid", label: "₹50K – ₹1.5L", min: 50000, max: 150000 },
  { id: "premium", label: "₹1.5L – ₹2.5L", min: 150000, max: 250000 },
  { id: "ultra", label: "Above ₹2.5L", min: 250000, max: Infinity },
];
