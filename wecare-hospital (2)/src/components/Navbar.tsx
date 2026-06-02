import { Link, useLocation } from "react-router-dom";
import { Activity, Menu, X, LogOut, User, Phone, Ambulance } from "lucide-react";
import { useState } from "react";
import { clsx } from "clsx";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { user, isAdmin, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Successfully logged out");
    } catch (error) {
      toast.error("Failed to log out");
    }
  };

  const links = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Departments", path: "/departments" },
    { name: "Doctors", path: "/doctors" },
  ];

  return (
    <>
      {/* Emergency Banner */}
      <div className="bg-red-600 text-white text-xs sm:text-sm font-medium py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <Ambulance className="w-4 h-4 animate-pulse" />
          <span><strong>Emergency?</strong> Available 24/7. Call our emergency hotline: <a href="tel:7076799342" className="underline font-bold hover:text-red-100 transition-colors">7076799342</a></span>
        </div>
      </div>
      
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white">
              <Activity className="w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">
              Wecare<span className="text-primary-600">Hospital</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-6">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={clsx(
                    "text-sm font-medium transition-colors hover:text-primary-600",
                    location.pathname === link.path
                      ? "text-primary-600"
                      : "text-slate-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            
            <div className="flex items-center gap-4 border-l border-slate-200 pl-4">
              <a href="tel:7076799342" className="hidden lg:flex items-center gap-2 text-sm font-bold text-primary-600 hover:text-primary-700 transition-colors mr-2">
                <Phone className="w-4 h-4" />
                7076799342
              </a>
              {user ? (
                <>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center">
                      {user.photoURL ? (
                        <img src={user.photoURL} alt="Avatar" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                      ) : (
                        <User className="w-4 h-4" />
                      )}
                    </div>
                    <span className="hidden lg:inline-block max-w-[100px] truncate">{user.displayName || user.email}</span>
                  </div>
                  {isAdmin && (
                    <Link to="/admin" className="text-sm font-bold text-primary-600 hover:text-primary-700 transition-colors">
                      Admin Portal
                    </Link>
                  )}
                  <Link to="/my-bookings" className="text-sm font-medium text-slate-700 hover:text-primary-600 transition-colors">
                    My Bookings
                  </Link>
                  <button onClick={handleLogout} className="text-slate-500 hover:text-red-500 transition-colors p-2" title="Logout">
                    <LogOut className="w-5 h-5" />
                  </button>
                  <Link
                    to="/appointment"
                    className="bg-primary-600 text-white px-5 py-2.5 rounded-full font-medium text-sm hover:bg-primary-700 transition-colors shadow-sm shadow-primary-600/20"
                  >
                    Book Appointment
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-sm font-medium text-slate-700 hover:text-primary-600 transition-colors">
                    Sign In
                  </Link>
                  <Link
                    to="/login"
                    state={{ from: { pathname: '/appointment' } }}
                    className="bg-primary-600 text-white px-5 py-2.5 rounded-full font-medium text-sm hover:bg-primary-700 transition-colors shadow-sm shadow-primary-600/20"
                  >
                    Book Appointment
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile Nav Button */}
          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white shadow-lg absolute w-full pb-4">
          <div className="flex flex-col px-4 pt-4 pb-2 gap-2">
            {user && (
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-lg mb-2 border border-slate-100">
                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="Avatar" className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-bold text-slate-900 truncate">{user.displayName || "User"}</p>
                  <p className="text-xs text-slate-500 truncate">{user.email}</p>
                </div>
              </div>
            )}
          
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={clsx(
                  "text-base font-medium px-4 py-3 rounded-xl transition-colors",
                  location.pathname === link.path
                    ? "bg-primary-50 text-primary-600"
                    : "text-slate-600 hover:bg-slate-50"
                )}
              >
                {link.name}
              </Link>
            ))}
            
            <a href="tel:7076799342" className="flex items-center gap-3 text-base font-bold text-primary-600 px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors">
              <Phone className="w-5 h-5" />
              Call: 7076799342
            </a>
            
            {user ? (
              <div className="flex flex-col gap-2 mt-2">
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="bg-primary-50 text-primary-700 border border-primary-100 hover:bg-primary-100 px-4 py-3 rounded-xl font-bold text-center w-full transition-colors"
                  >
                    Admin Portal
                  </Link>
                )}
                <Link
                  to="/my-bookings"
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-slate-100 text-slate-800 hover:bg-slate-200 px-4 py-3 rounded-xl font-medium text-center w-full transition-colors"
                >
                  My Bookings
                </Link>
                <Link
                  to="/appointment"
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-primary-600 text-white px-4 py-3 rounded-xl font-medium text-center w-full shadow-sm"
                >
                  Book Appointment
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 text-red-600 bg-red-50 hover:bg-red-100 px-4 py-3 rounded-xl font-medium text-center transition-colors w-full"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 mt-2">
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-slate-100 text-slate-800 hover:bg-slate-200 px-4 py-3 rounded-xl font-medium text-center w-full transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/login"
                  state={{ from: { pathname: '/appointment' } }}
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-primary-600 text-white px-4 py-3 rounded-xl font-medium text-center w-full shadow-sm"
                >
                  Book Appointment
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
    </>
  );
}
