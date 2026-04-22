import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import { SCHOOL_INFO, ASSETS } from '../constants';

export default function Contact() {
  return (
    <footer id="contact" className="bg-slate-900 pt-24 pb-12 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <div>
            <div className="flex items-center gap-3 mb-8 group">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center overflow-hidden shadow-lg border border-slate-100 p-1">
                <img 
                  src={ASSETS.logo} 
                  alt="School Logo" 
                  className="w-full h-full object-contain" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl leading-none tracking-tight">PRATHIMA</span>
                <span className="text-[10px] uppercase tracking-widest font-medium opacity-60">English Medium School</span>
              </div>
            </div>
            
            <p className="text-slate-400 text-lg mb-10 max-w-md">
              We are dedicated to providing a nurturing environment where every 
              child can become an "Ideal" individual through holistic education.
            </p>

            <div className="space-y-6 text-white">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-school-orange flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Our Address</h4>
                  <p className="text-slate-400 leading-relaxed">{SCHOOL_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-school-orange flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Call Us</h4>
                  <p className="text-slate-400">{SCHOOL_INFO.phones.join(' / ')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-school-orange flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Email Us</h4>
                  <p className="text-slate-400">{SCHOOL_INFO.email}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-school-orange transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-white/5 p-8 md:p-10 rounded-[40px] border border-white/10">
            <h3 className="text-2xl font-bold mb-8">Visit Us</h3>
            <div className="rounded-[30px] overflow-hidden h-[300px] bg-slate-800 grayscale invert opacity-80 mb-6">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3795.123456789!2d83.456789!3d18.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDA3JzM0LjQiTiA4M8KwMjcnMjQuNCJF!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true}
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex items-center gap-4 text-slate-400">
              <Clock size={20} className="text-school-orange" />
              <p>Visiting Hours: 9:00 AM - 5:00 PM (Monday - Saturday)</p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} {SCHOOL_INFO.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
