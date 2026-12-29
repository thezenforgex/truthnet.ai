// This will allow Vue to communicate with your FastAPI backend.

import axios from 'axios'

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api",
    timeout: 10000,
})

export async function checkBackend() {
    const response = await api.get("/health")
    return response.data
}

export default api
