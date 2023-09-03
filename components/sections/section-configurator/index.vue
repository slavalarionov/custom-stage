<script setup lang="ts">
import configuratorStepsNav from './configurator-steps-nav.vue'
import configuratorWatchModels from './configurator-watch-models.vue'
import configuratorNavigation from './configurator-navigation.vue';
import configuratorWatchStraps from './configurator-watch-straps.vue';
import type watchModelsType from '@/types/watchModels'
import type singleWatchModelType from '@/types/singleWatchModel'

const configuratorStore = useConfiguratorStore()
const configuratorSteps = computed(() => {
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
    for (let item in configuratorSteps.value) {
        const parent = configuratorSteps.value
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
    configuratorStore.getWatchModels()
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
                    <configurator-steps-nav
                        :steps="configuratorSteps" />
                    <configurator-controls
                        :selected-watch-model="selectedWatchModel"
                        :current-step-num="currentStepNum" />
                    <div class="configurator__steps">
                        <transition name="fade-static">
                            <configurator-watch-models
                                class="configurator__steps_section"
                                :watch-models="watchModels" />
                        </transition>
                        <transition name="fade-static">
                            <configurator-watch-straps
                                class="configurator__steps_section"
                                :watch-straps="selectedWatchModel ? selectedWatchModel.watch_straps : null"
                                v-if="currentStepNum === 2" />
                        </transition>
                        <transition name="fade-static">
                            <configurator-design class="configurator__steps_section"
                                :selected-watch-model="selectedWatchModel"
                                :selected-strap-model="selectedStrapModel"
                                v-if="currentStepNum === 3 && selectedWatchModel && selectedStrapModel" />
                        </transition>
                    </div>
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
.configurator__content {

}
.configurator__steps {
    position: relative;
    min-height: 440px;
    &_section {
        overflow-x: hidden;
    }
}
</style>