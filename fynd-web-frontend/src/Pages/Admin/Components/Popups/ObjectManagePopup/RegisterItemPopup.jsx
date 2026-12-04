import React, { useState } from "react";
import FormInputBox from "../../../../../Components/Form/FormInputBox";
import FilterContainer from "../../../../../Components/Filters/FilterContainer";
import useCategories from "../../../../../hooks/useCategories";
import Button from "../../../../../Components/Button/Button";
import "./form-popup.css";
import PopupContainer from "../../../../../Components/Popup/PopupContainer";
import useForm from "../../../../../hooks/useForm";
import InputField from "../../../../../Components/InputsField/InputField";

export default function RegisterItemPopup({
  isPopupOpen,
  togglePopup,
  item,
  onSaved,
}) {
    const today = new Date().toISOString().split("T")[0];

  const {categoriesList,currentCategory,setCurrentCategory,newCategoryValue,setNewCategoryValue,postNewCategory,categoryError, isCategoriesLoading,} = useCategories({ id: 1, nome: "acessórios" });


  const [categoryOpened, setCategoryOpened] = useState(false);
  const [formError, setFormError] = useState("");
  const [newCategoryError, setNewCategoryError] = useState("");
  const [isSaving, setIsSaving] = useState(false);


   const itemStructure = {
    nome: "",
    descricao: "",
    quantidade: 0,
    imagemUrl: "",
    encontradoEm: "",
    dataEncontrado: today,
    categoria: currentCategory,
    status: "AGUARDANDO_DONO",
  };

const { formData, handleInputChange, postFormObject, updateFormObject } = useForm({
  item,
  defaultData: itemStructure,
  currentCategory,
  onSuccess: () => {
    onSaved?.();
    togglePopup();
  },
});


  // const handleInputChange = (event) => {
  //   if (formError) setFormError("");
  //   handleFormData(event);
  // };

  const handleAddCategory = () => {
    if (!newCategoryValue || !newCategoryValue.trim()) {
      setNewCategoryError("Digite o nome da categoria.");
      return;
    }
    setNewCategoryError("");
    postNewCategory();
  };

  //form verification
  async function handleSave() {
    if (isSaving) return;
    setFormError("");

    if (!formData?.nome?.trim()) {
      setFormError("Por favor, informe o nome do objeto.");
      return;
    }

    if (!currentCategory) {
      setFormError("Selecione uma categoria para o objeto.");
      return;
    }

    if (!formData?.dataEncontrado) {
      setFormError("Informe a data em que o objeto foi encontrado.");
      return;
    }

    if (formData.dataEncontrado > today) {
      setFormError("A data não pode ser maior que o dia de hoje.");
      return;
    }

    if (!formData?.encontradoEm?.trim()) {
      setFormError("Informe o local onde o objeto foi encontrado.");
      return;
    }

    if (!formData?.descricao?.trim()) {
      setFormError(
        "Adicione uma descrição para ajudar a identificar o objeto.",
      );
      return;
    }

    setIsSaving(true);
    try {
      if (item) {
        await updateFormObject();
      } else {
        await postFormObject();
      }
    } catch (error) {
      setFormError("Ocorreu um erro ao salvar o objeto. Tente novamente.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <PopupContainer isPopupOpen={isPopupOpen} togglePopup={togglePopup}>
      <form
        className="register-item-form"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <div className="create-object-container">
          <div className="modal-header">
            <h1>
              {item ? "Editar informações do objeto" : "Cadastrar objeto"}
            </h1>
            <p className="modal-subtitle">
              Preencha os dados abaixo para catalogar o item no sistema de
              achados e perdidos.
            </p>
          </div>

          <FormInputBox
            inputId="name-input"
            labelText="Nome do objeto *"
            type="text"
            placeholder="Ex.: Fones de ouvido sem fio pretos"
            onChange={handleInputChange}
            name="nome"
            value={formData?.nome || ""}
          />

          <div className="categories-register">
            <div className="categories-header">
              <label>Categoria *</label>
              <button
                type="button"
                className="create-category-btn"
                onClick={() => {
                  setCategoryOpened(!categoryOpened);
                  setNewCategoryError("");
                }}
              >
                {categoryOpened ? "Cancelar" : "+ Nova categoria"}
              </button>
            </div>

            {categoryOpened && (
              <div className="opened-inputbox visible">
                <InputField
                  placeholder="Nome da nova categoria..."
                  value={newCategoryValue}
                  onChange={(event) => {
                    setNewCategoryValue(event.target.value);
                    if (newCategoryError) setNewCategoryError("");
                  }}
                />
                <Button
                  type="button"
                  text="Adicionar"
                  onClick={handleAddCategory}
                />
              </div>
            )}

            {newCategoryError && (
              <p className="error-message">{newCategoryError}</p>
            )}

            <div className="categories-display">
              <FilterContainer
                currentFilter={currentCategory}
                filtersList={categoriesList}
                setFilter={setCurrentCategory}
              />
            </div>
          </div>

          <div className="two-columns-row">
            <FormInputBox
              labelText="Data em que foi encontrado *"
              inputId="date-input"
              type="date"
              placeholder="dd/mm/aaaa"
              onChange={handleInputChange}
              name="dataEncontrado"
              value={formData?.dataEncontrado || ""}
            />

            {item ? (
              <div className="form-inputbox">
                <label htmlFor="status-input">Status do objeto</label>
                <select
                  id="status-input"
                  name="status"
                  value={formData?.status || "AGUARDANDO_DONO"}
                  onChange={handleInputChange}
                >
                  <option value="AGUARDANDO_DONO">Aguardando dono</option>
                  <option value="DEVOLVIDO">Devolvido</option>
                </select>
              </div>
            ) : (
              <FormInputBox
                labelText="URL da imagem"
                inputId="import-image-input"
                type="text"
                placeholder="https://exemplo.com/foto.jpg"
                onChange={handleInputChange}
                name="imagemUrl"
                value={formData?.imagemUrl || ""}
              />
            )}
          </div>

          <FormInputBox
            inputId="local-input"
            type="text"
            labelText="Local onde foi encontrado *"
            placeholder="Ex.: Cantina, bloco B…"
            onChange={handleInputChange}
            name="encontradoEm"
            value={formData?.encontradoEm || ""}
          />

          <FormInputBox
            inputId="description-input"
            type="text"
            labelText="Descrição *"
            placeholder="Cor, marca, detalhes que ajudem o dono a reconhecer…"
            onChange={handleInputChange}
            name="descricao"
            value={formData?.descricao || ""}
          />

          {formError && <p className="error-message">{formError}</p>}

          <div className="bottom-popup">
            <Button
              type="button"
              text="Cancelar"
              subclass="black"
              onClick={togglePopup}
              disabled={isSaving}
            />
            <Button
              type="button"
              text={isSaving ? "Salvando..." : "Salvar objeto"}
              onClick={handleSave}
              disabled={isSaving}
            />
          </div>
        </div>
      </form>
    </PopupContainer>
  );
}
