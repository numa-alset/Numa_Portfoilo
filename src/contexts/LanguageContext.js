import React, {createContext, useContext, useEffect, useState} from "react";
import * as en from "../portfolio";
import * as de from "../portfolio.de";

export const translations = {en, de};
export const supportedLanguages = Object.keys(translations);

const DEFAULT_LANGUAGE = "en";
const STORAGE_KEY = "language";

const isSupported = lang => supportedLanguages.includes(lang);

// Priority: ?lang=de in the URL > saved choice > browser language > English
const getInitialLanguage = () => {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (isSupported(fromUrl)) return fromUrl;

    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (isSupported(saved)) return saved;
  } catch (error) {
    // ignore unavailable storage or malformed values
  }
  const browserLang = (window.navigator.language || "").slice(0, 2);
  return isSupported(browserLang) ? browserLang : DEFAULT_LANGUAGE;
};

const LanguageContext = createContext({
  language: DEFAULT_LANGUAGE,
  content: translations[DEFAULT_LANGUAGE],
  setLanguage: () => {},
  toggleLanguage: () => {}
});

export function LanguageProvider({children}) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = lang => {
    if (!isSupported(lang)) return;
    setLanguageState(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lang));
      // Keep the URL shareable, e.g. send ...?lang=de to German recruiters
      const url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url);
    } catch (error) {
      // ignore unavailable storage / history
    }
  };

  const toggleLanguage = () => setLanguage(language === "de" ? "en" : "de");

  return (
    <LanguageContext.Provider
      value={{
        language,
        content: translations[language],
        setLanguage,
        toggleLanguage
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);

// Portfolio content (portfolio.js / portfolio.de.js) in the current language
export const usePortfolio = () => useContext(LanguageContext).content;

export default LanguageContext;
