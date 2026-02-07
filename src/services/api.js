import axios from "axios";

const api = axios.create({
    baseURL: '(Your api URL)'
})

export default api;