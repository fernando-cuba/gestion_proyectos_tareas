import { defineStore } from 'pinia';
import api from '../plugins/axios';

export const useTaskStore = defineStore('task', {
    state: () => ({
        tasks: [],
    }),
    actions: {
        async fetchTasks() {
            const res = await api.get('/tasks');
            this.tasks = res.data;
        },
        async fetchTasksByProject(projectId) {
            const res = await api.get(`/tasks/project/${projectId}`);
            this.tasks = res.data;
        },
        async fetchTasksByUser(userId) {
            const res = await api.get(`/tasks/user/${userId}`);
            this.tasks = res.data;
        },
        async createTask(data) {
            const res = await api.post('/tasks', data);
            this.tasks.push(res.data);
        },
        async updateTask(id, data) {
            const res = await api.put(`/tasks/${id}`, data);
            this.tasks = this.tasks.map(t => t.id === id ? res.data : t);
        },
        async deleteTask(id) {
            await api.delete(`/tasks/${id}`);
            this.tasks = this.tasks.filter(t => t.id !== id);
        }
    }
});
