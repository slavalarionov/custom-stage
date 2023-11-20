<script setup lang="ts">
import { ref, type Ref, type ComputedRef } from 'vue'
import searchField from '@/components/core/search-field/index.vue'
import buildingSearchApi from '@/api/buildingSearchApi'
import addressListType, { addressListItemType } from 'types/address'

const props = defineProps<{
    streetFiasId: string | null
}>()
const emit = defineEmits(['streetFound', 'streetSelected'])
const searchMenuItems: Ref<addressListType | null> = ref(null)
const searchNewValue: Ref<string> = ref('')
const isLoading: Ref<boolean> = ref(false)
const searchQuery: Ref<string> = ref('')
const inputHandler = (str: string) => {
    searchQuery.value = str
    if (props.streetFiasId && searchQuery.value) {
        searchHandler(props.streetFiasId, searchQuery.value)
    }
}
const searchHandler = async (id: string, query: string) => {
    if (id !== null) {
        const res = await buildingSearchApi(id, query)
        if (res) {
            searchMenuItems.value = res
            emit('streetFound')
        } else {
            searchMenuItems.value = []
        }
    }
}
const searchResultEmpty: ComputedRef<boolean | null> = computed(() => {
    if (searchMenuItems.value) {
        return !(searchMenuItems.value.length > 0)
    }
    return null
})
const onItemClick = (fiasId: string) => {
    if (searchMenuItems.value) {
        const selectedItem = searchMenuItems.value?.find(
            (item) => item.data.house_fias_id === fiasId
        )
        if (selectedItem) {
            searchQuery.value = `${selectedItem.data.house}${
                selectedItem.data.block
                    ? ', стр. ' + selectedItem.data.block
                    : ''
            }`
            selectedItem.selected = true
            searchNewValue.value = `${selectedItem.data.house}${
                selectedItem.data.block
                    ? ', стр. ' + selectedItem.data.block
                    : ''
            }`
        }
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
        emit('streetSelected', item)
    }
})
watch(
    () => props.streetFiasId,
    (id) => {
        if (id !== null) {
            searchHandler(id, searchQuery.value)
        }
    }
)
</script>

<template>
    <search-field
        :is-loading="isLoading"
        title="Дом"
        :is-result-empty="searchResultEmpty"
        empty-result-text="Результат пуст"
        :new-value="searchNewValue"
        @request-enter="inputHandler"
    >
        <template #menuItems>
            <div
                v-for="(item, idx) in searchMenuItems"
                :key="item.data.house_fias_id"
                :class="s.searchMenuItem"
                @click="onItemClick(item.data.house_fias_id)"
            >
                <p :class="s.searchMenuItemType">
                    {{ item.data.house_type }}.&nbsp;
                </p>
                <div :class="s.searchMenuItemHouse">
                    {{ item.data.house }}
                </div>
                <div v-if="item.data.block" :class="s.searchMenuItemBlock">
                    ,&nbsp;{{ `стр. ${item.data.block}` }}
                </div>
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
        display: flex;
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
