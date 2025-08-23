<template>
  <div>
    <b>{{ isEdit ? 'Editar Tarea' : 'Crear Tarea' }}</b>
    <form @submit.prevent="handleSubmit">
      <input v-model="title" type="text" placeholder="Título" required />
      <textarea v-model="description" placeholder="Descripción"></textarea>
      
      <select v-model="status">
        <option value="pending">Pendiente</option>
        <option value="in_progress">En progreso</option>
        <option value="completed">Completada</option>
      </select>

      <select v-model="user_id">
        <option :value="null">Sin asignar</option>Crear Tarea

        <option v-for="u in users" :key="u.id" :value="u.id">{{ u.name }}</option>
      </select>

      <button type="submit">{{ isEdit ? 'Actualizar' : 'Crear' }}</button>
    </form>
    <p v-if="error">{{ error }}</p>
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
