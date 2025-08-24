<template>
    <div class="p-6 bg-gray-100 min-h-screen">
        <div class="mb-8">
            <h2 class="text-3xl font-bold text-gray-800 mb-2">{{ project?.name }}</h2>
            <p class="text-gray-600">{{ project?.description }}</p>
        </div>

        <div>
            <h3 class="text-2xl font-semibold text-gray-700 mb-4">Tareas</h3>
            <ul class="space-y-4">
                <li v-for="task in tasks" :key="task.id"
                    class="bg-white p-4 rounded-lg shadow flex justify-between items-center hover:bg-gray-50 transition">
                    <div>
                        <p class="font-medium text-gray-800">{{ task.title }}</p>
                        <p class="text-sm mt-1" :class="{
                            'text-green-600': task.status === 'completada',
                            'text-yellow-600': task.status === 'en progreso',
                            'text-red-600': task.status === 'pendiente'
                        }">
                            {{ task.status }}
                        </p>
                    </div>
                </li>
            </ul>
            <p v-if="tasks.length === 0" class="text-gray-500 mt-4">No hay tareas asignadas.</p>
        </div>
    </div>
</template>

<script>
import { useProjectStore } from '../../stores/projects';
import { useTaskStore } from '../../stores/tasks';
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
