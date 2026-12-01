import ItemCard from "./ItemCard";
import "./objects-container.css";

export default function ItemsListContainer({
  selectedFilter,
  itemsList,
  orderBy,
  onCardClick,
  nameFilter,
  renderExtraContent,
}) {

  console.log(selectedFilter)

  const categoryFiltered =
    selectedFilter.nome == "todas"
      ? itemsList
      : itemsList.filter((item) => item[orderBy] == selectedFilter.nome);


  const displayedItems =
    nameFilter == ""
      ? categoryFiltered
      : categoryFiltered.filter((item) => item.nome.startsWith(nameFilter));

   

  return (
    <div className="items-container">
      {displayedItems.map((object) => (
        <ItemCard
          key={object.id}
          item={object}
          onCardClick={onCardClick}
          renderExtraContent={renderExtraContent}
        />
      ))}
    </div>
  );
}
