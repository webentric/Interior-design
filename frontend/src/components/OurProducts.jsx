// components/ProductsSection.jsx
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import product_1 from '../assets/images/product-1.jpg'
import product_2 from '../assets/images/product-2.jpg'
import product_3 from '../assets/images/product-3.jpg'
import { Link } from "react-router-dom";

const products = [
    {
        id: 1,
        name: "H-shaped Side Table",
        image: product_1, // replace with your image
    },
    {
        id: 2,
        name: "Mantis Chair",
        image: product_2, // replace with your image
    },
    {
        id: 3,
        name: "Moon Tides Bedside Cabinet",
        image: product_3, // replace with your image
    },
];

const OurProducts = () => {
    const [hoveredId, setHoveredId] = useState(null);

    useEffect(() => {
        AOS.init({
            duration: 900,
            easing: "ease-out-cubic",
            once: true,
        });
    }, []);

    return (
        <section className="w-full bg-white text-[#1a1008] py-16 px-6 md:px-12 lg:px-20" >

            {/* Top Row: Label + Heading */}
            <div className="flex flex-col md:flex-row gap-6 md:gap-16 mb-6">

                {/* Left Label */}
                <div
                    data-aos="fade-right"
                    data-aos-delay="100"
                    className="flex items-center gap-2 text-sm text-[#1a1008] tracking-widest whitespace-nowrap pt-2"
                >
                    <span className="w-2 h-2 rounded-full bg-[#1a1008] inline-block" />
                    <span>Our Products</span>
                </div>

                {/* Right Heading */}
                <h2
                    data-aos="fade-up"
                    data-aos-delay="200"
                    className="text-[#1a1008] font-normal leading-tight"
                    style={{
                        fontSize: "clamp(1.8rem, 4vw, 3.2rem)",
                        fontFamily: "serif",
                        maxWidth: "700px",
                    }}
                >
                    A Clean and Quiet Furniture Crafted from Natural Materials for
                    Meaningful Living.
                </h2>
            </div>

            {/* Divider */}
            <hr className="border-t border-[#e0d8d0] mb-10" />

            {/* Products Grid + CTA */}
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-x-20 items-start">

                {/* CTA Button (left on desktop, bottom on mobile) */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="300"
                    className="lg:w-48 flex-shrink-0 flex items-end lg:items-start lg:pt-4"
                >
                    <Link to='/collections'>
                        <button className="bg-[#1a1008] text-white text-sm tracking-widest px-6 py-4 rounded-full hover:bg-[#3b2c22] transition-all duration-300 whitespace-nowrap">
                            Explore the Collection
                        </button>
                    </Link>

                </div>

                {/* Product Cards */}
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-x-30">
                    {products.map((product, index) => (
                        <div
                            key={product.id}
                            data-aos="fade-up"
                            data-aos-delay={300 + index * 150}
                            className="group flex flex-col gap-3"
                            onMouseEnter={() => setHoveredId(product.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            {/* Image Container */}
                            <div className="relative overflow-hidden aspect-[3/4] bg-[#f5f0eb]">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    loading="lazy"
                                />

                                {/* Hover Overlay Button */}
                                <div
                                    className={`absolute inset-0 flex items-end justify-center pb-8 transition-opacity duration-300 ${hoveredId === product.id ? "opacity-100" : "opacity-0"
                                        }`}
                                >

                                    <Link to="" >  {/* //enter whatsapp link */}
                                        <button className="bg-white text-[#1a1008] text-sm tracking-widest px-6 py-3 rounded-full hover:bg-[#f5f0eb] transition-all duration-200 shadow-md">
                                            Get Quote
                                        </button>
                                    </Link>
                                </div>
                            </div>

                            {/* Product Name */}
                            <p className="text-sm text-[#1a1008] tracking-wide">{product.name}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Divider */}
            <hr className="border-t border-[#e0d8d0] mt-12" />
        </section>
    );
};

export default OurProducts;