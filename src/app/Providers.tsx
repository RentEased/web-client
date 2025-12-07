"use client";

import {ReactNode, useEffect} from "react";
import {I18nextProvider} from "react-i18next";
import {ensureI18n} from "@/i18n";
import {Reshaped} from "reshaped";
import {arabicMono, geistMono, interSans} from "@/app/fonts";

function setFontFamily(el: HTMLElement, body: string, title?: string, mono?: string) {
    el.style.setProperty("--rs-font-family-body", `"${body}", "Inter", "BlinkMacSystemFont", "-apple-system", "Roboto", "Helvetica", "Arial", "sans-serif"`);
    if (!title) title = body;
    el.style.setProperty("--rs-font-family-title", `"${title}", "Inter", "BlinkMacSystemFont", "-apple-system", "Roboto", "Helvetica", "Arial", "sans-serif"`);
    if (!mono) mono = body
    el.style.setProperty("--rs-font-family-mono", `"${mono}", "Inter", "BlinkMacSystemFont", "-apple-system", "Roboto", "Helvetica", "Arial", "sans-serif"`);
}

export default function Providers({children}: { children: ReactNode }) {
    const i18n = ensureI18n();

    // Ensure document lang/dir reflect the active language on the client
    useEffect(() => {
        const updateHtmlAttrs = (lng: string) => {
            const el = document.documentElement;
            el.lang = lng;
            el.dir = ["ar", "he", "fa", "ur"].includes(lng) ? "rtl" : "ltr";

            // Dynamically set Reshaped font family variable based on language script
            if (["ar", "fa", "ur"].includes(lng)) {
                setFontFamily(el, arabicMono.style.fontFamily);
            } else {
                setFontFamily(el, interSans.style.fontFamily, geistMono.style.fontFamily);
            }
        };
        updateHtmlAttrs(i18n.language);
        const handler = (lng: string) => updateHtmlAttrs(lng);
        i18n.on("languageChanged", handler);
        return () => {
            i18n.off("languageChanged", handler);
        };
    }, [i18n]);

    return <Reshaped defaultTheme="slate">
        <I18nextProvider i18n={i18n}>
            {children}
        </I18nextProvider>
    </Reshaped>;
}
