import React from 'react';
import { Link } from 'react-router-dom';
import { Icons } from './Icons';
import { useAuth } from '../contexts/AuthContext';
import { Avatar, IconButton, Badge, Tooltip } from '@mui/material';

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="flex justify-between items-center w-full px-8 py-4 bg-white/80 backdrop-blur-xl sticky top-0 z-50 border-b border-outline-variant/10">
      <div className="flex items-center gap-8 flex-1">
        <Link to="/" className="text-2xl font-bold tracking-tighter text-primary md:hidden no-underline">Academic Atelier</Link>
        
        <div className="hidden md:flex bg-surface-container-low px-4 py-2 rounded-full items-center gap-3 w-96 group focus-within:ring-2 ring-primary/20 transition-all">
          <Icons.Search size={18} className="text-outline" />
          <input 
            className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-outline-variant outline-none" 
            placeholder="Search your courses..." 
            type="text"
          />
        </div>

        <nav className="hidden lg:flex gap-6 text-sm font-headline font-medium">
          <Link to="/dashboard" className="text-on-surface-variant hover:text-primary transition-colors no-underline">My Courses</Link>
          <Link to="/discover" className="text-on-surface-variant hover:text-primary transition-colors no-underline">Discover</Link>
          <Link to="/library" className="text-on-surface-variant hover:text-primary transition-colors no-underline">Library</Link>
          <Link to="/community" className="text-on-surface-variant hover:text-primary transition-colors no-underline">Community</Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <Tooltip title="Notifications">
          <IconButton size="small" className="hover:bg-surface-container-high">
            <Badge variant="dot" color="error">
              <Icons.Notifications size={20} className="text-on-surface-variant" />
            </Badge>
          </IconButton>
        </Tooltip>
        
        <Tooltip title="Settings">
          <IconButton size="small" className="hover:bg-surface-container-high">
            <Icons.Settings size={20} className="text-on-surface-variant" />
          </IconButton>
        </Tooltip>

        <div className="flex items-center gap-3 ml-2 pl-4 border-l border-outline-variant/20">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-on-surface m-0 leading-none">{user?.firstName} {user?.lastName}</p>
            <p className="text-[10px] text-on-surface-variant m-0 uppercase tracking-widest">{user?.role}</p>
          </div>
          <Avatar 
            alt="User profile" 
            src={`https://i.pravatar.cc/150?u=${user?.id}`}
            className="w-10 h-10 ring-2 ring-primary/10"
          />
        </div>
      </div>
    </header>
  );
}
