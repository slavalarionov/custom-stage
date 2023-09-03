<script setup lang="ts">
import singleWatchModelType from 'types/singleWatchModel';
const props = defineProps<{
    selectedWatchModel: singleWatchModelType | null
    currentStepNum: number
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
const selectedModelSizes = computed(() => {
    if (configuratorStore.selectedWatchModelAllSizes) {
        return configuratorStore.selectedWatchModelAllSizes.map(size => {
            return {
                value: size.watch_size,
                text: size.watch_size
            }
        })
    }
    return null
})
const selectedModelFrameColors = computed(() => {
    if (configuratorStore.selectedWatchModelFrameColors) {
        return configuratorStore.selectedWatchModelFrameColors.map(color => {
            return {
                value: color.color_name,
                text: color.color_name
            }
        })
    }
    return null
})
const selectedFrameColor = computed(() => {
    if (configuratorStore.selectedFrameColor) {
        return configuratorStore.selectedFrameColor
    }
    return null
})
const selectedModelSize = computed(() => {
    if (configuratorStore.selectedWatchModelSize) {
        return configuratorStore.selectedWatchModelSize
    }
    return null
})
const selectedModelStraps = computed(() => {
    if (configuratorStore.selectedWatchModel) {
        return configuratorStore.selectedWatchModel.watch_straps.data.map(strap => {
            return {
                value: strap.attributes.watch_strap.strap_title,
                text: strap.attributes.watch_strap.strap_title,
            }
        })
    }
    return null
})
const selectedStrapModel = computed(() => {
    if (configuratorStore.selectedStrapModel) {
        return configuratorStore.selectedStrapModel
    }
    return null
})
const selectWatchModel = (optionValue: string) => {
    configuratorStore.updateSelectedModel(optionValue)
    console.log(1)
}
const updateWatchModelSize = (optionValue: string) => {
    configuratorStore.updateWatchModelSize(optionValue)
    console.log(2)
}
const updateSelectedFrameColor = (optionValue: string) => {
    configuratorStore.updateSelectedFrameColor(optionValue)
    console.log(3)
}
const updateSelectedStrap = (optionValue: string) => {
    configuratorStore.updateSelectedStrap(optionValue)
    console.log(4)
}
const paramsArr = computed(() => {
    return [
        {
            value: props.selectedWatchModel?.watch_model_name,
            options: watchModelsNames.value,
            changeFunc: selectWatchModel,
            visible: Boolean(watchModelsNames.value && configuratorStore.selectedWatchModel && props.currentStepNum > 1)
        },
        {
            value: selectedModelSize.value?.watch_size,
            options: selectedModelSizes.value,
            changeFunc: updateWatchModelSize,
            visible: Boolean(selectedModelSize.value && selectedModelSizes.value && props.currentStepNum > 1)
        },
        {
            value: selectedFrameColor.value?.color_name,
            options: selectedModelFrameColors.value,
            changeFunc: updateSelectedFrameColor,
            visible: Boolean(selectedFrameColor.value && selectedModelFrameColors.value && props.currentStepNum > 1)
        },
        {
            value: selectedStrapModel.value?.attributes.watch_strap.strap_title,
            options: selectedModelStraps.value,
            changeFunc: updateSelectedStrap,
            visible: Boolean(selectedModelStraps.value && selectedStrapModel.value && props.currentStepNum > 2)
        },
    ]
})
</script>

<template>
    <div class="configurator__params" v-if="props.selectedWatchModel">
        <div class="configurator__params_select-wrapper" v-for="select in paramsArr">
            <transition name="fade-right">
                <user-select
                    class="configurator__params_select"
                    :value="select.value"
                    :options="select.options"
                    @change="select.changeFunc(($event.target as HTMLSelectElement).value)"
                    v-if="select.visible">
                </user-select>
            </transition>
        </div>
    </div>
</template>

<style lang="scss">
.configurator__params {
    display: flex;
    align-items: center;
}
.configurator__params_select-wrapper {
    margin-right: 16px;
    &:last-child {
        margin-right: 0;
    }
}
.configurator__params_select {
    width: fit-content;
    min-width: 110px;
    cursor: pointer;
}
</style>