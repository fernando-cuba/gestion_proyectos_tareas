import { createRouter, createWebHistory } from 'vue-router';
import Dashboard from '../views/Dashboard.vue';
import ProjectView from '../views/ProjectView.vue';
import Login from '../views/Login.vue';
import Register from '../views/Register.vue';
import { useUserStore } from '../stores/user';
import AdminDashboard from '../views/AdminDashboard.vue';


const routes = [
    { path: '/', component: Dashboard, meta: { requiresAuth: true } },
    { path: '/project/:id', component: ProjectView, meta: { requiresAuth: true } },
    { path: '/admin', component: AdminDashboard, meta: { requiresAuth: true, requiresAdmin: true } },
    { path: '/login', component: Login },
    { path: '/register', component: Register },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach((to, from, next) => {
    const userStore = useUserStore();
    userStore.init();

    if (to.meta.requiresAuth && !userStore.user) {
        return next('/login');
    }

    if (to.meta.requiresAdmin && userStore.user?.is_admin !== 1) {
        return next('/');
    }

    next();
});

export default router;
