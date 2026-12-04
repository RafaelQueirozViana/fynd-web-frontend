import React, { useState } from "react";
import FilterContainer from "../../Components/Filters/FilterContainer";
import Button from "../../Components/Button/Button";
import "./admin.css";
import ItemsListContainer from "../../Components/ItemsSection/ItemsListContainer";
import RegisterItemPopup from "./Components/Popups/ObjectManagePopup/RegisterItemPopup";
import useObjects from "../../hooks/useObjects";
import usePopup from "../../hooks/usePopup";
import SearchInput from "../../Components/InputsField/SearchInput";
import useOwners from "../../hooks/useOwners";
import ViewOwnersPopup from "./Components/Popups/OwnersPopup/ViewOwnersPopup";

const statusList = [
  { id: 1, nome: "AGUARDANDO_DONO" },
  { id: 2, nome: "DEVOLVIDO" },
];

export default function Admin() {
  const {
    objectsList,
    objectsError,
    isObjectsLoading,
    deleteRequireItem,
    refetchObjects,
  } = useObjects();
  const [status, setStatus] = useState(statusList[0]);
  const { isPopupOpen, togglePopupOpen } = usePopup();
  const [itemToEdit, setItemToEdit] = useState(null);
  const [nameToFilter, setNameToFilter] = useState("");
  const { ownersList, ownerIsLoading, ownerError } = useOwners();

  const [ownersPopupOpen, setOwnersPopupOpen] = useState(false);

  const handleOwnersPopup = () => {
    setOwnersPopupOpen(!ownersPopupOpen);
  };

  const openEditModal = (item) => {
    togglePopupOpen();
    setItemToEdit(item);
  };

  const closeEditModal = () => {
    setItemToEdit(null);
    togglePopupOpen();
  };

  const handleLogout = () => {
    sessionStorage.removeItem("isLogged");
    window.location.href = "/login";
  };

  const handleDelete = (item) => {
    const confirmed = window.confirm(
      `Tem certeza que deseja deletar o objeto "${item.nome}"?`,
    );

    if (confirmed) {
      deleteRequireItem(item.id);
    }
  };

  return (
    <>
      <section className="admin-top">
        <div className="text-box">
          <h1>Objetos cadastrados</h1>
          <p>6 no total · 5 aguardando dono · 1 devolvido</p>

          <nav className="objects-nav">
            <SearchInput
              setNameFilter={setNameToFilter}
              placeholder="Buscar objeto por nome ou local"
            />
            <FilterContainer
              filtersList={statusList}
              currentFilter={status}
              setFilter={setStatus}
            />
          </nav>
        </div>

        <Button onClick={togglePopupOpen} text="Cadastrar Objeto" />
      </section>

      <section className="objects-display">
        <ItemsListContainer
          selectedFilter={status}
          orderBy="status"
          itemsList={objectsList}
          nameFilter={nameToFilter}
          renderExtraContent={(item) => (
            <div className="buttons-container">
              <Button
                subclass="owners-btn"
                text="Donos"
                onClick={handleOwnersPopup}
              />
              <div className="buttons-flex">
                <Button
                  text="Deletar"
                  onClick={() => handleDelete(item)}
                  subclass="delete-btn"
                />
                <Button
                  onClick={() => openEditModal(item)}
                  text="Alterar status"
                />
              </div>
            </div>
          )}
        ></ItemsListContainer>
      </section>

      {isPopupOpen != true ? null : (
        <aside className="objects-update-popup">
          <RegisterItemPopup
            isPopupOpen={isPopupOpen}
            togglePopup={closeEditModal}
            item={itemToEdit}
            onSaved={refetchObjects}
          />
        </aside>
      )}

      {ownersPopupOpen != true ? null : (
        <ViewOwnersPopup
          isPopupOpen={ownersPopupOpen}
          togglePopup={handleOwnersPopup}
          ownersList={[
            {
              name: "gabriel",
              email: "gabriel@gmail.com",
              detail: "found today",
            },
            {
              name: "gabriel",
              email: "gabriel@gmail.com",
              detail: "found today",
            },
          ]}
        />
      )}
    </>
  );
}
