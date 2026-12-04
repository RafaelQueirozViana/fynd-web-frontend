import React from "react";
import PopupContainer from "../../../../../Components/Popup/PopupContainer";
import "./owner-popup.css";

export default function ViewOwnersPopup({
  ownersList = [],
  isPopupOpen,
  togglePopup,
}) {
  return (
    <div className="owners-popup">
      <PopupContainer isPopupOpen={isPopupOpen} togglePopup={togglePopup}>
        <div className="owners-popup-container">
          <div className="owners-popup-header">
            <h3>Possíveis donos</h3>
            <span>{ownersList.length} encontrado(s)</span>
          </div>

          {ownersList.length <= 0 ? (
            <div className="owners-empty-state">
              <p>Nenhum possível dono para este objeto até o momento.</p>
            </div>
          ) : (
            <div className="owners-list">
              {ownersList.map((currentOwner) => (
                <ul key={currentOwner.email} className="owner-box">
                  <li className="owner-info">
                    <span className="owner-label">Nome</span>
                    <span className="owner-value owner-name">
                      {currentOwner.name}
                    </span>
                  </li>
                  <li className="owner-info">
                    <span className="owner-label">E-mail</span>
                    <span className="owner-value">{currentOwner.email}</span>
                  </li>
                  <li className="owner-info owner-detail">
                    <span className="owner-label">Detalhes</span>
                    <span className="owner-value">{currentOwner.detail}</span>
                  </li>
                </ul>
              ))}
            </div>
          )}
        </div>
      </PopupContainer>
    </div>
  );
}
