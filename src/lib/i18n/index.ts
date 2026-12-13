import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { translations, type TranslationKey } from "./translations";

type Locale = "en" | "es";

interface I18nState {
  locale: Locale;
  setLocale: (l: Locale) => void;
}

export const useI18nStore = create<I18nState>()(
  persist(
    (set) => ({
      locale: "en",
      setLocale: (locale) => set({ locale }),
    }),
    {
      name: "ohmy-i18n",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export function useT(): (key: TranslationKey, params?: Record<string, string | number>) => string {
  const locale = useI18nStore((s) => s.locale);
  return (key: TranslationKey, params?: Record<string, string | number>) => {
    const template: string = translations[locale]?.[key] ?? translations["en"]?.[key] ?? key;
    if (!params) return template;
    return Object.entries(params).reduce(
      (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
      template,
    );
  };
}

export type { Locale, TranslationKey };
