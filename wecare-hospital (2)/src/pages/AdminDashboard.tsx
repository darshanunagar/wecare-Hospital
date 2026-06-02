import { useEffect, useState } from "react";
import { collection, query, getDocs, updateDoc, doc, addDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { departments, doctors } from "../lib/data";
import { Calendar, Check, X, Loader2, Plus, Users, Activity } from "lucide-react";
import toast from "react-hot-toast";

interface AppointmentData {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  departmentId: string;
  doctorId: string;
  notes: string;
  status: string;
  createdAt: string;
  userId: string;
}

export default function AdminDashboard() {
  const [appointments, setAppointments] = useState<AppointmentData[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "appointments"));
      const querySnapshot = await getDocs(q);
      const apps = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as AppointmentData[];
      
      apps.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setAppointments(apps);
    } catch (error: any) {
      toast.error("Failed to fetch appointments. Insufficient permissions?");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, "appointments", id), {
        status: newStatus
      });
      toast.success(`Appointment marked as ${newStatus}`);
      setAppointments(apps => apps.map(app => 
        app.id === id ? { ...app, status: newStatus } : app
      ));
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="pt-8 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 py-8 border-b border-slate-200 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <Activity className="w-8 h-8 text-primary-600" />
              Admin Portal
            </h1>
            <p className="text-slate-600 mt-1">Manage all hospital appointments</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-primary-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-primary-700 transition"
          >
            <Plus className="w-5 h-5" />
            New Booking
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium">Total Bookings</p>
              <p className="text-2xl font-bold text-slate-900">{appointments.length}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium">Pending Requests</p>
              <p className="text-2xl font-bold text-slate-900">
                {appointments.filter(a => a.status === 'pending' || !a.status).length}
              </p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
              <Check className="w-6 h-6" />
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium">Confirmed</p>
              <p className="text-2xl font-bold text-slate-900">
                {appointments.filter(a => a.status === 'confirmed').length}
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Patient</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Department / Doctor</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Date/Time</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {appointments.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                        No appointments found.
                      </td>
                    </tr>
                  ) : appointments.map((app) => {
                    const dept = departments.find(d => d.id === app.departmentId);
                    const doctor = doctors.find(d => d.id === app.doctorId);
                    const status = app.status || 'pending';
                    
                    return (
                      <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-medium text-slate-900">{app.name}</p>
                          <p className="text-xs text-slate-500">{app.phone} • {app.email}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-medium text-slate-900">{dept?.name || "General"}</p>
                          <p className="text-xs text-slate-500">{doctor?.name || "Any Doctor"}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-slate-900 whitespace-nowrap">{new Date(app.date).toLocaleDateString()}</p>
                          <p className="text-xs text-slate-500">{new Date(app.createdAt).toLocaleDateString()}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2.5 py-1 text-xs font-semibold rounded-full uppercase tracking-wider ${
                            status === 'pending' ? 'bg-amber-100 text-amber-700' :
                            status === 'confirmed' ? 'bg-green-100 text-green-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            {status !== 'confirmed' && (
                              <button 
                                onClick={() => handleStatusChange(app.id, 'confirmed')}
                                className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition"
                                title="Confirm"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                            )}
                            {status !== 'cancelled' && (
                              <button 
                                onClick={() => handleStatusChange(app.id, 'cancelled')}
                                className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition"
                                title="Cancel"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {showAddModal && (
        <AddBookingModal 
          onClose={() => setShowAddModal(false)} 
          onSuccess={() => {
            setShowAddModal(false);
            fetchAppointments();
          }} 
        />
      )}
    </div>
  );
}

function AddBookingModal({ onClose, onSuccess }: { onClose: () => void, onSuccess: () => void }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    departmentId: "",
    doctorId: "",
    notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableDoctors = doctors.filter(doc => 
    !formData.departmentId || doc.departmentId === formData.departmentId
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, "appointments"), {
        ...formData,
        userId: "admin_created", // Or generic user ID
        status: "confirmed", // Auto confirm when created by admin
        createdAt: new Date().toISOString()
      });
      toast.success("Booking created successfully!");
      onSuccess();
    } catch (error: any) {
      toast.error(error.message || "Failed to create booking");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl p-6 sm:p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Add New Booking</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Patient Name *</label>
              <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} type="text" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Phone *</label>
              <input required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} type="tel" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
              <input value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} type="email" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Date *</label>
              <input required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} type="date" className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Department *</label>
              <select required value={formData.departmentId} onChange={e => setFormData({...formData, departmentId: e.target.value, doctorId: ""})} className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option value="">Select...</option>
                {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Doctor</label>
              <select value={formData.doctorId} onChange={e => setFormData({...formData, doctorId: e.target.value})} className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500">
                <option value="">Any Doctor</option>
                {availableDoctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
          </div>
          
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-5 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="px-5 py-2 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition disabled:opacity-70 flex items-center gap-2">
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              Create Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
