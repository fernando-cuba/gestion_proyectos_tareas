<template>
  <div>
    <h2>{{ project?.name }}</h2>
    <p>{{ project?.description }}</p>

    <task-form :project-id="project.id" @saved="refreshTasks" />

    <h3>Tareas</h3>
    <ul>
      <li v-for="task in tasks" :key="task.id">
        {{ task.title }} - {{ task.status }} - {{ task.user?.name || 'Sin asignar' }}
      </li>
    </ul>
  </div>
</template>

<script>
import TaskForm from '../components/TaskForm.vue';
import { useProjectStore } from '../stores/projects';
import { useTaskStore } from '../stores/tasks';
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';

export default {
  components: { TaskForm },
  setup() {
    const route = useRoute();
    const projectStore = useProjectStore();
    const taskStore = useTaskStore();

    const refreshTasks = () => taskStore.fetchTasksByProject(route.params.id);

    onMounted(async () => {
      await projectStore.selectProject(route.params.id);
      refreshTasks();
    });

    return { project: projectStore.selectedProject, tasks: taskStore.tasks, refreshTasks };
  }
};
</script>
