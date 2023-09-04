<script setup lang="ts">
import configuratorSteps from '@/types/configuratorSteps'
const props = defineProps<{
    steps: configuratorSteps
}>()
const configuratorStore = useConfiguratorStore()
const currentStepsNum = computed(()=>{
    return configuratorStore.currentStepNum
})
const stepsAmount = computed(()=>{
    return configuratorStore.stepsAmount
})
</script>

<template>
    <div class="configurator__steps-progress">
        <ul class="configurator__steps-progress_list">
            <li :class="['configurator__steps-progress_item', { 'current': currentStepsNum === item.id }]" v-for="(item, idx) in props.steps" :key="idx">
                <span class="configurator__steps-progress_item_num" v-if="item.id === currentStepsNum"> {{ `${item.id}/${stepsAmount}` }}</span>
                {{ item.title }}
            </li>
            <div class="configurator__steps-progress_list_progress" :style="`width: ${configuratorStore.pageProgress}`"></div>
        </ul>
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
    &_progress {
        position: absolute;
        content: "";
        bottom: 0;
        left: 0;
        height: 2px;
        background: #01416D;
        transition: 0.5s ease;
    }
}
.configurator__steps-progress_item {
    position: relative;
    display: block;
    flex: 1 1 25%;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    padding-bottom: 20px;
    margin-right: 40px;
    &:last-of-type {
        margin-right: 0;
    }
    &::before {
        position: absolute;
        content: "";
        bottom: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: #E9E9E9;

    }
    &:nth-child(1n+2) {
        text-align: center;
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
    background: #E9E9E9;
    margin-top: 20px;
}
.configurator__steps-progress_progress-bar_line {
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    height: 100%;
    background: #01416D;
    transition: 0.2s ease-in-out;
}
</style>