import React from 'react'

export default function FilterItem({category, isSelected, onSelect}) {

  return (
    <li>
      <button className={"filter-item" + (isSelected? " selected": "")}
        onClick={() => onSelect(category)}>
      {category.nome}
</button>
    </li>
    
  )
}
 