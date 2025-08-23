<template>
    <div class="p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen font-sans">
        <h2 class="text-4xl font-extrabold mb-10 text-gray-800 tracking-tight">Dashboard Admin</h2>

        <!-- Crear nuevo proyecto -->
        <section class="bg-white p-6 rounded-2xl shadow-lg mb-10 border border-gray-200">
            <h3 class="text-2xl font-semibold mb-4 text-gray-700">Crear nuevo proyecto</h3>
            <p class="text-sm text-gray-500 mb-4">Agrega un nuevo proyecto para organizar tareas y asignar usuarios.</p>
            <project-form @saved="refreshProjects" />
        </section>

        <!-- Proyectos existentes -->
        <section class="bg-white p-6 rounded-2xl shadow-lg mb-10 border border-gray-200">
            <h3 class="text-2xl font-semibold mb-6 text-gray-700">Proyectos existentes</h3>
            <ul class="space-y-6">
                <li v-for="project in projects" :key="project.id"
                    class="border border-gray-200 p-5 rounded-xl bg-gray-50 shadow-sm hover:shadow-md transition duration-300">
                    <div class="flex justify-between items-center mb-3">
                        <span class="font-medium text-lg text-gray-800">{{ project.name }}</span>
                        <span class="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">Avance: {{ project.progress
                            }}%</span>
                    </div>

                    <!-- Formulario para agregar tarea -->
                    <div class="mt-4">
                        <task-form :project-id="project.id" @saved="refreshTasks" />
                    </div>

                    <!-- Lista de tareas -->
                    <h4 class="mt-6 font-semibold text-gray-700 text-lg">Tareas del proyecto</h4>
                    <ul class="ml-2 mt-3 space-y-3">
                        <li v-for="task in tasks.filter(t => t.project_id === project.id)" :key="task.id"
                            class="p-3 bg-white rounded-lg shadow-sm flex justify-between items-center border border-gray-200 hover:bg-gray-100 transition duration-300">
                            <span class="text-gray-700">{{ task.title }} - <span class="italic">{{ task.status }}</span>
                                - {{ task.user?.name || 'Sin asignar' }}</span>
                        </li>
                    </ul>
                </li>
            </ul>
        </section>

        <!-- Usuarios -->
        <section class="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            <h3 class="text-2xl font-semibold mb-4 text-gray-700">Usuarios</h3>
            <p class="text-sm text-gray-500 mb-4">Listado de usuarios registrados en el sistema.</p>
            <ul class="space-y-3">
                <li v-for="user in users" :key="user.id"
                    class="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition duration-300 flex justify-between items-center">
                    <span class="text-gray-700 font-medium">{{ user.name }}</span>
                    <span class="text-gray-500 text-sm">{{ user.email }}</span>
                </li>
            </ul>
        </section>
    </div>
</template>


<script>
import ProjectForm from '../components/ProjectForm.vue';
import TaskForm from '../components/TaskForm.vue';
import { ref, onMounted, computed } from 'vue';
import api from '../plugins/axios';
import { useProjectStore } from '../stores/projects';
import { useTaskStore } from '../stores/tasks';

export default {
    components: { ProjectForm, TaskForm },
    setup() {
        const projectStore = useProjectStore();
        const taskStore = useTaskStore();
        const users = ref([]);

        const refreshProjects = async () => projectStore.fetchProjects();
        const refreshTasks = async () => taskStore.fetchTasks();

        const fetchUsers = async () => {
            const res = await api.get('/users');
            users.value = res.data;
        }

        onMounted(async () => {
            await refreshProjects();
            await refreshTasks();
            await fetchUsers();
        });

        // Exponer como computed para mantener reactividad
        const projects = computed(() => projectStore.projects);
        const tasks = computed(() => taskStore.tasks);

        return {
            projects,
            tasks,
            users,
            refreshProjects,
            refreshTasks
        };
    }
};
</script>
