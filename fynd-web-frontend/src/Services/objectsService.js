import axios from "axios";

axios.defaults.baseURL = "https://fynd-back-end.onrender.com/api/";

const postTesteAgr = {
  nome: "Garrafa térmica preta",
  descricao: "Garrafa de metal preta com adesivo de banda na lateral.",
  quantidade: 1,
  imagemUrl: "/imagens/fynd-logo.png",
  encontradoEm: "Biblioteca central - 2º andar",
  dataEncontrado: "2026-11-28",
  categoria: "outros",
  status: "AGUARDANDO_DONO",
};

export default async function getProductsApi() {
  try {
    const response = await axios.get("/produtos");

    return response.data;
  } catch (error) {
    console.log("API indisponível. Utilizando dados locais:", error);
    return error;
  }
}

export async function postObjectApi(itemToRegister) {
  try {
    const response = await axios.post("/produtos", itemToRegister);
    return response.data;
  } catch (error) {
    console.log("HTTP POST ERROR: " + error);
    throw error;
  }
}

export async function deleteObjectApi(id) {
  try {
    const response = await axios.delete("/produtos/" + id);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

export async function updateObjectApi(updatedItem) {
  try {
    const response = await axios.put(
      `/produtos/${updatedItem.id}`,
      updatedItem,
    );
    return response.data;
  } catch (error) {
    console.log("HTTP PUT ERROR: " + error);
    throw error;
  }
}
