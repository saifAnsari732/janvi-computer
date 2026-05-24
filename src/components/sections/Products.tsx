"use client";

import { useState } from "react";
import {
  Star,
  ShoppingCart,
  Heart,
  ArrowUpRight,
  Search,
  Check,
  SlidersHorizontal,
  X,
  Zap,
  Shield,
  Truck,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import Image from "next/image";
import Link from "next/link";
import { Product, PRODUCTS, CATEGORIES, BRANDS, PRICE_RANGES } from "@/data/products";

/* ─────────────── COMPONENT ─────────────── */
export default function Products() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activePriceRange, setActivePriceRange] = useState("all");
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedFilter, setExpandedFilter] = useState<string[]>(["category", "price", "brand"]);
  const [sortBy, setSortBy] = useState("popular");

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleWishlist = (id: number) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const toggleFilter = (key: string) => {
    setExpandedFilter((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const priceRange = PRICE_RANGES.find((r) => r.id === activePriceRange) || PRICE_RANGES[0];

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
    const matchPrice = p.price >= priceRange.min && p.price <= priceRange.max;
    const matchSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.specs.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchBrand && matchPrice && matchSearch;
  }).sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    return parseInt(b.reviews) - parseInt(a.reviews);
  });

  const clearAllFilters = () => {
    setActiveCategory("all");
    setActivePriceRange("all");
    setSelectedBrands([]);
    setSearchQuery("");
  };

  const hasActiveFilters =
    activeCategory !== "all" || activePriceRange !== "all" || selectedBrands.length > 0 || searchQuery !== "";

  /* ── Sidebar ── */
  const Sidebar = () => (
    <aside className="w-full space-y-1">
      {/* Filter header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#4285F4]" />
          <span className="text-sm font-bold text-slate-800">Filters</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-xs text-[#4285F4] font-semibold hover:underline transition-all"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Category Filter */}
      <FilterSection
        title="CATEGORY"
        filterKey="category"
        expanded={expandedFilter.includes("category")}
        onToggle={() => toggleFilter("category")}
      >
        <div className="space-y-1 pt-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-[#EAF2FF] text-[#4285F4] font-semibold"
                  : "text-slate-600 hover:bg-slate-50 font-medium"
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                  activeCategory === cat.id
                    ? "bg-[#4285F4] text-white"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Price Range Filter */}
      <FilterSection
        title="PRICE RANGE"
        filterKey="price"
        expanded={expandedFilter.includes("price")}
        onToggle={() => toggleFilter("price")}
      >
        <div className="space-y-1 pt-1">
          {PRICE_RANGES.map((range) => (
            <button
              key={range.id}
              onClick={() => setActivePriceRange(range.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-200 cursor-pointer text-left ${
                activePriceRange === range.id
                  ? "bg-[#EAF2FF] text-[#4285F4] font-semibold"
                  : "text-slate-600 hover:bg-slate-50 font-medium"
              }`}
            >
              <span
                className={`h-3.5 w-3.5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                  activePriceRange === range.id ? "border-[#4285F4]" : "border-slate-300"
                }`}
              >
                {activePriceRange === range.id && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4285F4]" />
                )}
              </span>
              {range.label}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Brand Filter */}
      <FilterSection
        title="BRAND"
        filterKey="brand"
        expanded={expandedFilter.includes("brand")}
        onToggle={() => toggleFilter("brand")}
      >
        <div className="space-y-1 pt-1">
          {BRANDS.map((brand) => (
            <button
              key={brand}
              onClick={() => toggleBrand(brand)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-200 cursor-pointer text-left ${
                selectedBrands.includes(brand)
                  ? "bg-[#EAF2FF] text-[#4285F4] font-semibold"
                  : "text-slate-600 hover:bg-slate-50 font-medium"
              }`}
            >
              <span
                className={`h-3.5 w-3.5 rounded flex-shrink-0 border-2 flex items-center justify-center transition-all ${
                  selectedBrands.includes(brand)
                    ? "border-[#4285F4] bg-[#4285F4]"
                    : "border-slate-300"
                }`}
              >
                {selectedBrands.includes(brand) && <Check className="h-2 w-2 text-white" />}
              </span>
              {brand}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Trust badges */}
      <div className="pt-3 space-y-2">
        {[
          { icon: Truck, text: "Free Delivery on orders ₹5K+" },
          { icon: Shield, text: "Certified & Warranty Products" },
          { icon: Zap, text: "Same Day Setup Support" },
        ].map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 px-1 py-1">
            <div className="h-6 w-6 rounded-full bg-[#EAF2FF] flex items-center justify-center flex-shrink-0">
              <Icon className="h-3 w-3 text-[#4285F4]" />
            </div>
            <span className="text-[11px] text-slate-500 font-medium leading-tight">{text}</span>
          </div>
        ))}
      </div>
    </aside>
  );

  return (
    <section id="products" className="relative py-20 px-4 md:px-8 bg-white overflow-hidden">
      {/* Subtle background blobs */}
      <div className="absolute top-0 left-0 h-[400px] w-[400px] rounded-full bg-[#EAF6FF] opacity-60 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-[#F3EEFF] opacity-50 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">

        {/* ── Section Header ── */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 bg-[#EAF2FF] text-[#4285F4] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            <Zap className="h-3 w-3" /> Certified Catalog
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-3">
            Explore Our{" "}
            <span className="bg-gradient-to-r from-[#4285F4] via-[#7C3AED] to-[#0EA5E9] bg-clip-text text-transparent">
              Tech Collection
            </span>
          </h2>
          <p className="text-slate-500 text-sm max-w-xl mx-auto">
            Browse our curated selection of laptops, gaming PCs, and accessories — filtered to find exactly what you need.
          </p>
        </div>

        {/* ── Search + Sort bar ── */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-8">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search products, specs, brands…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-[#4285F4]/30 focus:border-[#4285F4] transition-all duration-200"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-4 pr-10 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#4285F4]/30 focus:border-[#4285F4] cursor-pointer transition-all"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
          </div>

          {/* Mobile filter toggle */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="sm:hidden flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#4285F4] text-white text-sm font-semibold"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
        </div>

        {/* ── Results count ── */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-slate-500">
            Showing <span className="font-bold text-slate-800">{filteredProducts.length}</span> of{" "}
            <span className="font-bold text-slate-800">{PRODUCTS.length}</span> products
          </p>
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="flex items-center gap-1.5 text-xs text-[#4285F4] font-semibold hover:underline"
            >
              <X className="h-3 w-3" /> Clear filters
            </button>
          )}
        </div>

        {/* ── Main Layout: Sidebar + Grid ── */}
        <div className="flex gap-8">

          {/* Desktop Sidebar */}
          <div className="hidden sm:block w-56 flex-shrink-0">
            <div className="sticky top-24 bg-white/80 backdrop-blur-md border border-slate-100 rounded-3xl p-5 shadow-sm">
              <Sidebar />
            </div>
          </div>

          {/* Mobile Sidebar Drawer */}
          <AnimatePresence>
            {sidebarOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm sm:hidden"
                  onClick={() => setSidebarOpen(false)}
                />
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ type: "spring", damping: 25 }}
                  className="fixed left-0 top-0 bottom-0 z-50 w-72 bg-white shadow-2xl p-6 overflow-y-auto sm:hidden"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-slate-800">Filters</h3>
                    <button onClick={() => setSidebarOpen(false)}>
                      <X className="h-5 w-5 text-slate-500" />
                    </button>
                  </div>
                  <Sidebar />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* ── Product Grid ── */}
          <div className="flex-1 min-w-0">
            <AnimatePresence mode="popLayout">
              {filteredProducts.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-24 text-center"
                >
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-lg font-bold text-slate-700 mb-1">No products found</h3>
                  <p className="text-slate-400 text-sm mb-4">Try adjusting your filters or search query.</p>
                  <button
                    onClick={clearAllFilters}
                    className="px-5 py-2 rounded-full bg-[#4285F4] text-white text-sm font-semibold hover:bg-[#3367d6] transition-colors"
                  >
                    Reset Filters
                  </button>
                </motion.div>
              ) : (
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredProducts.map((p, i) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      index={i}
                      wishlisted={wishlist.includes(p.id)}
                      onWishlist={() => toggleWishlist(p.id)}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────── FILTER SECTION ─────────────── */
function FilterSection({
  title,
  filterKey,
  expanded,
  onToggle,
  children,
}: {
  title: string;
  filterKey: string;
  expanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-slate-100 py-3">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between text-left cursor-pointer"
      >
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
          {title}
        </span>
        {expanded ? (
          <ChevronUp className="h-3.5 w-3.5 text-slate-400" />
        ) : (
          <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
        )}
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key={filterKey}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─────────────── PRODUCT CARD ─────────────── */
function ProductCard({
  product: p,
  index,
  wishlisted,
  onWishlist,
}: {
  product: Product;
  index: number;
  wishlisted: boolean;
  onWishlist: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-300 overflow-hidden flex flex-col"
    >
      {/* Google-style top accent line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#4285F4] via-[#34A853] to-[#FBBC05] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Image Area */}
      <div className="relative aspect-[4/3] bg-gradient-to-br from-[#EAF6FF] via-[#F3EEFF] to-[#EEF2FF] overflow-hidden">
        {/* Badge */}
        {p.badge && (
          <span
            className={`absolute top-3 left-3 z-20 bg-gradient-to-r ${p.badgeColor} text-[9px] font-black uppercase tracking-widest text-white px-2.5 py-1 rounded-full shadow-md`}
          >
            {p.badge}
          </span>
        )}

        {/* Out of stock overlay */}
        {!p.inStock && (
          <div className="absolute inset-0 z-10 bg-white/70 backdrop-blur-sm flex items-center justify-center">
            <span className="text-xs font-bold text-slate-500 border border-slate-300 px-3 py-1.5 rounded-full bg-white">
              Out of Stock
            </span>
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={(e) => { e.stopPropagation(); onWishlist(); }}
          className="absolute top-3 right-3 z-20 h-8 w-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-sm hover:scale-110 transition-transform duration-200"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              wishlisted ? "fill-red-500 text-red-500" : "text-slate-400"
            }`}
          />
        </button>

        {/* Product Image */}
        <div className="absolute inset-0 flex items-center justify-center p-6">
          {/* Orbit rings */}
          <div className="absolute h-32 w-32 rounded-full border border-[#4285F4]/10 animate-[spin_12s_linear_infinite] pointer-events-none" />
          <div className="absolute h-44 w-44 rounded-full border border-dashed border-[#7C3AED]/10 pointer-events-none" />
          <div className="relative w-full h-full drop-shadow-2xl group-hover:scale-110 transition-transform duration-500">
            <Image
              src={p.image}
              alt={p.title}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex-1 flex flex-col p-4 gap-3">

        {/* Brand + Rating */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#4285F4]">
            {p.brand}
          </span>
          <div className="flex items-center gap-1 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">
            <Star className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
            <span className="text-[10px] font-bold text-amber-700">{p.rating.toFixed(1)}</span>
            <span className="text-[10px] text-amber-500">({p.reviews})</span>
          </div>
        </div>

        {/* Product Title */}
        <h4 className="text-base font-bold text-slate-800 leading-snug group-hover:text-[#4285F4] transition-colors duration-200">
          {p.title}
        </h4>

        {/* Specs grid */}
        <div className="grid grid-cols-2 gap-x-2 gap-y-1">
          {p.specs.map((spec) => (
            <div key={spec} className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
              <div className="h-1.5 w-1.5 rounded-full bg-[#4285F4] flex-shrink-0" />
              <span className="truncate">{spec}</span>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {p.tags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] font-bold uppercase tracking-wider bg-slate-50 border border-slate-100 text-slate-400 px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-slate-100" />

        {/* Price + CTA */}
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black text-slate-800">{p.displayPrice}</span>
              {p.originalPrice && (
                <span className="text-xs text-slate-400 line-through">{p.originalPrice}</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {p.discount && (
                <span className="text-[10px] font-bold text-[#34A853] bg-green-50 px-1.5 py-0.5 rounded">
                  {p.discount}
                </span>
              )}
              <span className="text-[10px] text-[#4285F4] font-semibold">{p.emi}</span>
            </div>
          </div>

          <Link
            href={`/product/${p.id}`}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
              p.inStock
                ? "bg-[#4285F4] hover:bg-[#3367d6] text-white shadow-md shadow-[#4285F4]/20 hover:shadow-lg hover:scale-105 active:scale-95"
                : "bg-slate-100 text-slate-400 cursor-not-allowed pointer-events-none"
            }`}
          >
            View Detail <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
