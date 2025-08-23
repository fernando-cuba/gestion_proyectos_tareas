<template>
    <div class="max-w-lg mx-auto p-6 bg-white rounded-2xl shadow-lg space-y-6">
        <!-- Título -->
        <h3 class="text-2xl font-bold text-gray-800">
            {{ isEdit ? 'Editar Proyecto' : 'Crear Proyecto' }}
        </h3>

        <!-- Formulario -->
        <form @submit.prevent="handleSubmit" class="space-y-4">
            <!-- Campo nombre -->
            <div>
                <label class="block text-gray-700 font-semibold mb-1">Nombre del proyecto</label>
                <input v-model="name" type="text" placeholder="Ingresa el nombre" required
                    class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            </div>

            <!-- Campo descripción -->
            <div>
                <label class="block text-gray-700 font-semibold mb-1">Descripción</label>
                <textarea v-model="description" placeholder="Describe el proyecto" rows="4"
                    class="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"></textarea>
            </div>

            <!-- Botón enviar -->
            <button type="submit"
                class="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition duration-200">
                {{ isEdit ? 'Actualizar' : 'Crear' }}
            </button>
        </form>

        <!-- Mensaje de error -->
        <p v-if="error" class="text-red-600 font-medium">{{ error }}</p>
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
