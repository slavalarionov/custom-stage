<script setup lang="ts">

</script>

<template>
    <div class="default-layout">
        <app-header />
        <slot></slot>
    </div>
</template>
<style>
.default-layout {
    overflow: hidden;
    min-height: 100vh;
}
</style>