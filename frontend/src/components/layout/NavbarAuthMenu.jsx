import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Scale, LogOut, Briefcase, ChevronDown, GraduationCap } from 'lucide-react';
import { logout } from '../../store/slices/authSlice';

const NavbarAuthMenu = () => {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const profileDropdownRef = useRef(null);
  const registerDropdownRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const onOutside = (e) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
      if (registerDropdownRef.current && !registerDropdownRef.current.contains(e.target)) {
        setRegisterModalOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const getDashboardPath = () => {
    if (!user) return '/login';
    if (user.role === 'ADMIN' || user.role === 'OWNER') return '/admin/dashboard';
    if (user.role === 'ADVOCATE' || user.role === 'LAWYER') return '/advocate/dashboard';
    return '/app/dashboard';
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setProfileDropdownOpen(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <Link to="/login" className="text-xs sm:text-sm font-semibold text-slate-300 hover:text-white px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl hover:bg-slate-900 transition-colors whitespace-nowrap">
          Sign In
        </Link>
        <div className="relative" ref={registerDropdownRef}>
          <button
            onClick={() => setRegisterModalOpen(!registerModalOpen)}
            className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 transition-all shadow-lg shadow-amber-500/20 flex items-center gap-1 sm:gap-1.5 whitespace-nowrap"
          >
            <span>Register</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          {registerModalOpen && (
            <div className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-1.5rem)] rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-3 z-[60]">
              <div className="px-2 py-1.5 border-b border-slate-800 mb-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">Select Account Type</p>
                <p className="text-[10px] text-slate-400">Join Legal Guruji</p>
              </div>
              <div className="space-y-1.5">
                <Link to="/register?role=student" onClick={() => setRegisterModalOpen(false)} className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 transition-all block group">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center"><GraduationCap className="w-4 h-4" /></div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-amber-400">As Law Student / Citizen</h4>
                      <p className="text-[10px] text-slate-400">Learn statutes, save bookmarks &amp; get assistance</p>
                    </div>
                  </div>
                </Link>
                <Link to="/advocate/register" onClick={() => setRegisterModalOpen(false)} className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/40 transition-all block group">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center"><Briefcase className="w-4 h-4" /></div>
                    <div>
                      <h4 className="text-xs font-bold text-white group-hover:text-amber-400">As Lawyer / Advocate</h4>
                      <p className="text-[10px] text-slate-400">Listed in Team&apos;s Lawyers List &amp; manage chambers</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="relative" ref={profileDropdownRef}>
      <button onClick={() => setProfileDropdownOpen(!profileDropdownOpen)} className="flex items-center space-x-3 p-1.5 pr-3.5 rounded-full bg-slate-900 border border-slate-750 hover:border-amber-500/50 transition-all text-left shadow-md">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 font-bold flex items-center justify-center text-xs shadow">
          {user?.full_name?.charAt(0) || 'U'}
        </div>
        <div className="hidden md:block">
          <p className="text-xs font-bold text-white leading-tight max-w-[120px] truncate">{user?.full_name}</p>
          <p className="text-[9px] text-amber-400 uppercase tracking-wider font-mono font-semibold">{user?.role}</p>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {profileDropdownOpen && (
        <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-700/80 shadow-2xl py-2 z-[70]">
          <div className="px-4 py-2.5 border-b border-slate-800">
            <p className="text-[11px] text-slate-400 font-medium">Signed in as</p>
            <p className="text-xs font-bold text-white truncate">{user?.email}</p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/10 text-amber-300 border border-amber-500/20">
              Role: {user?.role}
            </span>
          </div>
          <Link to={getDashboardPath()} onClick={() => setProfileDropdownOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 hover:text-amber-400 transition-colors">
            <Scale className="w-4 h-4 text-amber-400" />
            <span>Workspace Dashboard</span>
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold text-red-400 hover:bg-red-500/10 transition-colors text-left">
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default NavbarAuthMenu;
