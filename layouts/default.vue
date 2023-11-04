<script setup lang="ts">
import appFooter from '@/components/sections/app-footer/index.vue'
</script>

<template>
    <div :class="s.layout">
        <app-header />
        <slot></slot>
        <app-footer />
    </div>
</template>
<style lang="scss" module="s">
.layout {
    min-height: 100vh;
}
</style>
