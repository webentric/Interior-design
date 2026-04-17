// components/AboutSection.jsx
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import video from '../assets/video.mp4'

const About = () => {
    useEffect(() => {
        AOS.init({ duration: 900, easing: "ease-out-cubic", once: true });
    }, []);

    return (
        <section className="w-full bg-[#1c1a18] text-white">

            {/* ── ROW 1: Label + Big Heading ───────────────────── */}
            <div className="flex flex-col md:flex-row border-b border-[#2e2b28] px-8 md:px-0">

                {/* Left label */}
                <div
                    data-aos="fade-right"
                    data-aos-delay="100"
                    className="flex items-start gap-2 text-sm tracking-widest text-white md:w-[260px] md:border-r border-[#2e2b28] px-8 py-12 shrink-0"
                >
                    <span className="w-2 h-2 rounded-full bg-white mt-1.5 shrink-0" />
                    <span>Our Story</span>
                </div>

                {/* Right heading */}
                <div className="flex-1 px-8 md:px-16 py-12">
                    <h2
                        data-aos="fade-up"
                        data-aos-delay="200"
                        className="font-normal leading-tight text-white"
                        style={{
                            fontSize: "clamp(1.8rem, 4vw, 3.5rem)",
                            fontFamily: "serif",
                            maxWidth: "800px",
                        }}
                    >
                        A Lifestyle Furniture Brand Defined by Simplicity, Nature, and
                        Meaningful Design, Crafted for Modern Living.
                    </h2>
                </div>
            </div>

            {/* ── ROW 2: Philosophy + Video ────────────────────── */}
            <div className="flex flex-col md:flex-row border-b border-[#2e2b28]">

                {/* Left: Philosophy text */}
                <div className="flex-1 flex flex-col md:flex-row border-r border-[#2e2b28]">

                    {/* Label */}
                    <div
                        data-aos="fade-right"
                        data-aos-delay="100"
                        className="text-xs tracking-widest text-[#6b6560] md:w-[260px] px-8 py-10 shrink-0 border-b md:border-b-0 md:border-r border-[#2e2b28]"
                    >
                        Our Philosophy
                    </div>

                    {/* Text */}
                    <div
                        data-aos="fade-up"
                        data-aos-delay="200"
                        className="px-8 md:px-12 py-10 flex flex-col justify-center"
                    >
                        <p className="text-sm text-white tracking-wide leading-relaxed">
                            We combine several meanings
                        </p>
                        <p className="text-sm text-[#6b6560] tracking-wide leading-relaxed mt-1">
                            Our approach draws from Eastern aesthetics—simplicity, balance, and intention—to create experiences that last.
                        </p>
                    </div>
                </div>

                {/* Right: Video thumbnail */}
                <div
                    data-aos="fade-left"
                    data-aos-delay="300"
                    className="md:w-[380px] shrink-0 relative overflow-hidden bg-[#2a2420] group cursor-pointer"
                    style={{ minHeight: "300px" }}
                >
                    <video
                        className="w-full h-full object-cover"
                        autoPlay
                        loop
                        muted
                        playsInline
                    >
                        <source src={video} type="video/mp4" />
                    </video>

                </div>
            </div>

            {/* ── ROW 3: Description + Decorative Lines + Keywords ── */}
            <div className="flex flex-col md:flex-row min-h-[280px] relative overflow-hidden">

                {/* Decorative diagonal SVG lines */}
                <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                    <svg
                        viewBox="0 0 1060 300"
                        className="absolute w-full h-full opacity-10"
                        preserveAspectRatio="xMidYMid meet"
                    >
                        <line x1="300" y1="0" x2="900" y2="300" stroke="#c8b8aa" strokeWidth="0.8" />
                        <line x1="370" y1="0" x2="970" y2="300" stroke="#c8b8aa" strokeWidth="0.8" />
                        <line x1="440" y1="0" x2="1040" y2="300" stroke="#c8b8aa" strokeWidth="0.8" />
                        <line x1="510" y1="0" x2="1110" y2="300" stroke="#c8b8aa" strokeWidth="0.8" />
                    </svg>
                </div>

                {/* Left: Brand description + CTA */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="100"
                    className="relative z-10 md:w-1/2 px-8 py-14 flex flex-col justify-between border-r border-[#2e2b28]"
                >
                    <p className="text-sm text-[#9a9088] leading-relaxed max-w-[320px]">
                        Founded in 2010, FNJI Is a Lifestyle Aesthetics Brand Rooted in
                        Oriental Modern Values. Guided by Nature Bred, Home Nourished, FNJI
                        Crafts Clean, Quiet Furniture Using Wood and Natural Materials for
                        Meaningful Everyday Living.
                    </p>
                    <div className="mt-10">
                        <button className="bg-white text-[#1a1008] text-xs tracking-widest px-7 py-4 rounded-full hover:bg-[#f5f0eb] transition-all duration-300">
                            View Our Story
                        </button>
                    </div>
                </div>

                {/* Right: Stacked keywords */}
                <div
                    className="relative z-10 md:w-1/2 px-8 md:px-16 py-14 flex flex-col justify-center gap-3"
                >
                    {[
                        { text: "Oriental Modern", active: true, delay: 200 },
                        { text: "Natural Living", active: false, delay: 350 },
                        { text: "Quiet Meaning", active: false, delay: 500 },
                    ].map(({ text, active, delay }) => (
                        <p
                            key={text}
                            data-aos="fade-left"
                            data-aos-delay={delay}
                            className="font-normal leading-tight transition-colors duration-300"
                            style={{
                                fontSize: "clamp(1.4rem, 3vw, 2.6rem)",
                                fontFamily: "serif",
                                color: active ? "#ffffff" : "#3a3530",
                            }}
                        >
                            {text}
                        </p>
                    ))}
                </div>
            </div>

        </section>
    );
};

export default About;