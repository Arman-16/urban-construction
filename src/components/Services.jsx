import { Home, Paintbrush, Wrench } from "lucide-react";

const services = [
  {
    title: "Residential Construction",
    desc: "High-quality homes built with precision, safety, and modern standards.",
    detail:
      "From planning to execution, we manage residential projects with strict quality control and timely delivery.",
    icon: Home,
  },
  {
    title: "Interior Design & Fit-Out",
    desc: "Functional interiors designed to elevate comfort and aesthetics.",
    detail:
      "We combine smart layouts, premium materials, and modern finishes tailored to your lifestyle.",
    icon: Paintbrush,
  },
  {
    title: "Structural Repair & Renovation",
    desc: "Strengthening structures and extending building lifespan.",
    detail:
      "Our experts handle repairs, retrofitting, and renovations with safety-first execution.",
    icon: Wrench,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-16">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.35em] text-yellow-500 uppercase">
            Our Services
          </p>
          <h2 className="mt-4 text-2xl sm:text-3xl font-bold">
            Professional Construction Services
          </h2>
          <p className="mt-4 text-sm text-gray-600">
            Reliable solutions delivered by experienced professionals with
            attention to detail and long-term value.
          </p>
        </div>

        {/* Services Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {services.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group bg-white rounded-xl border border-gray-100 p-6 flex flex-col transition hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex items-center justify-center h-12 w-12 rounded-md bg-yellow-400/20">
                  <Icon className="text-yellow-500" size={22} />
                </div>

                <h3 className="mt-4 text-lg font-semibold group-hover:text-yellow-500 transition">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-gray-600">
                  {item.desc}
                </p>

                {/* Hover reveal */}
                <p className="mt-3 text-sm text-gray-600 opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 transition-all duration-300">
                  {item.detail}
                </p>

                <button className="mt-6 text-sm font-semibold text-yellow-500 w-fit">
                  Learn more →
                </button>
              </div>
            );
          })}
        </div>

        {/* Why Choose Us */}
        <div className="mt-20 grid sm:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-3xl font-bold text-yellow-500">15+</p>
            <p className="mt-2 text-sm font-semibold">Years Experience</p>
            <p className="mt-1 text-xs text-gray-600">
              Proven expertise in construction projects
            </p>
          </div>

          <div>
            <p className="text-3xl font-bold text-yellow-500">120+</p>
            <p className="mt-2 text-sm font-semibold">Projects Completed</p>
            <p className="mt-1 text-xs text-gray-600">
              Delivered on time and within scope
            </p>
          </div>

          <div>
            <p className="text-3xl font-bold text-yellow-500">100%</p>
            <p className="mt-2 text-sm font-semibold">Client Satisfaction</p>
            <p className="mt-1 text-xs text-gray-600">
              Long-term trust and partnerships
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 bg-slate-900 rounded-2xl px-8 py-10 text-center text-white">
          <h3 className="text-xl sm:text-2xl font-bold">
            Planning a Construction Project?
          </h3>
          <p className="mt-3 text-sm text-white/70 max-w-xl mx-auto">
            Let’s discuss your requirements and build something reliable,
            efficient, and future-ready together.
          </p>
          <button className="mt-6 bg-yellow-500 text-slate-900 px-8 py-3 rounded-md text-sm font-semibold hover:bg-yellow-400 transition">
            Get a Free Quote
          </button>
        </div>

      </div>
    </section>
  );
}
