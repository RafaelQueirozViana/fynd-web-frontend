import React, { useState } from "react";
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
  const defaultFilterOption = { nome: "todas", id: 0 };
  const {
    categoriesList,
    currentCategory,
    setCurrentCategory,
  } = useCategories(defaultFilterOption);

  const { objectsList, isObjectsLoading } = useObjects();
  const [nameToFilter, setNameToFilter] = useState("");

  const { isPopupOpen, togglePopupOpen } = usePopup();
  const [selectedObject, setSelectedObject] = useState(null);

  function toggleItemViewer(itemOnView) {
    togglePopupOpen();
    setSelectedObject(itemOnView);
  }

  return (
    <main className="home-main">
      <section className="top-section">
        <div className="text-box">
          <span className="hero-badge">Achados &amp; Perdidos do Campus</span>
          <h1>
            Perdeu algo? <br />
            <span className="highlighted-title">Talvez esteja aqui.</span>
          </h1>
          <p>
            Itens encontrados no campus ficam catalogados aqui. Localize o seu,
            comprove que é o dono e faça a retirada na secretaria.
          </p>
          <div className="hero-search-wrapper">
            <SearchInput
              id="find-item-input"
              type="text"
              placeholder="Procure itens perdidos pelo nome..."
              setNameFilter={setNameToFilter}
            />
          </div>
        </div>
      </section>

      <section className="statistics-section">
        <StatisticContainer />
      </section>

      <section className="categories-section">
        <FilterContainer
          filtersList={[defaultFilterOption, ...categoriesList]}
          currentFilter={currentCategory}
          setFilter={setCurrentCategory}
        />
      </section>

      <section className="found-objects-section">
        <div className="section-header">
          <h2 className="section-title">Encontrados recentemente</h2>
          {!isObjectsLoading && (
            <span className="items-count-badge">
              {objectsList.length} {objectsList.length === 1 ? "item" : "itens"}
            </span>
          )}
        </div>

        <ItemsListContainer
          selectedFilter={currentCategory}
          nameFilter={nameToFilter}
          itemsList={objectsList}
          orderBy="categoria"
          onCardClick={toggleItemViewer}
        />
      </section>

      {selectedObject && (
        <aside className="focus-object-popup">
          <ItemViewerPopup
            isPopupOpen={isPopupOpen}
            togglePopupOpen={() => toggleItemViewer(null)}
            item={selectedObject}
          />
        </aside>
      )}
    </main>
  );
}