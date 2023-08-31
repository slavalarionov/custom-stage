<script setup lang="ts">
import singleWatchModelType from 'types/singleWatchModel';
const props = defineProps<{
    selectedWatchModel: singleWatchModelType | null
}>()
const configuratorStore = useConfiguratorStore()
const watchModelsNames = computed(() => {
    if (configuratorStore.watchModels) {
        return configuratorStore.watchModels.map(model => {
            return {
                value: model.watch_model_name,
                text: model.watch_model_name
            }
        })
    }
})
const selectedModelSizes = computed(()=>{
    if(configuratorStore.selectedWatchModelAllSizes) {
        return configuratorStore.selectedWatchModelAllSizes.map(size => {
            return {
                value: size.watch_size,
                text: size.watch_size
            }
        })
    }
    return null
})
const selectedModelFrameColors = computed(()=>{
    if(configuratorStore.selectedWatchModelFrameColors) {
        return configuratorStore.selectedWatchModelFrameColors.map(color => {
            return {
                value: color.color_name,
                text: color.color_name
            }
        })
    }
    return null
})
const selectedFrameColor = computed(()=>{
    if(configuratorStore.selectedFrameColor) {
        return configuratorStore.selectedFrameColor
    }
})
const selectedModelSize = computed(()=>{
    if(configuratorStore.selectedWatchModelSize) {
        return configuratorStore.selectedWatchModelSize
    }
    return null
})
const selectWatchModel = (optionValue: string) => {
    configuratorStore.updateSelectedModel(optionValue)
}
const updateWatchModelSize = (optionValue: string) => {
    configuratorStore.updateWatchModelSize(optionValue)
}
const updateSelectedFrameColor = (optionValue: string) => {
    configuratorStore.updateSelectedFrameColor(optionValue)
}
</script>

<template>
    <div class="configurator__params" v-if="props.selectedWatchModel">
        <user-select
        class="configurator__params_select"
            @change="selectWatchModel(($event.target as HTMLSelectElement).value)"
            :value="configuratorStore.selectedWatchModel.watch_model_name"
            :options="watchModelsNames"
            v-if="watchModelsNames && configuratorStore.selectedWatchModel">
        </user-select>
        <UserSelect
        class="configurator__params_select"
        @change="updateWatchModelSize(($event.target as HTMLSelectElement).value)"
        :value="selectedModelSize.watch_size"
        :options="selectedModelSizes"
        v-if="selectedModelSize && selectedModelSizes">
        </UserSelect>
        <UserSelect
        class="configurator__params_select"
        @change="updateSelectedFrameColor(($event.target as HTMLSelectElement).value)"
        :value="selectedFrameColor.color_name"
        :options="selectedModelFrameColors"
        v-if="selectedFrameColor && selectedModelFrameColors">
        </UserSelect>
    </div>
</template>

<style lang="scss">
.configurator__params {
    display: flex;
    align-items: center;
}
.configurator__params_select {
    width: fit-content;
    min-width: 110px;
    margin-right: 16px;
    cursor: pointer;
    &:last-child {
        margin-right: 0;
    }
}
</style>