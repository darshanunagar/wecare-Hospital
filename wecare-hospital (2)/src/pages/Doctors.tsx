import { motion } from "motion/react";
import { doctors, departments } from "../lib/data";
import { useSearchParams, Link } from "react-router-dom";
import { Search, Calendar } from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";

export default function Doctors() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeDepartmentId = searchParams.get("department") || "all";
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDoctors = doctors.filter((doc) => {
    const matchesDept = activeDepartmentId === "all" || doc.departmentId === activeDepartmentId;
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || doc.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDept && matchesSearch;
  });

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
            Our <span className="text-primary-600">Medical Experts</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Meet our team of highly skilled and experienced medical professionals dedicated to your wellbeing.
          </motion.p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          
          <div className="w-full md:w-auto overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
            <div className="flex gap-2">
              <button
                onClick={() => setSearchParams({ department: "all" })}
                className={clsx(
                  "whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-medium transition-colors",
                  activeDepartmentId === "all"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                )}
              >
                All Departments
              </button>
              {departments.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setSearchParams({ department: dept.id })}
                  className={clsx(
                    "whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-medium transition-colors",
                    activeDepartmentId === dept.id
                      ? "bg-primary-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-primary-50 hover:text-primary-700"
                  )}
                >
                  {dept.name}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full md:w-72 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search doctors..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-shadow bg-slate-50"
            />
          </div>

        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doc, index) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                key={doc.id}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group"
              >
                <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                  <img 
                    src={doc.image} 
                    alt={doc.name} 
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white text-sm line-clamp-2">{doc.about}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary-600 mb-2">
                    {departments.find(d => d.id === doc.departmentId)?.name}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{doc.name}</h3>
                  <p className="text-slate-600 font-medium mb-1">{doc.specialty}</p>
                  <p className="text-sm text-slate-500 mb-6">{doc.experience} Experience</p>
                  
                  <Link 
                    to={`/appointment?doctor=${doc.id}`}
                    className="w-full flex items-center justify-center gap-2 bg-slate-50 hover:bg-primary-50 text-slate-800 hover:text-primary-700 border border-slate-200 hover:border-primary-200 py-3 rounded-xl font-medium transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Appointment
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-200 border-dashed">
            <h3 className="text-xl font-semibold text-slate-700 mb-2">No doctors found</h3>
            <p className="text-slate-500">Try adjusting your search criteria or category.</p>
          </div>
        )}

      </div>
    </div>
  );
}
