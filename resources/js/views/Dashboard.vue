<template>
    <div class="p-6 bg-gray-100 min-h-screen">
        <h2 class="text-3xl font-bold text-gray-800 mb-8">Dashboard del Desarrollador</h2>

        <!-- Sin proyectos -->
        <div v-if="projects.length === 0" class="bg-white p-6 rounded-2xl shadow-md text-center">
            <p class="text-gray-600 text-lg">No tienes proyectos asignados.</p>
        </div>

        <!-- Lista de proyectos -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="project in projects" :key="project.id"
                class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-200">
                <h3 class="text-xl font-semibold text-gray-800 mb-2">{{ project.name }}</h3>
                <p class="text-sm text-gray-500 mb-4">Avance: {{ project.progress }}%</p>

                <!-- Barra de progreso -->
                <div class="w-full bg-gray-200 rounded-full h-3 mb-4">
                    <div class="bg-blue-500 h-3 rounded-full transition-all duration-300"
                        :style="{ width: project.progress + '%' }"></div>
                </div>

                <!-- Tareas -->
                <ul class="text-sm text-gray-600 space-y-1 mb-4">
                    <li><span class="font-medium">Tareas pendientes:</span> {{ countTasks(project, 'pending') }}</li>
                    <li><span class="font-medium">En progreso:</span> {{ countTasks(project, 'in_progress') }}</li>
                    <li><span class="font-medium">Completadas:</span> {{ countTasks(project, 'completed') }}</li>
                </ul>

                <router-link :to="`/project/${project.id}`"
                    class="inline-block px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                    Ver proyecto
                </router-link>
            </div>
        </div>
    </div>
</template>


<script>
import { onMounted, computed } from 'vue';
import { useProjectStore } from '../stores/projects';
import { useTaskStore } from '../stores/tasks';

export default {
    setup() {
        const projectStore = useProjectStore();
        const taskStore = useTaskStore();

        // Traer proyectos y tareas al montar
        onMounted(async () => {
            await projectStore.fetchProjects();
            await taskStore.fetchTasks();
        });

        const projects = computed(() => projectStore.projects);

        // Función para contar tareas por estado
        const countTasks = (project, status) => {
            return taskStore.tasks.filter(t => t.project_id === project.id && t.status === status).length;
        };

        return { projects, countTasks };
    }
};
</script>
