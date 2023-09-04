<script setup lang="ts">
import { singleWatchModelType } from 'types/watchModels';
import configuratorParams from './configurator-params/index.vue'
import configuratorNavigation from './configurator-navigation/index.vue'
const props = defineProps<{
    selectedWatchModel: singleWatchModelType | null
    currentStepNum: number
}>()
</script>

<template>
    <div class="configurator__controls">
        <transition name="fade-right">
            <configurator-params :selected-watch-model="props.selectedWatchModel" :current-step-num="props.currentStepNum" v-if="currentStepNum > 1" />
        </transition>
        <configurator-navigation />
    </div>
</template>

<style lang="scss">
.configurator__controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 30px;
}
</style>