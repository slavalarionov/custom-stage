<script setup lang="ts">
import { ref, type Ref, type ComputedRef } from 'vue'
import inputField from '@/components/UI/input-field.vue'
import cdekCitiesApi from '@/api/cdekCitiesApi'
const emit = defineEmits(['citySelect'])
type menuItemsType = {
    cityCode: number
    cityName: string
    cityUuid: string
    country: string
    countryCode: string
    kladr: string
    latitude: number
    longitude: number
    region: string
    subRegion: string
    regionCode: number
    selected?: boolean
}[]
const searchValue: Ref<string> = ref('')
const inputRef = ref<InstanceType<typeof inputField>>()
const inputFocused: Ref<boolean> = ref(false)
const searchMenuVisible: ComputedRef<boolean> = computed(() => {
    return !!(searchValue.value.length && inputFocused.value)
})
const searchCityTimeout: Ref<any> = ref(null)
const searchMenuItems: Ref<menuItemsType> = ref([])
watch(searchValue, (city: string) => {
    clearTimeout(searchCityTimeout.value)
    searchCityTimeout.value = setTimeout(async () => {
        const res = await cdekCitiesApi(city)
        if (res) {
            searchMenuItems.value = res
        }
    }, 300)
})
const onFocus = () => {
    inputFocused.value = true
}
const onBlur = () => {
    inputFocused.value = false
}
const onItemClick = (id: number) => {
    searchValue.value = searchMenuItems.value[id].cityName
    searchMenuItems.value[id].selected = true
    inputRef.value?.$el.querySelector('input').blur()
    clearTimeout(searchCityTimeout.value)
}
const selectedMenuItem: ComputedRef<menuItemsType[0] | null> = computed(() => {
    return searchMenuItems.value.find((item) => item.selected) || null
})
watch(selectedMenuItem, (item) => {
    if (item) {
        console.log(item)
        emit('citySelect', [item.longitude, item.latitude], item.cityCode)
    }
})
</script>

<template>
    <div :class="s.fieldWrapper">
        <input-field
            ref="inputRef"
            v-model="searchValue"
            title="Город:"
            placeholder="Чебоксары, Чувашская Республика"
            :class="[s.inputField, s.orderDeliveryfield]"
            @focus="onFocus"
            @blur="onBlur"
        />
        <transition name="fade-up">
            <div
                v-if="searchMenuVisible"
                :class="s.searchMenu"
                @mousedown.prevent
            >
                <p
                    v-if="searchMenuVisible && !searchMenuItems.length"
                    :class="s.searchMenuEmptyText"
                >
                    Город не найден
                </p>
                <div
                    v-for="(item, idx) in searchMenuItems"
                    :key="item.cityCode"
                    :class="s.searchMenuItem"
                    @click="onItemClick(idx)"
                >
                    <p :class="s.searchMenuItemName">{{ item.cityName }}</p>
                    <div :class="s.searchMenuItemOther">
                        <div
                            v-if="
                                item.subRegion &&
                                item.cityName !== item.subRegion
                            "
                            :class="s.searchMenuItemSubRegion"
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
            </div>
        </transition>
    </div>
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
