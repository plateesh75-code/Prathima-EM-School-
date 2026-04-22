import { motion } from 'motion/react';
import { CLASSES } from '../constants';
import { CheckCircle2, GraduationCap, Microscope, Trophy } from 'lucide-react';

export default function Academics() {
  const curriculum = [
    { title: "SSC + CBSE Integrated", desc: "Best of both worlds for a competitive edge.", icon: Trophy },
    { title: "Concept-Based Teaching", desc: "Moving away from rote learning to actual understanding.", icon: Microscope },
    { title: "Weekly Assessments", desc: "Regular feedback to track and improve performance.", icon: CheckCircle2 },
    { title: "Individual Attention", desc: "Small class sizes for personalized guidance.", icon: GraduationCap },
  ];

  return (
    <section id="academics" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-school-green font-semibold uppercase tracking-[0.2em] text-sm"
            >
              Excellence in Learning
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold mt-4 mb-6"
            >
              Academic Excellence <br/> from LKG to 7th Class
            </motion.h2>
            <p className="text-lg text-slate-600 mb-10 leading-relaxed">
              We follow a meticulously designed curriculum that aligns with NEP 2020 guidelines, 
              ensuring a strong foundation for future success. Our approach combines rigorous 
              academics with creative expression.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {curriculum.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-school-cream border border-slate-100 group hover:border-school-green transition-colors"
                >
                  <item.icon className="text-school-green mb-4 group-hover:scale-110 transition-transform" size={32} />
                  <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <div className="bg-school-blue rounded-[50px] p-8 md:p-12 text-white relative overflow-hidden">
               <h3 className="text-3xl font-serif font-bold mb-8 relative z-10 text-white">Classes Offered</h3>
               <div className="grid grid-cols-3 gap-4 relative z-10">
                 {CLASSES.map((grade) => (
                   <div 
                    key={grade}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 py-4 rounded-2xl text-center font-bold hover:bg-white hover:text-school-blue transition-all cursor-default shadow-lg"
                   >
                     {grade}
                   </div>
                 ))}
               </div>
               
               <div className="absolute top-0 right-0 w-64 h-64 bg-school-orange/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
               <div className="absolute bottom-0 left-0 w-32 h-32 bg-school-green/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
