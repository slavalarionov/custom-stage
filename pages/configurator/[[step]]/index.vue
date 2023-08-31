<script setup lang="ts">
const breadcrumbs = [
    {
        path: '/',
        value: 'Главная'
    },
    {
        path: '/configurator',
        value: 'Конфигуратор'
    },
]
</script>

<template>
    <div class="configurator-page">
        <app-breadcrumbs class="configurator__breadcrumbs" :list="breadcrumbs" />
        <section-configurator />
    </div>
</template>
<style lang="scss">
.configurator-page {
    // min-height: 400px;
}
</style>