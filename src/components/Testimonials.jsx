import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Loren James",
    role: "Homeowner",
    rating: 5,
    text: "Urban Construction transformed my dream house into reality. Their team was professional, punctual, and detail-oriented.",
  },
  {
    name: "Johan Merkel",
    role: "Business Owner",
    rating: 5,
    text: "From planning to execution, the project was seamless. I highly recommend their construction services for quality and reliability.",
  },
  {
    name: "Samantha Lee",
    role: "Architect",
    rating: 5,
    text: "A reliable construction partner. Their attention to detail and quality is unmatched.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 py-16">

        {/* Header */}
        <div className="max-w-xl text-center md:text-left">
          <p className="text-xs font-semibold tracking-[0.3em] text-yellow-500 uppercase">
            Testimonials
          </p>

          <h2 className="mt-3 text-2xl sm:text-3xl font-bold">
            Hear What Our Clients Say
          </h2>

          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            Real feedback from clients who trusted us to deliver exceptional construction projects.
          </p>
        </div>

        {/* Swiper carousel */}
        <div className="mt-12">
          <Swiper
            modules={[Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
            }}
          >
            {testimonials.map((item, idx) => (
              <SwiperSlide key={idx}>
                <div className="rounded-xl border border-gray-100 bg-gray-50 px-6 py-8 flex flex-col gap-4 h-full transition hover:shadow-lg hover:-translate-y-1">
                  
                  {/* Stars */}
                  <div className="flex gap-1">
                    {Array(item.rating)
                      .fill(0)
                      .map((_, i) => (
                        <Star key={i} size={16} className="text-yellow-500" />
                      ))}
                  </div>

                  {/* Testimonial text */}
                  <p className="text-sm text-gray-700 leading-relaxed mt-2">
                    “{item.text}”
                  </p>

                  {/* Avatar + name */}
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="h-12 w-12 rounded-full bg-gray-300 flex items-center justify-center text-white font-semibold">
                      {item.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
