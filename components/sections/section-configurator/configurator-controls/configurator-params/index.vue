<script setup lang="ts">
import { singleWatchModelType } from 'types/watchModels'
const props = defineProps<{
    selectedWatchModel: singleWatchModelType | null
    currentStepNum: number
}>()
const configuratorStore = useConfiguratorStore()
const watchModelsNames = computed(() => {
    if (configuratorStore.watchModels) {
        return configuratorStore.watchModels.map((model) => {
            return {
                value: model.watch_model_name,
                text: model.watch_model_name
            }
        })
    }
})
const selectedModelSizes = computed(() => {
    if (configuratorStore.selectedWatchModelAllSizes) {
        return configuratorStore.selectedWatchModelAllSizes.map((size) => {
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
        return configuratorStore.selectedWatchModelFrameColors.map((color) => {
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
const selectedEdgeColor = computed(() => {
    if (configuratorStore.selectedEdgeColor) {
        return configuratorStore.selectedEdgeColor
    }
    return null
})
const selectedStitchingColor = computed(() => {
    if (configuratorStore.selectedStitchingColor) {
        return configuratorStore.selectedStitchingColor
    }
    return null
})
const selectedBuckleColor = computed(() => {
    if (configuratorStore.selectedBuckleColor) {
        return configuratorStore.selectedBuckleColor
    }
    return null
})
const selectedAdapterColor = computed(() => {
    if (configuratorStore.selectedAdapterColor) {
        return configuratorStore.selectedAdapterColor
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
        return configuratorStore.selectedWatchModel.watch_straps.data.map(
            (strap) => {
                return {
                    value: strap.attributes.watch_strap.strap_title,
                    text: strap.attributes.watch_strap.strap_title
                }
            }
        )
    }
    return null
})
const leatherColors = computed(() => {
    return selectedStrapModel.value?.attributes.watch_strap.leather_colors.map(
        (color) => {
            return {
                value: color.color_title,
                text: color.color_title
            }
        }
    )
})
const stitchingColors = computed(() => {
    return selectedStrapModel.value?.attributes.watch_strap.stitching_colors.map(
        (color) => {
            return {
                value: color.color_title,
                text: color.color_title
            }
        }
    )
})
const edgeColors = computed(() => {
    return selectedStrapModel.value?.attributes.watch_strap.edge_colors.map(
        (color) => {
            return {
                value: color.color_title,
                text: color.color_title
            }
        }
    )
})
const buckleColors = computed(() => {
    return selectedStrapModel.value?.attributes.watch_strap.buckle_colors.map(
        (color) => {
            return {
                value: color.color_title,
                text: color.color_title
            }
        }
    )
})
const adapterColors = computed(() => {
    return selectedStrapModel.value?.attributes.watch_strap.adapter_colors.map(
        (color) => {
            return {
                value: color.color_title,
                text: color.color_title
            }
        }
    )
})
const selectedStrapModel = computed(() => {
    if (configuratorStore.selectedStrapModel) {
        return configuratorStore.selectedStrapModel
    }
    return null
})
const paramsArr = computed(() => {
    return [
        {
            id: 1,
            value: props.selectedWatchModel?.watch_model_name,
            options: watchModelsNames.value,
            changeFunc: configuratorStore.updateSelectedModel,
            visible: Boolean(
                watchModelsNames.value &&
                    configuratorStore.selectedWatchModel &&
                    props.currentStepNum > 1
            ),
            preview: ''
        },
        {
            id: 2,
            value: selectedModelSize.value?.watch_size,
            options: selectedModelSizes.value,
            changeFunc: configuratorStore.updateWatchModelSize,
            visible: Boolean(
                selectedModelSize.value &&
                    selectedModelSizes.value &&
                    props.currentStepNum > 1
            ),
            preview: ''
        },
        {
            id: 3,
            value: selectedFrameColor.value?.color_name,
            options: selectedModelFrameColors.value,
            changeFunc: configuratorStore.updateSelectedFrameColor,
            visible: Boolean(
                selectedFrameColor.value &&
                    selectedModelFrameColors.value &&
                    props.currentStepNum > 1
            ),
            preview: ''
        },
        {
            id: 4,
            value: selectedStrapModel.value?.attributes.watch_strap.strap_title,
            options: selectedModelStraps.value,
            changeFunc: configuratorStore.updateSelectedStrap,
            visible: Boolean(
                selectedModelStraps.value &&
                    selectedStrapModel.value &&
                    props.currentStepNum > 2
            ),
            preview: ''
        }
    ]
})
const strapParamsArr = computed(() => {
    return [
        {
            id: 5,
            value: configuratorStore.selectedLeatherColor?.color_title,
            options: leatherColors.value,
            changeFunc: configuratorStore.chooseStrapLeatherColor,
            visible: Boolean(
                configuratorStore.selectedLeatherColor &&
                    props.currentStepNum > 3
            ),
            preview: configuratorStore.selectedLeatherColor?.color_code,
            label: 'Цвет пряжки'
        },
        {
            id: 6,
            value: configuratorStore.selectedStitchingColor?.color_title,
            options: stitchingColors.value,
            changeFunc: configuratorStore.chooseStitchingColor,
            visible: Boolean(
                selectedStitchingColor.value &&
                    stitchingColors.value &&
                    props.currentStepNum > 3
            ),
            preview: configuratorStore.selectedStitchingColor?.color_code,
            label: 'Цвет пряжки'
        },
        {
            id: 7,
            value: configuratorStore.selectedEdgeColor?.color_title,
            options: edgeColors.value,
            changeFunc: configuratorStore.chooseEdgeColor,
            visible: Boolean(
                selectedEdgeColor.value &&
                    edgeColors.value &&
                    props.currentStepNum > 3
            ),
            preview: configuratorStore.selectedEdgeColor?.color_code,
            label: 'Цвет пряжки'
        },
        {
            id: 8,
            value: configuratorStore.selectedBuckleColor?.color_title,
            options: buckleColors.value,
            changeFunc: configuratorStore.chooseBuckleColor,
            visible: Boolean(
                selectedBuckleColor.value &&
                    buckleColors.value &&
                    props.currentStepNum > 3
            ),
            preview: configuratorStore.selectedBuckleColor?.color_code,
            label: 'Цвет пряжки'
        },
        {
            id: 9,
            value: configuratorStore.selectedAdapterColor?.color_title,
            options: adapterColors.value,
            changeFunc: configuratorStore.chooseAdapterColor,
            visible: Boolean(
                selectedAdapterColor.value &&
                    adapterColors.value &&
                    props.currentStepNum > 3
            ),
            preview: configuratorStore.selectedAdapterColor?.color_code,
            label: 'Цвет пряжки'
        }
    ]
})
const paramsInners = computed(() => {
    return [paramsArr.value, strapParamsArr.value]
})
</script>

<template>
    <div v-if="props.selectedWatchModel" class="configurator__params">
        <div
            v-for="(inner, idx) in paramsInners"
            :key="idx"
            class="configurator__params_main configurator__params_inner"
        >
            <transition-group name="fade-right">
                <div
                    v-for="select in inner"
                    v-show="select.visible"
                    :key="select.id"
                    :class="[
                        'configurator__params_select-wrapper',
                        { 'color-preview': select.preview }
                    ]"
                >
                    <div
                        v-if="select.preview"
                        :class="[
                            'configurator__params_select_color-preview',
                            {
                                'border-visible':
                                    !select.preview ||
                                    select.preview === ('#FFF' || '#fff')
                            }
                        ]"
                        :style="`background: ${select.preview};}`"
                    ></div>
                    <user-select
                        class="configurator__params_select"
                        :value="select.value"
                        :options="select.options"
                        @change="
                            select.changeFunc(
                                ($event.target as HTMLSelectElement).value
                            )
                        "
                    >
                    </user-select>
                </div>
            </transition-group>
        </div>
    </div>
</template>

<style lang="scss">
.configurator__params_wrapper {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    max-width: 920px;
    & .fade-enter-active {
        transition-delay: 0;
    }
}
.configurator__params {
    &_inner {
        flex-basis: 100%;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        margin-right: 20px;
    }
}
.configurator__params_select-wrapper {
    position: relative;
    margin-right: 16px;
    margin-bottom: 16px;
    overflow: hidden;
    &:last-child {
        margin-right: 0;
    }
    &.color-preview {
        & .configurator__params_select .user-select {
            padding-left: 51px;
        }
    }
}
.configurator__params_select_color-preview {
    position: absolute;
    left: 20px;
    top: 50%;
    transform: translateY(-50%);
    width: 19px;
    height: 19px;
    border-radius: 50%;
    background: #fff;
    border: 1px solid transparent;
    z-index: 10;
    transition: 0.2s ease;
    &.border-visible {
        border-color: #9c9c9c;
    }
}
.configurator__params_select {
    width: fit-content;
    min-width: 110px;
    cursor: pointer;
}
@media (max-width: 750px) {
    .configurator__params {
        width: 100%;
        &_inner {
            &:nth-child(2) {
                display: none;
            }
        }
    }
}
</style>
