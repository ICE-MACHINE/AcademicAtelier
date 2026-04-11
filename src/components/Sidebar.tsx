import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Icons } from './Icons';
import { useAuth } from '../contexts/AuthContext';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: Icons.Dashboard },
    { name: 'Enrolled', path: '/enrolled', icon: Icons.Enrolled },
    { name: 'Favorites', path: '/favorites', icon: Icons.Favorites },
    { name: 'Discover', path: '/discover', icon: Icons.Discover },
    { name: 'Library', path: '/library', icon: Icons.Library },
    { name: 'Community', path: '/community', icon: Icons.Community },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="hidden md:flex flex-col h-screen w-72 left-0 top-0 sticky bg-surface-container-low py-8 gap-2 border-r border-outline-variant/10">
      <div className="px-8 mb-10">
        <Link to="/" className="flex items-center gap-3 group no-underline">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
            <Icons.Enrolled size={24} />
          </div>
          <div>
            <h1 className="text-lg font-black text-primary leading-tight m-0">The Sanctuary</h1>
            <p className="text-[10px] uppercase tracking-widest text-on-surface-variant opacity-70 m-0">Intellectual Flow</p>
          </div>
        </Link>
      </div>

      <nav className="flex-grow space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-4 mx-4 px-4 py-3 rounded-full transition-all no-underline ${
                isActive 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'text-on-surface-variant hover:bg-surface-container-highest'
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {user?.role === 'teacher' && (
        <div className="px-4 mt-auto mb-6">
          <Link 
            to="/create-course"
            className="w-full bg-gradient-to-br from-primary to-primary-container text-white py-4 rounded-xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-transform flex items-center justify-center gap-2 no-underline"
          >
            <Icons.NewCourse size={20} />
            New Course
          </Link>
        </div>
      )}

      <div className="space-y-1 border-t border-outline-variant/10 pt-4">
        <button onClick={handleLogout} className="w-[calc(100%-2rem)] flex items-center gap-4 text-on-surface-variant mx-4 px-4 py-3 rounded-full hover:bg-surface-container-highest transition-all text-left bg-transparent border-none cursor-pointer">
          <Icons.Logout size={20} className="text-error" />
          <span className="font-medium">Logout</span>
        </button> 
      </div>
    </aside>
  );
}
