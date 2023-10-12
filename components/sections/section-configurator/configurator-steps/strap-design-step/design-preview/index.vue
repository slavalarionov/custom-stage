<script setup lang="ts">
import previewItem from './preview-item/index.vue'
import { watchStrapDataType } from '@/types/watchStraps'
import frameColorsType from '@/types/frameColors'
const props = defineProps<{
    selectedStrap: watchStrapDataType
    frameColors: frameColorsType | null
    viewFixed: boolean
}>()
</script>

<template>
    <div :class="[s.preview, { [s.viewFixed]: props.viewFixed }]">
        <div :class="s.previewInner">
            <preview-item
                :class="[s.previewItem, s.previewItem1]"
                :view="1"
                :selected-strap="props.selectedStrap"
                :frame-colors="props.frameColors"
                :main-image="
                    props.selectedStrap.view_1.main_image.data.attributes.url
                "
            />
            <preview-item
                :class="[s.previewItem, s.previewItem2]"
                :view="2"
                :selected-strap="props.selectedStrap"
                :main-image="
                    props.selectedStrap.view_2.main_image.data.attributes.url
                "
            />
            <preview-item
                :class="[s.previewItem, s.previewItem3]"
                :view="3"
                :selected-strap="props.selectedStrap"
                :frame-colors="props.frameColors"
                :main-image="
                    props.selectedStrap.view_3.main_image.data.attributes.url
                "
            />
            <!--             <div class="previewItem configurator__design-step_preview_view-1">
                <img
                    v-if="selectedStrapModel.view_1?.main_image"
                    rel="prefetch"
                    class="previewImage"
                    :src="
                        $config.public.API_BASE_URL +
                        selectedStrapModel.view_1.main_image.data.attributes.url
                    "
                    alt=""
                />
                <div
                    v-for="(item, idx) in selectedWatchModelFrameColors"
                    :key="idx"
                    class="configurator__design-step_preview_constructor_image-inner"
                >
                    <div
                        v-if="item?.watch_model_color?.data?.attributes"
                        class="configurator__design-step_preview_constructor_image-box"
                    >
                        <transition name="fade">
                            <img
                                v-show="item?.choosen"
                                :src="
                                    $config.public.API_BASE_URL +
                                    item?.watch_model_color?.data?.attributes?.watch_models_straps_colors?.find(
                                        (colorItem) =>
                                            colorItem.strap_name ===
                                            selectedStrapModel.strap_name
                                    )?.view_1?.data?.attributes.url
                                "
                                :alt="selectedFrameColor?.strap_name || ''"
                                class="configurator__design-step_preview_constructor_image"
                            />
                        </transition>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(item, idx) in selectedStrapModel.leather_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_1?.data?.attributes?.url"
                            class="configurator__design-step_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_1?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(
                            item, idx
                        ) in selectedStrapModel.stitching_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_1?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_1?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(item, idx) in selectedStrapModel.edge_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_1?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_1?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(item, idx) in selectedStrapModel.buckle_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_1?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_1?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(item, idx) in selectedStrapModel.adapter_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_1?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_1?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
            </div> -->
            <!--  <div class="previewItem configurator__design-step_preview_view-2">
                <transition name="fade">
                    <img
                        v-if="selectedStrapModel.view_2?.main_image"
                        rel="prefetch"
                        class="previewImage"
                        :src="
                            $config.public.API_BASE_URL +
                            selectedStrapModel.view_2?.main_image?.data
                                ?.attributes.url
                        "
                        alt=""
                    />
                </transition>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(item, idx) in selectedStrapModel.leather_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_2?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_2?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(
                            item, idx
                        ) in selectedStrapModel.stitching_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_2?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_2?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(item, idx) in selectedStrapModel.edge_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_2?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_2?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(item, idx) in selectedStrapModel.buckle_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_2?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_2?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(item, idx) in selectedStrapModel.adapter_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_2?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_2?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
            </div> -->
            <!--             <div class="previewItem configurator__design-step_preview_view-3">
                <img
                    v-if="selectedStrapModel.view_3?.main_image"
                    rel="prefetch"
                    class="previewImage"
                    :src="
                        $config.public.API_BASE_URL +
                        selectedStrapModel.view_3?.main_image?.data?.attributes
                            .url
                    "
                    alt=""
                />
                <div
                    v-for="(item, idx) in selectedWatchModelFrameColors"
                    :key="idx"
                    class="configurator__design-step_preview_constructor_image-inner"
                >
                    <div
                        v-if="item?.watch_model_color?.data?.attributes"
                        class="configurator__design-step_preview_constructor_image-box"
                    >
                        <transition name="fade">
                            <img
                                v-show="item?.choosen"
                                :src="
                                    $config.public.API_BASE_URL +
                                    item?.watch_model_color?.data?.attributes?.watch_models_straps_colors?.find(
                                        (colorItem) =>
                                            colorItem.strap_name ===
                                            selectedStrapModel.strap_name
                                    )?.view_2?.data?.attributes?.url
                                "
                                :alt="selectedFrameColor?.strap_name || ''"
                                class="configurator__design-step_preview_constructor_image"
                            />
                        </transition>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(item, idx) in selectedStrapModel.leather_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_3?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_3?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(
                            item, idx
                        ) in selectedStrapModel.stitching_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_3?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_3?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(item, idx) in selectedStrapModel.edge_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_3?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_3?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(item, idx) in selectedStrapModel.buckle_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_3?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_3?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_preview_constructor_image-group"
                >
                    <div
                        v-for="(item, idx) in selectedStrapModel.adapter_colors"
                        :key="idx"
                        class="configurator__design-step_preview_constructor_image-inner"
                    >
                        <div
                            v-if="item.view_3?.data?.attributes?.url"
                            class="configurator__design_preview_constructor_image-box"
                        >
                            <transition name="fade">
                                <img
                                    v-show="item.choosen"
                                    rel="prefetch"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        item?.view_3?.data?.attributes.url
                                    "
                                    alt=""
                                    class="configurator__design-step_preview_constructor_image"
                                />
                            </transition>
                        </div>
                    </div>
                </div>
            </div> -->
        </div>
    </div>
</template>

<style lang="scss" module="s">
.preview {
    position: relative;
}
.previewInner {
    position: sticky;
    top: 20px;
    width: 100%;
    color: #333;
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    grid-template-rows: 375px 375px;
    grid-gap: 16px;
    background: #fff;
}
.previewItem1 {
    grid-row: 1/3;
    grid-column: 1;
}
.previewItem2 {
    grid-column: 2;
    grid-row: 2;
}
.previewItem3 {
    grid-column: 2;
    grid-row: 1;
}
@media (max-width: 850px) {
    .previewInner {
        grid-template-rows: 42vw 42vw;
    }
}
@media (max-width: 550px) {
    .preview {
        &.viewFixed {
            height: 84vw;
            & .previewInner {
                position: fixed;
                left: 0;
                right: 0;
                top: 94px;
                padding: 0 20px;
                z-index: 1000;
            }
        }
    }
    .previewInner {
        // grid-template-rows: 35vw 35vw;
        // top: 94px;
        // left: 0;
        // overflow: hidden;
    }
}
</style>
