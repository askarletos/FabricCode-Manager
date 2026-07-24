import { useLocalStorage } from './useLocalStorage';
import { AppSettings } from '../types';

export type { AppSettings };


export function useSettings() {
  const [settings, setSettings] = useLocalStorage<AppSettings>('fabric-settings', { compactMode: false });

  const updateSettings = (data: Partial<AppSettings>) => {
    setSettings({ ...settings, ...data });
  };

  return { settings, updateSettings };
}
