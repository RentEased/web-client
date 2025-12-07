"use client";

import i18n, { i18n as I18nInstance } from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

// Import resources (can be split per namespace)
import en from "@/i18n/en";
import fr from "@/i18n/fr";
import ar from "@/i18n/ar";
import zh from "@/i18n/zh";

export const supportedLanguages = [
    { code: en.code, label: en.label },
    { code: fr.code, label: fr.label },
    { code: ar.code, label: ar.label },
    { code: zh.code, label: zh.label },
];

const resources = {
    en: en.resources,
    fr: fr.resources,
    ar: ar.resources,
    zh: zh.resources,
};

let initialized = false;

export const ensureI18n = (): I18nInstance => {
    if (!initialized) {
        i18n
            .use(LanguageDetector)
            .use(initReactI18next)
            .init({
                resources,
                fallbackLng: "en",
                supportedLngs: Object.keys(resources),
                defaultNS: "common",
                ns: ["common"],
                interpolation: { escapeValue: false },
                detection: {
                    // prioritize localStorage, then navigator
                    order: ["localStorage", "navigator"],
                    caches: ["localStorage"],
                },
                returnNull: false,
            });
        initialized = true;
    }
    return i18n;
};

// Safe translate function usable outside React components
export const t = (key: string, defaultValue?: string): string => {
    try {
        const inst = ensureI18n();
        return inst.t(key, defaultValue ?? key);
    } catch {
        return defaultValue ?? key;
    }
};

export const changeLanguage = async (lng: string) => {
    await ensureI18n().changeLanguage(lng);
};
export { useTranslation } from "react-i18next";
