import { motion } from 'motion/react';
import { FEATURES } from '../constants';
import { Sparkles, Heart, Activity } from 'lucide-react';

export default function Features() {
  const getIcon = (color: string) => {
    switch (color) {
      case 'blue': return Sparkles;
      case 'green': return Heart;
      case 'orange': return Activity;
      default: return Sparkles;
    }
  };

  const getBgColor = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-school-blue';
      case 'green': return 'bg-school-green';
      case 'orange': return 'bg-school-orange';
      default: return 'bg-slate-800';
    }
  };

  return (
    <section id="features" className="py-24 bg-school-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-school-orange font-semibold uppercase tracking-[0.2em] text-sm"
          >
            Why Choose Us
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mt-4"
          >
            Nurturing Environment <br/> for Holistic Growth
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {FEATURES.map((feature, i) => {
            const Icon = getIcon(feature.color);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-full"
              >
                <div className={`absolute inset-0 ${getBgColor(feature.color)} rounded-[40px] opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                <div className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 h-full flex flex-col items-center text-center group-hover:-translate-y-2 transition-transform duration-500 hover:shadow-xl hover:shadow-slate-200/50">
                  <div className={`w-16 h-16 rounded-3xl ${getBgColor(feature.color)} text-white flex items-center justify-center mb-8 shadow-lg shadow-current/20`}>
                    <Icon size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-6">{feature.title}</h3>
                  <ul className="space-y-3">
                    {feature.items.map((item, idx) => (
                      <li key={idx} className="text-slate-500 flex items-center gap-2 justify-center">
                        <div className={`w-1.5 h-1.5 rounded-full ${getBgColor(feature.color)}`} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
