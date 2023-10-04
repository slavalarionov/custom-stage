<script setup lang="ts">
import configuratorFrameColors from './configurator-frame-colors/index.vue'
import watchModelsType from 'types/watchModels'
import frameColorsType from '@/types/frameColors'
const props = defineProps<{
    watchModels: watchModelsType | null
}>()
const configuratorStore = useConfiguratorStore()
const watchModels = computed(() => {
    return props.watchModels
})
const watchFrameColors: ComputedRef<frameColorsType | null> = computed(() => {
    return configuratorStore.selectedWatchModelFrameColors
})
configuratorStore.$subscribe((_mutation, state) => {
    state.steps.model.isChoosen = !!(
        configuratorStore.selectedWatchModelFrameColors?.length === 0 ||
        configuratorStore.selectedFrameColor
    )
})
</script>

<template>
    <div v-if="configuratorStore.currentStepNum === 1" class="watch-model-step">
        <div v-if="watchModels" class="watch-model-step__content">
            <div class="watch-model-step__inner">
                <div
                    v-for="(model, idx) in watchModels"
                    :key="idx"
                    :class="[
                        'watch-model-step__item',
                        { choosen: model.choosen }
                    ]"
                    @click="
                        !model.choosen
                            ? configuratorStore.chooseWatchModel(idx)
                            : ''
                    "
                >
                    <img
                        rel="prefetch"
                        :src="
                            $config.public.API_BASE_URL +
                            model.main_image.data.attributes.url
                        "
                        alt=""
                        class="watch-model-step__item_image"
                    />
                    <div class="watch-model-step__item_info">
                        <div class="watch-model-step__item_title">
                            <p class="watch-model-step__item_title_part">
                                {{ model.watch_model_manufacturer }}
                            </p>
                            <p class="watch-model-step__item_title_part">
                                {{ model.watch_model_name }}
                            </p>
                        </div>
                        <div class="watch-model-step__item_sizes">
                            <button
                                v-for="(item, id) in model.watch_sizes"
                                :key="id"
                                type="button"
                                :class="[
                                    'watch-model-step__item_sizes_item',
                                    { choosen: item.choosen }
                                ]"
                                @click.stop="
                                    configuratorStore.chooseWatchModel(idx, id)
                                "
                            >
                                {{ item.watch_size }}
                            </button>
                        </div>
                    </div>
                    <div
                        v-if="watchFrameColors && model.choosen"
                        class="watch-model-step__item_colors"
                    >
                        <div
                            v-for="(color, id) in watchFrameColors"
                            :key="id"
                            :class="[
                                'watch-model-step__item_color',
                                { choosen: color.choosen }
                            ]"
                            @click="
                                configuratorStore.chooseFrameColor(
                                    color.color_name
                                )
                            "
                        >
                            <div
                                class="watch-model-step__item_color_preview"
                                :style="`background: ${color.color_code};`"
                            ></div>
                        </div>
                    </div>
                    <transition name="fade">
                        <primary-btn
                            v-if="model.choosen"
                            class="watch-model-step__item_next-btn"
                            :disabled="!configuratorStore.nextStepReady"
                            :active="
                                model.choosen && configuratorStore.nextStepReady
                            "
                            @click="
                                $router.push({
                                    query: {
                                        step: configuratorStore.nextStepQuery
                                    }
                                })
                            "
                        >
                            Далее
                            {{
                                configuratorStore.currentStepNum +
                                1 +
                                '/' +
                                configuratorStore.stepsAmount
                            }}
                        </primary-btn>
                    </transition>
                </div>
            </div>
            <configurator-frame-colors />
        </div>
    </div>
</template>

<style lang="scss">
.watch-model-step {
    width: 100%;
    margin-top: 20px;
}
.watch-model-step__inner {
    width: 100%;
    display: flex;
    align-items: stretch;
    justify-content: space-between;
}
.watch-model-step__item {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    align-content: flex-start;
    flex-basis: calc(25% - 30px);
    padding: 52px;
    border-radius: 56px;
    background: #f5f5f5;
    border: 1px solid transparent;
    cursor: pointer;
    transition: 0.2s ease;
    &:hover {
        border-color: #b3b3b3;
    }
    &.choosen {
        border-color: $secondary-color;
        background: #fff;
    }
    &_image {
        pointer-events: none;
        width: 100%;
        max-width: 140px;
        margin-bottom: 30px;
        object-fit: cover;
    }
    &_info {
        margin-top: auto;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    &_title {
        text-align: center;
        font-size: 16px;
        font-weight: 300;
        line-height: 24px;
    }
    &_title_part {
        display: block;
    }
    &_sizes {
        width: 100%;
        max-width: 180px;
        display: flex;
        justify-content: center;
        margin-top: 14px;
        &_item {
            display: flex;
            align-items: center;
            justify-content: center;
            flex: 1 1 auto;
            max-width: 85px;
            padding: 12px 20px;
            margin-right: 10px;
            border-radius: 50px;
            background: #e9e9e9;
            border: 1px solid transparent;
            cursor: pointer;
            transition: 0.2s ease;
            &:last-child {
                margin-right: 0;
            }
            &:hover {
                border-color: #b3b3b3;
            }
            &.choosen {
                border-color: $secondary-color;
                background: #fff;
            }
        }
    }
    &_colors {
        width: 100%;
        display: none;
    }
    &_color {
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 46px;
        min-height: 46px;
        border-radius: 50%;
        background: #f5f5f5;
        border: 1px solid transparent;
        margin-right: 10px;
        padding: 12px;
        transition: 0.2s ease;
        &:last-child {
            margin-right: 0;
        }
        &.choosen {
            border-color: $secondary-color;
        }
        &_preview {
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background: red;
        }
    }
    &_next-btn {
        position: absolute;
        bottom: -16px;
        left: 50%;
        transform: translate(-50%, 100%);
        width: 60%;
        max-width: 160px;
        display: none;
    }
}

@media (max-width: 1400px) {
    .watch-model-step__item {
        padding: 30px;
    }
}
@media (max-width: 1300px) {
    .watch-model-step__item {
        padding: 30px;
        flex-basis: calc(25% - 20px);
        &_image {
            max-width: 120px;
        }
        border-radius: 42px;
    }
    .watch-model-step__item_sizes {
        &_item {
            font-size: 14px;
            line-height: 18px;
        }
    }
}
@media (max-width: 1100px) {
    .watch-model-step {
        margin-top: 0;
    }
    .watch-model-step__inner {
        flex-wrap: wrap;
        max-width: 800px;
        margin: 0 auto;
    }
    .watch-model-step__item {
        flex-direction: row;
        flex-wrap: wrap;
        flex-basis: calc(50% - 20px);
        &:nth-child(n + 3) {
            margin-top: 30px;
        }
        &_image {
            flex-basis: 30%;
            min-height: auto;
        }
        &_info {
            margin: 0 0 0 12px;
            flex-basis: 55%;
        }
        &_colors {
            display: flex;
            flex-wrap: wrap;
            margin-top: 10px;
            gap: 10px;
        }
        &_color {
            margin: 0;
        }
        &_sizes_item {
            padding: 10px 16px;
            max-width: 80px;
        }
    }
}
@media (max-width: 850px) {
    .watch-model-step__item {
        flex-basis: calc(50% - 8px);
        padding: 20px 27px 20px 27px;
        &:nth-child(n + 3) {
            margin-top: 16px;
        }
        &_image {
            max-width: 110px;
            margin-bottom: 0;
        }
    }
}
@media (max-width: 750px) {
    .watch-model-step__item {
        justify-content: center;
    }
    .watch-model-step__item_info {
        flex-basis: 100%;
    }
}
@media (max-width: 650px) {
    .watch-model-step__inner {
        max-width: 500px;
    }
    .watch-model-step__item_info {
        flex-basis: 55%;
        max-width: 220px;
    }
    .watch-model-step__item {
        flex-basis: 100%;
        justify-content: space-between;
        &:nth-child(n + 2) {
            margin-top: 16px;
        }
        &_info {
            width: fit-content;
        }
        &_image {
            width: 35%;
            min-height: 45vw;
        }
        &.choosen {
            margin-bottom: 83px;
        }
        &_next-btn {
            display: block;
        }
    }
}
@media (max-width: 370px) {
    .watch-model-step__item {
        &_title {
            font-size: 14px;
            line-height: 20px;
        }
        &_sizes_item {
            font-size: 12px;
            line-height: 16px;
            padding: 8px 12px;
        }
    }
}
</style>
