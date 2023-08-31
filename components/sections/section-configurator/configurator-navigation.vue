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
    const steps = configuratorStore.steps
    const currentId = currentStepNum.value
    for (let step in steps) {
        const id = steps[step as keyof typeof steps].id
        const isStepChoosen = steps[step as keyof typeof steps].isChoosen
        if (id === currentId && isStepChoosen) {
            return true
        }
    }
    return false
})
</script>

<template>
    <div class="configurator__navigation">
        <router-link class="configurator__navigation_btn" to="/" v-if="currentStepNum === 1">
            На главную
        </router-link>
        <button type="button" class="configurator__navigation_btn" v-if="currentStepNum > 1" @click="$router.push({ query: { step: prevStepQuery },  })">
            Назад
        </button>
        <button type="button" :class="['configurator__navigation_btn', { 'disabled': !nextStepReady, 'active': nextStepReady }]" @click="$router.push({ query: { step: nextStepQuery },  })" v-if="nextStepQuery">
            Далее
        </button>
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
        background: #F5F5F5;
        border: 1px solid #F5F5F5;
        border-radius: 14px;
        transition: 0.2s ease;
        &:last-child {
            margin-right: 0;
        }
        &.disabled {
            border-color: #D9D9D9;
            background: transparent;
            color: #A9A9A9;
            pointer-events: none;
        }
        &.active {
            background: #01416D;
            border-color: #01416D;
            color: #fff;
        }
    }
}
</style>