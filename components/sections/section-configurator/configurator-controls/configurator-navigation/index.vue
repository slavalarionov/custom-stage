<script setup lang="ts">
const configuratorStore = useConfiguratorStore()
configuratorStore.getWatchData()
const currentStepNum = computed(() => {
    return configuratorStore.currentStepNum
})
const stepsAmount = computed(() => {
    return configuratorStore.stepsAmount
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
        <primary-btn
            v-if="currentStepNum === 1"
            class="configurator__navigation_btn"
            to="/"
        >
            На главную
        </primary-btn>
        <primary-btn
            v-if="currentStepNum > 1"
            type="button"
            class="configurator__navigation_btn"
            @click="$router.push({ query: { step: prevStepQuery } })"
        >
            Назад
        </primary-btn>
        <primary-btn
            v-if="nextStepQuery"
            type="button"
            :class="['configurator__navigation_btn']"
            :disabled="!nextStepReady"
            :active="nextStepReady"
            @click="$router.push({ query: { step: nextStepQuery } })"
        >
            Далее
        </primary-btn>
        <primary-btn
            v-if="currentStepNum === stepsAmount"
            type="button"
            :class="[
                'configurator__navigation_btn configurator__navigation_btn'
            ]"
            :active="currentStepNum === stepsAmount"
            @click="configuratorStore.pay"
        >
            Оплатить
        </primary-btn>
    </div>
</template>

<style lang="scss">
.configurator__navigation {
    display: flex;
    align-items: center;
    margin-left: auto;
    &_btn {
        width: fit-content;
        margin-right: 13px;
        padding: 12px 20px;
        &:last-child {
            margin-right: 0;
        }
    }
}
@media (max-width: 750px) {
    .configurator__navigation {
        position: absolute;
        top: 20px;
        right: 20px;
    }
}
</style>
