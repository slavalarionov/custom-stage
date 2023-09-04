<script setup lang="ts">
import type watchStraps from '@/types/watchStraps'
const configuratorStore = useConfiguratorStore()
const props = defineProps<{
    watchStraps: watchStraps | null
}>()
</script>

<template>
    <transition name="fade-right">
        <div class="configurator__strap-step" v-if="props.watchStraps?.data">
        <div class="configurator__strap-step_wrapper">
            <div
            :class="['configurator__strap-step_item', {'choosen': item.choosen}]"
            v-for="(item, idx) in props.watchStraps.data"
            @click="configuratorStore.chooseStrapModel(item.attributes.watch_strap.strap_name)"
            >
                <div class="configurator__strap-step_item_image-inner">
                    <img :src="$config.public.API_BASE_URL + item.attributes.watch_strap.main_image?.data.attributes.url" alt="" class="configurator__strap-step_item_image">
                </div>
                <h4 class="configurator__strap-step_item_title"> {{ item.attributes.watch_strap.strap_title }} </h4>
                <p class="configurator__strap-step_item_description">
                    {{ item.attributes.watch_strap.strap_description }}
                </p>
                <p class="configurator__strap-step_item_price"> {{ item.attributes.watch_strap.price }}₽ </p>
                <transition name="fade">
                    <primary-btn class="configurator__strap-step_item_next-btn" :active="item.choosen" v-if="item.choosen" @click="$router.push({query:{step: configuratorStore.nextStepQuery}})">
                        Далее {{ configuratorStore.currentStepNum+1 + '/' + configuratorStore.stepsAmount }}
                    </primary-btn>
                </transition>
            </div>
        </div>
    </div>
    </transition>
</template>

<style lang="scss">
.configurator__strap-step {
    width: 100%;
    margin-top: 60px;
    &_wrapper {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        grid-gap: 40px;
    }
    &_item {
        cursor: pointer;
        overflow: hidden;
        &.choosen {
            .configurator__strap-step_item_image-inner {
                border-color: #01416D;
                background: #fff;
            }
        }
        &_image-inner {
            position: relative;
            width: 100%;
            height: 100%;
            max-height: 260px;
            border-radius: 56px;
            background: #EFEFEF;
            min-height: 260px;
            border: 1px solid transparent;
            transition: 0.2s ease;
            overflow: hidden;
        }
        &_image {
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            right: 0;
            width: 100%;
            height: 100%;
            background-position: center center;
            object-fit: contain;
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
            margin-bottom: 12px;
        }
        &_price {
            font-size: 14px;
            font-weight: 300;
            line-height: 18px;
            margin-top: auto;
        }
        &_next-btn {
            width: 100%;
            max-width: 100%;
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
@media (max-width: 1450px) {
    .configurator__strap-step {
        &_wrapper {
            grid-gap: 25px;
        }
    }
}
</style>