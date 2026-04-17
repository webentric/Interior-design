// pages/NewsPage.jsx
import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import news_main from '../assets/images/news-main.jpg'
import news_1 from '../assets/images/news-1.jpg'
import news_2 from '../assets/images/news-2.jpg'
import news_3 from '../assets/images/news-3.jpg'
import news_4 from '../assets/images/news-4.jpg'
import news_5 from '../assets/images/news-5.jpg'
import news_6 from '../assets/images/news-6.jpg'
import news_7 from '../assets/images/news-7.jpg'

// ─── DATA ────────────────────────────────────────────────────────────────────
const categories = ["All", "Brand News", "Design", "Collections", "Events", "Press"];

const news = [
    {
        id: 1,
        category: "Collections",
        tag: "New",
        date: "April 12, 2026",
        title: "Introducing the Moon Tides Collection — Furniture Shaped by Water and Time",
        excerpt:
            "The Moon Tides collection draws inspiration from the gentle rhythm of tidal movement — soft curves, warm walnut, and quiet elegance for the modern home.",
        image: news_main,
        featured: true,
    },
    {
        id: 2,
        category: "Events",
        tag: "",
        date: "March 28, 2026",
        title: "FNJI at Design Shanghai 2026 — A Decade of Natural Living",
        excerpt:
            "FNJI presented its latest works at Design Shanghai 2026, exploring the intersection of Eastern philosophy and contemporary furniture making.",
        image: news_1,
        featured: false,
    },
    {
        id: 3,
        category: "Design",
        tag: "",
        date: "March 10, 2026",
        title: "The Philosophy Behind the Mantis Chair — Form Follows Stillness",
        excerpt:
            "Our design team reflects on the creative process behind the iconic Mantis Chair — a piece that has defined FNJI's visual language for over a decade.",
        image: news_2,
        featured: false,
    },
    {
        id: 4,
        category: "Brand News",
        tag: "Update",
        date: "February 20, 2026",
        title: "FNJI Opens New Studio Space in Hangzhou",
        excerpt:
            "Our newest studio in Hangzhou is now open — a calm, light-filled space nestled among bamboo gardens, designed to reflect the brand's ethos of natural living.",
        image: news_3,
        featured: false,
    },
    {
        id: 5,
        category: "Press",
        tag: "",
        date: "February 5, 2026",
        title: "FNJI Featured in Wallpaper* Magazine's 2026 Design Directory",
        excerpt:
            "Wallpaper* Magazine has included FNJI in its prestigious 2026 Design Directory, recognising the brand's contribution to contemporary Oriental Modern design.",
        image: news_4,
        featured: false,
    },
    {
        id: 6,
        category: "Collections",
        tag: "",
        date: "January 18, 2026",
        title: "H-shaped Side Table — The Story Behind the Shape",
        excerpt:
            "A deep dive into the origins of the H-shaped Side Table — how a single geometry became one of FNJI's most beloved and enduring designs.",
        image: news_5,
        featured: false,
    },
    {
        id: 7,
        category: "Design",
        tag: "",
        date: "December 3, 2025",
        title: "Wood, Grain, and Time — How FNJI Selects Its Materials",
        excerpt:
            "Every plank of walnut and oak at FNJI is hand-selected. Our craftspeople share the principles that guide how we choose the materials that become your furniture.",
        image: news_6,
        featured: false,
    },
    {
        id: 8,
        category: "Events",
        tag: "",
        date: "November 14, 2025",
        title: "Dream Flow Exhibition Returns — Celebrating 15 Years of FNJI",
        excerpt:
            "Following the legendary 2020 Dream Flow show, FNJI returns with a new exhibition marking 15 years of quiet design, craft, and Eastern Modern living.",
        image: news_7,
        featured: false,
    },
];

// ─── NEWS PAGE ───────────────────────────────────────────────────────────────
const News = () => {
    const [activeCategory, setActiveCategory] = useState("All");

    useEffect(() => {
        AOS.init({ duration: 900, easing: "ease-out-cubic", once: true });
    }, []);

    const featured = news.find((n) => n.featured);
    const filtered =
        activeCategory === "All"
            ? news.filter((n) => !n.featured)
            : news.filter((n) => n.category === activeCategory && !n.featured);

    return (
        <div className="min-h-screen bg-white text-[#1a1008] pt-22">

            {/* ══ FEATURED ARTICLE ════════════════════════════════════════════════ */}
            {featured && (
                <section
                    data-aos="fade-up"
                    data-aos-delay="100"
                    className="border-b border-[#e0d8d0] group cursor-pointer"
                >
                    <div className="flex flex-col lg:flex-row">
                        {/* Image */}
                        <div className="lg:w-1/2 overflow-hidden aspect-[16/9] lg:aspect-auto bg-[#f5f0eb]">
                            <img
                                src={featured.image}
                                alt={featured.title}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                style={{ minHeight: "360px" }}
                            />
                        </div>

                        {/* Content */}
                        <div className="lg:w-1/2 flex flex-col justify-between px-8 md:px-14 py-12 border-l border-[#e0d8d0]">
                            <div className="flex flex-col gap-5">
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] tracking-widest uppercase bg-[#1a1008] text-white px-3 py-1">
                                        Featured
                                    </span>
                                    <span className="text-[10px] tracking-widest uppercase text-[#9a8f85]">
                                        {featured.category}
                                    </span>
                                </div>
                                <h2
                                    className="font-normal leading-tight text-[#1a1008] group-hover:opacity-70 transition-opacity duration-300"
                                    style={{
                                        fontSize: "clamp(1.6rem, 3vw, 2.6rem)",
                                        fontFamily: "serif",
                                    }}
                                >
                                    {featured.title}
                                </h2>
                                <p className="text-sm text-[#7a6f65] leading-relaxed max-w-[460px]">
                                    {featured.excerpt}
                                </p>
                            </div>
                            <div className="flex items-center justify-between mt-10 pt-6 border-t border-[#e0d8d0]">
                                <p className="text-xs tracking-widest text-[#9a8f85]">{featured.date}</p>
                                <button className="flex items-center gap-2 text-xs tracking-widest text-[#1a1008] hover:gap-4 transition-all duration-300">
                                    Read Article
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* ══ FILTER BAR ══════════════════════════════════════════════════════ */}
            <div className="sticky top-[90px] z-40 bg-white border-b border-[#e0d8d0]">
                <div className="px-8 md:px-20 py-4 flex items-center justify-between gap-4 overflow-x-auto">
                    <div
                        data-aos="fade-up"
                        data-aos-delay="100"
                        className="flex gap-2 flex-nowrap"
                    >
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-5 py-2 text-xs tracking-widest rounded-full border whitespace-nowrap transition-all duration-200 ${activeCategory === cat
                                    ? "bg-[#1a1008] text-white border-[#1a1008]"
                                    : "bg-white text-[#1a1008] border-[#d0c8bf] hover:border-[#1a1008]"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <p className="text-xs tracking-widest text-[#9a8f85] shrink-0">
                        {filtered.length} ARTICLES
                    </p>
                </div>
            </div>

            {/* ══ NEWS GRID ═══════════════════════════════════════════════════════ */}
            <div className="px-8 md:px-20 py-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
                    {filtered.map((article, index) => (
                        <article
                            key={article.id}
                            data-aos="fade-up"
                            data-aos-delay={index * 100}
                            className="group flex flex-col gap-4 cursor-pointer"
                        >
                            {/* Image */}
                            <div className="overflow-hidden aspect-[4/3] bg-[#f5f0eb]">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    loading="lazy"
                                    width={600}
                                    height={450}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            {/* Meta */}
                            <div className="flex items-center gap-3">
                                {article.tag && (
                                    <span className="text-[10px] tracking-widest uppercase bg-[#1a1008] text-white px-3 py-1">
                                        {article.tag}
                                    </span>
                                )}
                                <span className="text-[10px] tracking-widest uppercase text-[#9a8f85]">
                                    {article.category}
                                </span>
                            </div>

                            {/* Title */}
                            <h3
                                className="font-normal leading-snug text-[#1a1008] group-hover:opacity-60 transition-opacity duration-300"
                                style={{ fontSize: "clamp(1rem, 1.8vw, 1.25rem)", fontFamily: "serif" }}
                            >
                                {article.title}
                            </h3>

                            {/* Excerpt */}
                            <p className="text-xs text-[#7a6f65] leading-relaxed line-clamp-3">
                                {article.excerpt}
                            </p>

                            {/* Date + Read link */}
                            <div className="flex items-center justify-between pt-3 border-t border-[#e0d8d0] mt-auto">
                                <p className="text-[11px] tracking-widest text-[#9a8f85]">{article.date}</p>
                                <button className="flex items-center gap-1.5 text-[11px] tracking-widest text-[#1a1008] hover:gap-3 transition-all duration-300">
                                    Read
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Load More */}
                <div data-aos="fade-up" className="flex justify-center mt-16">
                    <button className="border border-[#1a1008] text-[#1a1008] text-xs tracking-widest px-10 py-4 rounded-full hover:bg-[#1a1008] hover:text-white transition-all duration-300">
                        Load More Articles
                    </button>
                </div>
            </div>

            {/* ══ NEWSLETTER STRIP ════════════════════════════════════════════════ */}
            <section
                data-aos="fade-up"
                className="border-t border-[#e0d8d0] px-8 md:px-20 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
            >
                <div>
                    <p className="text-xs tracking-widest text-[#9a8f85] mb-2">STAY UPDATED</p>
                    <h3
                        className="font-normal text-[#1a1008]"
                        style={{ fontSize: "clamp(1.3rem, 2.5vw, 2rem)", fontFamily: "serif" }}
                    >
                        Stories of craft, design, and natural living — delivered quietly.
                    </h3>
                </div>
                <div className="flex items-stretch gap-0 shrink-0 w-full md:w-auto">
                    <input
                        type="email"
                        placeholder="Your email address"
                        className="border border-[#d0c8bf] border-r-0 px-5 py-3.5 text-xs tracking-widest text-[#1a1008] placeholder-[#b0a89e] outline-none focus:border-[#1a1008] transition-colors w-full md:w-[280px] bg-white"
                    />
                    <button className="bg-[#1a1008] text-white text-xs tracking-widest px-6 py-3.5 hover:bg-[#3b2c22] transition-colors whitespace-nowrap">
                        Subscribe
                    </button>
                </div>
            </section>

            {/* Bottom divider */}
            <hr className="border-t border-[#e0d8d0] mx-8 md:mx-20" />
        </div>
    );
};

export default News;