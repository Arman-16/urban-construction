import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { motion } from "framer-motion";

const posts = [
  {
    title: "Urban Tower Project Completed",
    date: "Jan 10, 2025",
    desc: "We successfully completed the Urban Tower project, delivering high-quality residential units on time.",
    category: "Residential",
    image: "ucimage1.png",
  },
  {
    title: "Sustainable Office Building Launch",
    date: "Jan 02, 2025",
    desc: "Our team designed and built a sustainable office complex with modern energy-efficient solutions.",
    category: "Commercial",
    image: "ucimage1.png",
  },
  {
    title: "Renovation of Heritage Building",
    date: "Dec 18, 2024",
    desc: "Completed heritage restoration while preserving historical integrity and structural safety.",
    category: "Renovation",
    image: "ucimage1.png",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-16">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-yellow-500 uppercase">
              Latest news & stories
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold">
              Construction Updates
            </h2>
          </div>

          <button className="hidden sm:inline-block bg-slate-900 text-white px-5 py-3 rounded-md text-sm hover:bg-gray-800 transition">
            See all
          </button>
        </div>

        {/* Carousel / Slider */}
        <div className="mt-10">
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
            {posts.map((post, idx) => (
              <SwiperSlide key={idx}>
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col transition hover:shadow-lg hover:-translate-y-1"
                >
                  {/* Featured image */}
                  <div className="relative">
                    <img
                      src={"ucimage1.png"}
                      alt={post.title}
                      className="w-full h-48 sm:h-56 object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-yellow-500 text-white text-xs px-2 py-1 rounded">
                      {post.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-gray-500">{post.date}</p>
                      <h3 className="mt-2 text-lg font-semibold">{post.title}</h3>
                      <p className="mt-1 text-sm text-gray-600">{post.desc}</p>
                    </div>
                  </div>
                </motion.article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 flex justify-center sm:hidden">
          <button className="bg-slate-900 text-white px-6 py-3 rounded-md text-sm hover:bg-gray-800 transition">
            See all
          </button>
        </div>

      </div>
    </section>
  );
}
