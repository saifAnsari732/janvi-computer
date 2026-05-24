import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { ArrowLeft, Star, Shield, Truck, Zap, ShoppingCart } from "lucide-react";

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const product = PRODUCTS.find((p) => p.id === parseInt(params.id));

  if (!product) {
    notFound();
  }

  const whatsappText = `Hi Janvi Computer! I'm interested in the ${product.title} for ${product.displayPrice}. Is it available?`;

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <Link 
          href="/#products" 
          className="inline-flex items-center gap-2 text-slate-500 hover:text-[#4285F4] transition-colors font-medium mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Catalog
        </Link>

        <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col lg:flex-row gap-12">
          
          {/* Left: Image Gallery */}
          <div className="flex-1">
            <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square bg-gradient-to-br from-[#EAF6FF] to-[#F3EEFF] rounded-[2rem] overflow-hidden flex items-center justify-center p-8 lg:p-12">
              <div className="absolute inset-0 bg-white/40 mix-blend-overlay pointer-events-none" />
              
              {/* Product Image */}
              <div className="relative w-full h-full drop-shadow-2xl">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-contain"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              {/* Badge */}
              {product.badge && (
                <div className={`absolute top-6 left-6 bg-gradient-to-r ${product.badgeColor} px-4 py-1.5 rounded-full text-xs font-black tracking-widest text-white uppercase shadow-lg`}>
                  {product.badge}
                </div>
              )}
            </div>
            
            {/* Trust Badges below image */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { icon: Shield, title: "1 Year Warranty", desc: "Official Brand Warranty" },
                { icon: Truck, title: "Free Delivery", desc: "On orders above ₹5K" },
                { icon: Zap, title: "Fast Setup", desc: "Same day installation" },
              ].map((b, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-2 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <div className="h-10 w-10 rounded-full bg-[#EAF2FF] text-[#4285F4] flex items-center justify-center">
                    <b.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-bold text-slate-800 uppercase tracking-wider">{b.title}</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="flex-1 flex flex-col justify-center">
            
            {/* Category & Brand */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-extrabold tracking-widest text-[#4285F4] uppercase bg-[#EAF2FF] px-3 py-1 rounded-full">
                {product.brand}
              </span>
              <span className="text-xs font-semibold text-slate-400 capitalize">
                {product.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-[1.1] mb-6">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-100 px-3 py-1 rounded-full">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="text-sm font-bold text-amber-700">{product.rating.toFixed(1)}</span>
                <span className="text-sm text-amber-500">({product.reviews} reviews)</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm font-medium">
                {product.inStock ? (
                  <span className="text-emerald-600 flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" /> In Stock
                  </span>
                ) : (
                  <span className="text-rose-500 flex items-center gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-rose-500" /> Out of Stock
                  </span>
                )}
              </div>
            </div>

            {/* Price block */}
            <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-100 mb-8">
              <div className="flex items-end gap-3 mb-2">
                <span className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
                  {product.displayPrice}
                </span>
                {product.originalPrice && (
                  <span className="text-xl sm:text-2xl text-slate-400 line-through font-medium mb-1">
                    {product.originalPrice}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 mt-4">
                {product.discount && (
                  <span className="text-xs font-black uppercase tracking-widest text-[#34A853] bg-green-100 px-3 py-1 rounded-md">
                    {product.discount}
                  </span>
                )}
                {product.emi && (
                  <span className="text-sm font-semibold text-[#4285F4]">
                    {product.emi}
                  </span>
                )}
              </div>
            </div>

            {/* Specs */}
            <div className="mb-10">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Key Specifications</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                {product.specs.map((spec, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="h-6 w-6 rounded-full bg-[#EAF2FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="h-2 w-2 rounded-full bg-[#4285F4]" />
                    </div>
                    <span className="text-slate-600 font-medium">{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mt-auto">
              <a
                href={`https://wa.me/917897629386?text=${encodeURIComponent(whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-base font-bold transition-all duration-300 ${
                  product.inStock
                    ? "bg-[#4285F4] hover:bg-[#3367d6] text-white shadow-xl shadow-[#4285F4]/20 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#4285F4]/30"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed"
                }`}
              >
                <ShoppingCart className="h-5 w-5" />
                {product.inStock ? "Buy Now via WhatsApp" : "Currently Unavailable"}
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
