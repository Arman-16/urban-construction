import { Instagram, Linkedin, Twitter, Facebook, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  const navLinks = ["Home", "About", "Services", "News", "Contact"];
  const socialIcons = [Instagram, Linkedin, Twitter, Facebook];

  const currentYear = new Date().getFullYear(); // Auto year

  return (
    <footer id="contact" className="bg-white border-t border-gray-100 relative">
      <div className="max-w-6xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-4">

        {/* Logo */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <div className="h-8 w-8 bg-yellow-500 flex items-center justify-center rounded-sm text-sm font-bold">
            UC
          </div>
          <span className="text-base sm:text-lg font-semibold tracking-wide">
            URBAN<span className="text-yellow-500">CONSTRUCTION</span>
          </span>
        </div>

        {/* Navigation */}
        <ul className="flex flex-col items-center md:items-start gap-2 text-sm text-gray-600">
          {navLinks.map((item) => (
            <li key={item} className="relative group">
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-yellow-500 transition-colors duration-200"
              >
                {item}
              </a>
              <span className="absolute left-0 -bottom-0.5 h-[1.5px] w-0 bg-yellow-500 transition-all group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* Social icons */}
        <div className="flex justify-center md:flex-col gap-4 text-gray-500">
          {socialIcons.map((Icon, idx) => (
            <Icon
              key={idx}
              size={20}
              className="hover:text-yellow-500 transition cursor-pointer"
            />
          ))}
        </div>

       {/* Newsletter / contact form */}
<div className="flex flex-col items-center md:items-start gap-3 w-full">
  <p className="text-sm font-semibold text-gray-700">
    Subscribe to our newsletter
  </p>

  <form
    onSubmit={handleSubmit}
    className="relative w-full max-w-sm"
  >
    <input
      type="email"
      placeholder="Your email"
      className="w-full h-11 px-4 pr-28 rounded-md border border-gray-300
        focus:outline-none focus:ring-2 focus:ring-yellow-500"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      required
    />

    <button
      type="submit"
      className="absolute right-0 top-0 h-full px-5
        bg-yellow-500 text-slate-900 font-semibold
        rounded-r-md rounded-l-none
        hover:bg-yellow-400 transition"
    >
      Subscribe
    </button>
  </form>

  {submitted && (
    <p className="text-green-600 text-sm mt-1">
      Thank you for subscribing!
    </p>
  )}
</div>
      </div>

      {/* Back to Top Button */}
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 md:right-10 bg-yellow-500 text-white p-3 rounded-full shadow-lg
                     hover:bg-yellow-400 hover:scale-110 transition-transform duration-300 z-50"
          aria-label="Back to Top"
        >
          <ArrowUp size={20} />
        </button>
      )}

      {/* Copyright */}
      <p className="text-xs text-gray-400 text-center mt-8">
        © {currentYear} Urban Construction. All rights reserved.
      </p>
    </footer>
  );
}
