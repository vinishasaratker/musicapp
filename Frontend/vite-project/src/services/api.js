

import axios from "axios";

const API = axios.create({
    baseURL: "https://musicapp-rvdp.onrender.com/api"
});

export default API;
