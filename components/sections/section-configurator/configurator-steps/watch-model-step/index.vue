<script setup lang="ts">
import watchModelsType from 'types/watchModels'
import configuratorFrameColors from './configurator-frame-colors/index.vue'
const props = defineProps<{
    watchModels: watchModelsType | null
}>()
const configuratorStore = useConfiguratorStore()
const watchModels = computed(() => {
    return props.watchModels
})
const consiguratorStore = useConfiguratorStore()
consiguratorStore.$subscribe((mutation, state) => {
    state.steps.model.isChoosen = configuratorStore.selectedWatchModelFrameColors?.length === 0 || configuratorStore.selectedFrameColor? true : false
})
</script>

<template>
    <div class="configurator__watch-model-step" v-if="configuratorStore.currentStepNum === 1">
        <div class="configurator__watch-model-step_content" v-if="watchModels">
            <div class="configurator__watch-model-step_inner">
                <div :class="['configurator__watch-model-step_item', { 'choosen': model.choosen }]" v-for="(model, idx) in watchModels" :key="idx" @click="!model.choosen ? configuratorStore.chooseWatchModel(idx) : ''">
                    <img :src="$config.public.API_BASE_URL + model.main_image.data.attributes.url" alt="" class="configurator__watch-model-step_item_image">
                    <div class="configurator__watch-model-step_item_title">
                        <p class="configurator__watch-model-step_item_title_part"> {{ model.watch_model_manufacturer }} </p>
                        <p class="configurator__watch-model-step_item_title_part"> {{ model.watch_model_name }} </p>
                    </div>
                    <div class="configurator__watch-model-step_item_sizes">
                        <button type="button" :class="['configurator__watch-model-step_item_sizes_item', { 'choosen': item.choosen }]" v-for="(item, id) in model.watch_sizes" @click.stop="configuratorStore.chooseWatchModel(idx, id)">
                            {{ item.watch_size }}
                        </button>
                    </div>
                </div>
            </div>
            <configurator-frame-colors />
        </div>
    </div>
</template>

<style lang="scss">
.configurator__watch-model-step {
    width: 100%;
    margin-top: 44px;
}
.configurator__watch-model-step_inner {
    width: 100%;
    display: flex;
    align-items: stretch;
    justify-content: space-between;
}
.configurator__watch-model-step_item {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex-basis: calc(25% - 30px);
    padding: 52px;
    border-radius: 56px;
    background: #F5F5F5;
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
}
.configurator__watch-model-step_item_image {
    pointer-events: none;
}
.configurator__watch-model-step_item_title {
    text-align: center;
    font-size: 16px;
    font-weight: 300;
    line-height: 24px;
    margin-top: 30px;
}
.configurator__watch-model-step_item_title_part {
    display: block;
}
.configurator__watch-model-step_item_sizes {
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
        background: #E9E9E9;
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

@media (max-width: 1400px) {
    .configurator__watch-model-step_item {
        padding: 30px;
    }
}
@media (max-width: 1300px) {
    .configurator__watch-model-step_item {
        padding: 30px;
        width: calc(25% - 20px);
        &_image {
            max-width: 120px;
        }
        border-radius: 42px;
    }
    .configurator__watch-model-step_item_sizes {
        &_item {
            font-size: 14px;
            line-height: 18px;
        }
    }
}
</style>