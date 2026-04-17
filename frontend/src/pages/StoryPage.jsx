// pages/StoryPage.jsx
import { useEffect, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import heroBg from '../assets/images/heroBg.jpg'

// ─── TIMELINE DATA ───────────────────────────────────────────────────────────
const milestones = [
    {
        year: "2010",
        title: "The Beginning",
        desc: "FNJI was founded by designer Gao Guqi in Beijing. Rooted in the philosophy of 'Nature Bred, Home Nourished', the brand set out to craft clean, quiet furniture using wood and natural materials.",
    },
    {
        year: "2014",
        title: "Mantis Chair",
        desc: "The iconic Mantis Chair was introduced — a piece that became synonymous with FNJI's identity. Its clean lines and natural materials embodied the brand's quiet design language perfectly.",
    },
    {
        year: "2016",
        title: "Expanding Across China",
        desc: "FNJI opened flagship stores in Hangzhou, Shenzhen, Suzhou, Shanghai, and Chengdu — each designed to reflect its unique urban locale while honoring the brand's Eastern aesthetic roots.",
    },
    {
        year: "2018",
        title: "Oriental Modern",
        desc: "FNJI defined its signature design direction — 'Oriental Modern' — balancing the aesthetic relationships between East and West, tradition and modernity, memory and future.",
    },
    {
        year: "2020",
        title: "Dream Flow — 10th Anniversary",
        desc: "To mark a decade, FNJI held the spectacular 'Dream Flow' show at Beijing's Hey Town Art Center. A 20-meter conveyor belt carried ten years of iconic designs, accompanied by a cello performance and the unveiling of the Crest Line collection.",
    },
    {
        year: "2024",
        title: "A New Chapter",
        desc: "FNJI continues its exploration of meaningful living — crafting furniture that is quiet, grounded, and made for the modern home, carrying the unchanged original aspiration of its founding philosophy.",
    },
];

// ─── VALUES DATA ─────────────────────────────────────────────────────────────
const values = [
    {
        label: "梵 · FAN",
        title: "Clean & Tranquil",
        desc: "The character 梵 (Fan) in Chinese means clean, empty, and tranquil — the spiritual foundation of every piece FNJI creates.",
    },
    {
        label: "几 · JI",
        title: "Furniture with Purpose",
        desc: "The character 几 (Ji) means furniture. Together, 梵几 means clean and tranquil furniture — furniture that merges naturally into life.",
    },
    {
        label: "Nature Bred",
        title: "Material Honesty",
        desc: "FNJI preserves existing grains and textures in natural materials — capturing subtle details and a gentle touch that cold industrial manufacturing cannot replicate.",
    },
    {
        label: "Home Nourished",
        title: "Everyday Living",
        desc: "Every piece is designed to be practically used in life — not decoration, but a living partner that grows more meaningful with each passing year.",
    },
];

// ─── STORY PAGE ──────────────────────────────────────────────────────────────
const StoryPage = () => {
    useEffect(() => {
        AOS.init({ duration: 950, easing: "ease-out-cubic", once: true });
    }, []);

    return (
        <div className="min-h-screen bg-[#1c1a18] text-white">

            {/* ══ HERO ════════════════════════════════════════════════════════════ */}
            <section className="relative w-full min-h-[85vh] flex items-end overflow-hidden bg-[#1a1008]">
                <img
                    src="/assets/story-hero.jpg"
                    alt="FNJI Story"
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1008]/90 via-[#1a1008]/30 to-transparent" />

                {/* Decorative lines */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <svg viewBox="0 0 1200 900" className="absolute w-full h-full opacity-10">
                        <line x1="700" y1="0" x2="1200" y2="900" stroke="#c8b8aa" strokeWidth="0.8" />
                        <line x1="800" y1="0" x2="1300" y2="900" stroke="#c8b8aa" strokeWidth="0.8" />
                        <line x1="900" y1="0" x2="1400" y2="900" stroke="#c8b8aa" strokeWidth="0.8" />
                    </svg>
                </div>

                <div className="relative z-10 w-full px-8 md:px-20 pb-20">
                    <div
                        data-aos="fade-right"
                        data-aos-delay="100"
                        className="flex items-center gap-2 text-[#c8b8aa] text-sm tracking-widest mb-6"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c8b8aa]" />
                        <span>Our Story</span>
                    </div>
                    <h1
                        data-aos="fade-up"
                        data-aos-delay="220"
                        className="font-light leading-tight text-white"
                        style={{
                            fontSize: "clamp(2.8rem, 7vw, 4rem)",
                            fontFamily: "serif",
                            maxWidth: "900px",
                        }}
                    >
                        A Lifestyle Furniture Brand Defined by Simplicity, Nature, and Meaningful Design.
                    </h1>
                    <p
                        data-aos="fade-up"
                        data-aos-delay="380"
                        className="mt-8 text-[#9a9088] text-sm leading-relaxed max-w-[480px]"
                    >
                        Founded in 2010 by Gao Guqi in Beijing, FNJI has spent over a decade
                        crafting furniture that is quiet, grounded, and made for modern living.
                    </p>
                </div>
            </section>

            {/* ══ BRAND NAME MEANING ═══════════════════════════════════════════════ */}
            <section className="border-b border-[#2e2b28]">
                <div className="flex flex-col md:flex-row">
                    {/* Left label */}
                    <div
                        data-aos="fade-right"
                        data-aos-delay="100"
                        className="flex items-start gap-2 text-sm tracking-widest text-[#6b6560] md:w-[260px] md:border-r border-[#2e2b28] px-8 py-12 shrink-0"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6b6560] mt-1.5 shrink-0" />
                        <span>The Name</span>
                    </div>
                    {/* Right content */}
                    <div className="flex-1 px-8 md:px-16 py-12">
                        <div
                            data-aos="fade-up"
                            data-aos-delay="150"
                            className="flex flex-col md:flex-row items-start gap-12"
                        >
                            {/* Big Chinese characters */}
                            <div className="shrink-0 text-center">
                                <p
                                    className="text-white font-light"
                                    style={{ fontSize: "clamp(5rem, 12vw, 10rem)", fontFamily: "serif", lineHeight: 1 }}
                                >
                                    梵几
                                </p>
                                <p className="text-[#6b6560] text-xs tracking-[0.4em] mt-2">FNJI</p>
                            </div>
                            {/* Explanation */}
                            <div className="flex flex-col gap-5 max-w-[480px] pt-4">
                                <p className="text-[#c8c0b8] text-sm leading-relaxed">
                                    <span className="text-white font-normal">梵 (Fan)</span> in Chinese
                                    means clean, empty, and tranquil. <span className="text-white font-normal">几 (Ji)</span> means
                                    furniture. Together, <span className="text-white font-normal">梵几 (FNJI)</span> means
                                    clean and tranquil furniture.
                                </p>
                                <p className="text-[#9a9088] text-sm leading-relaxed">
                                    FNJI also carries a homonym in Chinese meaning "simple furniture" —
                                    furniture that can be practically used in life and naturally merged
                                    into the everyday.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══ CORE VALUES GRID ═════════════════════════════════════════════════ */}
            <section className="border-b border-[#2e2b28]">
                <div className="flex flex-col md:flex-row">
                    {/* Left label */}
                    <div
                        data-aos="fade-right"
                        data-aos-delay="100"
                        className="flex items-start gap-2 text-sm tracking-widest text-[#6b6560] md:w-[260px] md:border-r border-[#2e2b28] px-8 py-12 shrink-0"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6b6560] mt-1.5 shrink-0" />
                        <span>Our Values</span>
                    </div>

                    {/* Values grid */}
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 border-l border-[#2e2b28]">
                        {values.map((v, i) => (
                            <div
                                key={v.label}
                                data-aos="fade-up"
                                data-aos-delay={100 + i * 120}
                                className={`px-8 md:px-12 py-10 border-[#2e2b28] ${i < 2 ? "border-b" : ""
                                    } ${i % 2 === 0 ? "border-r" : ""}`}
                            >
                                <p className="text-xs tracking-[0.3em] uppercase text-[#6b6560] mb-3">{v.label}</p>
                                <h3
                                    className="text-white font-light mb-3"
                                    style={{ fontSize: "clamp(1.2rem, 2vw, 1.6rem)", fontFamily: "serif" }}
                                >
                                    {v.title}
                                </h3>
                                <p className="text-sm text-[#9a9088] leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══ PHILOSOPHY IMAGE BLOCK ═══════════════════════════════════════════ */}
            <section
                data-aos="fade-up"
                className="relative w-full h-[55vh] min-h-[340px] overflow-hidden border-b border-[#2e2b28]"
            >
                <img
                    src={heroBg}
                    alt="FNJI Philosophy"
                    loading="lazy"
                    className="w-full h-full object-cover opacity-60 hover:opacity-70 transition-opacity duration-700 hover:scale-105 transition-transform"
                    style={{ transition: "opacity 0.7s, transform 0.7s" }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#1a1008]/60 to-transparent" />
                <div className="absolute inset-0 flex items-center px-8 md:px-20">
                    <blockquote
                        data-aos="fade-right"
                        data-aos-delay="200"
                        className="font-light text-white max-w-[560px]"
                        style={{ fontSize: "clamp(1.5rem, 3vw, 2.8rem)", fontFamily: "serif", lineHeight: 1.3 }}
                    >
                        "The strength of design is employed to balance the relationships between
                        East and West, tradition and modernity, memory and future."
                    </blockquote>
                </div>
            </section>

            {/* ══ TIMELINE ════════════════════════════════════════════════════════ */}
            <section className="border-b border-[#2e2b28]">
                <div className="flex flex-col md:flex-row">
                    {/* Left label */}
                    <div
                        data-aos="fade-right"
                        data-aos-delay="100"
                        className="flex items-start gap-2 text-sm tracking-widest text-[#6b6560] md:w-[260px] md:border-r border-[#2e2b28] px-8 py-12 shrink-0"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6b6560] mt-1.5 shrink-0" />
                        <span>Our Journey</span>
                    </div>

                    {/* Timeline list */}
                    <div className="flex-1 px-8 md:px-16 py-12 flex flex-col divide-y divide-[#2e2b28]">
                        {milestones.map((m, i) => (
                            <div
                                key={m.year}
                                data-aos="fade-up"
                                data-aos-delay={i * 100}
                                className="flex flex-col md:flex-row gap-4 md:gap-12 py-8 group"
                            >
                                {/* Year */}
                                <p
                                    className="text-[#6b6560] font-light shrink-0 md:w-[80px] group-hover:text-white transition-colors duration-300"
                                    style={{ fontFamily: "serif", fontSize: "1.1rem" }}
                                >
                                    {m.year}
                                </p>
                                {/* Content */}
                                <div>
                                    <h4
                                        className="text-white font-light mb-2"
                                        style={{ fontSize: "clamp(1rem, 2vw, 1.4rem)", fontFamily: "serif" }}
                                    >
                                        {m.title}
                                    </h4>
                                    <p className="text-sm text-[#9a9088] leading-relaxed max-w-[520px]">
                                        {m.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══ FOUNDER NOTE ════════════════════════════════════════════════════ */}
            <section className="border-b border-[#2e2b28]">
                <div className="flex flex-col md:flex-row">
                    {/* Left label */}
                    <div
                        data-aos="fade-right"
                        data-aos-delay="100"
                        className="flex items-start gap-2 text-sm tracking-widest text-[#6b6560] md:w-[260px] md:border-r border-[#2e2b28] px-8 py-12 shrink-0"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6b6560] mt-1.5 shrink-0" />
                        <span>From the Founder</span>
                    </div>

                    <div className="flex-1 px-8 md:px-16 py-14 flex flex-col gap-6 max-w-[680px]">
                        <p
                            data-aos="fade-up"
                            data-aos-delay="150"
                            className="text-[#c8c0b8] text-base leading-relaxed"
                            style={{ fontFamily: "serif" }}
                        >
                            "We started with a simple belief — that furniture should be honest,
                            quiet, and made from materials that nature has already perfected.
                            Ten years on, that belief has never changed."
                        </p>
                        <p
                            data-aos="fade-up"
                            data-aos-delay="280"
                            className="text-sm text-[#9a9088] leading-relaxed"
                        >
                            "The thousands of years of cultural heritage of China have provided
                            rich treasure to original design. From FNJI, we have seen more
                            possibilities of Chinese design. Let's embrace the future."
                        </p>
                        <div data-aos="fade-up" data-aos-delay="380" className="mt-2">
                            <p className="text-white text-sm tracking-widest">Gao Guqi</p>
                            <p className="text-[#6b6560] text-xs tracking-widest mt-1">Founder, FNJI · Est. 2010</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ══ CTA BLOCK ═══════════════════════════════════════════════════════ */}
            <section
                data-aos="fade-up"
                className="px-8 md:px-20 py-20 flex flex-col md:flex-row items-start md:items-end justify-between gap-10"
            >
                <h2
                    className="font-light text-white leading-tight"
                    style={{ fontSize: "clamp(2rem, 4.5vw, 3.8rem)", fontFamily: "serif", maxWidth: "600px" }}
                >
                    Experience furniture that lives as quietly as you do.
                </h2>
                <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                    <a
                        href="#"
                        className="border border-white/30 text-white text-xs tracking-widest px-8 py-4 rounded-full hover:bg-white hover:text-[#1a1008] transition-all duration-300 text-center"
                    >
                        Explore Collections
                    </a>
                    <a
                        href="#"
                        className="bg-white text-[#1a1008] text-xs tracking-widest px-8 py-4 rounded-full hover:bg-[#f5f0eb] transition-all duration-300 text-center"
                    >
                        Contact Us
                    </a>
                </div>
            </section>

        </div>
    );
};

export default StoryPage;