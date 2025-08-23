<template>
    <div>
        <h2>Dashboard Admin</h2>

        <h3>Proyectos</h3>
        <ul>
            <li v-for="project in projects" :key="project.id">
                {{ project.name }} - {{ project.progress }}%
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
import { ref, onMounted } from 'vue';
import api from '../plugins/axios';
import { useProjectStore } from '../stores/projects';

export default {
    setup() {
        const projectStore = useProjectStore();
        const users = ref([]);

        const fetchUsers = async () => {
            const res = await api.get('/users');
            users.value = res.data;
        }

        onMounted(async () => {
            await projectStore.fetchProjects();
            await fetchUsers();
        });

        return { projects: projectStore.projects, users };
    }
}
</script>
