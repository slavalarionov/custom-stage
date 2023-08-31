<script setup lang="ts">

</script>

<template>
    <button class="primary--btn">
        <slot />
    </button>
</template>

<style lang="scss">
.primary--btn {
    width: 100%;
    max-width: 300px;
    display: block;
    font-size: 16px;
    text-align: center;
    font-weight: 500;
    color: #fff;
    padding: 20px;
    background: $secondary-color;
    border-radius: 14px;
    transition: $base-transition;
}
</style>