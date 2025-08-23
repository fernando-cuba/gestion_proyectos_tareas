<template>
    <div>
        <h2>Login</h2>
        <form @submit.prevent="handleLogin">
            <input v-model="email" type="email" placeholder="Correo" required />
            <input v-model="password" type="password" placeholder="Contraseña" required />
            <button>Ingresar</button>
        </form>
        <p v-if="error">{{ error }}</p>
    </div>
</template>

<script>
import { useUserStore } from '../stores/user';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

export default {
    setup() {
        const email = ref('');
        const password = ref('');
        const error = ref('');
        const userStore = useUserStore();
        const router = useRouter();

        const handleLogin = async () => {
            try {
                await userStore.login(email.value, password.value);

                if (userStore.user.is_admin === 1) {
                    router.push('/admin');
                } else {
                    router.push('/');
                }

            } catch (e) {
                error.value = e.response?.data?.message || 'Error en login';
            }
        };

        return { email, password, handleLogin, error };
    }
}
</script>
