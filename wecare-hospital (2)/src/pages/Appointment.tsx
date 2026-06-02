import { motion } from "motion/react";
import { useSearchParams } from "react-router-dom";
import { doctors, departments } from "../lib/data";
import { useState, useEffect } from "react";
import { CheckCircle2, Loader2, Phone } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import toast from "react-hot-toast";

export default function Appointment() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const initialDoctorId = searchParams.get("doctor") || "";
  const initialDeptId = doctors.find(d => d.id === initialDoctorId)?.departmentId || searchParams.get("department") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    departmentId: initialDeptId,
    doctorId: initialDoctorId,
    notes: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: prev.name || user.displayName || "",
        email: prev.email || user.email || ""
      }));
    }
  }, [user]);

  const availableDoctors = doctors.filter(doc => 
    !formData.departmentId || doc.departmentId === formData.departmentId
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("You must be logged in to book an appointment.");
      return;
    }

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "appointments"), {
        ...formData,
        userId: user.uid,
        status: "pending",
        createdAt: new Date().toISOString()
      });
      setIsSubmitted(true);
      toast.success("Appointment booked successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to book appointment.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center py-24 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-10 text-center max-w-md w-full"
        >
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Request Received!</h2>
          <p className="text-slate-600 mb-8">
            Thank you, {formData.name}. We have received your appointment request. Our reception team will contact you shortly to confirm the exact timing.
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full bg-primary-600 text-white py-3.5 rounded-xl font-medium hover:bg-primary-700 transition-colors"
          >
            Return Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
          >
            Book an <span className="text-primary-600">Appointment</span>
          </motion.h1>
          <p className="text-slate-600 mb-6">Fill out the form below to request a consultation.</p>
          
          <div className="inline-flex items-center gap-3 bg-primary-50 text-primary-700 px-6 py-3 rounded-full font-medium border border-primary-100">
            <Phone className="w-5 h-5" />
            <span>Prefer to book directly? Call us at <a href="tel:7076799342" className="font-bold hover:underline">7076799342</a></span>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8 md:p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Personal Info */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-2">Patient Details</h3>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors bg-slate-50/50"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors bg-slate-50/50"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors bg-slate-50/50"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              {/* Appointment Info */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-slate-900 border-b border-slate-100 pb-2">Consultation Details</h3>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Department *</label>
                  <select 
                    required
                    value={formData.departmentId}
                    onChange={e => {
                      setFormData({
                        ...formData, 
                        departmentId: e.target.value,
                        doctorId: "" // Reset doctor when changing dept
                      });
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors bg-slate-50/50"
                  >
                    <option value="">Select a department</option>
                    {departments.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Doctor (Optional)</label>
                  <select 
                    value={formData.doctorId}
                    onChange={e => setFormData({...formData, doctorId: e.target.value})}
                    disabled={availableDoctors.length === 0 && !!formData.departmentId}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors bg-slate-50/50 disabled:opacity-50"
                  >
                    <option value="">Any available doctor</option>
                    {availableDoctors.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Date *</label>
                  <input 
                    type="date" 
                    required
                    value={formData.date}
                    min={new Date().toISOString().split('T')[0]} // Prevents booking in past
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors bg-slate-50/50"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Additional Notes</label>
              <textarea 
                value={formData.notes}
                onChange={e => setFormData({...formData, notes: e.target.value})}
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 transition-colors bg-slate-50/50 resize-y"
                placeholder="Briefly describe your symptoms or reason for visit..."
              />
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-xl font-medium text-lg hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/30 hover:shadow-primary-600/40 w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting && <Loader2 className="w-5 h-5 animate-spin" />}
                {isSubmitting ? "Requesting..." : "Request Appointment"}
              </button>
            </div>

          </form>
        </motion.div>
      </div>
    </div>
  );
}
