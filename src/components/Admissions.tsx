import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Send, CheckCircle } from 'lucide-react';
import { SCHOOL_INFO, CLASSES, ACADEMIC_YEAR } from '../constants';

export default function Admissions() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    mobile: '',
    classApplying: '',
    address: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this to a backend or email service
    console.log('Form submitted:', formData);
    
    // Simulate email send
    const subject = `New Admission Enquiry (${ACADEMIC_YEAR}): ${formData.studentName}`;
    const body = `
      Academic Year: ${ACADEMIC_YEAR}
      Student Name: ${formData.studentName}
      Parent Name: ${formData.parentName}
      Mobile: ${formData.mobile}
      Class Applying: ${formData.classApplying}
      Address: ${formData.address}
    `;
    
    // mailto: link approach as specified
    window.location.href = `mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    setIsSubmitted(true);
  };

  return (
    <section id="admissions" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-school-orange/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-school-blue rounded-[60px] p-8 md:p-16 flex flex-col lg:flex-row gap-16 shadow-2xl">
          <div className="lg:w-1/2 text-white">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="inline-block bg-school-orange text-white px-4 py-1 rounded-full text-sm font-bold mb-6 animate-bounce"
            >
              🚨 Limited Seats Available
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight text-white">
              Admissions Open for <span className="text-school-orange">{ACADEMIC_YEAR}</span>
            </h2>
            <p className="text-xl opacity-80 mb-10 leading-relaxed">
              Join the Prathima family today. Give your child the gift of holistic 
              education and character-building. Fill out the form, and our 
              admission counselor will get in touch with you shortly.
            </p>

            <ul className="space-y-6">
              {[
                "LKG to 7th Class Openings",
                "Simple & Transparent Process",
                "Campus Tours Available",
                "Scholarship Guidance Available"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-lg">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle size={20} className="text-school-orange" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:w-1/2">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[40px] p-8 md:p-10 shadow-xl"
            >
              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Enquiry Submitted!</h3>
                  <p className="text-slate-600 mb-8">
                    Your form has been prepared for email. If your email client didn't open, 
                    please contact us directly at {SCHOOL_INFO.email}.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-school-blue font-bold hover:underline"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-2xl font-bold mb-6 text-slate-800">Admission Enquiry</h3>
                  
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Student Name</label>
                      <input 
                        required
                        type="text" 
                        value={formData.studentName}
                        onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-school-blue/20 focus:border-school-blue"
                        placeholder="Full Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Parent Name</label>
                      <input 
                        required
                        type="text" 
                        value={formData.parentName}
                        onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-school-blue/20 focus:border-school-blue"
                        placeholder="Parent/Guardian Name"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Mobile Number</label>
                      <input 
                        required
                        type="tel" 
                        value={formData.mobile}
                        onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-school-blue/20 focus:border-school-blue"
                        placeholder="Your Mobile Number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Class Applying</label>
                      <select 
                        required
                        value={formData.classApplying}
                        onChange={(e) => setFormData({...formData, classApplying: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-school-blue/20 focus:border-school-blue"
                      >
                        <option value="">Select Class</option>
                        {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                    <textarea 
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-school-blue/20 focus:border-school-blue min-h-[100px]"
                      placeholder="Your Residential Address"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-school-orange text-white py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all shadow-lg flex items-center justify-center gap-2 group"
                  >
                    Submit Enquiry <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                  
                  <p className="text-xs text-slate-400 text-center">
                    By submitting, you agree to being contacted for admission purposes.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
