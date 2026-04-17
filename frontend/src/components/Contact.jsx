// components/MarqueeBanner.jsx
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import contactBg from "../assets/images/contactBg.jpg"

const marqueeItems = [
    "Natural Materials",
    "•",
    "Everyday Living",
    "•",
    "Shaped by Nature",
    "•",
    "Oriental Modern",
    "•",
    "Quiet Design",
    "•",
    "Meaningful Craft",
    "•",
];

const Contact = () => {
    useEffect(() => {
        AOS.init({ duration: 900, easing: "ease-out-cubic", once: true });
    }, []);

    return (
        <section className="relative w-full min-h-[520px] overflow-hidden bg-[#1a1008]">

            {/* ── Background Image ─────────────────────────────── */}
            <div className="absolute inset-0 z-0">
                <img
                    src={contactBg} // replace with your interior image
                    alt="Interior space"
                    loading="lazy"
                    className="w-full h-full object-cover opacity-55"
                />
                {/* subtle dark overlay */}
                <div className="absolute inset-0 bg-[#1a1008]/40" />
            </div>

            {/* ── Content Layout ───────────────────────────────── */}
            <div className="relative z-10 flex flex-col justify-between min-h-[520px] py-10">

                {/* Top spacer */}
                <div />

                {/* ── Scrolling Marquee Text ───────────────────── */}
                <div className="overflow-hidden py-50">
                    <div className="flex whitespace-nowrap animate-marquee">
                        {/* Render twice for seamless loop */}
                        {[...marqueeItems, ...marqueeItems].map((item, i) => (
                            <span
                                key={i}
                                className={`inline-block font-light text-white select-none ${item === "•"
                                    ? "mx-6 text-4xl opacity-60"
                                    : "mx-4 tracking-tight"
                                    }`}
                                style={{
                                    fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
                                    fontFamily: "serif",
                                }}
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                {/* ── Bottom: Two text blocks + Contact Button ─── */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="200"
                    className="flex flex-col md:flex-row items-end justify-between gap-6 px-8 md:px-12 pt-10"
                >
                    {/* Left paragraph */}
                    <p className="text-[#c8c0b8] text-sm leading-relaxed max-w-[280px]">
                        If you're interested in our furniture, materials, or ongoing work,
                        we welcome conversations around projects, specifications, and
                        collaborations.
                    </p>

                    {/* Center paragraph */}
                    <p className="text-[#c8c0b8] text-sm leading-relaxed max-w-[280px]">
                        For trade, residential, or commercial enquiries, please reach out to
                        the studio directly. We're happy to discuss availability,
                        customisation, and project needs.
                    </p>

                    {/* Contact Us button */}
                    <button className="shrink-0 bg-white text-[#1a1008] text-sm tracking-widest px-8 py-4 rounded-full hover:bg-[#f5f0eb] transition-all duration-300 whitespace-nowrap">
                        Contact Us
                    </button>
                </div>
            </div>

            {/* ── Marquee CSS ──────────────────────────────────── */}
            <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 22s linear infinite;
          will-change: transform;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
        </section>
    );
};

export default Contact;