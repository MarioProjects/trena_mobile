import { createContext, useContext } from 'react';
import type { LanguageSetting } from '@/lib/i18n';

export type UserSettings = {
  notifications: boolean;
  haptics: boolean;
  language: LanguageSetting;
};

type SettingValue<K extends keyof UserSettings> = UserSettings[K];

export type SettingsData = {
  settings: UserSettings;
  isReady: boolean;
  updateSetting: <K extends keyof UserSettings>(key: K, value: SettingValue<K>) => void;
};

export const DEFAULT_SETTINGS: UserSettings = {
  notifications: true,
  haptics: true,
  language: 'system',
};

export const SettingsContext = createContext<SettingsData>({
  settings: DEFAULT_SETTINGS,
  isReady: false,
  updateSetting: () => {},
});

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
