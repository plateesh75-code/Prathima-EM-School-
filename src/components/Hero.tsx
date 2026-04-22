import { motion } from 'motion/react';
import { ArrowRight, GraduationCap, Users, BookOpen } from 'lucide-react';
import { SCHOOL_INFO, HIGHLIGHTS, ACADEMIC_YEAR, ASSETS } from '../constants';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-school-blue">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={ASSETS.building} 
          alt="School Building"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-school-blue/90 via-school-blue/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-sm font-medium border border-white/20 mb-6"
            >
              <span className="w-2 h-2 bg-school-orange rounded-full animate-pulse" />
              Admissions Open for {ACADEMIC_YEAR}
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight mb-6">
              {SCHOOL_INFO.name}
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 italic font-serif mb-8 max-w-lg leading-relaxed">
              &ldquo;{SCHOOL_INFO.tagline}&rdquo;
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a 
                href="#admissions"
                className="bg-school-orange text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-600 transition-all flex items-center gap-2 shadow-xl shadow-orange-500/30 group"
              >
                Enroll Your Child <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#about"
                className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
              >
                Learn More
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
              <div className="text-white">
                <BookOpen className="text-school-orange mb-2" size={24} />
                <p className="text-sm opacity-80">NEP 2020</p>
                <p className="font-bold">Aligned</p>
              </div>
              <div className="text-white">
                <Users className="text-school-orange mb-2" size={24} />
                <p className="text-sm opacity-80">Individual</p>
                <p className="font-bold">Attention</p>
              </div>
              <div className="text-white">
                <GraduationCap className="text-school-orange mb-2" size={24} />
                <p className="text-sm opacity-80">Skill-Based</p>
                <p className="font-bold">Learning</p>
              </div>
            </div>
          </motion.div>

          {/* Highlights Floating Cards */}
          <div className="hidden md:block relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative aspect-square w-full max-w-md mx-auto"
            >
              {/* Central image or logo decoration */}
              <div className="absolute inset-0 rounded-full border border-white/10 animate-[spin_20s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-white/5 animate-[spin_15s_linear_infinite_reverse]" />
              
              {HIGHLIGHTS.map((highlight, index) => (
                <motion.div
                  key={highlight}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="absolute p-4 bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/50 text-school-blue-dark font-medium whitespace-nowrap"
                  style={{
                    top: `${20 + (index * 15)}%`,
                    left: `${index % 2 === 0 ? -10 : 60}%`,
                    transform: `rotate(${index % 2 === 0 ? '-5deg' : '5deg'})`
                  }}
                >
                  {highlight}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-16 fill-school-cream">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C58.47,100.91,120,109,178.68,96.69,234.34,84.97,279.37,64.24,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
