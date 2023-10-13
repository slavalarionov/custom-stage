<script setup lang="ts">
const props = defineProps<{
    options:
        | {
              value: string
              text: string
          }[]
        | null
        | undefined
    modelValue?: string
    value?: string
    label?: string
}>()
const value = ref(props.value)
watchEffect(() => {
    value.value = props.value
})
defineEmits(['update:modelValue', 'change:modelValue'])
</script>

<template>
    <div class="user-select-wrapper">
        <select
            v-if="props.modelValue !== (null || undefined)"
            class="user-select"
            :value="props.modelValue"
            @change="
                $emit(
                    'update:modelValue',
                    ($event.target as HTMLSelectElement).value
                )
            "
        >
            <option
                v-if="props.label"
                value=""
                class="user-select-label"
                selected
                disabled
            >
                {{ props.label }}
            </option>
            <option
                v-for="(option, idx) in props.options"
                :key="idx"
                :value="option.value"
            >
                {{ option.text }}
            </option>
        </select>
        <select
            v-else-if="value !== (null || undefined)"
            class="user-select"
            :value="value"
        >
            <option
                v-if="props.label"
                value=""
                class="user-select-label"
                selected
                disabled
            >
                {{ props.label }}
            </option>
            <option
                v-for="(option, idx) in props.options"
                :key="idx"
                :value="option.value"
            >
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
    background: #f5f5f5;
    padding: 12px 40px 12px 20px;
    color: inherit;
    line-height: normal;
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
    @media (max-width: 750px) {
        font-size: 14px;
    }
}
</style>
