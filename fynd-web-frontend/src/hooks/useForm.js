import { useEffect, useState } from "react";
import { postObjectApi } from "../Services/objectsService";

// currentCategory pode ser um objeto {id, nome} ou uma string
const getCategoryName = (category) => category?.nome ?? category ?? "";

const today = () => new Date().toISOString().split("T")[0]; // YYYY-MM-DD

export default function useForm(currentCategory, item) {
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
      console.log(formData);
      const response = await postObjectApi(formData);
      console.log(response);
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

  return { formData, handleFormData, setFormData, postFormObject };
}