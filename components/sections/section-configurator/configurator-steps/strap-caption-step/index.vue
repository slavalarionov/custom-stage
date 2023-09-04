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
</script>
        
<template>
    <div class="configurator__caption">
        <div class="configurator__caption_column configurator__caption_preview">

        </div>
        <div class="configurator__caption_column configurator__caption_additional">
            <h3 class="configurator__caption_title">{{ title }}</h3>
            <p class="configurator__caption_sub-title">
                {{ description }}
            </p>
            <div class="configurator__caption_options">
                <div :class="['configurator__caption_option', { 'choosen': option.choosen }]" v-for="(option, idx) in additionalOptions" :key="idx" @click="option.choosen = !option.choosen">
                    <h4 class="configurator__caption_option_name">{{ option.option_title }}</h4>
                    <div class="configurator__caption_option_body">
                        <switcher-btn
                            class="configurator__caption_option_switcher"
                            v-model="option.choosen">
                        </switcher-btn>
                        <div class="configurator__caption_option_price">+ {{ option.option_price }}₽</div>
                    </div>
                </div>
            </div>
            <div class="configurator__caption_total">
                <p class="configurator__caption_total_price"></p>
                <primary-btn class="configurator__caption_total_pay-btn" :active="true">
                    Оплатить заказ
                </primary-btn>
                <div class="configurator__caption_pay-description">
                    <p class="configurator__caption_pay-description_ready-date">
                        Примерная дата готовности 15 сентября.
                    </p>
                    <p class="configurator__caption_pay-description_text">
                        Перед отправкой мы пришлём Вам подробный видеообзор вашего ремешка.
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="scss">
.configurator__caption {
    width: 100%;
    display: flex;
    align-items: flex-start;
    margin-top: 50px;
}
.configurator__caption_preview {
    flex-basis: 60%;
    max-width: 800px;
}
.configurator__caption_additional {
    flex-basis: 40%;
    max-width: 560px;
}
.configurator__caption_title {
    color: #333;
    font-size: 36px;
    font-weight: 300;
    line-height: 1.4em;
}
.configurator__caption_sub-title {
    font-weight: 300;
    line-height: 1.5em;
    margin-top: 12px;
}
.configurator__caption_options {
    margin-top: 66px;
}
.configurator__caption_option {
    width: 100%;
    margin-top: 30px;
    padding: 40px;
    border-radius: 56px;
    border: 1px solid #A9A9A9;
    background: #fff;
    transition: 0.2s ease;
    cursor: pointer;
    &:first-child {
        margin-top: 0;
    }
    &.choosen {
        border-color: #01416D;
    }
    &_name {
        font-size: 24px;
        font-weight: 300;
    }
    &_body {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 30px;
    }
    &_switcher {}
    &_price {
        font-size: 1.5em;
        font-weight: 300;
    }
}
.configurator__caption_total {
    margin-top: 85px;
}
.configurator__caption_total_price {
    margin-left: auto;
    font-size: 28px;
    line-height: 1.3em;
    font-weight: 300;
}
.configurator__caption_total_pay-btn {
    margin-top: 32px;

}
.configurator__caption_pay-description {
    margin-top: 18px;
    font-weight: 300;
    text-align: center;
}
.configurator__caption_pay-description_ready-date {}
.configurator__caption_pay-description_text {
    margin-top: 4px;
}
</style>