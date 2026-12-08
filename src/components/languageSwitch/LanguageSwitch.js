import React from "react";
import {useLanguage} from "../../contexts/LanguageContext";
import "./LanguageSwitch.scss";

export default function LanguageSwitch({isDark}) {
  const {language, toggleLanguage, content} = useLanguage();

  return (
    <button
      type="button"
      className={isDark ? "language-switch dark-mode" : "language-switch"}
      onClick={toggleLanguage}
      aria-label={content.ui.switchLanguageLabel}
      title={content.ui.switchLanguageLabel}
    >
      <span
        className={language === "en" ? "lang-option active" : "lang-option"}
      >
        EN
      </span>
      <span
        className={language === "de" ? "lang-option active" : "lang-option"}
      >
        DE
      </span>
    </button>
  );
}
