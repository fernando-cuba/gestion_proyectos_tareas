import { defineStore } from 'pinia';
import api from '../plugins/axios';

export const useUserStore = defineStore('user', {
    state: () => ({
        user: null,
        token: null,
    }),
    actions: {
        async login(email, password) {
            const res = await api.post('/login', { email, password });
            this.token = res.data.token;
            this.user = res.data.user;
            localStorage.setItem('token', this.token);
            api.defaults.headers.common['Authorization'] = `Bearer ${this.token}`;
        },
        async register(name, email, password, password_confirmation) {
            await api.post('/register', { name, email, password, password_confirmation });
        },
        async logout() {
            await api.post('/logout');
            this.user = null;
            this.token = null;
            localStorage.removeItem('token');
            delete api.defaults.headers.common['Authorization'];
        },
        async fetchProfile() {
            const res = await api.get('/profile');
            this.user = res.data;
        },
        init() {
            const token = localStorage.getItem('token');
            if (token) {
                this.token = token;
                api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                this.fetchProfile();
            }
        }
    }
});
