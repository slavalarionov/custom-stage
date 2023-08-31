<script setup lang="ts">
import singleWatchModelType from 'types/singleWatchModel';
const props = defineProps<{
    selectedWatchModel: singleWatchModelType | null
}>()
const configuratorStore = useConfiguratorStore()
const currentStepNum = computed(() => {
    return configuratorStore.currentStepNum
})
</script>

<template>
    <div class="configurator__controls">
        <configurator-params :selected-watch-model="props.selectedWatchModel" v-if="currentStepNum > 1" />
        <configurator-navigation />
    </div>
</template>

<style lang="scss">
.configurator__controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 30px;
}
</style>