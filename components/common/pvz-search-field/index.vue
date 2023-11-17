<script setup lang="ts">
import { ref, type Ref, type ComputedRef } from 'vue'
import searchField from '@/components/core/search-field/index.vue'
import cdekPvzApi from '@/api/cdekPvzApi'
import deliveryPointsListType, {
    deliveryPointsListItemType
} from '@/types/deliveryPoints'
import { deliveryListItemType } from '@/types/deliveryTypes'
const props = defineProps<{
    cityCode: number | null
    deliveryType: deliveryListItemType | null
}>()
const emit = defineEmits(['pointSelect', 'pointsLoaded'])
const pointsSearchMenuItems: Ref<deliveryPointsListType | null> = ref(null)
const searchNewValue: Ref<string> = ref('')
const searchQuery: Ref<string> = ref('')
const inputHandler = (str: string) => {
    searchQuery.value = str
}
const searchHandler = async (code: number) => {
    if (code !== null) {
        const res = await cdekPvzApi(code)
        if (res) {
            pointsSearchMenuItems.value = res
            emit('pointsLoaded')
        } else {
            pointsSearchMenuItems.value = []
        }
    }
}
const deliveryType = computed(() => {
    return props.deliveryType
})
const filteredMenuItems: ComputedRef<deliveryPointsListType | null> = computed(
    () => {
        if (pointsSearchMenuItems.value) {
            const res: deliveryPointsListType = []
            const value = searchQuery.value.toLocaleLowerCase()
            const requirePostamat =
                deliveryType.value?.value === 'parcel-locker-omnicdek'
            const requirePointDelivery =
                deliveryType.value?.value === 'point-delivery'
            for (const item of pointsSearchMenuItems.value) {
                const includesName = item.name
                    .toLocaleLowerCase()
                    .includes(value)
                const includesAddress = item.address
                    .toLocaleLowerCase()
                    .includes(value)
                const itemValid = requirePostamat
                    ? item.name.toLocaleLowerCase().includes('постамат')
                    : requirePointDelivery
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
const onItemClick = (id: number) => {
    if (pointsSearchMenuItems.value) {
        pointsSearchMenuItems.value[id].selected = true
        searchNewValue.value = pointsSearchMenuItems.value[id].cityName
    }
}
const selectedMenuItem: ComputedRef<deliveryPointsListItemType | null> =
    computed(() => {
        if (pointsSearchMenuItems.value) {
            return (
                pointsSearchMenuItems.value.find((item) => item.selected) ||
                null
            )
        }
        return null
    })
watch(
    () => props.cityCode,
    (code) => {
        if (code) {
            searchHandler(code)
        }
    }
)
watch(selectedMenuItem, (item) => {
    if (item) {
        emit('pointSelect', item)
    }
})
</script>

<template>
    <search-field
        v-if="pointsSearchMenuItems?.length"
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
                v-for="(item, idx) in filteredMenuItems"
                :key="item.code"
                :class="s.searchMenuItem"
                @click="onItemClick(idx)"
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
