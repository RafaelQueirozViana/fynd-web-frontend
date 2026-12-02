import { useEffect, useState } from "react";
import getCategories, { postCategory } from "../Services/categoriesService";

export default function useCategories(defaultFilter) {
  const [categoriesList, setCategoriesList] = useState([]);
  const [currentCategory, setCurrentCategory] = useState(defaultFilter);
  const [categoryError, setCategoriesError] = useState(null);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(false);
  const [newCategoryValue, setNewCategoryValue] = useState("");

  async function getRequireCategories() {
    setIsCategoriesLoading(true);
    try {
      const response = await getCategories();
      setCategoriesList(response);
    } catch (error) {
      setCategoriesError(error);
    } finally {
      setIsCategoriesLoading(false);
    }
  }

  async function postNewCategory() {
    const nome = newCategoryValue.trim();
    if (!nome) return;

    try {
      const created = await postCategory(nome);
      console.log(created);

      setNewCategoryValue("");
      await getRequireCategories(); // recarrega a lista para a nova categoria aparecer

      if (created) setCurrentCategory(created); // seleciona a categoria recém-criada
    } catch (error) {
      console.log(error);
      setCategoriesError(error);
    }
  }

  useEffect(() => {
    getRequireCategories();
  }, []);

  return {
    categoriesList,
    currentCategory,
    setCurrentCategory,
    newCategoryValue,
    setNewCategoryValue,
    postNewCategory,
    categoryError,
    isCategoriesLoading,
  };
}