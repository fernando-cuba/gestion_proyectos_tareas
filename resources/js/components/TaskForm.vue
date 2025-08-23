<template>
    <div class="p-6 bg-gray-100 min-h-screen flex items-center justify-center">
        <div class="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
            <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">
                {{ isEdit ? 'Editar Tarea' : 'Crear Tarea' }}
            </h2>

            <form @submit.prevent="handleSubmit" class="space-y-4">
                <!-- Título -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Título</label>
                    <input v-model="title" type="text" placeholder="Ingresa el título" required
                        class="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                </div>

                <!-- Descripción -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                    <textarea v-model="description" placeholder="Agrega detalles de la tarea" rows="3"
                        class="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"></textarea>
                </div>

                <!-- Estado -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                    <select v-model="status"
                        class="w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
                        <option value="pending">Pendiente</option>
                        <option value="in_progress">En progreso</option>
                        <option value="completed">Completada</option>
                    </select>
                </div>

                <!-- Usuario asignado -->
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Asignar a</label>
                    <select v-model="user_id"
                        class="w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none">
                        <option :value="null">Sin asignar</option>
                        <option v-for="u in users" :key="u.id" :value="u.id">{{ u.name }}</option>
                    </select>
                </div>

                <!-- Botón -->
                <button type="submit"
                    class="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition">
                    {{ isEdit ? 'Actualizar' : 'Crear' }}
                </button>
            </form>

            <!-- Error -->
            <p v-if="error" class="text-red-600 text-sm mt-4 text-center">{{ error }}</p>
        </div>
    </div>
</template>


<script>
import { ref, onMounted, watch } from 'vue';
import { useTaskStore } from '../stores/tasks';
import api from '../plugins/axios';

export default {
  props: {
    task: { type: Object, default: null },
    projectId: { type: Number, required: true }
  },
  setup(props, { emit }) {
    const taskStore = useTaskStore();
    const title = ref(props.task?.title || '');
    const description = ref(props.task?.description || '');
    const status = ref(props.task?.status || 'pending');
    const user_id = ref(props.task?.user_id || null);
    const users = ref([]);
    const error = ref('');
    const isEdit = !!props.task;

    onMounted(async () => {
      const res = await api.get('/users'); // Backend debe exponer endpoint /users
      users.value = res.data;
    });

    const handleSubmit = async () => {
      try {
        const payload = {
          title: title.value,
          description: description.value,
          status: status.value,
          user_id: user_id.value,
          project_id: props.projectId
        };

        if (isEdit) {
          await taskStore.updateTask(props.task.id, payload);
        } else {
          await taskStore.createTask(payload);
        }
        emit('saved');
      } catch (e) {
        error.value = e.response?.data?.message || 'Error al guardar tarea';
      }
    };

    // Sincronizar cambios si props.task cambia
    watch(() => props.task, val => {
      title.value = val?.title || '';
      description.value = val?.description || '';
      status.value = val?.status || 'pending';
      user_id.value = val?.user_id || null;
    });

    return { title, description, status, user_id, users, handleSubmit, error, isEdit };
  }
};
</script>
