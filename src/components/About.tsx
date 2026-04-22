import { motion } from 'motion/react';
import { STAFF } from '../constants';
import { Quote } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-school-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-school-orange font-semibold uppercase tracking-[0.2em] text-sm"
          >
            Our Journey
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mt-4"
          >
            Vision & Mission
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 relative"
          >
            <div className="absolute -top-6 -left-6 w-12 h-12 bg-school-blue rounded-full flex items-center justify-center text-white">
              <Quote fill="currentColor" />
            </div>
            <h3 className="text-3xl font-serif font-bold text-school-blue mb-6">Our Vision</h3>
            <p className="text-lg text-slate-600 leading-relaxed italic">
              To be a premier institution that nurtures every child into an "Ideal" (Prathima) individual, 
              empowering them with knowledge, skills, and values to excel in a global society while 
              staying rooted in moral integrity.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100"
          >
            <h3 className="text-3xl font-serif font-bold text-school-green mb-6">Our Mission</h3>
            <ul className="space-y-4">
              {[
                "Nurturing holistic development through balanced academics and activities.",
                "Implementing concept-based teaching for deeper understanding.",
                "Fostering creativity, critical thinking, and communication skills.",
                "Providing a safe, supportive, and inclusive learning environment."
              ].map((item, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="w-6 h-6 bg-school-green/10 rounded-full flex-shrink-0 flex items-center justify-center text-school-green font-bold text-xs">
                    {i + 1}
                  </span>
                  <p className="text-slate-600">{item}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Message for Directors/Principals */}
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-school-blue text-white rounded-[40px] p-8 md:p-12"
          >
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center text-3xl font-bold font-serif">
                MS
              </div>
              <div>
                <h4 className="text-2xl font-bold">{STAFF.director.name}</h4>
                <p className="opacity-70">{STAFF.director.title}</p>
              </div>
            </div>
            <p className="text-lg opacity-90 leading-relaxed italic">
              "We believe education should go beyond textbooks. At Prathima, we are committed to providing 
              a platform where children can discover their unique talents and develop a lifelong love for learning."
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-school-orange text-white rounded-[40px] p-8 md:p-12"
          >
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center text-3xl font-bold font-serif">
                CS
              </div>
              <div>
                <h4 className="text-2xl font-bold">{STAFF.principal.name}</h4>
                <p className="opacity-70">{STAFF.principal.title}</p>
              </div>
            </div>
            <p className="text-lg opacity-90 leading-relaxed italic">
              "Our focus is on individual attention and concept-based learning. We want every child who walks 
              through our doors to feel supported, challenged, and inspired to reach their full potential."
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
