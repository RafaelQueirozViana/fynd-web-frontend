import { useEffect, useState } from "react";
import { postObjectApi } from "../Services/objectsService";

export default function useForm(currentCategory, item) {

  const defaultData = {
    nome: "",
    descricao: "",
    quantidade: 0,
    imagemUrl: "",
    encontradoEm: "",
    dataEncontrado: "2026/11/28",
    categoria: currentCategory.nome,
    status: "AGUARDANDO_DONO",
  };


  const [formData, setFormData] = useState(defaultData);

  useEffect(() => {  // used for first get the form data initialization
    setFormData((prev) => ({
      ...prev,
      categoria: currentCategory,
    }));
  }, [currentCategory]);

  {
    item ? useEffect(() => {
          setFormData(item);
        }, [item])
      : "";
  }

  async function postFormObject() {
    try {
     console.log(formData)
    const response = await postObjectApi(formData);
    console.log(response)
    }

    catch(error) {
      console.log(error)
    }
  }

  
  


  const handleFormData = ({ target }) => { // used for inputs
    const { name, value } = target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      categoria: prev.nome
      
    
    }));
  };

  return {formData, handleFormData, setFormData, postFormObject};
}
