import axios from "axios";

const API = axios.create({

   baseURL:"https://full-stack-learn.onrender.com/api",

   withCredentials:true

});

export default API;