<script setup lang="ts">
const props = defineProps<{
    options: {
        value: string,
        text: string
    }[] | null | undefined
    modelValue?: string
    value?: string
}>()
const value = ref(props.value) 
watchEffect(() =>{
    value.value = props.value
} )
defineEmits(['update:modelValue', 'change:modelValue'])
</script>

<template>
    <div class="user-select-wrapper">
        <select class="user-select" @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)" :value="props.modelValue" v-if="props.modelValue !== (null || undefined)">
            <option :value="option.value" v-for="(option, idx) in props.options">
                {{ option.text }}
            </option>
        </select>
        <select class="user-select" :value="value" v-else-if="value !== (null || undefined)">
            <option :value="option.value" v-for="(option, idx) in props.options">
                {{ option.text }}
            </option>
        </select>
        <mark-down-icon class="user-select__icon" />
    </div>
</template>

<style lang="scss">
.user-select-wrapper {
    position: relative;
    cursor: pointer;
}
.user-select {
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50px;
    background: #F5F5F5;
    padding: 12px 40px 12px 20px;
    border: none;
    outline: transparent;
    appearance: none;
    -moz-appearance: none;
    -webkit-appearance: none;
    cursor: pointer;
    &__icon {
        position: absolute;
        top: 50%;
        right: 20px;
        transform: translateY(-50%);
    }
}
</style>