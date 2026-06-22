import api from './client'

// Public
export const getHome = () => api.get('/')
export const getCategory = (slug) => api.get(`/category/${slug}`)
export const getArticle = (id) => api.get(`/single/${id}`)
export const searchArticles = (q) => api.get('/search', { params: { q } })
export const getAuthor = (id) => api.get(`/author/${id}`)
export const postComment = (id, data) => api.post(`/single/${id}/comment`, data)

// Auth
export const login = (data) => api.post('/admin/index', data)
export const logout = () => api.get('/admin/logout')
export const getDashboard = () => api.get('/admin/dashboard')

// Admin - News
export const getNews = () => api.get('/admin/news')
export const getAddNewsForm = () => api.get('/admin/add-news')
export const createNews = (formData) => api.post('/admin/add-news', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
})
export const getEditNews = (id) => api.get(`/admin/update-news/${id}`)
export const updateNews = (id, formData) => api.post(`/admin/update-news/${id}`, formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
})
export const deleteNews = (id) => api.get(`/admin/delete-news/${id}`)

// Admin - Categories
export const getCategories = () => api.get('/admin/category')
export const createCategory = (data) => api.post('/admin/add-category', data)
export const getEditCategory = (id) => api.get(`/admin/update-category/${id}`)
export const updateCategory = (id, data) => api.post(`/admin/update-category/${id}`, data)
export const deleteCategory = (id) => api.get(`/admin/delete-category/${id}`)

// Admin - Users
export const getUsers = () => api.get('/admin/users')
export const createUser = (data) => api.post('/admin/add-user', data)
export const getEditUser = (id) => api.get(`/admin/update-user/${id}`)
export const updateUser = (id, data) => api.post(`/admin/update-user/${id}`, data)
export const deleteUser = (id) => api.get(`/admin/delete-user/${id}`)

// Admin - Comments
export const getComments = () => api.get('/admin/comments')
export const updateCommentStatus = (id, status) => api.post(`/admin/update-comment-status/${id}`, { status })
export const deleteComment = (id) => api.delete(`/admin/delete-comment/${id}`)

// Admin - Settings
export const getSettings = () => api.get('/admin/settings')
export const saveSettings = (formData) => api.post('/admin/save-settings', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
})
