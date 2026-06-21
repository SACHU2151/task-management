import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({ baseURL: API_URL });

export const getAllTasks = () => api.get('/tasks').then((r) => r.data);

export const createTask = (task) => api.post('/tasks', task).then((r) => r.data);

export const updateTask = (id, task) => api.put(`/tasks/${id}`, task).then((r) => r.data);

export const deleteTask = (id) => api.delete(`/tasks/${id}`).then((r) => r.data);

export const toggleTask = (id, completed) => api.put(`/tasks/${id}`, { completed }).then((r) => r.data);
