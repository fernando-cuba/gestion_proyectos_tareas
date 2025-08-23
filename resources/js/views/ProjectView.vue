<template>
  <div>
    <h2>{{ project?.name }}</h2>
    <p>{{ project?.description }}</p>

    <h3>Tareas</h3>
    <ul>
      <li v-for="task in tasks" :key="task.id">
        {{ task.title }} - {{ task.status }}
      </li>
    </ul>
  </div>
</template>

<script>
import { useProjectStore } from '../stores/projects';
import { useTaskStore } from '../stores/tasks';
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';

export default {
  setup() {
    const route = useRoute();
    const projectStore = useProjectStore();
    const taskStore = useTaskStore();

    onMounted(async () => {
      await projectStore.selectProject(route.params.id);
      await taskStore.fetchTasksByProject(route.params.id);
    });

    return { project: projectStore.selectedProject, tasks: taskStore.tasks };
  }
}
</script>
