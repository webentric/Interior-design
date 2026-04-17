// components/Navbar.jsx
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Heart, Search, Menu, X } from "lucide-react";
import { NAVBAR_LINKS } from "../assets/data";


const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <nav className="fixed top-0 left-0 z-50 w-full bg-[#3b2c22] text-[#e8ddd4] font-light">
            <div className="flex items-stretch min-h-[90px]">

                {/* Logo Section */}
                <div className="flex items-center justify-center px-8 border-r border-[#5a3f30] min-w-[120px] bg-[#2a1f17]">
                    <div className="text-center leading-tight select-none">
                        <div className="text-2xl font-normal tracking-widest" style={{ fontFamily: "serif" }}>
                            梵几
                        </div>
                        <div className="text-xs tracking-[0.3em] mt-1 text-[#c8b8aa]">
                            FNJI
                        </div>
                    </div>
                </div>


                {/* Nav Links */}
                <div className="hidden md:flex items-center gap-x-10 px-12 flex-1">
                    {NAVBAR_LINKS.map((item) => (
                        <NavLink
                            to={item.link}
                            key={item.link}
                            className='hover:text-white transition-colors duration-200 tracking-widest text-sm'
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </div>

                {/* Icons */}
                <div className="hidden md:flex items-center gap-x-6 px-8">
                    <button className="hover:text-white transition-colors duration-200" aria-label="Wishlist">
                        <Heart size={20} strokeWidth={1.5} />
                    </button>
                    <button className="hover:text-white transition-colors duration-200" aria-label="Search">
                        <Search size={20} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <div className="flex md:hidden items-center ml-auto px-6">
                    <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu">
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div className="md:hidden flex flex-col gap-4 px-8 py-6 bg-[#2a1f17] border-t border-[#5a3f30] text-sm tracking-widest">
                    {NAVBAR_LINKS.map((item) => (
                        <NavLink
                            to={item.link}
                            key={item.link}
                            className='hover:text-white transition-colors duration-200 tracking-widest text-sm'
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            {item.name}
                        </NavLink>
                    ))}

                    <div className="flex gap-6 pt-2 border-t border-[#5a3f30]">
                        <button aria-label="Wishlist"><Heart size={20} strokeWidth={1.5} /></button>
                        <button aria-label="Search"><Search size={20} strokeWidth={1.5} /></button>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;