<template>
  <div>
    <h2>Mis Proyectos</h2>
    <ul>
      <li v-for="project in projects" :key="project.id">
        {{ project.name }} - {{ project.progress }}%
        <router-link :to="`/project/${project.id}`">Ver</router-link>
      </li>
    </ul>
  </div>
</template>

<script>
import { useProjectStore } from '../stores/projects';
import { onMounted } from 'vue';

export default {
  setup() {
    const projectStore = useProjectStore();
    onMounted(() => projectStore.fetchProjects());
    return { projects: projectStore.projects };
  }
}
</script>
