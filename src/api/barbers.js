import api from "./axios";

export const getBarbers = async () => {
  const res = await api.get("/barbers?populate=*");
  return res.data.data;
};
