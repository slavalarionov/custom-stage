<script setup lang="ts">
import { singleWatchModelType } from 'types/watchModels';
import { singleWatchStrap } from 'types/watchStraps';
const props = defineProps<{
    selectedWatchModel: singleWatchModelType
    selectedStrapModel: singleWatchStrap
}>()
const configuratorStore = useConfiguratorStore()
const selectedStrapModel = computed(() => {
    return props.selectedStrapModel.attributes.watch_strap
})
const strapParams = computed(() => {
    if (selectedStrapModel.value) {
        return selectedStrapModel.value.strap_params
    }
    return null
})
const chooseLeatherColor = (name: string) => {
    configuratorStore.chooseStrapLeatherColor(name)
}
const chooseStitchingColor = (name: string) => {
    configuratorStore.chooseStitchingColor(name)
}
const chooseEdgeColor = (name: string) => {
    configuratorStore.chooseEdgeColor(name)
}
const chooseBuckleColor = (name: string) => {
    configuratorStore.chooseBuckleColor(name)
}
const chooseAdapterColor = (name: string) => {
    configuratorStore.chooseAdapterColor(name)
}
</script>

<template>
    <transition name="fade-right">
        <div class="configurator__design-step">
            <div class="configurator__design-step_column configurator__design-step_preview">
                <div class="configurator__design-step_preview_img-inner configurator__design-step_preview_view-1">
                    <img
                        class="configurator__design-step_preview_img"
                        :src="$config.public.API_BASE_URL + selectedStrapModel.view_1.main_image.data.attributes.url"
                        alt=""
                        v-if="selectedStrapModel.view_1?.main_image">
                    <div class="configurator__design-step_preview_constructor_image-inner"
                        v-for="item in selectedStrapModel.leather_colors">
                        <img
                            :src="$config.public.API_BASE_URL + item?.view_1?.data?.attributes.url"
                            alt=""
                            class="configurator__design-step_preview_constructor_image"
                            v-if="item.view_1?.data?.attributes?.url">
                    </div>
                </div>
                <div class="configurator__design-step_preview_img-inner configurator__design-step_preview_view-2">
                    <img
                        class="configurator__design-step_preview_img"
                        :src="$config.public.API_BASE_URL + selectedStrapModel.view_2?.main_image?.data?.attributes.url"
                        alt=""
                        v-if="selectedStrapModel.view_2?.main_image">
                </div>
                <div class="configurator__design-step_preview_img-inner configurator__design-step_preview_view-3">
                    <img
                        class="configurator__design-step_preview_img"
                        :src="$config.public.API_BASE_URL + selectedStrapModel.view_3?.main_image?.data?.attributes.url"
                        alt=""
                        v-if="selectedStrapModel.view_3?.main_image">
                </div>
            </div>
            <div class="configurator__design-step_column configurator__design-step_right-column">
                <h3 class="configurator__design-step_strap-title">
                    Ваш ремешок {{ selectedStrapModel.strap_title }}
                </h3>
                <p class="configurator__design-step_price">
                    {{ selectedStrapModel.price }} ₽
                </p>
                <div class="configurator__design-step_description">
                    <p class="configurator__design-step_description_text" v-html="selectedStrapModel.strap_full_description">

                    </p>
                </div>
                <div class="configurator__design-step_params-inner" v-if="strapParams">
                    <div class="configurator__design-step_param" v-for="(item, idx) in strapParams" :key="idx">
                        <div class="configurator__design-step_param_head">
                            <h4 class="configurator__design-step_param_title">
                                <span class="configurator__design-step_param_title_num">{{ `${idx + 1}/${strapParams.length}` }}</span>
                                {{ item.param_title }}
                            </h4>
                            <span class="configurator__design-step_param_price" v-if="item.param_price !== 0">+ {{ item.param_price }}₽</span>
                        </div>
                        <div class="configurator__design-step_param_content" v-if="item.param_name === 'leather_color' && selectedStrapModel.leather_colors">
                            <div :class="['configurator__design-step_param_option', { 'choosen': option.choosen }]"
                                v-for="option in selectedStrapModel.leather_colors"
                                @click="chooseLeatherColor(option.color_name)">
                                <div class="configurator__design-step_param_option_color-preview"
                                    :style="`background-color: ${option.color_code}`"></div>
                                {{ option.color_title }}
                            </div>
                        </div>
                        <div class="configurator__design-step_param_content" v-else-if="item.param_name === 'stitching_color' && selectedStrapModel.stitching_colors">
                            <div :class="['configurator__design-step_param_option', { 'choosen': option.choosen }]"
                                v-for="option in selectedStrapModel.stitching_colors"
                                @click="chooseStitchingColor(option.color_name)">
                                <div class="configurator__design-step_param_option_color-preview" :style="`background-color: ${option.color_code}`"></div>
                                {{ option.color_title }}
                            </div>
                        </div>
                        <div class="configurator__design-step_param_content" v-else-if="item.param_name === 'edge_color' && selectedStrapModel.edge_colors">
                            <div :class="['configurator__design-step_param_option', { 'choosen': option.choosen }]"
                                v-for="option in selectedStrapModel.edge_colors"
                                @click="chooseEdgeColor(option.color_name)">
                                <div class="configurator__design-step_param_option_color-preview" :style="`background-color: ${option.color_code}`"></div>
                                {{ option.color_title }}
                            </div>
                        </div>
                        <div class="configurator__design-step_param_content" v-else-if="item.param_name === 'buckle_color' && selectedStrapModel.buckle_colors">
                            <div :class="['configurator__design-step_param_option', { 'choosen': option.choosen }]"
                                v-for="option in selectedStrapModel.buckle_colors"
                                @click="chooseBuckleColor(option.color_name)">
                                <div class="configurator__design-step_param_option_color-preview" :style="`background-color: ${option.color_code}`"></div>
                                {{ option.color_title }}
                            </div>
                        </div>
                        <div class="configurator__design-step_param_content" v-else-if="item.param_name === 'adapter_color' && selectedStrapModel.adapter_colors">
                            <div
                                :class="['configurator__design-step_param_option', 'configurator__design-step_adapter-param_option', { 'choosen': option.choosen }]"
                                v-for="option in selectedStrapModel.adapter_colors"
                                @click="chooseAdapterColor(option.color_name)">
                                <div class="configurator__design-step_param_option_preview-img-inner">
                                    <img :src="$config.public.API_BASE_URL + option.preview.data?.attributes?.url" alt="" class="configurator__design-step_param_option_preview-img">
                                </div>
                                {{ option.color_title }}
                            </div>
                        </div>
                    </div>
                </div>
                <primary-btn class="configurator__design-step_next-step-btn"
                    :disabled="!configuratorStore.nextStepReady"
                    :active="configuratorStore.isStrapParamsSelected"
                    @click="$router.push({ query: { step: configuratorStore.nextStepQuery },  })"
                    >
                    Далее {{ `${configuratorStore.currentStepNum + 1}/${configuratorStore.stepsAmount}` }}
                </primary-btn>
            </div>
        </div>
    </transition>
</template>

<style lang="scss">
.configurator__design-step {
    width: 100%;
    display: flex;
    margin-top: 90px;
}
.configurator__design-step_column {
    flex: 1 1 50%;
    width: 100%;
}
.configurator__design-step_preview {
    max-width: 800px;
    flex-basis: 60%;
    margin-right: 40px;
    color: #333;
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    grid-template-rows: 375px 375px;
    grid-gap: 16px;
}
.configurator__design-step_preview_img-inner {
    position: relative;
    background: #EFEFEF;
    display: flex;
    align-items: center;
    justify-content: center;
}
.configurator__design-step_preview_img {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
}
.configurator__design-step_preview_constructor_images-inner {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    display: none;
}
.configurator__design-step_preview_constructor_image {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
}
.configurator__design-step_preview_view-1 {
    grid-row: 1/3;
    grid-column: 1;
}
.configurator__design-step_preview_view-2 {
    grid-column: 2;
    grid-row: 1;
}
.configurator__design-step_preview_view-3 {
    grid-column: 2;
    grid-row: 2;
}
.configurator__design-step_right-column {
    flex-basis: 40%;
}
.configurator__design-step_strap-title {
    font-size: 36px;
    font-weight: 300;
    line-height: 1.4em;
}
.configurator__design-step_price {
    font-size: 24px;
    font-weight: 300;
    line-height: 1.25em;
    margin-top: 12px;
}
.configurator__design-step_description {
    width: 100%;
    max-width: 540px;
    margin-top: 36px;
}
.configurator__design-step_description_text {
    font-size: 16px;
    font-weight: 300;
    line-height: 1.5em;
}
.configurator__design-step_params-inner {
    width: 100%;
    margin-top: 75px;
}
.configurator__design-step_param {
    margin-top: 70px;
    &:first-child {
        margin-top: 0;
    }
}
.configurator__design-step_param_head {
    display: flex;
    align-items: center;
}
.configurator__design-step_param_title {
    letter-spacing: 0.32px;
    &_num {
        margin-right: 5px;
    }
}
.configurator__design-step_param_price {
    margin-left: 12px;
    font-weight: 300;
    color: #9C9C9C;
}
.configurator__design-step_param_content {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 36px;
}
.configurator__design-step_param_option {
    flex: 1 1 auto;
    display: block;
    padding: 16px 26px 16px 16px;
    border-radius: 50px;
    max-width: fit-content;
    background: #F5F5F5;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 300;
    line-height: normal;
    border: 1px solid transparent;
    cursor: pointer;
    transition: $base-transition;
    &.choosen {
        border-color: #01416D;
    }
    &.configurator__design-step_adapter-param_option {
        max-width: 100px;
        padding: 0;
        flex-direction: column;
        align-items: center;
        background: transparent;
        border-radius: 0;
        border: none;
        & .configurator__design-step_param_option_preview-img-inner {
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 28px;
            background: #F4F4F4;
            width: 100%;
            max-width: 100px;
            margin-bottom: 13px;
            padding: 21px;
            border: 1px solid transparent;
            transition: $base-transition;
        }
        &.choosen .configurator__design-step_param_option_preview-img-inner {
            border-color: #01416D;
        }
    }
    &_color-preview {
        min-width: 30px;
        min-height: 30px;
        border-radius: 50%;
        margin-right: 16px;
    }
}
.configurator__design-step_next-step-btn {
    width: 100%;
    margin-top: 78px;
}
</style>