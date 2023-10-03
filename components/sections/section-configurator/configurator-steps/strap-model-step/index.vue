<script setup lang="ts">
import type watchStrapsType from '@/types/watchStraps'
const configuratorStore = useConfiguratorStore()
const props = defineProps<{
    watchStraps: watchStrapsType | null
}>()
</script>

<template>
    <transition name="fade-right">
        <div v-if="props.watchStraps?.data" class="strap-step">
            <div class="strap-step__wrapper">
                <div
                    v-for="(item, idx) in props.watchStraps.data"
                    :key="idx"
                    :class="['strap-step__item', { choosen: item.choosen }]"
                    @click="
                        configuratorStore.chooseStrapModel(
                            item.attributes.watch_strap.strap_name
                        )
                    "
                >
                    <div class="strap-step__item_image-inner">
                        <img
                            v-if="
                                !configuratorStore.selectedWatchModel?.model_name.includes(
                                    'ultra'
                                )
                            "
                            rel="prefetch"
                            :src="
                                $config.public.API_BASE_URL +
                                item.attributes.watch_strap.preview_image?.data
                                    .attributes.url
                            "
                            alt=""
                            class="strap-step__item_image"
                        />
                        <img
                            v-else
                            rel="prefetch"
                            :src="
                                $config.public.API_BASE_URL +
                                item.attributes.watch_strap.ultra_preview_image
                                    ?.data.attributes.url
                            "
                            alt=""
                            class="strap-step__item_image"
                        />
                    </div>
                    <h4 class="strap-step__item_title">
                        {{ item.attributes.watch_strap.strap_title }}
                    </h4>
                    <p class="strap-step__item_description">
                        {{ item.attributes.watch_strap.strap_description }}
                    </p>
                    <p class="strap-step__item_price">
                        {{ item.attributes.watch_strap.price }}₽
                    </p>
                    <transition name="fade">
                        <primary-btn
                            v-if="item.choosen"
                            class="strap-step__item_next-btn"
                            :active="item.choosen"
                            @click="
                                $router.push({
                                    query: {
                                        step: configuratorStore.nextStepQuery
                                    }
                                })
                            "
                        >
                            Далее
                            {{
                                configuratorStore.currentStepNum +
                                1 +
                                '/' +
                                configuratorStore.stepsAmount
                            }}
                        </primary-btn>
                    </transition>
                </div>
            </div>
        </div>
    </transition>
</template>

<style lang="scss">
.strap-step {
    width: 100%;
    margin-top: 20px;
    &__wrapper {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        justify-content: space-between;
        grid-gap: 40px;
    }
    &__item {
        position: relative;
        cursor: pointer;
        overflow: hidden;
        max-width: 220px;
        &.choosen {
            .strap-step__item_image-inner {
                border-color: #01416d;
                background: #fff;
            }
        }
        &_image-inner {
            position: relative;
            width: 100%;
            height: 100%;
            max-height: 260px;
            border-radius: 56px;
            background: #efefef;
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
            margin: auto;
            width: 70%;
            height: 70%;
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
            line-height: normal;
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
                transition: opacity 0.3s ease;
            }
            &.fade-enter-from,
            &.fade-leave-to {
                opacity: 0;
            }
        }
    }
}
@media (max-width: 1450px) {
    .strap-step {
        &__wrapper {
            grid-gap: 25px;
        }
    }
}
@media (max-width: 1350px) {
    .strap-step {
        &__wrapper {
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            grid-gap: 30px;
        }
        &__item {
            max-width: 300px;
        }
    }
}
@media (max-width: 1100px) {
    .strap-step__wrapper {
        max-width: 800px;
        margin: 0 auto;
    }
}
@media (max-width: 850px) {
    .strap-step {
        &__wrapper {
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        }
        &__item {
            max-width: 300px;
        }
    }
}
@media (max-width: 650px) {
    .strap-step {
        margin-top: 45px;
        &__wrapper {
            grid-template-columns: 1fr 1fr;
        }
        &__item {
            max-width: none;
            &_description {
                max-width: 230px;
            }
        }
    }
}
@media (max-width: 500px) {
    .strap-step {
        &__wrapper {
            grid-gap: 40px 20px;
        }
        &__item {
            &_image-inner {
                border-radius: 38px;
            }
            &_title {
                font-size: 20px;
            }
            &_description {
                font-size: 12px;
                margin-top: 10px;
                margin-bottom: 8px;
                max-width: 180px;
            }
        }
    }
}
</style>
