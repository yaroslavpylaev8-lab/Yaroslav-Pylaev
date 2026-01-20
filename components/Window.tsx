
import React, { useState } from 'react';
import { AppId } from '../types';

interface WindowProps {
  id: AppId;
  title: string;
  icon: string;
  isOpen: boolean;
  isMaximized: boolean;
  zIndex: number;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  children: React.ReactNode;
}

const Window: React.FC<WindowProps> = ({
  title,
  icon,
  isOpen,
  isMaximized,
  zIndex,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  children
}) => {
  if (!isOpen) return null;

  const [position, setPosition] = useState({ x: 100, y: 50 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    onFocus();
    if (isMaximized) return;
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const windowStyles: React.CSSProperties = isMaximized
    ? {
        top: 0,
        left: 0,
        width: '100%',
        height: 'calc(100vh - 48px)',
        zIndex
      }
    : {
        top: position.y,
        left: position.x,
        width: '800px',
        height: '600px',
        zIndex
      };

  return (
    <div
      style={windowStyles}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      className={`fixed flex flex-col glass rounded-lg shadow-2xl overflow-hidden border border-white/40 animate-window ${isMaximized ? 'rounded-none' : ''}`}
      onClick={onFocus}
    >
      {/* Title Bar */}
      <div
        onMouseDown={handleMouseDown}
        className="h-10 flex items-center justify-between px-3 bg-white/20 hover:bg-white/30 cursor-default select-none transition-colors"
      >
        <div className="flex items-center gap-2">
          <img src={icon} alt={title} className="w-4 h-4" />
          <span className="text-xs font-medium text-gray-800">{title}</span>
        </div>
        <div className="flex items-center">
          <button 
            onClick={(e) => { e.stopPropagation(); onMinimize(); }}
            className="w-10 h-10 flex items-center justify-center hover:bg-black/5 transition-colors"
          >
            <div className="w-3 h-[1px] bg-gray-800"></div>
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onMaximize(); }}
            className="w-10 h-10 flex items-center justify-center hover:bg-black/5 transition-colors"
          >
            <div className="w-3 h-3 border border-gray-800"></div>
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="w-10 h-10 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
          >
            <span className="text-lg">×</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-auto bg-white/90">
        {children}
      </div>
    </div>
  );
};

export default Window;
