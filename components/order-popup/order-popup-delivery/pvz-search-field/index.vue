<script setup lang="ts">
import { ref, type Ref, type ComputedRef } from 'vue'
import searchField from '@/components/core/search-field/index.vue'
import cdekPvzApi from '@/api/cdekPvzApi'
import type deliveryPointsListType from '@/types/deliveryPoints'
import type { deliveryPointsListItemType } from '@/types/deliveryPoints'
import type { deliveryListItemType } from '@/types/deliveryTypes'
import widgetDeliveryPointInfoType from '@/types/cdekWidget'
const props = defineProps<{
    cityCode: number | null
    deliveryType: deliveryListItemType | null
    available: boolean
    widgetDeliveryPoint: widgetDeliveryPointInfoType | null
}>()
const emit = defineEmits([
    'pointSelect',
    'widgetUpdateSelectedPoint',
    'pointsLoaded',
    'changePostamatPoints',
    'changeDeliveryPoints'
])
const pointsSearchMenuItems: Ref<deliveryPointsListType | null> = ref(null)
const searchNewValue: Ref<string> = ref('')
const isLoading: Ref<boolean> = ref(false)
const searchQuery: Ref<string> = ref('')
const inputHandler = (str: string) => {
    searchQuery.value = str
}
const searchHandler = async (code: number) => {
    if (code !== null) {
        isLoading.value = true
        const res = await cdekPvzApi(code)
        if (res) {
            pointsSearchMenuItems.value = res
        } else {
            pointsSearchMenuItems.value = []
        }
        emit('pointsLoaded', {
            hasPostamatDeliveryPoints: hasPostamatDeliveryPoints.value,
            hasUsualDeliveryPoints: hasDeliveryPoints.value
        })
        isLoading.value = false
    }
}
const deliveryType = computed(() => {
    return props.deliveryType
})
const requirePostamat = computed(() => {
    return deliveryType.value?.value === 'parcel-locker-omnicdek'
})
const requirePointDelivery = computed(() => {
    return deliveryType.value?.value === 'point-delivery'
})
const hasDeliveryPoints = computed(() => {
    if (pointsSearchMenuItems.value) {
        return !!pointsSearchMenuItems.value?.find(
            (item) =>
                item.name.toLocaleLowerCase().includes('постамат') === false
        )
    }
    return null
})
const hasPostamatDeliveryPoints = computed(() => {
    if (pointsSearchMenuItems.value) {
        return !!pointsSearchMenuItems.value?.find((item) =>
            item.name.toLocaleLowerCase().includes('постамат')
        )
    }
    return null
})
const filteredMenuItems: ComputedRef<deliveryPointsListType | null> = computed(
    () => {
        if (pointsSearchMenuItems.value) {
            const res: deliveryPointsListType = []
            const value = searchQuery.value.toLocaleLowerCase()
            for (const item of pointsSearchMenuItems.value) {
                const includesName = item.name
                    .toLocaleLowerCase()
                    .includes(value)
                const includesAddress = item.address
                    .toLocaleLowerCase()
                    .includes(value)
                const itemValid = requirePostamat.value
                    ? item.name.toLocaleLowerCase().includes('постамат')
                    : requirePointDelivery.value
                    ? item.name.toLocaleLowerCase().includes('постамат') ===
                      false
                    : true
                if ((includesName || includesAddress) && itemValid) {
                    res.push(item)
                }
            }
            return res
        }
        return null
    }
)
const searchResultEmpty: ComputedRef<boolean | null> = computed(() => {
    if (pointsSearchMenuItems.value) {
        return !(pointsSearchMenuItems.value.length > 0)
    }
    return null
})
const onItemClick = (item: deliveryPointsListItemType) => {
    if (filteredMenuItems.value) {
        searchQuery.value = item.name
        searchNewValue.value = item.name
        emit('pointSelect', item)
    }
}
watch(
    () => hasDeliveryPoints.value,
    (boo) => {
        emit('changeDeliveryPoints', boo)
    }
)
watch(
    () => hasPostamatDeliveryPoints.value,
    (boo) => {
        emit('changePostamatPoints', boo)
    }
)
watch(
    () => props.cityCode,
    (code) => {
        searchQuery.value = ''
        searchNewValue.value = ''
        if (code) {
            pointsSearchMenuItems.value = null
            searchHandler(code)
        }
    }
)
watch(
    () => deliveryType.value,
    () => {
        searchQuery.value = ''
        searchNewValue.value = ''
    }
)
watch(
    () => props.widgetDeliveryPoint,
    async (point) => {
        if (point) {
            console.log(point.type)
            console.log(props.deliveryType?.deliveryType)
            searchQuery.value = point.name
            searchNewValue.value = point.name
            isLoading.value = true
            const res = await cdekPvzApi(point.city_code)
            if (res) {
                pointsSearchMenuItems.value = res
                const item = filteredMenuItems.value?.find(
                    (item) => item.postalCode === point.postal_code
                )
                if (item) {
                    emit('widgetUpdateSelectedPoint', item)
                }
            } else {
                pointsSearchMenuItems.value = []
            }
            isLoading.value = false
        }
    }
)
</script>

<template>
    <search-field
        v-if="pointsSearchMenuItems?.length && props.available"
        :is-loading="isLoading"
        title="Пункт получения:"
        placeholder="Выберите пункт получения"
        empty-result-text="Результат пуст"
        :is-result-empty="searchResultEmpty"
        type="filter"
        :new-value="searchNewValue"
        @request-enter="inputHandler"
    >
        <template #menuItems>
            <div
                v-for="item in filteredMenuItems"
                :key="item.code"
                :class="s.searchMenuItem"
                @click="onItemClick(item)"
            >
                <p :class="s.searchMenuItemName">
                    {{ item.name }}
                </p>
                <div :class="s.searchMenuItemAddress">{{ item.address }}</div>
            </div>
        </template>
    </search-field>
</template>

<style lang="scss" module="s">
.searchMenu {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    height: fit-content;
    max-height: 240px;
    overflow-y: auto;
    overflow-x: hidden;
    background: #fff;
    box-shadow: 0 0 5px rgba(0, 0, 0, 0.5);
    border-radius: 0 0 10px 10px;
    z-index: 1000;
    &Item {
        cursor: pointer;
        padding: 12px 20px;
        transition: 0.2s ease;
        &:first-child {
            // padding-top: 20px;
        }
        &:last-child {
            // padding-bottom: 20px;
        }
        &:hover {
            background: #e6e6e6;
        }
    }
    &EmptyText {
        padding: 12px 20px;
    }
    &ItemName {
        font-size: 18px;
        line-height: 24px;
    }
    &ItemComment {
        font-size: 16px;
        line-height: 1;
    }
}
</style>
