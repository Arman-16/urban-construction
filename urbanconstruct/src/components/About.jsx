export default function About() {
  return (
    <section id="about" className="bg-white">
      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-2 gap-8 sm:gap-12 items-center">

        {/* Text */}
        <div>
          <p className="text-xs font-semibold tracking-[0.3em] text-yellow-500 uppercase">
            About Urban Construction
          </p>

          <h2 className="mt-4 text-xl sm:text-3xl font-bold leading-tight">
            Delivering Reliable <br />
            <span className="text-gray-900">Construction Solutions</span>
          </h2>

          <p className="mt-5 text-xs sm:text-sm text-gray-600 max-w-md leading-relaxed">
            At Urban Construction, we transform ideas into durable,
            functional spaces. Our team of experienced engineers and
            builders delivers projects with precision, quality, and
            long-term value.
          </p>

          <ul className="mt-5 space-y-3 text-xs sm:text-sm text-gray-700">
            <li className="flex gap-2">
              <span className="text-yellow-500 font-bold">✓</span>
              Certified professionals and skilled workforce
            </li>
            <li className="flex gap-2">
              <span className="text-yellow-500 font-bold">✓</span>
              High-quality materials & modern techniques
            </li>
            <li className="flex gap-2">
              <span className="text-yellow-500 font-bold">✓</span>
              Timely delivery with transparent planning
            </li>
          </ul>

          <button className="mt-7 inline-flex items-center gap-2 bg-yellow-500 text-slate-900 px-6 py-3 rounded-md text-xs sm:text-sm font-semibold hover:bg-yellow-400 transition">
            Learn More
            <span className="text-lg leading-none">→</span>
          </button>
        </div>

        {/* Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          
          <div className="rounded-xl overflow-hidden aspect-[4/3]">
            <img
              src="/ucimage1.png"
              alt="Construction site"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
              loading="lazy"
            />
          </div>

          <div className="rounded-xl overflow-hidden aspect-[4/3]">
            <img
              src="/ucimage1.png"
              alt="Construction team"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
              loading="lazy"
            />
          </div>

          <div className="sm:col-span-2 rounded-xl overflow-hidden aspect-[16/9]">
            <img
              src="/ucimage1.png"
              alt="Completed building project"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
              loading="lazy"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
