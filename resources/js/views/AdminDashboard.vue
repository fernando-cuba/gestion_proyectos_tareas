<template>
    <div>
        <h1>Dashboard Admin</h1>

        <h2>Crear nuevo proyecto</h2>
        <project-form @saved="refreshProjects" />

        <h3>Proyectos existentes</h3>
        <ul>
            <li v-for="project in projects" :key="project.id">
                <h4>{{ project.name }}</h4> - Avance: {{ project.progress }}%

                <!-- Formulario para agregar tarea a este proyecto -->
                <task-form :project-id="project.id" @saved="refreshTasks" />

                <b>Tareas del proyecto:</b>
                <ul>
                    <li v-for="task in tasks.filter(t => t.project_id === project.id)" :key="task.id">
                        {{ task.title }} - {{ task.status }} - {{ task.user?.name || 'Sin asignar' }}
                    </li>
                </ul>
            </li>
        </ul>

        <h3>Usuarios</h3>
        <ul>
            <li v-for="user in users" :key="user.id">
                {{ user.name }} - {{ user.email }}
            </li>
        </ul>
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
