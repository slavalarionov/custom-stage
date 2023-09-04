<script setup lang="ts">
import watchModelsType, { singleWatchModelType } from 'types/watchModels';
import watchModelStep from './watch-model-step/index.vue'
import strapModelStep from './strap-model-step/index.vue'
import strapDesignStep from './strap-design-step/index.vue'
const configuratorStore = useConfiguratorStore()
const watchModels: ComputedRef<watchModelsType | null> = computed(() => {
    return configuratorStore.watchModels
})
const selectedWatchModel: ComputedRef<singleWatchModelType | null> = computed(() => {
    return configuratorStore.selectedWatchModel
})
const selectedStrapModel = computed(() => {
    return configuratorStore.selectedStrapModel
})
const currentStepNum = computed(() => {
    return configuratorStore.currentStepNum
})
</script>

<template>
    <div class="configurator-steps">
        <transition name="fade-static">
            <watch-model-step
                class="configurator__steps_section"
                :watch-models="watchModels" />
        </transition>
        <transition name="fade-static">
            <strap-model-step
                class="configurator__steps_section"
                :watch-straps="selectedWatchModel ? selectedWatchModel.watch_straps : null"
                v-if="currentStepNum === 2" />
        </transition>
        <transition name="fade-static">
            <strap-design-step class="configurator__steps_section"
                :selected-watch-model="selectedWatchModel"
                :selected-strap-model="selectedStrapModel"
                v-if="currentStepNum === 3 && selectedWatchModel && selectedStrapModel" />
        </transition>
        <transition name="fade-static">
            <strap-caption-step class="configurator__steps_section"
                :selected-watch-model="selectedWatchModel"
                :selected-strap-model="selectedStrapModel"
                v-if="currentStepNum === 4 && selectedWatchModel && selectedStrapModel" />
        </transition>
    </div>
</template>

<style lang="scss">
.configurator-steps {
    position: relative;
    min-height: 440px;
    &_section {
        overflow-x: hidden;
    }
}
</style>