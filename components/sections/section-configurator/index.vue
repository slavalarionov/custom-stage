<script setup lang="ts">
import configuratorStepsNav from './configurator-steps-nav.vue'
import configuratorWatchModels from './configurator-watch-models.vue'
import configuratorNavigation from './configurator-navigation.vue';
import configuratorWatchStraps from './configurator-watch-straps.vue';
import type watchModelsType from '@/types/watchModels'
import type singleWatchModelType from '@/types/singleWatchModel'
const configuratorStore = useConfiguratorStore()
configuratorStore.getWatchModels()
const configuratorSteps = computed(()=>{
    return configuratorStore.steps
})
const selectedWatchModel: ComputedRef<singleWatchModelType | null> = computed(() => {
    return configuratorStore.selectedWatchModel
})
const watchModels: ComputedRef<watchModelsType | null> = computed(()=>{
    return configuratorStore.watchModels
})
const currentStepComponent = computed(()=>{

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
                    <configurator-steps-nav :steps="configuratorSteps" />
                    <configurator-controls :selected-watch-model="selectedWatchModel" />
                    <div class="configurator__steps">
                        <configurator-watch-models :watch-models="watchModels" />
                        <transition name="fade-up">
                            <configurator-watch-straps :watch-straps="selectedWatchModel ? selectedWatchModel.watch_straps : null" v-if="configuratorStore.currentStepNum === 2" />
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
    // min-height: 850px;
}
.configurator__title {
    max-width: 630px;
    font-weight: 300;
    font-size: 48px;
    color: #333;
}
.configurator__content {
    &.fade-enter-active,
    &.fade-leave-active {
        transition: opacity 0.5s ease;
    }

    &.fade-enter-from,
    &.fade-leave-to {
        opacity: 0;
    }
}
.configurator__steps {
    position: relative;
    min-height: 440px;
}
</style>