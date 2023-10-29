<script setup lang="ts">
import { computed } from 'vue'
import previewItemParam from './preview-item-param/index.vue'
import { watchStrapDataType } from '@/types/watchStraps'
import frameColorsType from '@/types/frameColors'
const props = defineProps<{
    view: number
    mainImage: string
    selectedStrap: watchStrapDataType | null
    frameColors?: frameColorsType | null
}>()
const leatherColors = computed(() => {
    return props.selectedStrap?.leather_colors
})
const stitchingColors = computed(() => {
    return props.selectedStrap?.stitching_colors
})
const edgeColors = computed(() => {
    return props.selectedStrap?.edge_colors
})
const buckleColors = computed(() => {
    return props.selectedStrap?.buckle_colors
})
const adapterColors = computed(() => {
    return props.selectedStrap?.adapter_colors
})
const frameColors = computed(() => {
    return props.frameColors || null
})
</script>

<template>
    <div v-if="props.selectedStrap" :class="s.previewItem">
        <div :class="s.previewItemInner">
            <img
                v-if="props.mainImage"
                rel="preload"
                :class="s.previewMainImage"
                :src="$config.public.API_BASE_URL + props.mainImage || ''"
                alt=""
            />
            <preview-item-param
                v-if="frameColors"
                :view="props.view"
                :frame-colors="frameColors"
                :selected-strap-model="props.selectedStrap"
            />
            <preview-item-param
                v-if="leatherColors"
                :view="props.view"
                :param-list="leatherColors"
            />
            <preview-item-param
                v-if="stitchingColors"
                :view="props.view"
                :param-list="stitchingColors"
            />
            <preview-item-param
                v-if="edgeColors"
                :view="props.view"
                :param-list="edgeColors"
            />
            <preview-item-param
                v-if="buckleColors"
                :view="props.view"
                :param-list="buckleColors"
            />
            <preview-item-param
                v-if="adapterColors"
                :view="props.view"
                :param-list="adapterColors"
            />
        </div>
    </div>
</template>

<style lang="scss" module="s">
.previewItem {
    position: relative;
    background: #efefef;
    display: flex;
    align-items: center;
    justify-content: center;
}
.previewItemInner {
    position: relative;
    width: 100%;
    height: 100%;
}
.previewMainImage {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 85%;
    height: 85%;
    margin: auto;
    object-fit: contain;
}
</style>
