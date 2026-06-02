import { motion } from "motion/react";
import { ArrowRight, Calendar, HeartPulse, Clock, ShieldCheck, PhoneCall, Star, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import BmiCalculator from "../components/BmiCalculator";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-50 pt-16 md:pt-24 lg:pt-32 pb-24 md:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
                <HeartPulse className="w-4 h-4" />
                <span>Caring for Life</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6 !leading-tight">
                Advanced Medicine.<br />
                <span className="text-primary-600">Compassionate Care.</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0">
                Wecare Hospital is dedicated to providing world-class healthcare with state-of-the-art facilities and a team of expert specialists committed to your well-being.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/appointment" className="inline-flex items-center justify-center gap-2 bg-primary-600 text-white px-6 py-3.5 rounded-full font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30">
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </Link>
                <Link to="/doctors" className="inline-flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 px-6 py-3.5 rounded-full font-medium hover:bg-slate-50 hover:text-slate-900 transition-colors">
                  Find a Doctor
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-100 to-transparent rounded-3xl transform rotate-3 scale-105"></div>
              <img 
                src="https://images.unsplash.com/photo-1551076805-e18690c5e531?auto=format&fit=crop&q=80&w=1000&h=800" 
                alt="Hospital modern facility" 
                className="relative rounded-3xl shadow-2xl object-cover h-[500px] w-full"
                referrerPolicy="no-referrer"
              />
              {/* Floating Cards */}
              <div className="absolute -left-8 top-16 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-xl text-green-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Certified</p>
                  <p className="text-xs text-slate-500">Expert Doctors</p>
                </div>
              </div>
              <div className="absolute -right-8 bottom-16 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4">
                <div className="bg-primary-100 p-3 rounded-xl text-primary-600">
                  <PhoneCall className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">24/7 Care</p>
                  <a href="tel:7076799342" className="text-xs text-primary-600 font-bold hover:underline">7076799342</a>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Why Choose Wecare Hospital?</h2>
            <p className="text-slate-600">We combine medical expertise with state-of-the-art technology to provide the best possible care for our patients.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <HeartPulse className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-slate-900">Expert Doctors</h3>
              <p className="text-slate-600 leading-relaxed">Our team consists of highly qualified specialists with years of experience in their respective fields.</p>
            </div>
            <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-teal-100 text-teal-600 rounded-xl flex items-center justify-center mb-6">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-slate-900">24/7 Services</h3>
              <p className="text-slate-600 leading-relaxed">Medical emergencies can happen anytime. We are open 24/7 to provide immediate medical attention.</p>
            </div>
            <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-slate-900">Modern Equipment</h3>
              <p className="text-slate-600 leading-relaxed">We invest in the latest medical technology and equipment to ensure accurate diagnostics and treatments.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BMI Calculator Section */}
      <section className="py-20 bg-slate-50 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-4">
                <HeartPulse className="w-4 h-4" />
                <span>Health Tools</span>
              </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">Interactive BMI Calculator</h2>
            <p className="text-slate-600">Keep track of your health with our simple Body Mass Index calculator. Knowing your BMI can help you understand your general health status.</p>
          </div>
          
          <BmiCalculator />
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">What Our Patients Say</h2>
            <p className="text-slate-600">Real stories from real patients. See how Wecare Hospital has made a difference in their lives.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50 relative">
              <Quote className="absolute top-6 right-8 w-10 h-10 text-primary-200" />
              <div className="flex gap-1 mb-4 text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <p className="text-slate-700 italic mb-6 leading-relaxed relative z-10">"The level of care I received at Wecare was phenomenal. From the receptionists to the surgeons, everyone was professional, compassionate, and attentive."</p>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150" alt="Patient" className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-bold text-slate-900 text-sm">Sarah Jenkins</p>
                  <p className="text-xs text-slate-500">Orthopedics Patient</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50 relative">
              <Quote className="absolute top-6 right-8 w-10 h-10 text-primary-200" />
              <div className="flex gap-1 mb-4 text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <p className="text-slate-700 italic mb-6 leading-relaxed relative z-10">"I had a medical emergency that required immediate attention. The response time was incredible, and the emergency team saved my life. I am forever grateful."</p>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150" alt="Patient" className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-bold text-slate-900 text-sm">David Chen</p>
                  <p className="text-xs text-slate-500">Emergency Care</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl border border-slate-100 bg-slate-50 relative">
              <Quote className="absolute top-6 right-8 w-10 h-10 text-primary-200" />
              <div className="flex gap-1 mb-4 text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <p className="text-slate-700 italic mb-6 leading-relaxed relative z-10">"Wecare Hospital has state-of-the-art facilities. My room was comfortable, and the pediatric team made my daughter feel so safe during her stay."</p>
              <div className="flex items-center gap-4">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150" alt="Patient" className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-bold text-slate-900 text-sm">Emily Rodriguez</p>
                  <p className="text-xs text-slate-500">Pediatrics Parent</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary-600 relative overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3">
          <div className="w-96 h-96 bg-primary-500 rounded-full blur-3xl opacity-50"></div>
        </div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3">
          <div className="w-96 h-96 bg-primary-700 rounded-full blur-3xl opacity-50"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">Need a Medical Checkup?</h2>
          <p className="text-primary-100 text-lg mb-10 max-w-2xl mx-auto">
            Don't delay your health concerns. Book an appointment today with one of our specialized doctors and get the care you deserve.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/appointment" className="bg-white text-primary-600 px-8 py-4 rounded-full font-semibold hover:bg-slate-50 hover:scale-105 transition-all shadow-lg text-lg">
              Book an Appointment
            </Link>
            <a href="tel:7076799342" className="flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-all text-lg">
              <PhoneCall className="w-5 h-5" />
              Call 7076799342
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
