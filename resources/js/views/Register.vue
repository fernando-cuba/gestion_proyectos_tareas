<template>
    <div class="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 font-sans">
        <div class="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md">
            <h2 class="text-3xl font-extrabold text-gray-800 mb-6 text-center">Registro de Usuario</h2>

            <form @submit.prevent="handleRegister" class="space-y-4">
                <div>
                    <input v-model="name" type="text" placeholder="Nombre completo" required
                        class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" />
                </div>

                <div>
                    <input v-model="email" type="email" placeholder="Correo electrónico" required
                        class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" />
                </div>

                <div>
                    <input v-model="password" type="password" placeholder="Contraseña" required
                        class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" />
                </div>

                <div>
                    <input v-model="password_confirmation" type="password" placeholder="Confirmar contraseña" required
                        class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" />
                </div>

                <button type="submit"
                    class="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition duration-300">
                    Registrar
                </button>
            </form>

            <p v-if="error" class="mt-4 text-red-600 font-medium text-center">{{ error }}</p>
            <p v-if="success" class="mt-4 text-green-600 font-medium text-center">{{ success }}</p>
        </div>
    </div>
</template>


<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '../stores/user';

export default {
    setup() {
        const name = ref('');
        const email = ref('');
        const password = ref('');
        const password_confirmation = ref('');
        const error = ref('');
        const success = ref('');
        const router = useRouter();
        const userStore = useUserStore();

        const handleRegister = async () => {
            error.value = '';
            success.value = '';

            if (password.value !== password_confirmation.value) {
                error.value = 'Las contraseñas no coinciden';
                return;
            }

            try {
                await userStore.register(name.value, email.value, password.value, password_confirmation.value);
                success.value = 'Registro exitoso, redirigiendo a login...';
                setTimeout(() => router.push('/login'), 1500);
            } catch (e) {
                error.value = e.response?.data?.message || 'Error al registrar usuario';
            }
        };

        return { name, email, password, password_confirmation, handleRegister, error, success };
    }
};
</script>
