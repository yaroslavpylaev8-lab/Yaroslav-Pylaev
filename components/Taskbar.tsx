
import React, { useState, useEffect } from 'react';
import { APPS } from '../constants';
import { AppId } from '../types';

interface TaskbarProps {
  onStartClick: () => void;
  openApps: AppId[];
  activeApp: AppId | null;
  onAppClick: (id: AppId) => void;
}

const Taskbar: React.FC<TaskbarProps> = ({ onStartClick, openApps, activeApp, onAppClick }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-12 w-full taskbar-glass fixed bottom-0 left-0 flex items-center justify-between px-2 z-[9999] border-t border-white/10">
      <div className="flex items-center h-full gap-1">
        {/* Start Button */}
        <button 
          onClick={onStartClick}
          className="w-10 h-10 flex items-center justify-center hover:bg-white/10 transition-colors rounded"
        >
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Windows_logo_-_2021.svg" 
            alt="Start" 
            className="w-5 h-5"
          />
        </button>

        {/* Pinned / Open Apps */}
        {APPS.map(app => {
          const isOpen = openApps.includes(app.id);
          const isActive = activeApp === app.id;
          
          return (
            <button
              key={app.id}
              onClick={() => onAppClick(app.id)}
              className={`w-10 h-10 flex items-center justify-center transition-all duration-200 relative group rounded ${isActive ? 'bg-white/15' : 'hover:bg-white/10'}`}
            >
              <img src={app.icon} alt={app.name} className={`w-6 h-6 transform transition-transform ${isActive ? 'scale-90' : 'group-hover:scale-110'}`} />
              {isOpen && (
                <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-1 rounded-full transition-all duration-300 ${isActive ? 'w-4 bg-blue-400' : 'w-1.5 bg-gray-400'}`}></div>
              )}
              
              {/* Tooltip */}
              <div className="absolute bottom-14 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap pointer-events-none border border-white/20">
                {app.name}
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-4 h-full pr-2 text-white/90">
         <div className="flex items-center gap-3">
             <span className="text-xs hover:bg-white/10 px-1 py-0.5 rounded transition-colors cursor-default">ENG</span>
             <div className="flex flex-col items-end leading-tight cursor-default hover:bg-white/10 px-1 rounded transition-colors">
                <span className="text-[11px] font-medium">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                <span className="text-[11px]">{time.toLocaleDateString([], { day: '2-digit', month: '2-digit', year: 'numeric' })}</span>
             </div>
         </div>
         <div className="w-[2px] h-full border-l border-white/20 hover:bg-white/20 transition-colors cursor-pointer" title="Показать рабочий стол"></div>
      </div>
    </div>
  );
};

export default Taskbar;
