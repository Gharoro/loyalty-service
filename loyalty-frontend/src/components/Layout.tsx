import { useState } from "react";
import type { ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, User, Award, Menu, X } from "lucide-react";

export const Layout = ({ children }: { children: ReactNode }) => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div>
      <header className="layout-header relative z-50">
        <div className="p-4 md:p-8 flex items-center justify-between w-full h-[70px]">
          <Link to="/" className="flex items-center gap-2">
            <Award className="text-primary" size={28} />
            <span className="font-bold text-xl">BumpaLoyalty</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {isAuthenticated ? (
              <>
                <Link
                  to={user?.role === "admin" ? "/admin" : "/dashboard"}
                  className="font-medium hover:text-primary transition-colors"
                >
                  Dashboard
                </Link>
                <div className="flex items-center gap-4 border-l pl-4 border-color">
                  <div className="flex items-center gap-2">
                    <div className="bg-primary-light p-1.5 rounded-full text-primary">
                      <User size={18} />
                    </div>
                    <span className="font-semibold">{user?.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-muted hover:text-danger flex items-center gap-1 transition-colors"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="btn btn-primary">
                  Login
                </Link>
              </div>
            )}
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="absolute top-[70px] left-0 w-full bg-white shadow-lg border-b border-color md:hidden flex flex-col px-4 py-4 z-50">
             {isAuthenticated ? (
               <>
                 <Link
                    to={user?.role === "admin" ? "/admin" : "/dashboard"}
                    className="font-medium hover:text-primary transition-colors py-2 mb-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                 >
                   Dashboard
                 </Link>
                 <div className="flex items-center justify-between border-t border-color pt-4">
                   <div className="flex items-center gap-2">
                     <div className="bg-primary-light p-1.5 rounded-full text-primary">
                       <User size={18} />
                     </div>
                     <span className="font-semibold">{user?.name}</span>
                   </div>
                   <button
                     onClick={handleLogout}
                     className="text-muted hover:text-danger flex items-center gap-1 transition-colors border px-3 py-1 rounded"
                   >
                     Log Out <LogOut size={16} />
                   </button>
                 </div>
               </>
             ) : (
                <div className="flex flex-col gap-2">
                  <Link to="/login" className="btn btn-primary text-center" onClick={() => setIsMobileMenuOpen(false)}>
                    Login
                  </Link>
                </div>
             )}
          </div>
        )}
      </header>

      <main className="layout-content">{children}</main>
    </div>
  );
};
