export default function Hero() {
  return (
    <section
      id="home"
      className="bg-gray-900 text-white"
    >
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        {/* Trust badge */}
        <span className="inline-block px-4 py-1 text-xs font-semibold tracking-widest uppercase bg-yellow-500/10 text-yellow-500 rounded-full">
          Trusted Construction Company
        </span>

        {/* Headline */}
        <h1 className="mt-6 text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Building Reliable Spaces <br />
          <span className="text-yellow-500">That Last For Generations</span>
        </h1>

        {/* Value proposition */}
        <p className="mt-6 max-w-2xl mx-auto text-sm md:text-base text-white/70">
          We deliver residential, commercial, and infrastructure projects with
          precision, transparency, and on-time execution.
        </p>

        {/* Primary CTA */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-yellow-500 text-gray-900 px-8 py-4 rounded-md text-sm font-semibold hover:bg-yellow-400 transition">
            Get Free Consultation
          </button>

          <button className="border border-white/30 px-8 py-4 rounded-md text-sm text-white/80 hover:bg-white/10 transition">
            View Our Projects
          </button>
        </div>

        {/* Social proof */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-2xl font-bold text-yellow-500">10+</p>
            <p className="text-xs text-white/60">Years Experience</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-yellow-500">120+</p>
            <p className="text-xs text-white/60">Projects Completed</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-yellow-500">80+</p>
            <p className="text-xs text-white/60">Skilled Workers</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-yellow-500">100%</p>
            <p className="text-xs text-white/60">Client Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}
