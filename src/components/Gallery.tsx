import { motion } from 'motion/react';
import { ASSETS } from '../constants';

export default function Gallery() {
  const images = [
    { url: ASSETS.building, title: "Our School Building" },
    { url: ASSETS.curriculum, title: "NEP 2020 Curriculum" },
    { url: ASSETS.whyChoose, title: "Why Choose Prathima?" },
    { url: ASSETS.invitation, title: "Mega Opening Invitation" },
  ];

  return (
    <section id="gallery" className="py-24 bg-school-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-school-blue font-semibold uppercase tracking-[0.2em] text-sm"
          >
            Moments at Prathima
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mt-4"
          >
            Our Gallery
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-[30px] shadow-lg aspect-[4/3] cursor-pointer"
            >
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-bold text-lg">{img.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
