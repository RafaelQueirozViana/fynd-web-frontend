import { useEffect, useState } from "react";
import { postObjectApi, updateObjectApi } from "../Services/objectsService";

const getCategoryName = (category) => category?.nome ?? category ?? "";

export default function useForm({ item, defaultData, currentCategory, onSuccess }) {
  const [formData, setFormData] = useState(defaultData);
  const [formError, setFormError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!currentCategory) return;

    setFormData((prev) => ({
      ...prev,
      categoria: getCategoryName(currentCategory),
    }));
  }, [currentCategory]);

  useEffect(() => {
    if (item) setFormData(item);
  }, [item]);

  async function postFormObject() {
    setIsSaving(true);
    setFormError("");
    try {
      const response = await postObjectApi(formData);

      if (!item) setFormData({ ...defaultData });
      onSuccess?.(response);
      return response;
    } catch (error) {
      setFormError("Ocorreu um erro ao salvar o objeto. Tente novamente.");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }

  async function updateFormObject() {
    setIsSaving(true);
    setFormError("");
    try {
      const response = await updateObjectApi(formData);

      if (!item) setFormData({ ...defaultData });
      onSuccess?.(response);
      return response;
    } catch (error) {
      setFormError("Ocorreu um erro ao atualizar o objeto. Tente novamente.");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }

  const handleInputChange = ({ target }) => {
    const { name, value } = target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return {
    formData,
    handleInputChange,
    postFormObject,
    updateFormObject,
    formError,
    setFormError,
    setIsSaving,
    isSaving,
  };
}
