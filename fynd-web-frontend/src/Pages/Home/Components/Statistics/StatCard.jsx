import React from "react";

export default function ItemCard({ item, onCardClick, renderExtraContent }) {
  if (!item) return null;

  return (
    <article
      className="object-card"
      onClick={onCardClick ? () => onCardClick(item) : undefined}
    >
      <div className="object-image-wrapper">
        <div
          className="object-image"
          style={{
            backgroundImage: item?.imagemUrl ? `url(${item.imagemUrl})` : "none",
          }}
          role="img"
          aria-label={item?.nome || "Objeto encontrado"}
        />
      </div>

      <div className="object-info">
        <h3 className="object-name">{item?.nome}</h3>
        <p className="object-category">{item?.categoria}</p>
        {item?.descricao && (
          <p className="object-description">{item.descricao}</p>
        )}
        {renderExtraContent ? renderExtraContent(item) : null}
      </div>
    </article>
  );
}