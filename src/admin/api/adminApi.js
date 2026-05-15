import axios from "axios"

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL
})

export const loginAdmin = (data) =>
  API.post("/auth/login", data)

export const getMessages = (token) =>
  API.get("/contact/messages", {
    headers:{
      Authorization:`Bearer ${token}`
    }
  })

export const deleteMessage = (id,token) =>
  API.delete(`/contact/${id}`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })