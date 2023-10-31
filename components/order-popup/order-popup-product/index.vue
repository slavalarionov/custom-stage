<script setup lang="ts">
import { ref, type Ref, computed } from 'vue'
import productAmount from './product-amount/index.vue'
import { useConfiguratorStore } from '@/store/configuratorStore'
import previewItem from '@/components/common/preview-item/index.vue'
const configuratorStore = useConfiguratorStore()
const selectedStrapModel = computed(() => {
    return configuratorStore.selectedStrapModel?.attributes.watch_strap || null
})
const selectedLeatherColor = computed(() => {
    return configuratorStore.selectedLeatherColor || null
})
const selectedWatchModelFrameColors = computed(() => {
    return configuratorStore.selectedWatchModelFrameColors || null
})
const productTitle = computed(() => {
    return `${selectedStrapModel.value?.strap_title} / ${selectedLeatherColor.value?.color_title}`
})
const needInitials = computed(() => {
    return configuratorStore.additionalOption?.data.attributes.additional_options.find(
        (option) => option.option_name === 'initials'
    )?.choosen
})
const needPresentBox = computed(() => {
    return configuratorStore.additionalOption?.data.attributes.additional_options.find(
        (option) => option.option_name === 'present_box'
    )?.choosen
})
const needPostcard = computed(() => {
    return configuratorStore.additionalOption?.data.attributes.additional_options.find(
        (option) => option.option_name === 'postcard'
    )?.choosen
})
</script>

<template>
    <div :class="s.product">
        <preview-item
            :class="s.previewItem"
            :view="1"
            :selected-strap="selectedStrapModel"
            :frame-colors="selectedWatchModelFrameColors"
            :main-image="
                selectedStrapModel?.view_1?.main_image?.data?.attributes?.url ||
                ''
            "
        />
        <div :class="s.productInfo">
            <h4 :class="s.productName">{{ productTitle }}</h4>
            <ul :class="s.productInfoList">
                <li :class="s.productInfoListItem">
                    Размер корпуса Apple Watch:
                    {{ configuratorStore.selectedWatchModelSize?.watch_size }}
                    мм
                </li>
                <li :class="s.productInfoListItem">
                    Цвет адаптеров (крепление к часам):
                    {{ configuratorStore.selectedAdapterColor?.color_title }}
                </li>
                <li :class="s.productInfoListItem">
                    Цвет пряжки (застежки):
                    {{ configuratorStore.selectedBuckleColor?.color_title }}
                </li>
                <li :class="s.productInfoListItem">
                    Цвет строчки:
                    {{
                        configuratorStore.selectedStitchingColor?.color_title ||
                        'в тон'
                    }}
                </li>
                <li :class="s.productInfoListItem">
                    Нанести инициалы?:
                    {{ needInitials ? 'да' : 'нет' }}
                </li>
                <li :class="s.productInfoListItem">
                    Нужна подарочная упаковка?:
                    {{ needPresentBox ? 'да' : 'нет' }}
                </li>
                <li :class="s.productInfoListItem">
                    Нужна открытка?:
                    {{ needPostcard ? 'да' : 'нет' }}
                </li>
            </ul>
        </div>
        <product-amount :class="s.productAmount" />
        <div :class="s.productTotalPrice">
            {{ configuratorStore.amountPrice }} руб.
        </div>
    </div>
</template>

<style lang="scss" module="s">
.product {
    display: flex;
    align-items: center;
    margin-top: 20px;
    border-top: 1px solid #ccc;
    border-bottom: 1px solid #ccc;
    padding: 20px 0;
}
.previewItem {
    width: 100%;
    max-width: 135px;
    height: 176px;
    padding: 20px;
}
.productInfo {
    width: 100%;
    max-width: 230px;
    margin-left: 18px;
}
.productName {
    font-size: 20px;
    line-height: normal;
    color: #000;
    font-weight: 500;
}
.productInfoList {
    margin-top: 6px;
}
.productInfoListItem {
    font-size: 14px;
    line-height: 1.2;
    color: #7f7f7f;
    margin-top: 5px;
}
.productAmount {
    margin-left: 46px;
}
.productTotalPrice {
    color: #000;
    font-size: 16px;
    font-weight: 500;
    letter-spacing: -0.16px;
    margin-left: 40px;
}
</style>
