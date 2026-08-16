import axios from "axios";

export const axiosinstance = axios.create({
    baseURL: "https://fakestoreapi.com",
})