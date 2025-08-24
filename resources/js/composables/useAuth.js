import api from '../plugins/axios';
import { ref } from 'vue';
import router from '../router';

const user = ref(JSON.parse(localStorage.getItem('user')) || null);

const logout = async () => {
    await api.post('/logout');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    user.value = null;
    router.push('/login');
};

export default function useAuth() {
    return { user, logout };
}
