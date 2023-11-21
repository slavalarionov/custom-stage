<script setup lang="ts">
import { ref, type Ref, type ComputedRef } from 'vue'
import searchField from '@/components/core/search-field/index.vue'
import cdekCitiesApi from '@/api/cdekCitiesApi'
import deliveryCitiesListType, {
    deliveryCitiesListItemType
} from '@/types/deliveryCities'
const props = defineProps<{
    defaultCity: string
    cityChoose: boolean | null
    isReadonly?: boolean
    newCity: string
}>()
const emit = defineEmits(['citySelect', 'fieldClear'])
const citiesSearchMenuItems: Ref<deliveryCitiesListType | null> = ref(null)
const isLoading: Ref<boolean> = ref(false)
const popupLoadedOnce: Ref<boolean> = ref(false)
const initialDataLoaded: Ref<boolean> = ref(false)
const searchNewValue: Ref<string> = ref('')
const searchHandler = async (city: string) => {
    isLoading.value = !popupLoadedOnce.value
    const res = await cdekCitiesApi(city)
    if (res) {
        citiesSearchMenuItems.value = res
    } else {
        citiesSearchMenuItems.value = []
    }
    isLoading.value = false
}
const onFieldChange = (str: string) => {
    if (!str || !citiesSearchMenuItems.value?.length) {
        emit('fieldClear')
        return
    }
    if (citiesSearchMenuItems.value?.length) {
        citiesSearchMenuItems.value[0].selected = true
        if (selectedMenuItem.value) {
            emit(
                'citySelect',
                [
                    selectedMenuItem.value.longitude,
                    selectedMenuItem.value.latitude
                ],
                selectedMenuItem.value
            )
        }
    }
}
const searchResultEmpty: ComputedRef<boolean | null> = computed(() => {
    if (citiesSearchMenuItems.value) {
        return !(citiesSearchMenuItems.value.length > 0)
    }
    return null
})
const onItemClick = (id: number) => {
    if (citiesSearchMenuItems.value && citiesSearchMenuItems.value[id]) {
        citiesSearchMenuItems.value[id].selected = true
    }
}
const selectedMenuItem: ComputedRef<deliveryCitiesListItemType | null> =
    computed(() => {
        if (citiesSearchMenuItems.value) {
            return (
                citiesSearchMenuItems.value.find((item) => item.selected) ||
                null
            )
        }
        return null
    })
watch(selectedMenuItem, (item) => {
    if (item) {
        emit('citySelect', [item.longitude, item.latitude], item)
    }
})
watch(
    () => props.cityChoose && props.defaultCity,
    async (boo) => {
        console.log(props.defaultCity)
        if (boo && props.defaultCity && !popupLoadedOnce.value) {
            searchNewValue.value = props.defaultCity
            popupLoadedOnce.value = true
            const res = await cdekCitiesApi(props.defaultCity)
            if (res) {
                citiesSearchMenuItems.value = res
                emit(
                    'citySelect',
                    [
                        citiesSearchMenuItems.value[0].longitude,
                        citiesSearchMenuItems.value[0].latitude
                    ],
                    citiesSearchMenuItems.value[0]
                )
            } else {
                citiesSearchMenuItems.value = []
            }
            initialDataLoaded.value = true
        }
    }
)
watch(
    () => props.defaultCity,
    (city: string) => {
        searchNewValue.value = city
    }
)
watch(
    () => props.newCity,
    (city: string) => {
        searchNewValue.value = city
    }
)
</script>

<template>
    <search-field
        :is-loading="isLoading && initialDataLoaded"
        title="Город:"
        placeholder="Чебоксары, Чувашская Республика"
        empty-result-text="Город не найден"
        :is-result-empty="searchResultEmpty"
        :new-value="searchNewValue"
        :readonly="props.isReadonly"
        @request-enter="searchHandler"
        @field-change="onFieldChange"
    >
        <template #menuItems>
            <div
                v-for="(item, idx) in citiesSearchMenuItems"
                :key="item.cityCode"
                :class="s.searchMenuItem"
                @click="onItemClick(idx)"
            >
                <p :class="s.searchMenuItemName">{{ item.cityName }}</p>
                <div :class="s.searchMenuItemOther">
                    <div
                        v-if="
                            item.subRegion && item.cityName !== item.subRegion
                        "
                        :class="s.citiesSearchMenuItemSubRegion"
                    >
                        {{ item.subRegion + ',' }}&nbsp;
                    </div>
                    <div
                        v-if="item.region && item.cityName !== item.region"
                        :class="s.searchMenuItemRegion"
                    >
                        {{ item.region + ',' }}&nbsp;
                    </div>
                    <div :class="s.searchMenuItemCountry">
                        {{ item.country }}
                    </div>
                </div>
            </div>
        </template>
    </search-field>
</template>

<style lang="scss" module="s">
.fieldWrapper {
    position: relative;
    z-index: 200;
}
.inputField {
}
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
    &ItemOther {
        display: flex;
        align-items: center;
    }
    &ItemSubRegion {
        font-size: 14px;
        line-height: 1;
    }
    &ItemRegion {
        font-size: 16px;
        line-height: 1;
    }
    &ItemCountry {
        font-size: 16px;
        line-height: 1;
    }
}
</style>
