import React from 'react'

export default function FilterItem({category, isSelected, onSelect}) {

  function formatarStatus(texto) {
    if(!texto) {
      return ''
    }
  const textoLimpo = texto.toLowerCase().replaceAll('_', ' ');
  return textoLimpo.charAt(0).toUpperCase() + textoLimpo.slice(1);
}


  return (
    <li>
      <button className={"filter-item" + (isSelected? " selected": "")}
        onClick={() => onSelect(category)}>
      {formatarStatus(category.nome)}
</button>
    </li>
    
  )
}
 