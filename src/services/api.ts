import axios from "axios";

const api = axios.create({
  baseURL:
    "https://crudcrud.com/api/bf38053d1883487ca38c9f958f51450b/livros",
});

export default api;
