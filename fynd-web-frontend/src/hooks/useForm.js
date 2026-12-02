import { useEffect, useState } from "react";
import { postObjectApi, updateObjectApi } from "../Services/objectsService";

// currentCategory pode ser um objeto {id, nome} ou uma string
const getCategoryName = (category) => category?.nome ?? category ?? "";

const today = () => new Date().toISOString().split("T")[0]; // YYYY-MM-DD

export default function useForm(currentCategory, item, onSuccess) {
  const defaultData = {
    nome: "",
    descricao: "",
    quantidade: 0,
    imagemUrl: "",
    encontradoEm: "",
    dataEncontrado: today(),
    categoria: getCategoryName(currentCategory),
    status: "AGUARDANDO_DONO",
  };

  const [formData, setFormData] = useState(defaultData);
        console.log(formData);

  // mantém a categoria do form sincronizada com a categoria selecionada
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      categoria: getCategoryName(currentCategory),
    }));
  }, [currentCategory]);

  // modo edição: carrega os dados do item
  useEffect(() => {
    if (item) setFormData(item);
  }, [item]);

  async function postFormObject() {
    try {
      const response = await postObjectApi(formData);
      console.log(response);

      if (!item) setFormData({ ...defaultData }); 
      onSuccess?.(response); 
      return response;
    } catch (error) {
      console.log(error);
    }
  }

  async function updateFormObject() {
    try {
      console.log(formData);
      const response = await updateObjectApi(formData);
      console.log(response);

      if (!item) setFormData({ ...defaultData }); 
      onSuccess?.(response); // avisa quem chamou (atualiza lista, fecha popup...)
      return response;
    } catch (error) {
      console.log(error);
    }
  }

  // usado pelos inputs
  const handleFormData = ({ target }) => {
    const { name, value } = target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return { formData, handleFormData, setFormData, postFormObject,updateFormObject };
}