<script setup lang="ts">
import { ref, type Ref, type ComputedRef } from 'vue'
import searchField from '@/components/core/search-field/index.vue'
import addressSearchApi from '@/api/addressSearchApi'
import addressListType, { addressListItemType } from 'types/address'

const props = defineProps<{
    cityName: string
}>()
const emit = defineEmits(['streetFound', 'streetSelect'])
const searchMenuItems: Ref<addressListType | null> = ref(null)
const searchNewValue: Ref<string> = ref('')
const isLoading: Ref<boolean> = ref(false)
const searchQuery: Ref<string> = ref('')
const inputHandler = (str: string) => {
    searchNewValue.value = str
    searchQuery.value = str
    if (searchQuery.value !== '') {
        searchHandler(props.cityName)
    }
}
const searchHandler = async (cityName: string) => {
    if (cityName !== null) {
        isLoading.value = true
        const res = await addressSearchApi(searchQuery.value, cityName)
        if (res) {
            if (!res.length) {
                searchMenuItems.value = []
                isLoading.value = false
                return
            }
            searchMenuItems.value = res
            emit('streetFound')
        } else {
            searchMenuItems.value = []
        }
    }
    isLoading.value = false
}
const searchResultEmpty: ComputedRef<boolean | null> = computed(() => {
    if (searchMenuItems.value) {
        return !(searchMenuItems.value?.length > 0)
    }
    return null
})
const onItemClick = (id: number) => {
    if (searchMenuItems.value) {
        searchMenuItems.value[id].selected = true
        const selectedItem = searchMenuItems.value[id]
        searchNewValue.value = `${selectedItem.data.street_type} ${selectedItem.data.street}`
    }
}
const selectedMenuItem: ComputedRef<addressListItemType | null> = computed(
    () => {
        if (searchMenuItems.value) {
            return searchMenuItems.value.find((item) => item.selected) || null
        }
        return null
    }
)
watch(selectedMenuItem, (item) => {
    if (item) {
        emit('streetSelect', item)
    }
})
watch(
    () => props.cityName,
    (name) => {
        if (name !== '') {
            searchHandler(name)
        } else {
            searchNewValue.value = ''
            searchMenuItems.value = []
        }
    }
)
</script>

<template>
    <search-field
        :is-loading="isLoading"
        title="Улица"
        placeholder="Начните вводить адрес"
        :is-result-empty="searchResultEmpty"
        :new-value="searchNewValue"
        empty-result-text="По вашему запросу ничего не найдено"
        @request-enter="inputHandler"
    >
        <template #menuItems>
            <div
                v-for="(item, idx) in searchMenuItems"
                v-show="item.data.street"
                :key="item.data.street_fias_id"
                :class="s.searchMenuItem"
                @click="onItemClick(idx)"
            >
                <p :class="s.searchMenuItemStreet">
                    {{ `${item.data.street_type} ${item.data.street}` }}
                </p>
                <div :class="s.searchMenuItemFullAddress">
                    {{
                        ` ${
                            item.data.settlement_type
                                ? item.data.settlement_type + '.'
                                : ''
                        }
                            ${
                                item.data.settlement
                                    ? item.data.settlement + ','
                                    : ''
                            }
                        ${
                            item.data.city_with_type &&
                            item.data.city_with_type !==
                                item.data.region_with_type
                                ? item.data.city_with_type + ','
                                : ''
                        } ${
                            item.data.region_with_type
                                ? item.data.region_with_type + ','
                                : ''
                        } ${item.data.country}`
                    }}
                </div>
            </div>
        </template>
    </search-field>
</template>

<style lang="scss" module="s">
.searchMenu {
    &Item {
        cursor: pointer;
        padding: 12px 20px;
        background: #fff;
        transition: 0.2s ease;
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
