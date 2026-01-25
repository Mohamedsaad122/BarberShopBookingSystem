import api from "./axios";

export const getServices = async () => {
  const res = await api.get("/services?populate=*");
  return res.data.data;
};
