import axios from "axios";
import { error } from "console";
import toast from "react-hot-toast";

const api = axios.create(
    {
        baseURL : "http://localhost:3000",
        withCredentials : true
    }
)

//handle errors on api
api.interceptors.response.use(
    (response)=>{
        return response
    },
    (error)=>{
        return Promise.reject(error)
    }
)

export default api