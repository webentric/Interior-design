// pages/CollectionPage.jsx
import { useEffect, useState } from "react";
import { Heart, SlidersHorizontal, ChevronDown } from "lucide-react";
import { products } from "../assets/data.js";
import AOS from "aos";
import "aos/dist/aos.css";

const categories = ["All", "Seating", "Tables", "Storage", "Bedroom", "Lighting"];

const Collections = () => {
    const [activeCategory, setActiveCategory] = useState("All");
    const [hoveredId, setHoveredId] = useState(null);
    const [wishlisted, setWishlisted] = useState([]);

    useEffect(() => {
        AOS.init({ duration: 900, easing: "ease-out-cubic", once: true });
    }, []);

    const filtered =
        activeCategory === "All"
            ? products
            : products.filter((p) => p.category === activeCategory);

    const toggleWishlist = (id) =>
        setWishlisted((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        );

    return (
        <div className="min-h-screen bg-white text-[#1a1008]">

            {/* ── PAGE HEADER ───────────────────────────────────── */}
            <section className="px-8 md:px-20 pt-16 pb-6 border-b border-[#e0d8d0]">
                <div
                    data-aos="fade-right"
                    data-aos-delay="100"
                    className="flex items-center gap-2 text-sm tracking-widest text-[#1a1008] mb-5"
                >
                    <span className="w-2 h-2 rounded-full bg-[#1a1008]" />
                    <span>Our Collections</span>
                </div>

                <h1
                    data-aos="fade-up"
                    data-aos-delay="200"
                    className="font-normal leading-tight"
                    style={{
                        fontSize: "clamp(2rem, 5vw, 4rem)",
                        fontFamily: "serif",
                        maxWidth: "700px",
                    }}
                >
                    A Clean and Quiet Furniture Crafted from Natural Materials for
                    Meaningful Living.
                </h1>
            </section>

            {/* ── FILTER BAR ────────────────────────────────────── */}
            <div className="sticky top-[90px] z-40 bg-white border-b border-[#e0d8d0]">
                <div className="px-8 md:px-20 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

                    {/* Category pills */}
                    <div data-aos="fade-up" data-aos-delay="100" className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 text-xs tracking-widest rounded-full border transition-all duration-200 ${activeCategory === cat
                                    ? "bg-[#1a1008] text-white border-[#1a1008]"
                                    : "bg-white text-[#1a1008] border-[#d0c8bf] hover:border-[#1a1008]"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Sort */}
                    <div
                        data-aos="fade-up"
                        data-aos-delay="200"
                        className="flex items-center gap-4"
                    >
                        <button className="flex items-center gap-2 text-xs tracking-widest text-[#7a6f65] hover:text-[#1a1008] transition-colors">
                            <SlidersHorizontal size={14} />
                            Filter
                        </button>
                        <div className="flex items-center gap-1 text-xs tracking-widest text-[#7a6f65] border border-[#d0c8bf] px-3 py-2 rounded cursor-pointer hover:border-[#1a1008] transition-colors">
                            Sort: Featured
                            <ChevronDown size={12} className="ml-1" />
                        </div>
                    </div>
                </div>
            </div>

            {/* ── PRODUCT GRID ──────────────────────────────────── */}
            <div className="px-8 md:px-20 py-14">

                {/* Count */}
                <p
                    data-aos="fade-up"
                    className="text-xs tracking-widest text-[#7a6f65] mb-8"
                >
                    {filtered.length} PRODUCTS
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-48 gap-y-12">
                    {filtered.map((product, index) => (
                        <div
                            key={product.id}
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                            className="group flex flex-col gap-3"
                            onMouseEnter={() => setHoveredId(product.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            {/* Image */}
                            <div className="relative overflow-hidden aspect-3/4">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    loading="lazy"
                                    width={400}
                                    height={550}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Badge */}
                                {product.tag && (
                                    <span className="absolute top-4 left-4 text-[10px] tracking-widest uppercase bg-white text-[#1a1008] px-3 py-1">
                                        {product.tag}
                                    </span>
                                )}

                                {/* Wishlist */}
                                <button
                                    onClick={() => toggleWishlist(product.id)}
                                    aria-label="Wishlist"
                                    className={`absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full transition-all duration-200 ${wishlisted.includes(product.id)
                                        ? "bg-[#1a1008] text-white opacity-100"
                                        : "bg-white/80 text-[#1a1008] opacity-0 group-hover:opacity-100"
                                        }`}
                                >
                                    <Heart
                                        size={14}
                                        fill={wishlisted.includes(product.id) ? "currentColor" : "none"}
                                    />
                                </button>

                                {/* Explore hover button */}
                                <div
                                    className={`absolute inset-0 flex items-end justify-center pb-8 transition-opacity duration-300 ${hoveredId === product.id ? "opacity-100" : "opacity-0"
                                        }`}
                                >
                                    <button className="bg-white text-[#1a1008] text-xs tracking-widest px-6 py-3 rounded-full shadow-md hover:bg-[#f5f0eb] transition-all duration-200">
                                        Explore Product
                                    </button>
                                </div>
                            </div>

                            {/* Name + Category */}
                            <div>
                                <p className="text-sm text-[#1a1008] tracking-wide">{product.name}</p>
                                <p className="text-xs text-[#9a8f85] tracking-widest mt-0.5">{product.category}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Load More */}
                <div data-aos="fade-up" className="flex justify-center mt-16">
                    <button className="border border-[#1a1008] text-[#1a1008] text-xs tracking-widest px-10 py-4 rounded-full hover:bg-[#1a1008] hover:text-white transition-all duration-300">
                        Load More
                    </button>
                </div>
            </div>

            {/* ── BOTTOM DIVIDER ────────────────────────────────── */}
            <hr className="border-t border-[#e0d8d0] mx-8 md:mx-20" />
        </div>
    );
};

export default Collections;