<script setup lang="ts">
import { useConfiguratorStore } from '@/store/configuratorStore'
import { deliveryListItemType } from '@/types/deliveryTypes'
const props = defineProps<{
    deliveryItem: deliveryListItemType | null
}>()
const configuratorStore = useConfiguratorStore()
</script>

<template>
    <ul :class="s.orderPriceInfo">
        <li :class="s.orderPriceInfoItem">
            <span :class="s.orderPriceInfoItemKey">Сумма:</span>
            <span :class="s.orderPriceInfoItemValue"
                >{{ configuratorStore.amountPrice }} руб.</span
            >
        </li>
        <li
            v-if="props.deliveryItem?.deliveryPrice"
            :class="s.orderPriceInfoItem"
        >
            <span :class="s.orderPriceInfoItemKey"
                >{{ props.deliveryItem.deliveryType }}:</span
            >
            <span :class="s.orderPriceInfoItemValue"
                >{{ props.deliveryItem.deliveryPrice }} руб.</span
            >
        </li>
    </ul>
</template>

<style lang="scss" module="s">
.orderPriceInfo {
    margin-top: 65px;
    padding-bottom: 16px;
    border-bottom: 1px solid #ccc;
    @media (max-width: 550px) {
        margin-top: 40px;
    }
}
.orderPriceInfoItem {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 17px;
    font-weight: 500;
    color: #7a7a7a;
    line-height: normal;
    letter-spacing: -0.17px;
    margin-bottom: 5px;
    &:last-child {
        margin-bottom: 0;
    }
    @media (max-width: 550px) {
        font-size: 15px;
    }
}
.orderPriceInfoItemKey {
}
.orderPriceInfoItemValue {
    margin-left: 20px;
}
</style>
