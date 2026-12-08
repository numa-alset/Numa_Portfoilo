import React, {useContext} from "react";
import Headroom from "react-headroom";
import "./Header.scss";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import LanguageSwitch from "../languageSwitch/LanguageSwitch";
import StyleContext from "../../contexts/StyleContext";
import {usePortfolio} from "../../contexts/LanguageContext";

function Header() {
  const {isDark} = useContext(StyleContext);
  const {
    greeting,
    workExperiences,
    skillsSection,
    achievementSection,
    ui
  } = usePortfolio();
  const viewExperience = workExperiences.display;
  const viewSkills = skillsSection.display;
  const viewAchievement = achievementSection.display;


  return (
    <Headroom>
      <header className={isDark ? "dark-menu header" : "header"}>
        <a href="/" className="logo">
          <span className="grey-color"> &lt;</span>
          <span className="logo-name">{greeting.username}</span>
          <span className="grey-color">/&gt;</span>
        </a>
        <input className="menu-btn" type="checkbox" id="menu-btn" />
        <label
          className="menu-icon"
          htmlFor="menu-btn"
          style={{color: "white"}}
        >
          <span className={isDark ? "navicon navicon-dark" : "navicon"}></span>
        </label>
        <ul className={isDark ? "dark-menu menu" : "menu"}>
          {viewSkills && (
            <li>
              <a href="#skills">{ui.nav.skills}</a>
            </li>
          )}
          {viewExperience && (
            <li>
              <a href="#experience">{ui.nav.experience}</a>
            </li>
          )}
  
          {viewAchievement && (
            <li>
              <a href="#achievements">{ui.nav.achievements}</a>
            </li>
          )}

          <li>
            <a href="#contact">{ui.nav.contact}</a>
          </li>
          <li>
            <span className="header-control">
              <LanguageSwitch isDark={isDark} />
            </span>
          </li>
          <li>
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
            <a>
              <ToggleSwitch />
            </a>
          </li>
        </ul>
      </header>
    </Headroom>
  );
}
export default Header;
