import React from "react";

export default function ViewOwnersPopup(ownersList = []) {
  if (ownersList.length <= 0)
    return <p>Ainda não existem possíveis donos para esse objeto</p>;

  return ownersList.map((currentOwner) => (
    <div className="owner-container">
      <p>Name: {currentOwner.name}</p>
      <p>Email: {currentOwner.email}</p>
      <p>Detail: {currentOwner.detail}</p>
    </div>
  ));
}
