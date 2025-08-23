import { defineStore } from 'pinia';
import api from '../plugins/axios';

export const useProjectStore = defineStore('project', {
    state: () => ({
        projects: [],
        selectedProject: null,
    }),
    actions: {
        async fetchProjects() {
            const res = await api.get('/projects');
            this.projects = res.data;
        },
        async createProject(data) {
            const res = await api.post('/projects', data);
            this.projects.push(res.data);
        },
        async updateProject(id, data) {
            const res = await api.put(`/projects/${id}`, data);
            this.projects = this.projects.map(p => p.id === id ? res.data : p);
        },
        async deleteProject(id) {
            await api.delete(`/projects/${id}`);
            this.projects = this.projects.filter(p => p.id !== id);
        },
        async selectProject(id) {
            const res = await api.get(`/projects/${id}`);
            this.selectedProject = res.data;
        }
    }
});
