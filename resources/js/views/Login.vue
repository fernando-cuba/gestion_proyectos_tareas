<template>
    <div class="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-50">
        <div class="w-full max-w-sm bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
            <h2 class="text-2xl font-bold text-gray-800 text-center mb-6">Iniciar Sesión</h2>

            <form @submit.prevent="handleLogin" class="space-y-4">
                <div>
                    <input v-model="email" type="email" placeholder="Correo electrónico" required
                        class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />
                </div>
                <div>
                    <input v-model="password" type="password" placeholder="Contraseña" required
                        class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" />
                </div>
                <button type="submit"
                    class="w-full bg-blue-500 text-white font-semibold p-3 rounded-lg hover:bg-blue-600 transition duration-200">
                    Ingresar
                </button>
            </form>

            <p v-if="error" class="text-red-500 text-sm mt-4 text-center">{{ error }}</p>
        </div>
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
