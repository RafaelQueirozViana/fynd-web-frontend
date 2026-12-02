import React from "react";
import "./popup.css";

export default function PopupContainer({ isPopupOpen, togglePopup, children }) {
  return (
    <>
      <div
        className={"popup-overlay" + (isPopupOpen ? " active" : "")}
        onClick={togglePopup}
      />
      <div className={"popup-container" + (isPopupOpen ? " active" : "")}>
        <button
          type="button"
          className="close-popup-btn"
          onClick={togglePopup}
          aria-label="Fechar janela"
        >
          ✕
        </button>
        {children}
      </div>
    </>
  );
}