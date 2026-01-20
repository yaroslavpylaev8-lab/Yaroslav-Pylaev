
export type AppId = 'chrome' | 'yandex' | 'ie' | 'explorer' | 'settings' | 'notepad';

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

export interface AppInfo {
  id: AppId;
  name: string;
  icon: string;
  color: string;
}
