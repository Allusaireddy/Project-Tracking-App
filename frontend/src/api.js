import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000',
});

export const getProjects = (userId) => api.get('/projects', { params: { user_id: userId } }).then(res => res.data);
export const createProject = (data) => api.post('/projects', data).then(res => res.data);
export const deleteProject = (projectId) => api.delete(`/projects/${projectId}`).then(res => res.data);

export const getTasks = (projectId = null) => {
  return api.get('/tasks', { params: { project_id: projectId } }).then(res => res.data);
};
export const createTask = (data) => api.post('/tasks', data).then(res => res.data);
export const updateTaskStatus = (taskId, status) => api.put(`/tasks/${taskId}`, { status }).then(res => res.data);
export const deleteTask = (taskId) => api.delete(`/tasks/${taskId}`).then(res => res.data);

export const generateTasks = (projectId, projectDescription) => {
  return api.post(`/projects/${projectId}/generate-tasks`, { project_description: projectDescription }).then(res => res.data);
}
