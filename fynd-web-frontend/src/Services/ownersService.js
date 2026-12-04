import axios from "axios";

axios.defaults.baseURL = "https://fynd-back-end.onrender.com/api/";

export default async function getOwnersApi() {
  try {
    const response = await axios.get("/owners");
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

export async function postOwnerApi(ownerData) {
  try {
    const response = await axios.post("/owners", ownerData);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}
