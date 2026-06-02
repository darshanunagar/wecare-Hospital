import { Activity, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          
          <div className="col-span-1 md:col-span-1 border-slate-800 pb-8 md:pb-0">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary-500 rounded flex items-center justify-center text-white">
                <Activity className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                Wecare<span className="text-primary-500">Hospital</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Providing compassionate, cutting-edge healthcare to our community. Your health is our highest priority.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-slate-400 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link to="/departments" className="text-slate-400 hover:text-white text-sm transition-colors">Our Departments</Link></li>
              <li><Link to="/doctors" className="text-slate-400 hover:text-white text-sm transition-colors">Find a Doctor</Link></li>
              <li><Link to="/appointment" className="text-slate-400 hover:text-white text-sm transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Departments</h4>
            <ul className="space-y-4">
              <li><Link to="/departments?id=cardiology" className="text-slate-400 hover:text-white text-sm transition-colors">Cardiology</Link></li>
              <li><Link to="/departments?id=neurology" className="text-slate-400 hover:text-white text-sm transition-colors">Neurology</Link></li>
              <li><Link to="/departments?id=orthopedics" className="text-slate-400 hover:text-white text-sm transition-colors">Orthopedics</Link></li>
              <li><Link to="/departments?id=pediatrics" className="text-slate-400 hover:text-white text-sm transition-colors">Pediatrics</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-500 mt-0.5" />
                <span className="text-slate-400 text-sm">123 Health Ave, Medical District<br/>New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-500" />
                <a href="tel:7076799342" className="text-slate-400 hover:text-white text-sm transition-colors cursor-pointer">7076799342</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-500" />
                <span className="text-slate-400 text-sm">contact@wecarehospital.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Wecare Hospital. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
