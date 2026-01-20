
import React, { useState, useEffect } from 'react';
import { fetchSimulatedPage } from '../services/geminiService';

interface BrowserAppProps {
  browserName: 'Chrome' | 'Yandex' | 'Internet Explorer';
  accentColor: string;
}

const BrowserApp: React.FC<BrowserAppProps> = ({ browserName, accentColor }) => {
  const [url, setUrl] = useState(browserName === 'Yandex' ? 'yandex.ru' : 'google.com');
  const [inputUrl, setInputUrl] = useState(url);
  const [content, setContent] = useState<string>('<div class="p-8 text-center text-gray-500">Загрузка...</div>');
  const [isLoading, setIsLoading] = useState(false);

  const loadPage = async (targetUrl: string) => {
    setIsLoading(true);
    const result = await fetchSimulatedPage(targetUrl, browserName);
    setContent(result);
    setIsLoading(false);
    setUrl(targetUrl);
  };

  useEffect(() => {
    loadPage(url);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadPage(inputUrl);
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Browser Toolbar */}
      <div className="p-2 border-b flex items-center gap-2 bg-gray-50">
        <div className="flex gap-2 mr-2">
          <button className="p-1 hover:bg-gray-200 rounded">←</button>
          <button className="p-1 hover:bg-gray-200 rounded">→</button>
          <button onClick={() => loadPage(url)} className="p-1 hover:bg-gray-200 rounded">↻</button>
        </div>
        <form onSubmit={handleSubmit} className="flex-1">
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            className="w-full px-3 py-1 text-sm border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white"
            placeholder="Введите URL или поисковый запрос"
          />
        </form>
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
          U
        </div>
      </div>

      {/* Browser Viewport */}
      <div className="flex-1 overflow-auto bg-white relative">
        {isLoading && (
          <div className="absolute inset-0 bg-white/50 backdrop-blur-[2px] z-10 flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}
        <div className="prose prose-sm max-w-none p-6" dangerouslySetInnerHTML={{ __html: content }} />
      </div>

      {/* Status Bar for IE */}
      {browserName === 'Internet Explorer' && (
        <div className="h-6 bg-gray-100 border-t flex items-center px-2 text-[10px] text-gray-500">
          <span className="flex-1">Готово</span>
          <span className="px-2 border-l">Интернет</span>
          <span className="px-2 border-l">100%</span>
        </div>
      )}
    </div>
  );
};

export default BrowserApp;
