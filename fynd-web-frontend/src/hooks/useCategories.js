import { useEffect, useState } from "react";
import getCategories, { postCategory } from "../Services/categoriesService";

export default function useCategories(defaultFilter) {
  const [categoriesList, setCategoriesList] = useState([]);
  const [currentCategory, setCurrentCategory] = useState(defaultFilter); // like "all" or "returned"
  const [categoryError, setCategoriesError] = useState(null);
  const [isCategoriesLoading, setIsCategoriesLoading] = useState(false);
  const [newCategoryValue, setNewCategoryValue] = useState(undefined);

  async function getRequireCategories() {
    try {
      const response = await getCategories();
      setCategoriesList(response);
  
    } catch (error) {
      setCategoriesError(error);
    } finally {
      setIsCategoriesLoading(true);
    }
  }
  console.log(newCategoryValue)


async function postNewCategory() {
  console.log("execulted", newCategoryValue);
  
  if (!newCategoryValue) {
    return "";
  }

  try {

    const response = await postCategory(newCategoryValue);
    console.log(response);
  } catch (error) {
    console.log(error);
    setCategoriesError(error);
  } finally {
    setIsCategoriesLoading(false); 
  }
}


  useEffect(() => {
    getRequireCategories();
  }, []);

  return {
    categoriesList,
    currentCategory,
    setCurrentCategory,
    setNewCategoryValue,
    postNewCategory,
    categoryError,
    isCategoriesLoading,
  };
}
