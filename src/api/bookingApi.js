import api from "./axios";

export const getBookings = async () => {
  const res = await api.get("/bookings?populate=barber,service");
  return res.data.data;
};
