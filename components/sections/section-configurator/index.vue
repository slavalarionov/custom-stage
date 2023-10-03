<script setup lang="ts">
import configuratorControls from '@/components/sections/section-configurator/configurator-controls/index.vue'
import configuratorSteps from '@/components/sections/section-configurator/configurator-steps/index.vue'
import ConfiguratorStepsProgress from '@/components/sections/section-configurator/configurator-steps-progress/index.vue'
import watchModelsType, { singleWatchModelType } from '@/types/watchModels'

const configuratorStore = useConfiguratorStore()
const configuratorStepsArr = computed(() => {
    return configuratorStore.steps
})
const selectedWatchModel: ComputedRef<singleWatchModelType | null> = computed(
    () => {
        return configuratorStore.selectedWatchModel
    }
)
const watchModels: ComputedRef<watchModelsType | null> = computed(() => {
    return configuratorStore.watchModels
})
const currentStepNum = computed(() => {
    return configuratorStore.currentStepNum
})
</script>

<template>
    <section class="configurator__section">
        <div class="container configurator__section_container">
            <h2 class="configurator__title">
                Создай уникальный ремешок для своих Apple Watch
            </h2>
            <transition name="fade-up">
                <div v-if="watchModels" class="configurator__content">
                    <configurator-steps-progress
                        :steps="configuratorStepsArr"
                    />
                    <configurator-controls
                        :selected-watch-model="selectedWatchModel"
                        :current-step-num="currentStepNum"
                    />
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
@media (max-width: 1500px) {
    .configurator__title {
        font-size: 40px;
        max-width: 550px;
    }
}
@media (max-width: 1200px) {
    .configurator__title {
        font-size: 32px;
        max-width: 450px;
    }
}
@media (max-width: 750px) {
    .configurator__section {
        position: relative;
        padding-top: 105px;
    }
    .configurator__title {
        font-size: 28px;
        max-width: 400px;
    }
}
@media (max-width: 700px) {
    .configurator__title {
        font-size: 24px;
        max-width: 350px;
    }
}
</style>
