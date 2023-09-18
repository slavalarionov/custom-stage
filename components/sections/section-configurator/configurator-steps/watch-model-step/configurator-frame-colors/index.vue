<script setup lang="ts">
import frameColorsType from '@/types/frameColors'
const configuratorStore = useConfiguratorStore()
const watchFrameColors: ComputedRef<frameColorsType | null> = computed(() => {
    return configuratorStore.selectedWatchModelFrameColors
})
</script>

<template>
    <transition name="fade-left">
        <div class="configurator__frame-colors" v-if="watchFrameColors === null || watchFrameColors?.length">
            <div class="configurator__frame-colors_inner">
                <div class="configurator__frame-colors_item configurator__frame-colors_empty-item" v-if="!watchFrameColors">
                    <div class="configurator__frame-colors_item_preview"></div>
                    <p class="configurator__frame-colors_item_name"> Цвет часов </p>
                </div>
                <transition name="fade-left">
                    <div class="configurator__frame-colors_items-row" v-if="watchFrameColors">
                        <button type="button" :class="['configurator__frame-colors_item', { 'choosen': color.choosen }]"
                            v-for="(color, idx) in watchFrameColors"
                            :key="idx"
                            @click="configuratorStore.chooseFrameColor(color.color_name)">
                            <div class="configurator__frame-colors_item_preview" :style="{ 'background': color.color_code }"> </div>
                            <p class="configurator__frame-colors_item_name"> {{ color.color_name }} </p>
                        </button>
                    </div>
                </transition>
            </div>
        </div>
    </transition>
</template>

<style lang="scss">
.configurator__frame-colors {
    width: fit-content;
    display: flex;
    justify-content: space-between;
    margin-top: 44px;
    &_inner {
        display: flex;
        justify-content: center;
    }
    &_items-row {
        display: flex;
        justify-content: space-between;
    }
    &_item {
        display: flex;
        align-items: center;
        border-radius: 56px;
        background: #F5F5F5;
        padding: 16px 26px 16px 16px;
        border: 1px solid transparent;
        margin-right: 16px;
        cursor: pointer;
        transition: $base-transition;
        &:last-child {
            margin-right: 0;
        }
        &.choosen {
            background: #fff;
            border-color: #01416D;
        }
    }
    &_empty-item {
        & .configurator__frame-colors_item_preview {
            background: #E9E9E9;
        }
        & .configurator__frame-colors_item_name {
            color: #A9A9A9;
        }
    }
    &_item_preview {
        min-width: 32px;
        max-width: 32px;
        min-height: 32px;
        border-radius: 50%;
        margin-right: 16px;
    }
    &_item_name {
        font-size: 16px;
        line-height: 20px;
    }
}
@media (max-width: 1100px) {
    .configurator__frame-colors {
        display: none;
    }
}
</style>