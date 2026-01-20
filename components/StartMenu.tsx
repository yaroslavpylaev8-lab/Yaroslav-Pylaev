
import React from 'react';
import { APPS } from '../constants';
import { AppId } from '../types';

interface StartMenuProps {
  isOpen: boolean;
  onAppSelect: (id: AppId) => void;
  onClose: () => void;
}

const StartMenu: React.FC<StartMenuProps> = ({ isOpen, onAppSelect, onClose }) => {
  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 z-[9990]" 
        onClick={onClose}
      />
      <div className="fixed bottom-14 left-2 w-[520px] h-[640px] glass-dark z-[9991] rounded-xl shadow-2xl flex flex-col overflow-hidden animate-window border border-white/20">
        <div className="flex-1 flex overflow-hidden">
          {/* Left Sidebar */}
          <div className="w-12 bg-black/20 flex flex-col justify-end p-2 gap-4">
             <button className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded"><span className="text-white text-lg">≡</span></button>
             <button className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded"><span className="text-white">👤</span></button>
             <button className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded"><span className="text-white">⚙️</span></button>
             <button className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded"><span className="text-white">⏻</span></button>
          </div>

          {/* Apps List */}
          <div className="flex-1 p-6 overflow-y-auto">
            <h3 className="text-white/60 text-[11px] uppercase tracking-wider mb-4 font-bold">Закрепленные</h3>
            <div className="grid grid-cols-3 gap-2">
              {APPS.map(app => (
                <button
                  key={app.id}
                  onClick={() => { onAppSelect(app.id); onClose(); }}
                  className="flex flex-col items-center p-4 hover:bg-white/10 rounded-lg transition-colors group"
                >
                  <img src={app.icon} alt={app.name} className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-white text-[11px] text-center">{app.name}</span>
                </button>
              ))}
            </div>

            <h3 className="text-white/60 text-[11px] uppercase tracking-wider mt-8 mb-4 font-bold">Рекомендуем</h3>
            <div className="space-y-1">
              {['Инструкция по Ultra', 'Gemini AI Hub', 'Облако файлов'].map(item => (
                <div key={item} className="flex items-center gap-3 p-2 hover:bg-white/10 rounded cursor-pointer group">
                  <div className="w-6 h-6 bg-white/10 rounded flex items-center justify-center text-xs">📄</div>
                  <span className="text-white text-xs">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Footer / Search */}
        <div className="h-16 bg-white/5 border-t border-white/10 p-3">
          <div className="bg-white/10 rounded-full h-full flex items-center px-4 gap-3">
            <span className="text-white/50">🔍</span>
            <input 
              type="text" 
              placeholder="Поиск программ и файлов" 
              className="bg-transparent border-none outline-none text-white text-sm flex-1"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default StartMenu;
