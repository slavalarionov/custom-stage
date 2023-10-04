<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import { singleWatchModelType } from 'types/watchModels'
import { singleWatchStrap } from 'types/watchStraps'
import 'swiper/css'
const props = defineProps<{
    selectedWatchModel: singleWatchModelType
    selectedStrapModel: singleWatchStrap
}>()
const configuratorStore = useConfiguratorStore()
const selectedStrapModel = computed(() => {
    return props.selectedStrapModel.attributes.watch_strap
})
const selectedWatchModelFrameColors = computed(() => {
    return configuratorStore.selectedWatchModelFrameColors || null
})
const selectedFrameColor = computed(() => {
    return (
        configuratorStore.selectedFrameColor?.watch_model_color?.data?.attributes?.watch_models_straps_colors?.find(
            (item) => item.strap_name === selectedStrapModel.value.strap_name
        ) || null
    )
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
configuratorStore.$subscribe((_mutation, state) => {
    const strap = configuratorStore.selectedStrapModel?.attributes.watch_strap
    if (strap) {
        state.steps.strapDesign.leatherColor =
            strap.leather_colors.find((color) => color.choosen)?.color_title ||
            null
        state.steps.strapDesign.stitchingColor =
            strap.stitching_colors.find((color) => color.choosen)
                ?.color_title || null
        state.steps.strapDesign.edgeColor =
            strap.edge_colors.find((color) => color.choosen)?.color_title ||
            null
        state.steps.strapDesign.buckleColor =
            strap.buckle_colors.find((color) => color.choosen)?.color_title ||
            null
        state.steps.strapDesign.adapterColor =
            strap.adapter_colors.find((color) => color.choosen)?.color_title ||
            null
    }
})
</script>

<template>
    <transition name="fade-right">
        <div class="configurator__design-step">
            <div class="configurator__design-step_content">
                <div
                    class="configurator__design-step_column configurator__design-step_left-column"
                >
                    <div class="configurator__design-step_preview">
                        <div
                            class="configurator__design-step_preview_img-inner configurator__design-step_preview_view-1"
                        >
                            <img
                                v-if="selectedStrapModel.view_1?.main_image"
                                rel="prefetch"
                                class="configurator__design-step_preview_img"
                                :src="
                                    $config.public.API_BASE_URL +
                                    selectedStrapModel.view_1.main_image.data
                                        .attributes.url
                                "
                                alt=""
                            />
                            <div
                                v-for="(
                                    item, idx
                                ) in selectedWatchModelFrameColors"
                                :key="idx"
                                class="configurator__design-step_preview_constructor_image-inner"
                            >
                                <div
                                    v-if="
                                        item?.watch_model_color?.data
                                            ?.attributes
                                    "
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
                                            :alt="
                                                selectedFrameColor?.strap_name ||
                                                ''
                                            "
                                            class="configurator__design-step_preview_constructor_image"
                                        />
                                    </transition>
                                </div>
                            </div>
                            <div
                                class="configurator__design-step_preview_constructor_image-group"
                            >
                                <div
                                    v-for="(
                                        item, idx
                                    ) in selectedStrapModel.leather_colors"
                                    :key="idx"
                                    class="configurator__design-step_preview_constructor_image-inner"
                                >
                                    <div
                                        v-if="
                                            item.view_1?.data?.attributes?.url
                                        "
                                        class="configurator__design-step_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_1?.data
                                                        ?.attributes.url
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
                                        v-if="
                                            item.view_1?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_1?.data
                                                        ?.attributes.url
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
                                    ) in selectedStrapModel.edge_colors"
                                    :key="idx"
                                    class="configurator__design-step_preview_constructor_image-inner"
                                >
                                    <div
                                        v-if="
                                            item.view_1?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_1?.data
                                                        ?.attributes.url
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
                                    ) in selectedStrapModel.buckle_colors"
                                    :key="idx"
                                    class="configurator__design-step_preview_constructor_image-inner"
                                >
                                    <div
                                        v-if="
                                            item.view_1?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_1?.data
                                                        ?.attributes.url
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
                                    ) in selectedStrapModel.adapter_colors"
                                    :key="idx"
                                    class="configurator__design-step_preview_constructor_image-inner"
                                >
                                    <div
                                        v-if="
                                            item.view_1?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_1?.data
                                                        ?.attributes.url
                                                "
                                                alt=""
                                                class="configurator__design-step_preview_constructor_image"
                                            />
                                        </transition>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            class="configurator__design-step_preview_img-inner configurator__design-step_preview_view-2"
                        >
                            <transition name="fade">
                                <img
                                    v-if="selectedStrapModel.view_2?.main_image"
                                    rel="prefetch"
                                    class="configurator__design-step_preview_img"
                                    :src="
                                        $config.public.API_BASE_URL +
                                        selectedStrapModel.view_2?.main_image
                                            ?.data?.attributes.url
                                    "
                                    alt=""
                                />
                            </transition>
                            <div
                                class="configurator__design-step_preview_constructor_image-group"
                            >
                                <div
                                    v-for="(
                                        item, idx
                                    ) in selectedStrapModel.leather_colors"
                                    :key="idx"
                                    class="configurator__design-step_preview_constructor_image-inner"
                                >
                                    <div
                                        v-if="
                                            item.view_2?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_2?.data
                                                        ?.attributes.url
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
                                        v-if="
                                            item.view_2?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_2?.data
                                                        ?.attributes.url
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
                                    ) in selectedStrapModel.edge_colors"
                                    :key="idx"
                                    class="configurator__design-step_preview_constructor_image-inner"
                                >
                                    <div
                                        v-if="
                                            item.view_2?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_2?.data
                                                        ?.attributes.url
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
                                    ) in selectedStrapModel.buckle_colors"
                                    :key="idx"
                                    class="configurator__design-step_preview_constructor_image-inner"
                                >
                                    <div
                                        v-if="
                                            item.view_2?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_2?.data
                                                        ?.attributes.url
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
                                    ) in selectedStrapModel.adapter_colors"
                                    :key="idx"
                                    class="configurator__design-step_preview_constructor_image-inner"
                                >
                                    <div
                                        v-if="
                                            item.view_2?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_2?.data
                                                        ?.attributes.url
                                                "
                                                alt=""
                                                class="configurator__design-step_preview_constructor_image"
                                            />
                                        </transition>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            class="configurator__design-step_preview_img-inner configurator__design-step_preview_view-3"
                        >
                            <img
                                v-if="selectedStrapModel.view_3?.main_image"
                                rel="prefetch"
                                class="configurator__design-step_preview_img"
                                :src="
                                    $config.public.API_BASE_URL +
                                    selectedStrapModel.view_3?.main_image?.data
                                        ?.attributes.url
                                "
                                alt=""
                            />
                            <div
                                v-for="(
                                    item, idx
                                ) in selectedWatchModelFrameColors"
                                :key="idx"
                                class="configurator__design-step_preview_constructor_image-inner"
                            >
                                <div
                                    v-if="
                                        item?.watch_model_color?.data
                                            ?.attributes
                                    "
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
                                            :alt="
                                                selectedFrameColor?.strap_name ||
                                                ''
                                            "
                                            class="configurator__design-step_preview_constructor_image"
                                        />
                                    </transition>
                                </div>
                            </div>
                            <div
                                class="configurator__design-step_preview_constructor_image-group"
                            >
                                <div
                                    v-for="(
                                        item, idx
                                    ) in selectedStrapModel.leather_colors"
                                    :key="idx"
                                    class="configurator__design-step_preview_constructor_image-inner"
                                >
                                    <div
                                        v-if="
                                            item.view_3?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_3?.data
                                                        ?.attributes.url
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
                                        v-if="
                                            item.view_3?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_3?.data
                                                        ?.attributes.url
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
                                    ) in selectedStrapModel.edge_colors"
                                    :key="idx"
                                    class="configurator__design-step_preview_constructor_image-inner"
                                >
                                    <div
                                        v-if="
                                            item.view_3?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_3?.data
                                                        ?.attributes.url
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
                                    ) in selectedStrapModel.buckle_colors"
                                    :key="idx"
                                    class="configurator__design-step_preview_constructor_image-inner"
                                >
                                    <div
                                        v-if="
                                            item.view_3?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_3?.data
                                                        ?.attributes.url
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
                                    ) in selectedStrapModel.adapter_colors"
                                    :key="idx"
                                    class="configurator__design-step_preview_constructor_image-inner"
                                >
                                    <div
                                        v-if="
                                            item.view_3?.data?.attributes?.url
                                        "
                                        class="configurator__design_preview_constructor_image-box"
                                    >
                                        <transition name="fade">
                                            <img
                                                v-show="item.choosen"
                                                rel="prefetch"
                                                :src="
                                                    $config.public
                                                        .API_BASE_URL +
                                                    item?.view_3?.data
                                                        ?.attributes.url
                                                "
                                                alt=""
                                                class="configurator__design-step_preview_constructor_image"
                                            />
                                        </transition>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div
                    class="configurator__design-step_column configurator__design-step_right-column"
                >
                    <h3 class="configurator__design-step_strap-title">
                        Ваш ремешок {{ selectedStrapModel.strap_title }}
                    </h3>
                    <p class="configurator__design-step_price">
                        {{ selectedStrapModel.price }} ₽
                    </p>
                    <div class="configurator__design-step_description">
                        <p
                            class="configurator__design-step_description_text"
                            v-html="selectedStrapModel.strap_full_description"
                        ></p>
                    </div>
                    <div
                        v-if="strapParams"
                        class="configurator__design-step_params-inner"
                    >
                        <div
                            v-for="(item, idx) in strapParams"
                            :key="idx"
                            class="configurator__design-step_param"
                        >
                            <div class="configurator__design-step_param_head">
                                <h4
                                    class="configurator__design-step_param_title"
                                >
                                    <span
                                        class="configurator__design-step_param_title_num"
                                        >{{
                                            `${idx + 1}/${strapParams.length}`
                                        }}</span
                                    >
                                    <span
                                        class="configurator__design-step_param_title"
                                        >{{ item.param_title }}</span
                                    >
                                </h4>
                                <span
                                    v-if="item.param_price !== 0"
                                    class="configurator__design-step_param_price"
                                    >+ {{ item.param_price }}₽</span
                                >
                            </div>
                            <div
                                v-if="
                                    item.param_name === 'leather_color' &&
                                    selectedStrapModel.leather_colors
                                "
                                class="configurator__design-step_param_content"
                            >
                                <div
                                    v-for="(
                                        option, idx
                                    ) in selectedStrapModel.leather_colors"
                                    :key="idx"
                                    :class="[
                                        'configurator__design-step_param_option',
                                        { choosen: option.choosen }
                                    ]"
                                    @click="
                                        chooseLeatherColor(option.color_title)
                                    "
                                >
                                    <div
                                        class="configurator__design-step_param_option_color-preview"
                                        :style="`background-color: ${option.color_code}`"
                                    ></div>
                                    <span
                                        class="configurator__design-step_param_option_title"
                                        >{{ option.color_title }}</span
                                    >
                                </div>
                            </div>
                            <div
                                v-else-if="
                                    item.param_name === 'stitching_color' &&
                                    selectedStrapModel.stitching_colors
                                "
                                class="configurator__design-step_param_content"
                            >
                                <div
                                    v-for="(
                                        option, idx
                                    ) in selectedStrapModel.stitching_colors"
                                    :key="idx"
                                    :class="[
                                        'configurator__design-step_param_option',
                                        { choosen: option.choosen }
                                    ]"
                                    @click="
                                        chooseStitchingColor(option.color_title)
                                    "
                                >
                                    <div
                                        class="configurator__design-step_param_option_color-preview"
                                        :style="`background-color: ${option.color_code}`"
                                    ></div>
                                    <span
                                        class="configurator__design-step_param_option_title"
                                        >{{ option.color_title }}</span
                                    >
                                </div>
                            </div>
                            <div
                                v-else-if="
                                    item.param_name === 'edge_color' &&
                                    selectedStrapModel.edge_colors
                                "
                                class="configurator__design-step_param_content"
                            >
                                <div
                                    v-for="(
                                        option, idx
                                    ) in selectedStrapModel.edge_colors"
                                    :key="idx"
                                    :class="[
                                        'configurator__design-step_param_option',
                                        { choosen: option.choosen }
                                    ]"
                                    @click="chooseEdgeColor(option.color_title)"
                                >
                                    <div
                                        class="configurator__design-step_param_option_color-preview"
                                        :style="`background-color: ${option.color_code}`"
                                    ></div>
                                    <span
                                        class="configurator__design-step_param_option_title"
                                        >{{ option.color_title }}</span
                                    >
                                </div>
                            </div>
                            <div
                                v-else-if="
                                    item.param_name === 'buckle_color' &&
                                    selectedStrapModel.buckle_colors
                                "
                                class="configurator__design-step_param_content"
                            >
                                <div
                                    v-for="(
                                        option, idx
                                    ) in selectedStrapModel.buckle_colors"
                                    :key="idx"
                                    :class="[
                                        'configurator__design-step_param_option',
                                        { choosen: option.choosen }
                                    ]"
                                    @click="
                                        chooseBuckleColor(option.color_title)
                                    "
                                >
                                    <div
                                        class="configurator__design-step_param_option_color-preview"
                                        :style="`background-color: ${option.color_code}`"
                                    ></div>
                                    <span
                                        class="configurator__design-step_param_option_title"
                                        >{{ option.color_title }}</span
                                    >
                                </div>
                            </div>
                            <swiper
                                v-else-if="
                                    item.param_name === 'adapter_color' &&
                                    selectedStrapModel.adapter_colors
                                "
                                class="configurator__design-step_param_content configurator__design-step_adapter-param_content"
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
                                    v-for="(
                                        option, idx
                                    ) in selectedStrapModel.adapter_colors"
                                    :key="idx"
                                    :class="[
                                        'configurator__design-step_param_option',
                                        'configurator__design-step_adapter-param_option',
                                        { choosen: option.choosen }
                                    ]"
                                    @click="
                                        chooseAdapterColor(option.color_title)
                                    "
                                >
                                    <div
                                        class="configurator__design-step_param_option_preview-img-inner"
                                    >
                                        <img
                                            :src="
                                                $config.public.API_BASE_URL +
                                                option.preview.data?.attributes
                                                    ?.url
                                            "
                                            alt=""
                                            class="configurator__design-step_param_option_preview-img"
                                        />
                                    </div>
                                    <span
                                        class="configurator__design-step_param_option_title"
                                        >{{ option.color_title }}</span
                                    >
                                </swiper-slide>
                            </swiper>
                        </div>
                    </div>
                    <primary-btn
                        class="configurator__design-step_next-step-btn"
                        :disabled="!configuratorStore.nextStepReady"
                        :active="configuratorStore.isStrapParamsSelected"
                        @click="
                            $router.push({
                                query: { step: configuratorStore.nextStepQuery }
                            })
                        "
                    >
                        Далее
                        {{
                            `${configuratorStore.currentStepNum + 1}/${
                                configuratorStore.stepsAmount
                            }`
                        }}
                    </primary-btn>
                </div>
            </div>
        </div>
    </transition>
</template>

<style lang="scss">
.configurator__design-step {
    width: 100%;
    margin-top: 50px;
}
.configurator__design-step_content {
    position: relative;
    display: flex;
}
.configurator__design-step_column {
    flex: 1 1 auto;
    width: 50%;
}
.configurator__design-step_left-column {
    position: relative;
    max-width: 800px;
    width: 60%;
    margin-right: 40px;
}
.configurator__design-step_preview {
    position: sticky;
    top: 20px;
    width: 100%;
    color: #333;
    display: grid;
    grid-template-columns: 1.5fr 1fr;
    grid-template-rows: 375px 375px;
    grid-gap: 16px;
}
.configurator__design-step_preview_img-inner {
    position: relative;
    background: #efefef;
    display: flex;
    align-items: center;
    justify-content: center;
}
.configurator__design-step_preview_img {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 85%;
    height: 85%;
    margin: auto;
    object-fit: contain;
}
.configurator__design-step_preview_constructor_images-inner {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    // display: none;
}
.configurator__design-step_preview_constructor_image {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 85%;
    height: 85%;
    object-fit: contain;
    // display: none;
    &.fade-enter-active,
    &.fade-leave-active {
        transition-duration: 0.1s ease-out;
    }
    &.fade-leave-active {
        transition-delay: 0.2s;
    }
}
.configurator__design-step_preview_view-1 {
    grid-row: 1/3;
    grid-column: 1;
}
.configurator__design-step_preview_view-2 {
    grid-column: 2;
    grid-row: 2;
}
.configurator__design-step_preview_view-3 {
    grid-column: 2;
    grid-row: 1;
}
.configurator__design-step_right-column {
    width: 40%;
    max-width: 560px;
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
    color: #9c9c9c;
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
    background: #f5f5f5;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 300;
    line-height: normal;
    border: 1px solid transparent;
    cursor: pointer;
    transition: $base-transition;
    &.choosen {
        border-color: #01416d;
        background: #fff;
    }
    &.configurator__design-step_adapter-param_option {
        flex: none;
        padding: 0;
        flex-direction: column;
        align-items: center;
        background: transparent;
        border-radius: 0;
        border: none;
        & .configurator__design-step_param_option_title {
            display: block;
        }
        & .configurator__design-step_param_option_preview-img-inner {
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 28px;
            background: #f4f4f4;
            width: 100%;
            max-width: 100px;
            margin-bottom: 13px;
            padding: 21px;
            border: 1px solid transparent;
            transition: $base-transition;
        }
        &.choosen .configurator__design-step_param_option_preview-img-inner {
            border-color: #01416d;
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
@media (max-width: 1500px) {
    .configurator__design-step_strap-title {
        font-size: 32px;
    }
    .configurator__design-step_price {
        font-size: 22px;
    }
}
@media (max-width: 1100px) {
    .configurator__design-step_column,
    .configurator__design-step_left-column {
        width: 100%;
        flex: none;
    }
    .configurator__design-step_strap-title {
        font-size: 28px;
    }
    .configurator__design-step_price {
        font-size: 18px;
    }
    .configurator__design-step_content {
        flex-wrap: wrap;
        max-width: 800px;
        margin: 0 auto;
    }
    .configurator__design-step_preview {
        position: static;
        flex-basis: 100%;
        grid-template-rows: 300px 300px;
        margin: 0 auto;
        margin-bottom: 48px;
    }
}
@media (max-width: 850px) {
    .configurator__design-step_preview {
        grid-template-rows: 42vw 42vw;
    }
}
@media (max-width: 550px) {
    .configurator__design-step {
        margin-top: 30px;
    }
    .configurator__design-step_preview {
        grid-gap: 10px;
    }
    .configurator__design-step_strap-title {
        font-size: 24px;
    }
    .configurator__design-step_price {
        font-size: 16px;
    }
    .configurator__design-step_description {
        margin-top: 20px;
    }
    .configurator__design-step_param_content {
        gap: 10px;
        max-width: 80%;
    }
    .configurator__design-step_adapter-param_content {
        max-width: none;
    }
    .configurator__design-step_param_option {
        padding: 12px;
    }
    .configurator__design-step_param_option_color-preview {
        min-width: 22px;
        min-height: 22px;
        margin-right: 0;
    }
    .configurator__design-step_param_option_title {
        display: none;
        margin-left: 12px;
    }
    .configurator__design-step_param_option {
        &.choosen .configurator__design-step_param_option_title {
            display: block;
        }
    }
}
</style>
