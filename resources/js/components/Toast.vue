<template>
    <transition name="fade">
        <div v-if="visible" class="fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg">
            {{ message }}
        </div>
    </transition>
</template>

<script>
import { ref, watch } from 'vue';

export default {
    props: {
        message: String,
        duration: {
            type: Number,
            default: 3000
        }
    },
    setup(props) {
        const visible = ref(false);

        watch(() => props.message, (newVal) => {
            if (newVal) {
                visible.value = true;
                setTimeout(() => {
                    visible.value = false;
                }, props.duration);
            }
        });

        return { visible };
    }
};
</script>

<style>
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
