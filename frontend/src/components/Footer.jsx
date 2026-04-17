// components/Footer.jsx
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Social Icons (inline SVG — no extra package needed)
const InstagramIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
);
const FacebookIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);
const TikTokIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z" />
    </svg>
);
const XIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
);

const Footer = () => {
    useEffect(() => {
        AOS.init({ duration: 900, easing: "ease-out-cubic", once: true });
    }, []);

    return (
        <footer className="w-full bg-[#1c1a18] text-white overflow-hidden relative">

            {/* Decorative diagonal lines */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                <svg viewBox="0 0 1060 500" className="absolute w-full h-full opacity-[0.07]" preserveAspectRatio="xMidYMid meet">
                    <line x1="400" y1="0" x2="900" y2="500" stroke="#c8b8aa" strokeWidth="0.8" />
                    <line x1="500" y1="0" x2="1000" y2="500" stroke="#c8b8aa" strokeWidth="0.8" />
                    <line x1="600" y1="0" x2="1100" y2="500" stroke="#c8b8aa" strokeWidth="0.8" />
                    <line x1="700" y1="0" x2="1200" y2="500" stroke="#c8b8aa" strokeWidth="0.8" />
                </svg>
            </div>

            {/* ── TOP CTA BLOCK ──────────────────────────────────── */}
            <div className="relative z-10 flex flex-col md:flex-row items-start justify-between px-8 md:px-12 pt-14 pb-10 gap-10 border-b border-[#2e2b28]">

                {/* Left: tagline */}
                <p
                    data-aos="fade-right"
                    data-aos-delay="100"
                    className="text-sm text-[#9a9088] leading-relaxed max-w-[200px]"
                >
                    Crafted from natural materials for quiet, meaningful, and balanced
                    modern living spaces.
                </p>

                {/* Right: Big heading + CTA */}
                <div className="flex flex-col items-start gap-8 max-w-[520px]">
                    <h2
                        data-aos="fade-up"
                        data-aos-delay="150"
                        className="font-normal leading-tight text-white"
                        style={{
                            fontSize: "clamp(2rem, 5vw, 4rem)",
                            fontFamily: "serif",
                        }}
                    >
                        Create a Calm and Balanced Living Space
                    </h2>
                    <button
                        data-aos="fade-up"
                        data-aos-delay="280"
                        className="border border-white/30 text-white text-sm tracking-widest px-8 py-4 rounded-full hover:bg-white hover:text-[#1a1008] transition-all duration-300"
                    >
                        Start a Conversation
                    </button>
                </div>
            </div>

            {/* ── MAIN FOOTER LINKS ──────────────────────────────── */}
            <div
                data-aos="fade-up"
                data-aos-delay="200"
                className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 px-8 md:px-12 py-12 border-b border-[#2e2b28]"
            >
                {/* Brand Column */}
                <div className="flex flex-col gap-5">
                    <div>
                        <p className="font-semibold text-white text-lg leading-tight">
                            Quiet, Natural,<br />Meaningful Living
                        </p>
                    </div>
                    <p className="text-xs text-[#7a7068] leading-relaxed max-w-[200px]">
                        FNJI is a lifestyle brand crafting quiet, natural furniture for everyday living.
                    </p>
                    {/* Social Icons */}
                    <div className="flex items-center gap-3 mt-1">
                        {[
                            { icon: <InstagramIcon />, label: "Instagram" },
                            { icon: <FacebookIcon />, label: "Facebook" },
                            { icon: <TikTokIcon />, label: "TikTok" },
                            { icon: <XIcon />, label: "X" },
                        ].map(({ icon, label }) => (
                            <button
                                key={label}
                                aria-label={label}
                                className="w-10 h-10 rounded-full border border-[#3a3530] flex items-center justify-center text-[#9a9088] hover:border-white hover:text-white transition-all duration-200"
                            >
                                {icon}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <p className="text-xs tracking-[0.25em] uppercase text-[#6b6560] mb-5">
                        Quick Link
                    </p>
                    <ul className="flex flex-col gap-3">
                        {["Home", "Our Product", "Featured Project", "About FNJI", "Contact"].map((link) => (
                            <li key={link}>
                                <a
                                    href="#"
                                    className="text-sm text-[#c8c0b8] hover:text-white transition-colors duration-200 tracking-wide"
                                >
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Our Studio */}
                <div>
                    <p className="text-xs tracking-[0.25em] uppercase text-[#6b6560] mb-5">
                        Our Studio
                    </p>
                    <p className="text-sm text-[#c8c0b8] leading-relaxed">
                        NLG-00, Underground Level, No. 11, Sanlitun Road, Beijing, China
                    </p>
                </div>

                {/* Legal */}
                <div>
                    <p className="text-xs tracking-[0.25em] uppercase text-[#6b6560] mb-5">
                        Legal
                    </p>
                    <ul className="flex flex-col gap-3">
                        {["Terms & Conditions", "Privacy Policy"].map((link) => (
                            <li key={link}>
                                <a
                                    href="#"
                                    className="text-sm text-[#c8c0b8] hover:text-white transition-colors duration-200 tracking-wide"
                                >
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* ── COPYRIGHT ──────────────────────────────────────── */}
            <div className="relative z-10 flex justify-end px-8 md:px-12 py-4">
                <p className="text-[11px] tracking-widest text-[#4a4540]">
                    © 2026 FNJI. All rights reserved
                </p>
            </div>

        </footer>
    );
};

export default Footer;