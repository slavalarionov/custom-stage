<script setup lang="ts">
useHead({
    script: [
        { src: 'https://widget.cloudpayments.ru/bundles/cloudpayments.js' }
    ]
})
const breadcrumbs = [
    {
        path: '/',
        value: 'Главная'
    },
    {
        path: '/configurator',
        value: 'Конфигуратор'
    }
]
const configuratorStore = useConfiguratorStore()
const router = useRouter()
const configuratorStepsArr = computed(() => {
    return configuratorStore.steps
})
const steps = ref(configuratorStore.steps)
const currentStepNum = ref(configuratorStore.currentStepNum)
for (const item in steps.value) {
    const stepItem = steps.value[item as keyof typeof steps.value]
    if (stepItem.id === currentStepNum.value) {
        router.push({ query: { step: stepItem.queryParam } })
    }
}
const route = useRoute()
const getCurrentStep = () => {
    for (const item in configuratorStepsArr.value) {
        const parent = configuratorStepsArr.value
        if (
            parent[item as keyof typeof parent].queryParam === route.query.step
        ) {
            configuratorStore.currentStepNum =
                parent[item as keyof typeof parent].id
            return
        } else if (
            parent[item as keyof typeof parent].queryParam === '' &&
            route.query.step === undefined
        ) {
            configuratorStore.currentStepNum = 1
            return
        }
    }
}
getCurrentStep()
watch(
    () => route.query,
    () => {
        getCurrentStep()
    }
)
const isLoading = computed(() => {
    return configuratorStore.isLoading
})
onMounted(() => {
    if (!configuratorStore.watchModels) {
        router.push({
            query: { step: configuratorStore.steps.model.queryParam }
        })
        configuratorStore.isLoading = true
        Promise.allSettled([configuratorStore.getWatchData()])
    }
})
</script>

<template>
    <div class="configurator-page">
        <app-breadcrumbs
            class="configurator__breadcrumbs"
            :list="breadcrumbs"
        />
        <transition name="fade">
            <section-configurator
                v-if="configuratorStore.watchModels?.length"
            />
        </transition>
        <data-loader
            class="configurator-page__loader"
            :visible="isLoading === true"
        />
    </div>
</template>
<style lang="scss">
.configurator-page {
    position: relative;
    min-height: 100vh;
}
.configurator-page__loader {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
}
@media (max-width: 750px) {
    .configurator__breadcrumbs {
        display: none;
    }
}
</style>
