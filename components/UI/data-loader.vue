<script setup lang="ts">
const props = defineProps({
    visible: {
        type: Boolean,
        required: false,
        default: false
    }
})
</script>

<template>
    <transition name="fade">
        <div v-if="props.visible" :class="s.loader">
            <div :class="s.loaderCircle"></div>
        </div>
    </transition>
</template>

<style lang="scss" module="s">
.loader {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(5, 29, 107, 0.6);
    z-index: 1000;
}
.loaderCircle {
    position: relative;
    width: 50px;
    height: 50px;
    &::before,
    &::after {
        display: block;
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-width: 3px;
        border-style: solid;
        border-radius: 50%;
        border-color: transparent;
    }
    &::after {
        animation: loader 0.5s linear infinite;
        border-right-color: #fff;
    }
    &::before {
        border-color: $secondary-color;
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
