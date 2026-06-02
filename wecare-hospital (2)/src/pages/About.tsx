import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center py-12 md:py-16">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4"
          >
            About <span className="text-primary-600">Wecare</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            A legacy of excellence in healthcare. We are committed to healing, innovating, and serving our community with compassion.
          </motion.p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000&h=800" 
                alt="Medical staff in discussion"
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 border-[6px] border-white/20 rounded-3xl pointer-events-none"></div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6 lg:pr-8"
          >
            <h2 className="text-3xl font-bold text-slate-900">Our Story & Legacy</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              Founded in 2005, Wecare Hospital began with a simple mission: to make world-class healthcare accessible and compassionate. Over the years, we have grown into a multi-specialty institution renowned for advanced medical treatments and exceptional patient care.
            </p>
            <p className="text-slate-600 leading-relaxed text-lg">
              We believe that healing goes beyond medicine. It requires empathy, dedication, and a holistic approach to patient well-being. Our staff is continuously trained to uphold the highest standards of medical ethics.
            </p>
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary-50 p-10 rounded-3xl"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
            <p className="text-slate-700 leading-relaxed mb-6">
              To deliver high-quality, patient-centered healthcare through a dedicated team of medical professionals, integrated technology, and a culture of continuous institutional growth.
            </p>
            <ul className="space-y-3">
              {["Patient-first approach in all we do", "Making treatments accessible and affordable", "Continuous medical research and innovation"].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="w-6 h-6 text-primary-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-slate-50 border border-slate-100 p-10 rounded-3xl"
          >
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
            <p className="text-slate-700 leading-relaxed mb-6">
              To be the most trusted healthcare partner in the region, recognized globally for excellence in clinical care, education, and innovative medicine.
            </p>
            <ul className="space-y-3">
              {["Setting global benchmarks in healthcare", "Empowering the next generation of doctors", "Promoting community health and wellness"].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2 className="w-6 h-6 text-slate-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
