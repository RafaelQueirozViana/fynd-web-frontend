import { useEffect, useState } from "react";
import { postObjectApi, updateObjectApi } from "../Services/objectsService";

// currentCategory pode ser um objeto {id, nome} ou uma string
const getCategoryName = (category) => category?.nome ?? category ?? "";

export default function useForm({item, defaultData, currentCategory, onSuccess}) {

  const [formData, setFormData] = useState(defaultData);

  useEffect(() => {
    if(!currentCategory) return;

    // mantém a categoria do form sincronizada com a categoria selecionada se a categoria for passada como parametro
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

   const handleInputChange = ({target}) => {
      const {name, value} = target;
        console.log(formData);
    
      setFormData((prev) => ({
       ...prev,
       [name]: value,
      }))
      }



  return { formData, handleInputChange, setFormData, postFormObject,updateFormObject };
}