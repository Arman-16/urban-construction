import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [shadow, setShadow] = useState(false);
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 });
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const navRef = useRef(null);
  const linksRef = useRef([]);

  const links = ["Home", "About", "Services", "News", "Contact"];

  // Shadow on scroll
  useEffect(() => {
    const handleScroll = () => setShadow(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle hover over link
  const handleMouseEnter = (index) => {
    const link = linksRef.current[index];
    if (link) {
      setUnderlineStyle({ left: link.offsetLeft, width: link.offsetWidth });
      setHoveredIndex(index);
    }
  };

  const handleMouseLeave = () => {
    setUnderlineStyle({ left: 0, width: 0 });
    setHoveredIndex(null);
  };

  return (
    <nav
      className={`bg-white sticky top-0 z-50 transition-shadow ${
        shadow ? "shadow-md" : ""
      }`}
      ref={navRef}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2 font-bold">
          <div className="h-8 w-8 bg-yellow-500 flex items-center justify-center rounded-sm text-sm">
            UC
          </div>
          <span className="text-base sm:text-lg tracking-wide">
            URBAN<span className="text-yellow-500">CONSTRUCTION</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex relative items-center gap-6 text-sm text-black/80 cursor-pointer">
          {links.map((link, index) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="relative px-2 py-1 group"
              ref={(el) => (linksRef.current[index] = el)}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
            >
              <span className="relative z-10">{link}</span>
              {/* Glow effect */}
              <span
                className={`absolute inset-0 bg-yellow-500/10 rounded-md transition-opacity duration-300
                  ${hoveredIndex === index ? "opacity-100" : "opacity-0"}`}
              ></span>
            </a>
          ))}

          {/* Animated underline */}
          <span
            className="absolute bottom-0 h-0.5 bg-yellow-500 transition-all duration-300"
            style={{ left: underlineStyle.left, width: underlineStyle.width }}
          />
        </div>

        {/* Desktop Sign up button */}
        <div className="hidden md:flex items-center gap-3">
          <button className="text-sm bg-yellow-500 text-slate-900 px-4 py-2 rounded-md font-semibold
            transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-yellow-400/40
            focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-50">
            Get a Quote
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-2xl font-bold"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-screen" : "max-h-0"
        } border-t border-black/10 bg-white`}
      >
        <ul className="flex flex-col px-4 py-4 space-y-4 text-sm">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="block hover:text-yellow-500 transition-colors duration-200"
              >
                {link}
              </a>
            </li>
          ))}

          <div className="pt-4 border-t flex gap-3">
            <button className="text-sm bg-yellow-500 px-4 py-2 rounded-md font-semibold
              transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-yellow-400/40
              focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-50">
              Get a Quote
            </button>
          </div>
        </ul>
      </div>
    </nav>
  );
}
