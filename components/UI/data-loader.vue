<script setup lang="ts">
const props = defineProps({
    colors: {
        type: Array,
        required: false,
    },
    visible: {
        type:Boolean,
        required:false,
        default:false
    }
})
</script>

<template>
    <div v-if="props.visible" class="loader">

    </div>
</template>

<style lang="scss">
.loader {
    position: relative;
    display: flex;
    margin: auto;
    width: 50px;
    height: 50px;
    &::before,
    &::after {
        display: block;
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-width: 3px;
        border-style: solid;
        border-radius: 50%;
        border-color: #fff;
    }
    &::after {
        animation: loader .5s linear infinite;
        border-right-color: $secondary-color;
    }
    &::before {
        border-color: #fff;
    }
}
@keyframes loader {
    0% {
        transform: rotate(0);
    }
    100% {
        transform: rotate(360deg);
    }
}
</style>