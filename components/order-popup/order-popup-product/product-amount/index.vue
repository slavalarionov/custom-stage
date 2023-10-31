<script setup lang="ts">
import minusIcon from '@/components/icons/minus-icon.vue'
import plusIcon from '@/components/icons/plus-icon.vue'
import { useConfiguratorStore } from '@/store/configuratorStore'
const configuratorStore = useConfiguratorStore()
const productAmount = computed(() => {
    return configuratorStore.productAmount
})
</script>

<template>
    <div :class="s.productAmount">
        <button
            :class="s.productAmountBtn"
            @click="configuratorStore.decreaseProductAmount"
        >
            <minus-icon />
        </button>
        <span :class="s.productAmountValue">{{ productAmount }}</span>
        <button
            :class="s.productAmountBtn"
            @click="configuratorStore.increaseProductAmount"
        >
            <plus-icon />
        </button>
    </div>
</template>

<style lang="scss" module="s">
.productAmount {
    display: flex;
    align-items: center;
}
.productAmountBtn {
    height: 100%;
    display: flex;
    align-items: center;
}
.productAmountValue {
    font-size: 14px;
    font-weight: 500;
    color: #000;
    margin: 0 15px;
}
</style>
