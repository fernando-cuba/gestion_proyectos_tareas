<template>
    <!-- Navbar Fijo -->
    <nav class="bg-white shadow-lg border-b border-gray-200 fixed w-full top-0 z-50">
        <div class="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
            <!-- Logo / Título -->
            <div class="flex items-center space-x-2">
                <h1 class="text-xl font-bold text-gray-800">Dashboard Dev</h1>
            </div>

            <!-- Botón de Cerrar Sesión -->
            <button @click="logout()"
                class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition">
                Cerrar sesión
            </button>
        </div>
    </nav>

    <!-- Contenido Principal -->
    <main class="p-6 bg-gray-100 min-h-screen pt-20">
        <h2 class="text-3xl font-bold text-gray-800 mb-8">Dashboard del Desarrollador</h2>

        <!-- Sin proyectos -->
        <div v-if="projects.length === 0" class="bg-white p-6 rounded-2xl shadow-md text-center">
            <p class="text-gray-600 text-lg">No tienes proyectos asignados.</p>
        </div>

        <!-- Lista de proyectos -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="project in projects" :key="project.id"
                class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <h3 class="text-xl font-semibold text-gray-800">{{ project.name }}</h3>
                    </div>
                    <div class="text-right">
                        <span class="text-sm text-gray-500">Avance: {{ calculateProgress(project) }}%</span>
                    </div>
                </div>
                <p class="text-gray-800 mb-2">{{ project.description }}</p>

                <!-- Barra de progreso -->
                <div class="w-full bg-gray-200 rounded-full h-3 mb-4">
                    <div class="bg-blue-500 h-3 rounded-full transition-all duration-300"
                        :style="{ width: calculateProgress(project) + '%' }"></div>
                </div>

                <!-- Tareas asignadas al desarrollador -->
                <ul class="text-sm text-gray-600 space-y-1 mb-4">
                    <li v-for="task in project.tasks" :key="task.id" class="flex justify-between items-center">
                        <span>{{ task.title }}</span>
                        <select v-model="task.status" @change="updateStatus(task)"
                            class="border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <option value="pending">Pendiente</option>
                            <option value="in_progress">En progreso</option>
                            <option value="completed">Completada</option>
                        </select>
                    </li>
                </ul>
                <!-- Botón para ir a la Vista de Proyecto -->
                <button @click="goToProject(project.id)"
                    class="mt-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">
                    Ver proyecto
                </button>
            </div>
        </div>
    </main>
</template>

<script>
import { onMounted, computed } from 'vue';
import { useProjectStore } from '../../stores/projects';
import { useTaskStore } from '../../stores/tasks';
import api from '../../plugins/axios';
import router from '../../router';

export default {
    setup() {
        const projectStore = useProjectStore();
        const taskStore = useTaskStore();

        onMounted(async () => {
            await projectStore.fetchProjects();
            await taskStore.fetchTasks();
        });

        const projects = computed(() => projectStore.projects);

        const calculateProgress = (project) => {
            if (!project.tasks || project.tasks.length === 0) return 0;
            const completedTasks = project.tasks.filter(t => t.status === 'completed').length;
            return Math.round((completedTasks / project.tasks.length) * 100);
        };

        const updateStatus = async (task) => {
            try {
                await api.put(`/tasks/${task.id}`, { status: task.status });
                await taskStore.fetchTasks();
                await projectStore.fetchProjects();
            } catch (error) {
                console.error('Error actualizando status de la tarea:', error);
            }
        };

        const logout = () => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            delete api.defaults.headers.common['Authorization'];
            router.push('/login');
        };

        const goToProject = (projectId) => {
            router.push({ name: 'ProjectView', params: { id: projectId } });
        };

        return { projects, calculateProgress, updateStatus, logout, goToProject };
    }
};
</script>
