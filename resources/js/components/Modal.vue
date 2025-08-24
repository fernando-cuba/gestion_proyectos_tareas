<template>
    <div v-if="visible"
        class="fixed inset-0 flex items-center justify-center z-50 p-4 sm:p-6 transition-opacity duration-300 ease-out"
        @click.self="$emit('close')" aria-modal="true" role="dialog">
        <!-- Fondo oscuro con transición -->
        <div class="absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm transition-opacity duration-300"
            @click="$emit('close')"></div>

        <!-- Contenedor del modal -->
        <div
            class="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden transition-all duration-300 ease-out transform scale-100">
            <!-- Encabezado -->
            <div class="flex justify-between items-center px-6 py-5 border-b border-gray-200 bg-gray-50">
                <h3 class="text-2xl font-semibold text-gray-800 leading-tight">
                    {{ title }}
                </h3>
                <button @click="$emit('close')"
                    class="text-3xl text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-full w-10 h-10 flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    aria-label="Cerrar modal">
                    ×
                </button>
            </div>

            <!-- Cuerpo del modal (scroll interno) -->
            <div class="p-6 max-h-[70vh] overflow-y-auto prose prose-sm">
                <slot />
            </div>
        </div>
    </div>
</template>

<script>
export default {
    props: {
        visible: {
            type: Boolean,
            required: true
        },
        title: {
            type: String,
            default: 'Modal'
        }
    },
    mounted() {
        if (this.visible) {
            document.body.classList.add('overflow-hidden');
        }
    },
    updated() {
        if (this.visible) {
            document.body.classList.add('overflow-hidden');
        } else {
            document.body.classList.remove('overflow-hidden');
        }
    },
    beforeUnmount() {
        document.body.classList.remove('overflow-hidden');
    }
}
</script>

<style>
.prose {
    max-width: none;
}

.prose p {
    margin-bottom: 0.75rem;
    line-height: 1.6;
}
</style>