<template>
    <div>
        <h2>Dashboard del Desarrollador</h2>

        <div v-if="projects.length === 0">
            <p>No tienes proyectos asignados.</p>
        </div>

        <ul v-else>
            <li v-for="project in projects" :key="project.id">
                <strong>{{ project.name }}</strong> - Avance: {{ project.progress }}%
                <ul>
                    <li>Tareas pendientes: {{ countTasks(project, 'pending') }}</li>
                    <li>En progreso: {{ countTasks(project, 'in_progress') }}</li>
                    <li>Completadas: {{ countTasks(project, 'completed') }}</li>
                </ul>
                <router-link :to="`/project/${project.id}`">Ver proyecto</router-link>
            </li>
        </ul>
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
