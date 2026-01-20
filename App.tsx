
import React, { useState } from 'react';
import { AppId, WindowState } from './types';
import { APPS, WALLPAPER_URL } from './constants';
import Taskbar from './components/Taskbar';
import StartMenu from './components/StartMenu';
import Window from './components/Window';
import BrowserApp from './apps/BrowserApp';

const App: React.FC = () => {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [nextZIndex, setNextZIndex] = useState(10);

  const openApp = (id: AppId) => {
    const existing = windows.find(w => w.id === id);
    if (existing) {
      if (existing.isMinimized) {
        setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: false, zIndex: nextZIndex } : w));
      } else {
        setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: nextZIndex } : w));
      }
      setActiveApp(id);
      setNextZIndex(prev => prev + 1);
    } else {
      const appInfo = APPS.find(a => a.id === id);
      if (!appInfo) return;

      const newWindow: WindowState = {
        id,
        title: appInfo.name,
        isOpen: true,
        isMinimized: false,
        isMaximized: false,
        zIndex: nextZIndex
      };
      setWindows(prev => [...prev, newWindow]);
      setActiveApp(id);
      setNextZIndex(prev => prev + 1);
    }
  };

  const closeApp = (id: AppId) => {
    setWindows(prev => prev.filter(w => w.id !== id));
    if (activeApp === id) setActiveApp(null);
  };

  const toggleMinimize = (id: AppId) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: !w.isMinimized } : w));
    if (activeApp === id) setActiveApp(null);
  };

  const toggleMaximize = (id: AppId) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
  };

  const focusApp = (id: AppId) => {
    setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: nextZIndex } : w));
    setActiveApp(id);
    setNextZIndex(prev => prev + 1);
  };

  const renderAppContent = (id: AppId) => {
    switch (id) {
      case 'chrome':
        return <BrowserApp browserName="Chrome" accentColor="#4285F4" />;
      case 'yandex':
        return <BrowserApp browserName="Yandex" accentColor="#FF0000" />;
      case 'ie':
        return <BrowserApp browserName="Internet Explorer" accentColor="#00A1F1" />;
      case 'notepad':
        return (
          <div className="h-full flex flex-col p-4">
             <textarea 
               className="flex-1 w-full bg-transparent border-none outline-none resize-none font-mono text-sm" 
               placeholder="Начните писать..."
               defaultValue="Добро пожаловать в Windows 10 Ultra! 🚀"
             />
          </div>
        );
      default:
        return <div className="p-8">Приложение в разработке</div>;
    }
  };

  return (
    <div 
      className="h-screen w-screen overflow-hidden bg-cover bg-center flex flex-col relative"
      style={{ backgroundImage: `url(${WALLPAPER_URL})` }}
    >
      {/* Desktop Icons */}
      <div className="flex-1 p-6 grid grid-flow-col grid-rows-[repeat(auto-fill,minmax(100px,1fr))] gap-4 content-start items-start">
        {APPS.map(app => (
          <button
            key={app.id}
            onDoubleClick={() => openApp(app.id)}
            className="w-20 flex flex-col items-center gap-1 group rounded hover:bg-white/10 p-2 transition-colors focus:bg-white/20 outline-none"
          >
            <img src={app.icon} alt={app.name} className="w-12 h-12 shadow-sm pointer-events-none group-hover:scale-105 transition-transform" />
            <span className="text-white text-[11px] font-medium text-center drop-shadow-md select-none">
              {app.name}
            </span>
          </button>
        ))}
        
        {/* Special Desktop Icons */}
        <div className="w-20 flex flex-col items-center gap-1 group rounded hover:bg-white/10 p-2 transition-colors">
          <div className="w-12 h-12 bg-white/20 rounded flex items-center justify-center text-2xl">🗑️</div>
          <span className="text-white text-[11px] font-medium text-center drop-shadow-md">Корзина</span>
        </div>
        <div className="w-20 flex flex-col items-center gap-1 group rounded hover:bg-white/10 p-2 transition-colors">
          <div className="w-12 h-12 bg-white/20 rounded flex items-center justify-center text-2xl">📁</div>
          <span className="text-white text-[11px] font-medium text-center drop-shadow-md">Мои файлы</span>
        </div>
      </div>

      {/* Windows Layer */}
      {windows.map(win => {
        const appInfo = APPS.find(a => a.id === win.id);
        if (win.isMinimized || !appInfo) return null;

        return (
          <Window
            key={win.id}
            id={win.id}
            title={win.title}
            icon={appInfo.icon}
            isOpen={win.isOpen}
            isMaximized={win.isMaximized}
            zIndex={win.zIndex}
            onClose={() => closeApp(win.id)}
            onMinimize={() => toggleMinimize(win.id)}
            onMaximize={() => toggleMaximize(win.id)}
            onFocus={() => focusApp(win.id)}
          >
            {renderAppContent(win.id)}
          </Window>
        );
      })}

      {/* OS UI Elements */}
      <StartMenu 
        isOpen={isStartOpen} 
        onClose={() => setIsStartOpen(false)} 
        onAppSelect={openApp}
      />
      
      <Taskbar 
        onStartClick={() => setIsStartOpen(!isStartOpen)} 
        openApps={windows.map(w => w.id)}
        activeApp={activeApp}
        onAppClick={(id) => {
          const win = windows.find(w => w.id === id);
          if (win && !win.isMinimized && activeApp === id) {
            toggleMinimize(id);
          } else {
            openApp(id);
          }
        }}
      />
    </div>
  );
};

export default App;
