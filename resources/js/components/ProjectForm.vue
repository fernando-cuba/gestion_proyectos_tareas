<template>
  <div>
    <h3>{{ isEdit ? 'Editar Proyecto' : 'Crear Proyecto' }}</h3>
    <form @submit.prevent="handleSubmit">
      <input v-model="name" type="text" placeholder="Nombre del proyecto" required />
      <textarea v-model="description" placeholder="Descripción"></textarea>
      <button type="submit">{{ isEdit ? 'Actualizar' : 'Crear' }}</button>
    </form>
    <p v-if="error">{{ error }}</p>
  </div>
</template>

<script>
import { ref, watch } from 'vue';
import { useProjectStore } from '../stores/projects';

export default {
  props: {
    project: { type: Object, default: null }
  },
  setup(props, { emit }) {
    const projectStore = useProjectStore();
    const name = ref(props.project?.name || '');
    const description = ref(props.project?.description || '');
    const error = ref('');
    const isEdit = !!props.project;

    const handleSubmit = async () => {
      try {
        if (isEdit) {
          await projectStore.updateProject(props.project.id, { name: name.value, description: description.value });
        } else {
          await projectStore.createProject({ name: name.value, description: description.value });
        }
        emit('saved');
      } catch (e) {
        error.value = e.response?.data?.message || 'Error al guardar proyecto';
      }
    };

    // Sincronizar cambios si cambian props
    watch(() => props.project, val => {
      name.value = val?.name || '';
      description.value = val?.description || '';
    });

    return { name, description, handleSubmit, error, isEdit };
  }
};
</script>
