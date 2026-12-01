import React, { useEffect, useState } from "react";
import "./home.css";
import FilterContainer from "../../Components/Filters/FilterContainer";
import ItemsListContainer from "../../Components/ItemsSection/ItemsListContainer";
import StatisticContainer from "./Components/Statistics/StatisticContainer";
import useCategories from "../../hooks/useCategories";
import useObjects from "../../hooks/useObjects";
import ItemViewerPopup from "./Components/ItemViewer/ItemViewerPopup";
import usePopup from "../../hooks/usePopup";
import SearchInput from "../../Components/InputsField/SearchInput";

export default function Home() {
  // Category and objects list states
  const defaultFilterOption = {nome: "todas", id: 0}
  const {
    categoriesList,
    currentCategory,
    setCurrentCategory,
    categoryError,
    isCategoriesLoading,
  } = useCategories(defaultFilterOption);




  
  const { objectsList, objectsError, isObjectsLoading } = useObjects();
  const [nameToFilter, setNameToFilter] = useState("");


 
  // Item viewer Popup State and selected object state
  const { isPopupOpen, togglePopupOpen } = usePopup();
  const [selectedObject, setSelectedObject] = useState(null);

  // This toggle function is used for the item card on click will execulte this function, that change the selectedObject state and also define true or false for the popup open
  function toggleItemViewer(itemOnView) {
    togglePopupOpen(); // execulting the normal popup hook to set true or false for the 'popupOpen'
    setSelectedObject(itemOnView); // getting the item object as parameter provided by itemCard click execultion and setting this value on selectedObject state
  }

  const objetoTeste = {
    nome: "string",
    descricao: "string",
    quantidade: 0,
    imagemUrl: "string",
    encontradoEm: "string",
    dataEncontrado: "2026-11-25",
    categoria: "string",
    status: "AGUARDANDO_DONO",
  };

  return (
    <>
      <section className="top-section">
        <div className="text-box">
          <h1>
            Perdeu algo? <br />{" "}
            <span className="highlighted-title">Talvez esteja aqui.</span>{" "}
          </h1>
          <p>
            Itens encontrados no campus ficam guardados aqui. Ache o seu,
            confirme que é dono e retire na secretaria.
          </p>
          <SearchInput
            id="find-item-input"
            type="text"
            placeholder="Procure itens perdidos pelo nome"
            setNameFilter={setNameToFilter}
          />
        </div>
      </section>

      <section className="categories-section">
        <FilterContainer
          filtersList={[defaultFilterOption, ...categoriesList]}
          currentFilter={currentCategory}
          setFilter={setCurrentCategory}
        />
      </section>

      <section className="statistics-section">
        <StatisticContainer />
      </section>

      {/* Objects List Section */}

      <section className="found-objects-section">
        <h1 className="section-title">Encontrados recentemente</h1>
        <ItemsListContainer
          selectedFilter={currentCategory}
          nameFilter={nameToFilter}
          itemsList={objectsList}
          orderBy="categoria"
          onCardClick={toggleItemViewer}
        />
      </section>

      {selectedObject == null ? null : (
        <aside className="focus-object-popup">
          <ItemViewerPopup
            isPopupOpen={isPopupOpen}
            togglePopupOpen={toggleItemViewer}
            item={selectedObject}
          />
        </aside>
      )}

      <button
        onClick={async () => {
          // try {
          //   const resposta = await postObjectRegister(objetoTeste);
          //   console.log("Sucesso:", resposta);
          //   alert("Deu certo! Produto cadastrado.");
          // } catch (erro) {
          //   console.error("Falhou:", erro);
          //   alert("Deu erro ao cadastrar! Olhe o console (F12).");
          // }
        }}
      >
        Clica pra teste
      </button>
    </>
  );
}
