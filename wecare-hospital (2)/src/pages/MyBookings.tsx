import { useEffect, useState } from "react";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";
import { departments, doctors } from "../lib/data";
import { Calendar, Clock, Loader2, MapPin } from "lucide-react";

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
}

export default function MyBookings() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<AppointmentData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!user) return;
      try {
        const q = query(
          collection(db, "appointments"),
          where("userId", "==", user.uid),
        );
        const querySnapshot = await getDocs(q);
        const apps = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })) as AppointmentData[];
        
        // Sort by date manually if we don't have index
        apps.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        setAppointments(apps);
      } catch (error) {
        console.error("Error fetching appointments:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
      </div>
    );
  }

  return (
    <div className="pt-8 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">My Bookings</h1>
          <p className="text-slate-600">View and manage your appointment requests</p>
        </div>

        {appointments.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 text-center py-16 px-4">
            <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">No Appointments Yet</h3>
            <p className="text-slate-500 mb-6">You haven't booked any appointments.</p>
            <a href="/appointment" className="inline-block bg-primary-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-700 transition">
              Book Appointment
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {appointments.map((app) => {
              const dept = departments.find(d => d.id === app.departmentId);
              const doctor = doctors.find(d => d.id === app.doctorId);

              return (
                <div key={app.id} className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start sm:items-center shadow-sm">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full uppercase tracking-wider ${
                        app.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                        app.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {app.status || 'Pending'}
                      </span>
                      <span className="text-sm text-slate-500">Ref: {app.id.slice(0, 8)}</span>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">
                        {dept?.name || "General Consultation"}
                      </h3>
                      {doctor && (
                        <p className="text-slate-600 font-medium">With {doctor.name}</p>
                      )}
                    </div>
                    
                    <div className="flex flex-wrap gap-4 pt-2">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Calendar className="w-4 h-4 text-primary-500" />
                        <span className="text-sm font-medium">{new Date(app.date).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="w-4 h-4 text-primary-500" />
                        <span className="text-sm">{dept?.name || "Main Building"}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-slate-50 w-full sm:w-auto mt-4 sm:mt-0 p-4 rounded-2xl border border-slate-100 min-w-[200px]">
                    <p className="text-xs text-slate-500 uppercase font-semibold mb-1">Patient Details</p>
                    <p className="text-sm font-medium text-slate-900">{app.name}</p>
                    <p className="text-xs text-slate-600 mt-1">{app.phone}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
