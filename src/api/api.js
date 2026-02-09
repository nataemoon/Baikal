import axios from 'axios'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json',
  },
  // Чтобы запросы не висели бесконечно и не было вечной загрузки
  timeout: 5000,
})

export const getPosts = () => api.get('/posts?_limit=10')

export const createPost = (data) => api.post('/posts', data)

export const updatePost = (id, data) => api.put(`/posts/${id}`, data)

export const deletePost = (id) => api.delete(`/posts/${id}`)

export default api

