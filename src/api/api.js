import axios from "axios";
const api = axios.create({
    baseURL: "https://user-crud2-production.up.railway.app/",
    headers: {
        Authorization: `Bearer ${localStorage.getItem("accesstoken")}`,
    },
})

export default api