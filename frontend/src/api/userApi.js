import API from "./useApi";

export const getCurrentUser = async () => {
  const response = await API.get("me/");
  return response.data;
};