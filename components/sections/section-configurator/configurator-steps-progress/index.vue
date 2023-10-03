<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import configuratorSteps from '@/types/configuratorSteps'
import 'swiper/css'
const props = defineProps<{
    steps: configuratorSteps
}>()
const configuratorStore = useConfiguratorStore()
const currentStepsNum = computed(() => {
    return configuratorStore.currentStepNum
})
const stepsAmount = computed(() => {
    return configuratorStore.stepsAmount
})
</script>

<template>
    <div class="configurator__steps-progress">
        <swiper
            class="configurator__steps-progress_list"
            :slides-per-view="'auto'"
            :space-between="0"
            :breakpoints="{
                1400: {
                    spaceBetween: 40,
                    slidesPerView: 4
                },
                1360: {
                    spaceBetween: 30,
                    slidesPerView: 4
                },
                1200: {
                    spaceBetween: 30,
                    slidesPerView: 'auto'
                },
                700: {
                    spaceBetween: 30,
                    slidesPerView: 'auto'
                }
            }"
        >
            <swiper-slide
                v-for="(item, idx) in props.steps"
                :key="idx"
                :class="[
                    'configurator__steps-progress_item',
                    {
                        current: currentStepsNum === item.id,
                        completed: item.id <= currentStepsNum
                    }
                ]"
            >
                <span
                    v-if="item.id === currentStepsNum"
                    class="configurator__steps-progress_item_num"
                >
                    {{ `${item.id}/${stepsAmount}` }}</span
                >
                {{ item.title }}
            </swiper-slide>
        </swiper>
    </div>
</template>

<style lang="scss">
.configurator__steps-progress {
    width: 100%;
    margin-top: 56px;
}
.configurator__steps-progress_list {
    position: relative;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.configurator__steps-progress_item {
    position: relative;
    display: block;
    max-width: 320px;
    width: 30%;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    padding-bottom: 20px;
    white-space: nowrap;
    text-align: center;
    &::before {
        position: absolute;
        content: '';
        bottom: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: #e9e9e9;
    }
    &::after {
        position: absolute;
        content: '';
        bottom: 0;
        left: 0;
        width: 0;
        height: 2px;
        background: #01416d;
        transition: 0.4s ease;
    }
    &.completed::after {
        width: 100%;
    }
    &.current {
        font-weight: 600;
    }
    &_num {
        display: inline-block;
        margin-right: 9px;
    }
}
.configurator__steps-progress_progress-bar {
    position: relative;
    width: 100%;
    height: 2px;
    background: #e9e9e9;
    margin-top: 20px;
}
.configurator__steps-progress_progress-bar_line {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    height: 100%;
    background: #01416d;
    transition: 0.2s ease-in-out;
}
@media (max-width: 1360px) {
    .configurator__steps-progress_item {
        width: 31%;
        max-width: 300px;
        padding: 0 10px 20px;
        &:first-child {
            padding-left: 0;
        }
    }
}
@media (max-width: 1200px) {
    .configurator__steps-progress_item {
        width: 31%;
    }
}
@media (max-width: 1015px) {
    .configurator__steps-progress_item {
        width: 45%;
        max-width: 290px;
    }
}
@media (max-width: 700px) {
    .configurator__steps-progress_item {
        width: fit-content;
        max-width: 300px;
        padding: 0 25px 16px;
        font-size: 14px;
    }
}
</style>
