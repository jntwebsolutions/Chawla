
import React, { useEffect, useState } from "react";
import LogoPopup from "../../Assests/Img/logopopup.svg";
import "./MemorialDayPopup.scss";

const STORAGE_KEY = "chawlaMemorialDayPopupCount";
const MAX_SHOW_COUNT = 3;

const MemorialDayPopup = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const showCount = Number(
      window.localStorage.getItem(STORAGE_KEY) || 0
    );

    if (showCount < MAX_SHOW_COUNT) {
      setIsVisible(true);
    }
  }, []);

  const closePopup = () => {
    const showCount = Number(
      window.localStorage.getItem(STORAGE_KEY) || 0
    );

    if (showCount < MAX_SHOW_COUNT) {
      window.localStorage.setItem(
        STORAGE_KEY,
        String(showCount + 1)
      );
    }

    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className="memorial-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="memorial-popup-title"
    >
      <div
        className="memorial-popup__backdrop"
        onClick={closePopup}
      ></div>

      <div className="memorial-popup__card">
        <button
          type="button"
          className="memorial-popup__close"
          aria-label="Close Memorial Day notice"
          onClick={closePopup}
        >
          &times;
        </button>

        <img
          className="memorial-popup__logo"
          src={LogoPopup}
          alt="Chawla & Associates CPA"
        />

        <h2 id="memorial-popup-title">Happy Holidays!</h2>

        <p>
          Our office will be closed December 25th - January 1st
          in observance of the holiday season. We will reopen on
          Monday, January 4th. Wishing you and your loved ones a
          happy, healthy, and joyful holiday season from all of
          us at Chawla & Associates!
        </p>

        <button
          type="button"
          className="memorial-popup__button"
          onClick={closePopup}
        >
          I Understand
        </button>
      </div>
    </div>
  );
};

export default MemorialDayPopup;
