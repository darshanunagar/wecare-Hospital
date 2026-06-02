import { motion } from "motion/react";
import { departments } from "../lib/data";
import { ArrowRight, HeartPulse, Brain, Bone, Baby, Activity } from "lucide-react";
import { Link } from "react-router-dom";

const iconMap: Record<string, React.ReactNode> = {
  HeartPulse: <HeartPulse className="w-8 h-8" />,
  Brain: <Brain className="w-8 h-8" />,
  Bone: <Bone className="w-8 h-8" />,
  Baby: <Baby className="w-8 h-8" />,
  Activity: <Activity className="w-8 h-8" />,
};

export default function Departments() {
  return (
    <div className="pt-8 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center py-12 md:py-16">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4"
          >
            Medical <span className="text-primary-600">Departments</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Comprehensive and specialized healthcare services tailored to meet all your medical needs with precision and care.
          </motion.p>
        </div>

        {/* Departments Grid */}
        <div className="grid md:grid-cols-2 shadow-sm rounded-3xl overflow-hidden bg-white border border-slate-200">
          {departments.map((dept, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={dept.id}
              className={`p-8 lg:p-12 relative group ${
                index % 2 !== 0 ? 'border-l border-slate-100' : ''
              } ${
                index < departments.length - 2 ? 'border-b border-slate-100' : ''
              }`}
            >
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 group-hover:scale-110 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                {iconMap[dept.icon] || <Activity className="w-8 h-8" />}
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">{dept.name}</h2>
              <p className="text-slate-600 leading-relaxed mb-6 line-clamp-3">
                {dept.description}
              </p>
              <Link 
                to={`/doctors?department=${dept.id}`}
                className="inline-flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700 transition-colors"
                title={`View ${dept.name} Doctors`}
              >
                View Doctors <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
