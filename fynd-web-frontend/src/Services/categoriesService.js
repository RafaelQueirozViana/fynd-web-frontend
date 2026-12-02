import axios from "axios";

axios.defaults.baseURL = "https://fynd-back-end.onrender.com/api/";

// fallback no mesmo formato que a API (objetos), sem duplicatas
const categoriesTest = [
  { id: 1, nome: "acessórios" },
  { id: 2, nome: "calçados" },
  { id: 3, nome: "eletrônicos" },
  { id: 4, nome: "bolsas e Sacolas" },
  { id: 5, nome: "material escolar" },
];

export default async function getCategories() {
  try {
    const response = await axios.get("/categorias");
    return response.data;
  } catch (error) {
    console.log(error + " Api error! using the test categories");
    return categoriesTest;
  }
}

export async function postCategory(category) {
  try {
    const response = await axios.post("/categorias", { nome: category });
    return response.data;
  } catch (error) {
    console.log("HTTP Error: " + error);
    throw error; // deixa o hook saber que falhou
  }
}