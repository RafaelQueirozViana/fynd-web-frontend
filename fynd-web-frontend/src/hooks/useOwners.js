import { useEffect, useState } from "react";
import getOwnersApi, { postOwnerApi } from "../Services/ownersService";

export default function useOwners() {
  const [ownersList, setOwnersList] = useState([]);
  const [ownerIsLoading, setOwnerIsLoading] = useState(false);
  const [ownerError, setOwnerError] = useState(null);

  async function getOwnersList() {
    setOwnerIsLoading(true);

    try {
      const response = await getOwnersApi();
      setOwnersList(response);
    } catch (error) {
      setOwnerError(error);
    } finally {
      setOwnerIsLoading(false);
    }
  }

  async function postOwner(ownerData) {
    console.log("posted! ", ownerData)
    setOwnerIsLoading(true);
    try {
      const response = await postOwnerApi();
    } catch (error) {
      setOwnerError(error);
    } finally {
      setOwnerIsLoading(false);
    }
  }

  useEffect(() => {
    getOwnersList();
  }, []);

  return { ownersList, postOwner, ownerIsLoading, ownerError };
}
