<script setup lang="ts">
const props = defineProps<{
    to?: string,
    href?: string,
    disabled?: boolean
    active?: boolean
}>()
</script>

<template>
    <router-link :class="['primary--btn', {'disabled': props.disabled && props.disabled !== undefined, 'active': props.active && props.active !== undefined}]" v-if="props.to"  :to="props.to">
        <slot />
    </router-link>
    <a href="props.href" :class="['primary--btn', {'disabled': props.disabled && props.disabled !== undefined, 'active': props.active && props.active !== undefined}]" v-else-if="props.href">
        <slot />
    </a>
    <button :class="['primary--btn', {'disabled': props.disabled && props.disabled !== undefined, 'active': props.active && props.active !== undefined}]" v-else>
        <slot />
    </button>
</template>

<style lang="scss">
.primary--btn {
    width: fit-content;
    display: block;
    font-size: 16px;
    text-align: center;
    font-weight: 400;
    color: $base-color;
    padding: 20px;
    background: #F5F5F5;
    border: 1px solid transparent;
    border-radius: 14px;
    transition: $base-transition;
    &.disabled {
        pointer-events: none;
        background: transparent;
        color: #A9A9A9;
        border-color: #D9D9D9;
    }
    &.active {
        background: $secondary-color;
        color: #fff;
    }
}
</style>