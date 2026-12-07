import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { STRINGS } from "./strings";

const STORAGE_KEY = "lang";
const SUPPORTED = ["en", "ja"];

// Saved choice first, then the browser's language, then English.
function initialLang() {
    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (SUPPORTED.includes(saved)) return saved;
    } catch {
        // Storage can be unavailable (private mode, blocked cookies): fall through.
    }
    return navigator.language?.toLowerCase().startsWith("ja") ? "ja" : "en";
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
    const [lang, setLang] = useState(initialLang);

    useEffect(() => {
        document.documentElement.lang = lang;
        try {
            window.localStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // Not saved; the site still works in the chosen language for this visit.
        }
    }, [lang]);

    const value = useMemo(
        () => ({
            lang,
            setLang,
            toggleLang: () => setLang((current) => (current === "en" ? "ja" : "en")),
            // t("nav.home") → the UI string for the current language
            t: (key) => key.split(".").reduce((node, part) => node?.[part], STRINGS[lang]) ?? key,
            // pick({ en: "...", ja: "..." }) → the text for the current language (plain strings pass through)
            pick: (text) => (text && typeof text === "object" && !Array.isArray(text) ? text[lang] ?? text.en : text),
        }),
        [lang]
    );

    return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLang must be used inside <LanguageProvider>");
    return context;
}
