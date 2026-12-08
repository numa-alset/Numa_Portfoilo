import React, {useContext} from "react";
import "./Footer.scss";
import {Fade} from "react-reveal";
import emoji from "react-easy-emoji";
import StyleContext from "../../contexts/StyleContext";
import {usePortfolio} from "../../contexts/LanguageContext";

export default function Footer() {
  const {isDark} = useContext(StyleContext);
  const {ui} = usePortfolio();
  return (
    <Fade bottom duration={1000} distance="5px">
      <div className="footer-div">
        <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
          {emoji(ui.footer)}
        </p>
      </div>
    </Fade>
  );
}
