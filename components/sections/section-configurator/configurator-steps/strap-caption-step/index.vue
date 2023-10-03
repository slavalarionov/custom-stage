<script setup lang="ts">
const configuratorStore = useConfiguratorStore()
const additionalOptions = computed(() => {
    return configuratorStore.additionalOptions
})
const title = computed(() => {
    return configuratorStore.additionalOption?.data.attributes.title
})
const description = computed(() => {
    return configuratorStore.additionalOption?.data.attributes.description
})
const finalViewImage = computed(() => {
    return configuratorStore.selectedStrapModel?.attributes.watch_strap
        .final_view
})
/* configuratorStore.$subscribe((mutation, state) => {
    state.steps.caption.
}) */
</script>

<template>
    <div class="caption-step">
        <div class="caption-step__column caption-step__preview-column">
            <div class="caption-step__preview">
                <img
                    :src="
                        $config.public.API_BASE_URL +
                        finalViewImage?.data?.attributes.url
                    "
                    alt=""
                    class="caption-step__preview_img"
                />
            </div>
        </div>
        <div class="caption-step__column caption-step__additional">
            <h3 class="caption-step__title">{{ title }}</h3>
            <p class="caption-step__sub-title">
                {{ description }}
            </p>
            <div class="caption-step__options">
                <div
                    v-for="(option, idx) in additionalOptions"
                    :key="idx"
                    :class="[
                        'caption-step__option',
                        { choosen: option.choosen }
                    ]"
                    @click="option.choosen = !option.choosen"
                >
                    <h4 class="caption-step__option_name">
                        {{ option.option_title }}
                    </h4>
                    <div class="caption-step__option_body">
                        <switcher-btn
                            v-model="option.choosen"
                            class="caption-step__option_switcher"
                        >
                        </switcher-btn>
                        <div class="caption-step__option_price">
                            + {{ option.option_price }}₽
                        </div>
                    </div>
                </div>
            </div>
            <div class="caption-step__total">
                <p class="caption-step__total_price">
                    Итого {{ configuratorStore.totalPrice }}₽
                </p>
                <primary-btn
                    class="caption-step__total_pay-btn"
                    :active="true"
                    @click="configuratorStore.pay"
                >
                    Оплатить заказ
                </primary-btn>
                <div class="caption-step__pay-description">
                    <p class="caption-step__pay-description_ready-date">
                        Примерная дата готовности 15 сентября.
                    </p>
                    <p class="caption-step__pay-description_text">
                        Перед отправкой мы пришлём Вам подробный видеообзор
                        вашего ремешка.
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="scss">
.caption-step {
    position: relative;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    margin-top: 50px;
}
.caption-step__preview-column {
    position: relative;
    width: 55%;
    max-width: 800px;
}
.caption-step__preview {
    position: sticky;
    top: 20px;
    left: 0;
    background: #f5f5f5;
    min-height: 750px;
    margin-right: 40px;
}
.caption-step__additional {
    width: 40%;
    max-width: 560px;
}
.caption-step__title {
    color: #333;
    font-size: 36px;
    font-weight: 300;
    line-height: 1.4em;
}
.caption-step__sub-title {
    font-weight: 300;
    line-height: 1.5em;
    margin-top: 12px;
}
.caption-step__options {
    margin-top: 66px;
}
.caption-step__option {
    width: 100%;
    margin-top: 30px;
    padding: 40px;
    border-radius: 56px;
    border: 1px solid #a9a9a9;
    background: #fff;
    transition: 0.2s ease;
    cursor: pointer;
    &:first-child {
        margin-top: 0;
    }
    &.choosen {
        border-color: #01416d;
    }
    &_name {
        font-size: 24px;
        line-height: normal;
        font-weight: 300;
    }
    &_body {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 30px;
    }
    &_switcher {
    }
    &_price {
        font-size: 24px;
        line-height: normal;
        font-weight: 300;
    }
}
.caption-step__total {
    margin-top: 85px;
}
.caption-step__total_price {
    width: fit-content;
    margin-left: auto;
    font-size: 28px;
    line-height: 1.3em;
    font-weight: 400;
    color: #333;
}
.caption-step__total_pay-btn {
    margin-top: 32px;
}
.caption-step__pay-description {
    margin-top: 18px;
    font-weight: 300;
    text-align: center;
}
.caption-step__pay-description_ready-date {
}
.caption-step__pay-description_text {
    margin-top: 4px;
}
@media (max-width: 1400px) {
    .caption-step__option {
        &_name {
            font-size: 22px;
        }
    }
}
@media (max-width: 1200px) {
    .caption-step__option {
        padding: 35px;
        border-radius: 45px;
    }
}
@media (max-width: 1100px) {
    .caption-step {
        justify-content: center;
    }
    .caption-step__additional {
        flex-basis: 100%;
        max-width: 700px;
        margin-top: 48px;
    }
    .caption-step__preview-column {
        flex-basis: 100%;
        max-width: 700px;
    }
    .caption-step__preview {
        min-height: auto;
        width: 100%;
    }
    .caption-step__option {
        &_name,
        &_price {
            font-size: 20px;
        }
    }
}
@media (max-width: 750px) {
    .caption-step__option {
        padding: 30px;
        border-radius: 35px;
        &_name {
            font-size: 18px;
        }
    }
    .caption-step__total {
        margin-top: 68px;
    }
    .caption-step__total_pay-btn {
        margin-top: 24px;
    }
    .caption-step__pay-description_text {
        margin-top: 10px;
    }
}
@media (max-width: 550px) {
    .caption-step__option {
        padding: 20px;
        border-radius: 28px;
        &_name {
            font-size: 18px;
        }
    }
}
</style>
