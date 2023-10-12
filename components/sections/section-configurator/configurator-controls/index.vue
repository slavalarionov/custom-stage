<script setup lang="ts">
import configuratorParams from './configurator-params/index.vue'
import configuratorNavigation from './configurator-navigation/index.vue'
import { singleWatchModelType } from 'types/watchModels'
const props = defineProps<{
    selectedWatchModel: singleWatchModelType | null
    currentStepNum: number
    fixedView: boolean
}>()
</script>

<template>
    <div :class="[s.configuratorControls, { [s.viewFixed]: props.fixedView }]">
        <transition name="fade-right">
            <configurator-params
                v-if="currentStepNum > 1"
                :selected-watch-model="props.selectedWatchModel"
                :current-step-num="props.currentStepNum"
            />
        </transition>
        <configurator-navigation :class="s.configuratorControlsNav" />
    </div>
</template>

<style lang="scss" module="s">
.configuratorControls {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-top: 30px;
    min-height: 102px;
}
.configuratorControlsNav {
    align-self: flex-start;
}
@media (max-width: 750px) {
    .configuratorControls {
        min-height: 0;
    }
}
@media (max-width: 550px) {
    .viewFixed {
        z-index: 1000;
        & .configuratorControlsNav {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            justify-content: flex-end;
            padding: 21px 20px;
            z-index: 100;
        }
    }
}
</style>
