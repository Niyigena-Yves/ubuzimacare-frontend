const { default: axios } = require("axios");

const API_KEY = process.env.NEXT_PUBLIC_STRAPI_API_KEY;

const axiosClient = axios.create({
  baseURL: "http://localhost:1337/api",
    headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
    },
});

const getCategory =() => axiosClient.get("/categories?populate=*");

const getDoctorList =() => axiosClient.get("/doctors?populate=*");

const getAppointments =() => axiosClient.get("/appointments?populate=*");

const GlobalApi = {
  getCategory,
  getDoctorList,
  getAppointments,
};

export { getCategory, getDoctorList, getAppointments };
export default GlobalApi; 