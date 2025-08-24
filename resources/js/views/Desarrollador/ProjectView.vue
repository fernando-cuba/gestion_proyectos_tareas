<template>
    <!-- Navbar Fijo -->
    <nav class="bg-white shadow-lg border-b border-gray-200 fixed w-full top-0 z-50">
        <div class="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
            <!-- Botón de volver + Título -->
            <div class="flex items-center space-x-3">
                <!-- Botón de regresar -->
                <button @click="goBack"
                    class="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
                    aria-label="Volver">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <div class="flex items-center space-x-2">
                    <h1 class="text-xl font-bold text-gray-800">Dashboard Dev</h1>
                </div>
            </div>

            <!-- Cerrar sesión (opcional) -->
            <button @click="logout" class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm transition">
                Cerrar sesión
            </button>
        </div>
    </nav>

    <!-- Contenido Principal -->
    <main class="p-6 bg-gray-100 min-h-screen pt-20">
        <!-- Encabezado del Proyecto -->
        <div class="mb-8 flex justify-between items-start">
            <div>
                <h2 class="text-3xl font-bold text-gray-800 mb-2">{{ project?.name }}</h2>
                <p class="text-gray-600 max-w-2xl">{{ project?.description }}</p>
            </div>
            <span class="text-sm font-medium text-gray-600 bg-gray-200 px-3 py-1 rounded-full">
                Progreso: {{ calculateProgress(project) }}%
            </span>
        </div>

        <!-- Lista de Tareas -->
        <div>
            <h3 class="text-2xl font-semibold text-gray-700 mb-4">Tus tareas</h3>
            <ul class="space-y-4">
                <li v-for="task in tasks" :key="task.id"
                    class="bg-white p-4 rounded-lg shadow flex justify-between items-center hover:bg-gray-50 transition duration-200">
                    <div>
                        <p class="font-medium text-gray-800">{{ task.title }}</p>
                        <p class="text-sm mt-1" :class="{
                            'text-green-600': task.status === 'completed',
                            'text-yellow-600': task.status === 'in_progress',
                            'text-red-600': task.status === 'pending'
                        }">
                            {{ formatStatus(task.status) }}
                        </p>
                    </div>
                    <select v-model="task.status" @change="updateTaskStatus(task)"
                        class="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="pending">Pendiente</option>
                        <option value="in_progress">En progreso</option>
                        <option value="completed">Completada</option>
                    </select>
                </li>
            </ul>
            <p v-if="tasks.length === 0" class="text-gray-500 mt-4 text-center py-4 bg-gray-50 rounded-lg">
                No hay tareas asignadas a este proyecto.
            </p>
        </div>
    </main>
</template>

<script>
import { onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useRoute } from 'vue-router';
import { useProjectStore } from '../../stores/projects';
import { useTaskStore } from '../../stores/tasks';
import api from '../../plugins/axios';
import Swal from 'sweetalert2';

export default {
    setup() {
        const route = useRoute();
        const router = useRouter();
        const projectStore = useProjectStore();
        const taskStore = useTaskStore();

        onMounted(async () => {
            await projectStore.selectProject(route.params.id);
            await taskStore.fetchTasksByProject(route.params.id);
        });

        const project = computed(() => projectStore.selectedProject);
        const tasks = computed(() => taskStore.tasks);

        const calculateProgress = (project) => {
            if (!tasks.value.length) return 0;
            const completed = tasks.value.filter(t => t.status === 'completed').length;
            return Math.round((completed / tasks.value.length) * 100);
        };

        const formatStatus = (status) => {
            switch (status) {
                case 'pending': return 'Pendiente';
                case 'in_progress': return 'En progreso';
                case 'completed': return 'Completada';
                default: return status;
            }
        };

        const updateTaskStatus = async (task) => {
            try {
                await api.put(`/tasks/${task.id}`, { status: task.status });
                await taskStore.fetchTasksByProject(route.params.id);
                await projectStore.selectProject(route.params.id);
                Swal.fire({
                    icon: 'success',
                    title: 'Estado actualizado',
                    timer: 1500,
                    showConfirmButton: false,
                });
            } catch (error) {
                console.error('Error actualizando tarea:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'No se pudo actualizar la tarea',
                });
            }
        };

        const goBack = () => {
            router.back();
        };

        const logout = () => {
            localStorage.removeItem('token');
            router.push('/login');
        };

        return {
            project,
            tasks,
            calculateProgress,
            formatStatus,
            updateTaskStatus,
            goBack,
            logout,
        };
    },
};
</script>