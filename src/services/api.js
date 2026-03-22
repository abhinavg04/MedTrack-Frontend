import axios from 'axios'

const api = axios.create({
    baseURL: 'http://localhost:8000',
    headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token from localStorage on every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('medtrack_token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

export default api

// ── Auth helpers ──────────────────────────────────────────────────────────────
export const authRegister = (data) => api.post('/auth/register', data)
export const authLogin = (data) => api.post('/auth/login', data)

// ── Record helpers ────────────────────────────────────────────────────────────
export const uploadRecord = (file) => {
    const formData = new FormData()
    formData.append('file', file)
    // Overriding Content-Type so browser sets boundary for multipart/form-data
    return api.post('/records/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })
}

export const getRecords = () => api.get('/records/')

export const shareRecord = (recordId) => api.post(`/records/${recordId}/share`)

export const getSharedRecord = (token) => api.get(`/shared/${token}`)

// Expose baseURL for direct downloads like PDF exports
export const API_BASE_URL = api.defaults.baseURL
