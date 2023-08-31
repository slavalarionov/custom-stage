<script setup lang="ts">
import type watchStraps from '@/types/watchStraps'
const configuratorStore = useConfiguratorStore()
const props = defineProps<{
    watchStraps: watchStraps | null
}>()
</script>

<template>
    <div class="configurator__straps" v-if="props.watchStraps">
        <div class="configurator__straps_wrapper">
            <div
            :class="['configurator__straps_item', {'choosen': item.choosen}]"
            v-for="(item, idx) in props.watchStraps"
            @click="configuratorStore.chooseStrapModel(item.strap_name)"
            >
                <div class="configurator__straps_item_image-inner">
                    <img :src="$config.public.API_BASE_URL + item.main_image.data?.attributes.url" alt="" class="configurator__straps_item_image">
                </div>
                <h4 class="configurator__straps_item_title"> {{ item.strap_title }} </h4>
                <p class="configurator__straps_item_description">
                    {{ item.strap_description }}
                </p>
                <p class="configurator__straps_item_price"> {{ item.price }}₽ </p>
                <transition name="fade">
                    <primary-btn class="configurator__straps_item_next-btn" v-if="item.choosen">
                        Далее {{ configuratorStore.currentStepNum+1 + '/' + configuratorStore.stepsAmount }}
                    </primary-btn>
                </transition>
            </div>
        </div>
    </div>
</template>

<style lang="scss">
.configurator__straps {
    width: 100%;
    margin-top: 60px;
    &.fade-up-enter-active,
    &.fade-up-leave-active {
        position: absolute;
        transition: opacity, transform, .5s ease;
    }
    &.fade-up-enter-from,
    &.fade-up-leave-to {
        opacity: 0;
    }
    &.fade-up-enter-from {
        transform: translateX(20%);
    }
    &.fade-up-leave-to {
        transform: translateX(20%);
    }
    &_wrapper {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        flex-wrap: wrap;
    }
    &_item {
        flex-basis: calc(16.7% - 40px);
        cursor: pointer;
        &.choosen {
            .configurator__straps_item_image-inner {
                border-color: #01416D;
                background: #fff;
            }
        }
        &_image-inner {
            width: 100%;
            border-radius: 56px;
            background: #EFEFEF;
            min-height: 260px;
            border: 1px solid transparent;
            transition: 0.2s ease;
        }
        &_image {
            width: 100%;
        }
        &_title {
            font-size: 24px;
            font-weight: 500;
            line-height: normal;
            margin-top: 26px;
        }
        &_description {
            color: #585858;
            font-size: 14px;
            line-height: 18px;
            font-weight: 300;
            margin-top: 10px;
        }
        &_price {
            font-size: 14px;
            font-weight: 300;
            line-height: 18px;
            margin-top: 12px;
        }
        &_next-btn {
            margin-top: 30px;
            &.fade-enter-active,
            &.fade-leave-active {
                transition: opacity 0.2s ease;
            }
            &.fade-enter-from,
            &.fade-leave-to {
                opacity: 0;
            }
        }
    }
}
</style>