<script setup lang="ts">
import configuratorControls from '@/components/sections/section-configurator/configurator-controls/index.vue'
import configuratorSteps from '@/components/sections/section-configurator/configurator-steps/index.vue'
import ConfiguratorStepsProgress from '@/components/sections/section-configurator/configurator-steps-progress/index.vue';
import watchModelsType, { singleWatchModelType } from '@/types/watchModels'

const configuratorStore = useConfiguratorStore()
const configuratorStepsArr = computed(() => {
    return configuratorStore.steps
})
const selectedWatchModel: ComputedRef<singleWatchModelType | null> = computed(() => {
    return configuratorStore.selectedWatchModel
})
const watchModels: ComputedRef<watchModelsType | null> = computed(() => {
    return configuratorStore.watchModels
})
const selectedStrapModel = computed(() => {
    return configuratorStore.selectedStrapModel
})
const currentStepNum = computed(() => {
    return configuratorStore.currentStepNum
})
const route = useRoute()
const getCurrentStep = () => {
    for (let item in configuratorStepsArr.value) {
        const parent = configuratorStepsArr.value
        if (parent[item as keyof typeof parent].queryParam === route.query.step) {
            configuratorStore.currentStepNum = parent[item as keyof typeof parent].id
            return
        }
        else if (parent[item as keyof typeof parent].queryParam === '' && route.query.step === undefined) {
            configuratorStore.currentStepNum = 1
            return
        }
    }
}
if (!configuratorStore.selectedWatchModel) {
    Promise.allSettled([
        configuratorStore.getWatchModels(),
        configuratorStore.getAdditionalOption()]
    )
}
getCurrentStep()
watch(() => route.query, () => {
    getCurrentStep()
})
</script>

<template>
    <section class="configurator__section">
        <div class="container configurator__section_container">
            <h2 class="configurator__title">
                Создай уникальный ремешок
                для своих Apple Watch
            </h2>
            <transition name="fade">
                <div class="configurator__content" v-if="watchModels">
                    <configurator-steps-progress
                        :steps="configuratorStepsArr" />
                    <configurator-controls
                        :selected-watch-model="selectedWatchModel"
                        :current-step-num="currentStepNum" />
                    <configurator-steps />
                </div>
            </transition>
        </div>
    </section>
</template>


<style lang="scss">
.configurator__section {
    padding: 60px 0;
}
.configurator__title {
    max-width: 630px;
    font-weight: 300;
    font-size: 48px;
    color: #333;
}
</style>