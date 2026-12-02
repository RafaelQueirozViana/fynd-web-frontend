import axios from "axios";

axios.defaults.url = "https://fynd-back-end.onrender.com/api/";

const statisticsTest = {
  perdidos: 2,
  devolvidos: 5,
  tempo: "2 dias",
};

export default async function getStatistics() {
  try {
    //  const response = await axios.get("/statisticas");
    // return response.data;
    return statisticsTest;
  } catch (error) {
    console.log("HTTP Error: " + error);
  }
}
