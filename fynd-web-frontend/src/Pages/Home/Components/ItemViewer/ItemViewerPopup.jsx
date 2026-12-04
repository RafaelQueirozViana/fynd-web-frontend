import React from "react";
import FormInputBox from "../../../../Components/Form/FormInputBox";
import Button from "../../../../Components/Button/Button";
import PopupContainer from "../../../../Components/Popup/PopupContainer";
import "./itemPopup.css";
import useForm from "../../../../hooks/useForm";

export default function ItemViewerPopup({
  isPopupOpen,
  togglePopupOpen,
  item,
}) {
  function formatarStatus(texto) {
    if (!texto) return "";
    const textoLimpo = texto.toLowerCase().replaceAll("_", " ");
    return textoLimpo.charAt(0).toUpperCase() + textoLimpo.slice(1);
  }

    const ownerStructure = {
    nome: "",
    email: "",
    descricao: "",
    objectId: item.id
  };

  const {formData, handleInputChange, postFormObject} = useForm({defaultData: ownerStructure});

  console.log(formData)
  
  return (
    <PopupContainer isPopupOpen={isPopupOpen} togglePopup={togglePopupOpen}>
      <div className="object-info-box">
        <div className="object-image-container">
          <img src={item.imagemUrl} alt={item.nome} />
        </div>

        <span className="bordered-status-text">{item.categoria}</span>
        <h2 className="object-name">{item.nome}</h2>

        <div className="found-local">
          <div className="local-card">
            <p className="topic-text">Encontrado em</p>
            <p className="info-value">{item.encontradoEm}</p>
          </div>

          <div className="local-card">
            <p className="topic-text">Data</p>
            <p className="info-value">{item.dataEncontrado}</p>
          </div>

          {item.descricao && (
            <p className="object-description">Descrição: {item.descricao}</p>
          )}

          <span className="bordered-status-text">
            {formatarStatus(item.status)}
          </span>
        </div>
      </div>

      <form action="#" onSubmit={(event) => event.preventDefault()}>
        <div className="owner-form">
          <div className="form-top">
            <p>Você é o dono?</p>
            <h2>Solicitar como possível dono</h2>
            <p>
              Preencha seus dados. A secretaria confere e entra em contato para
              combinar a retirada.
            </p>
          </div>

          <FormInputBox
            labelText="Seu nome completo *"
            inputId="name-input"
            type="text"
            placeholder="Ex.: Maria Oliveira"
            name="nome"
            onChange={handleInputChange}
          />

          <FormInputBox
            labelText="Contato (e-mail ou telefone) *"
            inputId="contact-input"
            type="text"
            placeholder="Ex.: maria@email.com"
            name="email"
            onChange={handleInputChange}
          />

          <FormInputBox
            labelText="Algum detalhe que só o dono saberia"
            inputId="detail-input"
            type="text"
            placeholder="Ex.: uma das chaves é do cadeado da bicicleta"
            name="descricao"
            onChange={handleInputChange}
          />

          <div className="buttons-container">
            <Button
              type="button"
              text="Cancelar"
              subclass="black"
              onClick={togglePopupOpen}
            />
            <Button text="Enviar solicitação" />
          </div>
        </div>
      </form>
    </PopupContainer>
  );
}
