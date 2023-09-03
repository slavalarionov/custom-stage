<script setup lang="ts">
const configuratorStore = useConfiguratorStore()
configuratorStore.getWatchModels()
const stepsAmount = ref(configuratorStore.stepsAmount)
const currentStepNum = computed(() => {
    return configuratorStore.currentStepNum
})
const prevStepQuery = computed(() => {
    return configuratorStore.prevStepQuery
})
const nextStepQuery = computed(() => {
    return configuratorStore.nextStepQuery
})
const nextStepReady = computed(() => {
    return configuratorStore.nextStepReady
})
</script>

<template>
    <div class="configurator__navigation">
        <primary-btn class="configurator__navigation_btn" to="/" v-if="currentStepNum === 1">
            На главную
        </primary-btn>
        <primary-btn type="button" class="configurator__navigation_btn" v-if="currentStepNum > 1" @click="$router.push({ query: { step: prevStepQuery },  })">
            Назад
        </primary-btn>
        <primary-btn type="button" :class="['configurator__navigation_btn']" :disabled="!nextStepReady" :active="nextStepReady" @click="$router.push({ query: { step: nextStepQuery },  })" v-if="nextStepQuery">
            Далее
        </primary-btn>
    </div>
</template>

<style lang="scss">
.configurator__navigation {
    display: flex;
    align-items: center;
    margin-left: auto;
    &_btn {
        margin-right: 13px;
        padding: 12px 20px;
        &:last-child {
            margin-right: 0;
        }
    }
}
</style>