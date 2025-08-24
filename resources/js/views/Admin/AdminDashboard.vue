<template>
    <!-- Navbar Fijo -->
    <nav class="bg-white shadow-lg border-b border-gray-200 fixed w-full top-0 z-50">
        <div class="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
            <!-- Logo / Título -->
            <div class="flex items-center space-x-2">
                <h1 class="text-xl font-bold text-gray-800">Dashboard Admin</h1>
            </div>

            <!-- Botón de Cerrar Sesión -->
            <button @click="logout()"
                class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition">
                Cerrar sesión
            </button>
        </div>
    </nav>

    <!-- Contenido Principal-->
    <main class="p-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen font-sans pt-20">
        <!-- Crear nuevo proyecto -->
        <section class="bg-white p-6 rounded-2xl shadow-lg mb-10 border border-gray-200">
            <h2 class="text-3xl font-bold text-gray-800 mb-4">Crear nuevo proyecto</h2>
            <project-form @saved="handleProjectSaved" />
        </section>

        <!-- Proyectos existentes -->
        <ul class="space-y-6 mb-10">
            <li v-for="project in projects" :key="project.id"
                class="border border-gray-200 p-5 rounded-xl bg-gray-50 shadow-sm hover:shadow-md transition duration-300">
                <div class="flex justify-between items-center mb-3">
                    <span class="font-medium text-lg text-gray-800">{{ project.name }}</span>
                    <div class="flex space-x-2">
                        <button @click="editProject(project)"
                            class="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 text-sm">
                            Editar
                        </button>
                        <button @click="deleteProject(project.id)"
                            class="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm">
                            Eliminar
                        </button>
                        <span class="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                            Avance: {{ calculateProgress(project) }}%
                        </span>
                    </div>
                </div>

                <!-- Formulario para agregar tarea -->
                <task-form :project-id="project.id" @saved="handleTaskSaved" />

                <!-- Lista de tareas -->
                <h4 class="mt-6 font-semibold text-gray-700 text-lg">Tareas del proyecto</h4>
                <ul class="ml-2 mt-3 space-y-3">
                    <li v-for="task in tasks.filter(t => t.project_id === project.id)" :key="task.id"
                        class="p-3 bg-white rounded-lg shadow-sm flex justify-between items-center border border-gray-200 hover:bg-gray-100 transition duration-300">
                        <span class="text-gray-700">
                            {{ task.title }} -
                            <span v-if="task.status === 'in_progress'"
                                class="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded">
                                En progreso
                            </span>
                            <span v-else-if="task.status === 'pending'"
                                class="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">
                                Pendiente
                            </span>
                            <span v-else-if="task.status === 'completed'"
                                class="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                                Completado
                            </span>
                            - {{ task.user?.name || 'Sin asignar' }}
                        </span>
                        <div class="flex space-x-2">
                            <button @click="editTask(task)"
                                class="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 text-sm">
                                Editar
                            </button>
                            <button @click="deleteTask(task.id)"
                                class="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm">
                                Eliminar
                            </button>
                        </div>
                    </li>
                </ul>
            </li>
        </ul>

        <!-- Usuarios -->
        <section class="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
            <h3 class="text-2xl font-semibold mb-4 text-gray-700">Usuarios</h3>
            <ul class="space-y-3">
                <li v-for="user in users" :key="user.id"
                    class="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition duration-300 flex justify-between items-center">
                    <span class="text-gray-700 font-medium">{{ user.name }}</span>
                    <span class="text-gray-500 text-sm">{{ user.email }}</span>
                </li>
            </ul>
        </section>

        <!-- Modales -->
        <Modal :visible="showProjectModal" title="Editar Proyecto" @close="showProjectModal = false">
            <ProjectForm :project="editingProject" @saved="handleProjectSaved" />
        </Modal>

        <Modal :visible="showTaskModal" title="Editar Tarea" @close="showTaskModal = false">
            <TaskForm :task="editingTask" :project-id="editingTask?.project_id" @saved="handleTaskSaved" />
        </Modal>
    </main>
</template>

<script>
import Swal from 'sweetalert2';
import Modal from '../../components/Modal.vue';
import ProjectForm from '../../components/ProjectForm.vue';
import TaskForm from '../../components/TaskForm.vue';
import { ref, onMounted, computed } from 'vue';
import { useProjectStore } from '../../stores/projects';
import { useTaskStore } from '../../stores/tasks';
import api from '../../plugins/axios';
import router from '../../router';

export default {
    components: { ProjectForm, TaskForm, Modal },
    setup() {
        const projectStore = useProjectStore();
        const taskStore = useTaskStore();
        const users = ref([]);

        const showProjectModal = ref(false);
        const showTaskModal = ref(false);
        const editingProject = ref(null);
        const editingTask = ref(null);

        const showSuccess = (message) => {
            Swal.fire({ icon: 'success', title: message, timer: 2000, showConfirmButton: false });
        };

        const showError = (message) => {
            Swal.fire({ icon: 'error', title: 'Error', text: message });
        };

        const refreshProjects = async () => projectStore.fetchProjects();
        const refreshTasks = async () => taskStore.fetchTasks();
        const fetchUsers = async () => {
            const res = await api.get('/users');
            users.value = res.data;
        };

        onMounted(async () => {
            await refreshProjects();
            await refreshTasks();
            await fetchUsers();
        });

        const projects = computed(() => projectStore.projects);
        const tasks = computed(() => taskStore.tasks);

        const calculateProgress = (project) => {
            const projectTasks = tasks.value.filter(t => t.project_id === project.id);
            if (!projectTasks.length) return 0;
            const completed = projectTasks.filter(t => t.status === 'completed').length;
            return Math.round((completed / projectTasks.length) * 100);
        };

        const updateTaskStatus = async (task, newStatus) => {
            try {
                task.status = newStatus;
                await api.put(`/tasks/${task.id}`, { status: newStatus });
                showSuccess('Estado de tarea actualizado');
            } catch (error) {
                console.error('Error actualizando tarea:', error);
                showError('Error actualizando tarea');
            }
        };

        const editProject = (project) => {
            editingProject.value = { ...project };
            showProjectModal.value = true;
        };
        const handleProjectSaved = async () => {
            await refreshProjects();
            showProjectModal.value = false;
            showSuccess('Proyecto guardado correctamente');
        };

        const editTask = (task) => {
            editingTask.value = { ...task };
            showTaskModal.value = true;
        };
        const handleTaskSaved = async () => {
            await refreshTasks();
            showTaskModal.value = false;
            showSuccess('Tarea guardada correctamente');
        };

        const deleteProject = async (projectId) => {
            await api.delete(`/projects/${projectId}`);
            await refreshProjects();
            showSuccess('Proyecto eliminado');
        };

        const deleteTask = async (taskId) => {
            await api.delete(`/tasks/${taskId}`);
            await refreshTasks();
            showSuccess('Tarea eliminada');
        };

        const logout = () => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            delete api.defaults.headers.common['Authorization'];
            router.push('/login');
        };

        return {
            projects,
            tasks,
            users,
            refreshProjects,
            refreshTasks,
            editProject,
            editTask,
            deleteProject,
            deleteTask,
            showProjectModal,
            showTaskModal,
            editingProject,
            editingTask,
            calculateProgress,
            updateTaskStatus,
            logout
        };
    }
};
</script>
