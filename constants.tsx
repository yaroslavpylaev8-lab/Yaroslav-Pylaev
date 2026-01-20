
import React from 'react';
import { AppInfo } from './types';

export const APPS: AppInfo[] = [
  { 
    id: 'chrome', 
    name: 'Google Chrome', 
    icon: 'https://upload.wikimedia.org/wikipedia/commons/e/e1/Google_Chrome_icon_%28February_2022%29.svg',
    color: '#4285F4'
  },
  { 
    id: 'yandex', 
    name: 'Yandex Browser', 
    icon: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Yandex_Browser_logo.svg',
    color: '#FF0000'
  },
  { 
    id: 'ie', 
    name: 'Internet Explorer', 
    icon: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Internet_Explorer_10%2B11_logo.svg',
    color: '#00A1F1'
  },
  {
    id: 'notepad',
    name: 'Notepad',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/e/e3/Notepad_Windows_11.png',
    color: '#333333'
  }
];

export const WALLPAPER_URL = 'https://images.unsplash.com/photo-1617957718645-7680372d0b13?auto=format&fit=crop&q=80&w=1920';
