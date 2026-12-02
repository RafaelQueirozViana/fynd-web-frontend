import React from "react";
import ItemCard from "./ItemCard";
import "./objects-container.css";

export default function ItemsListContainer({
  selectedFilter,
  itemsList = [],
  orderBy = "categoria",
  onCardClick,
  nameFilter = "",
  renderExtraContent,
}) {
  const safeList = Array.isArray(itemsList) ? itemsList.filter(Boolean) : [];

  const categoryFiltered =
    !selectedFilter || selectedFilter.nome === "todas"
      ? safeList
      : safeList.filter((item) => item[orderBy] === selectedFilter.nome);

  const displayedItems =
    !nameFilter || nameFilter.trim() === ""
      ? categoryFiltered
      : categoryFiltered.filter((item) =>
          item.nome?.toLowerCase().includes(nameFilter.toLowerCase().trim())
        );

  if (displayedItems.length === 0) {
    return (
      <div className="empty-items-state">
        <p className="empty-title">Nenhum objeto encontrado</p>
        <p className="empty-subtitle">
          Tente buscar por outro nome ou selecionar outra categoria.
        </p>
      </div>
    );
  }

  return (
    <div className="items-container">
      {displayedItems.map((object, index) => (
        <ItemCard
          key={object.id ?? index}
          item={object}
          onCardClick={onCardClick}
          renderExtraContent={renderExtraContent}
        />
      ))}
    </div>
  );
}