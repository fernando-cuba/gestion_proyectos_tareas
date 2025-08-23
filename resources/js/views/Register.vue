<template>
    <div>
        <h2>Registro de Usuario</h2>
        <form @submit.prevent="handleRegister">
            <input v-model="name" type="text" placeholder="Nombre completo" required />
            <input v-model="email" type="email" placeholder="Correo electrónico" required />
            <input v-model="password" type="password" placeholder="Contraseña" required />
            <input v-model="password_confirmation" type="password" placeholder="Confirmar contraseña" required />
            <button type="submit">Registrar</button>
        </form>

        <p v-if="error" style="color: red">{{ error }}</p>
        <p v-if="success" style="color: green">{{ success }}</p>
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
