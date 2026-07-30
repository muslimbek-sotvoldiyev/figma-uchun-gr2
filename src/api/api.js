import axios from "axios";
const api = axios.create({
    baseURL:"https://user-crud2-production.up.railway.app/", 
     
})

export default api