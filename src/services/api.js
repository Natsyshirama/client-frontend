import axios from 'axios'

const API_URL = 'http://localhost:8080/api'

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export default {
  // Clients
  getClients() {
    return apiClient.get('/clients')
  },
  getClient(id) {
    return apiClient.get(`/clients/${id}`)
  },
  createClient(client) {
    return apiClient.post('/clients', client)
  },
  updateClient(id, client) {
    return apiClient.put(`/clients/${id}`, client)
  },
  deleteClient(id) {
    return apiClient.delete(`/clients/${id}`)
  }
}