// components/HeroSection.jsx
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import heroBg from "../assets/images/heroBg.jpg"

const Hero = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            easing: "ease-out-cubic",
            once: true,
        });
    }, []);

    return (
        <section className="relative w-full h-screen overflow-hidden bg-[#1a1008]">

            {/* Background Image with dark overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroBg} // replace with your actual image
                    alt="Interior living room"
                    className="w-full h-full object-cover opacity-70"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#1a1008]/90 via-[#1a1008]/40 to-transparent" />
            </div>

            {/* Decorative diagonal lines (top-right) */}
            <div className="absolute top-0 right-0 w-1/2 h-full z-10 pointer-events-none overflow-hidden">
                <svg
                    viewBox="0 0 600 900"
                    className="absolute top-0 right-0 w-full h-full opacity-20"
                    preserveAspectRatio="xMaxYMin meet"
                >
                    <line x1="600" y1="0" x2="200" y2="900" stroke="#c8b8aa" strokeWidth="0.8" />
                    <line x1="650" y1="0" x2="250" y2="900" stroke="#c8b8aa" strokeWidth="0.8" />
                    <line x1="700" y1="0" x2="300" y2="900" stroke="#c8b8aa" strokeWidth="0.8" />
                </svg>
            </div>

            {/* Hero Content */}
            <div className="absolute z-20 flex flex-col justify-between h-full">

                {/* Big Headline */}
                <div className="flex items-center flex-1 px-8 md:px-16 lg:px-20 pt-24">
                    <div>
                        <h1
                            className="text-white font-light leading-tight tracking-tight"
                            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", fontFamily: "serif" }}
                        >
                            <span
                                data-aos="fade-right"
                                data-aos-delay="100"
                                className="block"
                            >
                                Natural Furniture
                            </span>
                            <span
                                data-aos="fade-right"
                                data-aos-delay="300"
                                className="block"
                            >
                                for Modern Living
                            </span>
                        </h1>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 px-8 md:px-16 lg:px-20 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

                    {/* Left — Slide Label */}
                    <div
                        data-aos="fade-up"
                        data-aos-delay="500"
                        className="flex items-center gap-3 text-[#c8b8aa]"
                    >
                        <span className="w-2 h-2 rounded-full bg-[#c8b8aa] inline-block" />
                        <span className="text-sm tracking-widest uppercase">Natural Balance</span>
                    </div>

                    {/* Center — Description + CTA */}
                    <div
                        data-aos="fade-up"
                        data-aos-delay="600"
                        className="max-w-sm"
                    >
                        <p className="text-[#c8b8aa] text-sm leading-relaxed mb-4">
                            FNJI — Meaningful Furniture Designed for a Balanced Modern
                            Lifestyle. Crafted from natural materials, each piece brings calm,
                            elegance, and harmony into your home.
                        </p>
                        <a
                            href="#about"
                            className="inline-block border border-white/40 text-white text-sm tracking-widest px-8 py-3 hover:bg-white hover:text-[#1a1008] transition-all duration-300"
                        >
                            About FNJI
                        </a>
                    </div>

                    {/* Right — Prev / Next Arrows */}
                    <div
                        data-aos="fade-up"
                        data-aos-delay="700"
                        className="flex items-center gap-3 ml-auto"
                    >
                        <button
                            aria-label="Previous slide"
                            className="w-12 h-12 border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-300"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>
                        <button
                            aria-label="Next slide"
                            className="w-12 h-12 border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-all duration-300"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;