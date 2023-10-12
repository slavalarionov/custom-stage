<script setup lang="ts">
import { computed, type ComputedRef } from 'vue'
import designParamItem from './design-param-item/index.vue'
import { strapParamsType, watchStrapDataType } from '@/types/watchStraps'
const props = defineProps<{
    params: strapParamsType | null
    selectedStrapModel: watchStrapDataType
}>()
const strapParams: ComputedRef<strapParamsType | null> = computed(() => {
    return props.params
})
const selectedStrapModel: ComputedRef<watchStrapDataType> = computed(() => {
    return props.selectedStrapModel
})
</script>

<template>
    <div v-if="strapParams" :class="s.params">
        <design-param-item
            v-for="(item, idx) in strapParams"
            :id="idx"
            :key="idx"
            :param-name="item.param_name"
            :param-title="item.param_title"
            :param-price="item.param_price"
            :selected-strap-model="selectedStrapModel"
            :class="s.paramItem"
        />
        <div v-for="(item, idx) in strapParams" :key="idx" :class="s.param">
            <!-- <div :class="s.param_head">
                <h4 :class="s.paramTitle">
                    <span :class="s.paramTitleNum">{{
                        `${idx + 1}/${strapParams.length}`
                    }}</span>
                    <span :class="s.stepParamTitle">{{
                        item.param_title
                    }}</span>
                </h4>
                <span v-if="item.param_price !== 0" :class="s.stepParamPrice"
                    >+ {{ item.param_price }}₽</span
                >
            </div> -->
            <!-- <div
                v-if="
                    item.param_name === 'leather_color' &&
                    selectedStrapModel.leather_colors
                "
                :class="s.stepParam_content"
            >
                <div
                    v-for="(option, idx) in selectedStrapModel.leather_colors"
                    :key="idx"
                    :class="[
                        s.stepParamOption,
                        { [s.choosen]: option.choosen }
                    ]"
                    @click="chooseLeatherColor(option.color_title)"
                >
                    <div
                        :class="s.stepParamOptionColorPreview"
                        :style="`background-color: ${option.color_code}`"
                    ></div>
                    <span :class="s.stepParamOption_title">{{
                        option.color_title
                    }}</span>
                </div>
            </div> -->
            <!-- <div
                v-else-if="
                    item.param_name === 'stitching_color' &&
                    selectedStrapModel.stitching_colors
                "
                :class="s.stepParam_content"
            >
                <div
                    v-for="(option, idx) in selectedStrapModel.stitching_colors"
                    :key="idx"
                    :class="[
                        s.stepParamOption,
                        { [s.choosen]: option.choosen }
                    ]"
                    @click="chooseStitchingColor(option.color_title)"
                >
                    <div
                        :class="s.stepParamOptionColorPreview"
                        :style="`background-color: ${option.color_code}`"
                    ></div>
                    <span :class="s.stepParamOption_title">{{
                        option.color_title
                    }}</span>
                </div>
            </div> -->
            <!-- <div
                v-else-if="
                    item.param_name === 'edge_color' &&
                    selectedStrapModel.edge_colors
                "
                :class="s.stepParam_content"
            >
                <div
                    v-for="(option, idx) in selectedStrapModel.edge_colors"
                    :key="idx"
                    :class="[
                        s.stepParamOption,
                        { [s.choosen]: option.choosen }
                    ]"
                    @click="chooseEdgeColor(option.color_title)"
                >
                    <div
                        :class="s.stepParamOptionColorPreview"
                        :style="`background-color: ${option.color_code}`"
                    ></div>
                    <span :class="s.stepParamOption_title">{{
                        option.color_title
                    }}</span>
                </div>
            </div> -->
            <!-- <div
                v-else-if="
                    item.param_name === 'buckle_color' &&
                    selectedStrapModel.buckle_colors
                "
                :class="s.stepParam_content"
            >
                <div
                    v-for="(option, idx) in selectedStrapModel.buckle_colors"
                    :key="idx"
                    :class="[
                        s.stepParamOption,
                        { [s.choosen]: option.choosen }
                    ]"
                    @click="chooseBuckleColor(option.color_title)"
                >
                    <div
                        :class="s.stepParamOptionColorPreview"
                        :style="`background-color: ${option.color_code}`"
                    ></div>
                    <span :class="s.stepParamOption_title">{{
                        option.color_title
                    }}</span>
                </div>
            </div> -->
            <!-- <swiper
                v-else-if="
                    item.param_name === 'adapter_color' &&
                    selectedStrapModel.adapter_colors
                "
                :class="[s.stepParam_content, s.stepAdapterParamCotent]"
                :slides-per-view="'auto'"
                :space-between="16"
                :breakpoints="{
                    1300: {
                        slidesPerView: 5
                    },
                    1200: {
                        slidesPerView: 4
                    }
                }"
            >
                <swiper-slide
                    v-for="(option, idx) in selectedStrapModel.adapter_colors"
                    :key="idx"
                    :class="[
                        s.stepParamOption,
                        s.stepAdapterParamOption,
                        { [s.choosen]: option.choosen }
                    ]"
                    @click="chooseAdapterColor(option.color_title)"
                >
                    <div :class="s.stepParamOptionPreviewImgInner">
                        <img
                            :src="
                                $config.public.API_BASE_URL +
                                option.preview.data?.attributes?.url
                            "
                            alt=""
                            :class="s.stepParamOptionPreviewImg"
                        />
                    </div>
                    <span :class="s.stepParamOptionTitle">{{
                        option.color_title
                    }}</span>
                </swiper-slide>
            </swiper> -->
        </div>
    </div>
</template>

<style lang="scss" module="s">
.params {
    width: 100%;
    margin-top: 75px;
}
</style>
