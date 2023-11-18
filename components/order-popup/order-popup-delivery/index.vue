<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
/* import { useVuelidate } from '@vuelidate/core'
import { required, email } from '@vuelidate/validators' */
import citySearchField from '@/components/common/city-search-field/index.vue'
import pvzSearchField from '@/components/common/pvz-search-field/index.vue'
import { Ref, useRuntimeConfig } from '#imports'
import cdekCalcApi from '@/api/cdekCalcApi'
import { useConfiguratorStore } from '@/store/configuratorStore'
import deliveryListType from '@/types/deliveryTypes'
import { deliveryCitiesListItemType } from '@/types/deliveryCities'
import deliveryPointsListType, {
    deliveryPointsListItemType
} from '@/types/deliveryPoints'
const props = defineProps<{
    visible: boolean
}>()
const emit = defineEmits(['chooseDeliveryType'])
const configuratorStore = useConfiguratorStore()
const config = useRuntimeConfig()
const deliveryList: Ref<deliveryListType> = ref([
    {
        deliveryType: 'СДЭК до пункта выдачи',
        deliveryTime: 'от 3 дней',
        deliveryPrice: 235,
        value: 'point-delivery'
    },
    {
        deliveryType: 'Постамат OmniCDEK',
        deliveryTime: 'от 3 дней',
        deliveryPrice: 235,
        value: 'parcel-locker-omnicdek'
    },
    {
        deliveryType: 'СДЭК курьером до двери',
        deliveryTime: 'от 3 дней',
        deliveryPrice: 375,
        value: 'door-delivery'
    },
    {
        deliveryType: 'Почта России 1 класс',
        deliveryTime: '4-6 дней',
        deliveryPrice: 250,
        priceFixed: true,
        value: 'post-office'
    },
    {
        deliveryType: 'Я покупаю подарочный сертификат',
        value: 'gift-certificate'
    }
])
const defaultCity: Ref<string> = ref('')
const getPoint: Ref<string> = ref('')
const deliveryInfoLoaded: Ref<boolean> = ref(false)
// const deliveryPoint: Ref<string> = ref('')
const mapInstance: Ref<any> = ref(null)
const deliveryCityCode: Ref<number | null> = ref(null)
const deliveryCity: Ref<string> = ref('')
const deliveryClientName: Ref<string> = ref('')
const mapVisible: Ref<boolean> = ref(false)
const hasDeliveryPoints: Ref<boolean> = ref(false)
const mapReady: Ref<boolean> = ref(false)
const selectedTypeOfDelivery: Ref<string> = ref(
    deliveryList.value[0].deliveryType
)
const deliveryItemSelected = computed(() => {
    return (
        deliveryList.value.find(
            (item) => item.deliveryType === selectedTypeOfDelivery.value
        ) || null
    )
})
const onCitySelect = async ([lon, lat], item: deliveryCitiesListItemType) => {
    if (mapInstance.value) {
        mapInstance.value.updateLocation([lon, lat])
    }
    deliveryCity.value = item.cityName
    deliveryCityCode.value = item.cityCode
    deliveryInfoLoaded.value = false
    hasDeliveryPoints.value = false
    const res = await cdekCalcApi(item.cityCode)
    console.log(res)
    deliveryInfoLoaded.value = true
}
const onPointSelect = async (item: deliveryPointsListItemType) => {}
const onSearchFieldClear = () => {
    deliveryCity.value = ''
    deliveryCityCode.value = null
    hasDeliveryPoints.value = false
}
const onPointsLoaded = () => {
    hasDeliveryPoints.value = true
}
watch(
    () => props.visible,
    (boo: boolean) => {
        if (boo) {
            defaultCity.value = 'Москва'
        }
    }
)
watch(deliveryItemSelected, (item) => {
    emit('chooseDeliveryType', item)
    configuratorStore.deliveryPrice = item?.deliveryPrice || null
    /* if (
        item?.value === 'point-delivery' ||
        item?.value === 'parcel-locker-omnicdek' ||
        item?.value === 'boxberry-point'
    ) {
        mapVisible.value = true
    } else {
        mapVisible.value = false
    } */
})
watch(
    () => props.visible,
    (boo: boolean) => {
        if (boo) {
            emit('chooseDeliveryType', deliveryItemSelected.value)
            configuratorStore.deliveryPrice =
                deliveryItemSelected.value?.deliveryPrice || null
            if (!mapInstance.value) {
                setTimeout(() => {
                    mapInstance.value = new window.CDEKWidget({
                        from: defaultCity.value,
                        root: 'delivery-map',
                        apiKey: 'e9a17bb6-c30c-4ba7-b016-4fb493cca7a4',
                        servicePath: config.public.SERVICE_PATH,
                        defaultLocation: defaultCity.value,
                        onChoose(_mode: any, _tarif: any, _address: any) {
                            // console.log(mode)
                            // console.log(tarif)
                            // console.log(address)
                        }
                    })
                    mapReady.value = true
                }, 1000)
                mapVisible.value = true
            }
        }
    }
)
onMounted(() => {})
</script>

<template>
    <div :class="s.orderDelivery">
        <h4 :class="s.orderDeliveryTitle">Доставка</h4>
        <city-search-field
            :class="s.searchCityField"
            :default-city="defaultCity"
            :popup-loaded="mapReady"
            @city-select="onCitySelect"
            @field-clear="onSearchFieldClear"
        />
        <ul
            v-if="deliveryInfoLoaded && hasDeliveryPoints"
            :class="s.orderDeliveryList"
        >
            <li
                v-for="(item, idx) in deliveryList"
                :key="idx"
                :class="[s.orderDeliveryListItem]"
            >
                <radio-button
                    v-model="selectedTypeOfDelivery"
                    name="delivery-type"
                    :value="item.deliveryType"
                >
                    <p :class="s.orderDeliveryListItemType">
                        {{ item.deliveryType }}
                    </p>
                    <p
                        v-if="item.deliveryTime"
                        :class="s.orderDeliveryListItemTime"
                    >
                        &nbsp;{{ item.deliveryTime }}
                    </p>
                    <p
                        v-if="item.deliveryPrice"
                        :class="s.orderDeliveryListItemPrice"
                    >
                        ,
                        {{
                            !item.priceFixed && item.deliveryPrice
                                ? 'от ' + item.deliveryPrice
                                : item.deliveryPrice
                        }}
                        руб.
                    </p>
                </radio-button>
            </li>
        </ul>
        <pvz-search-field
            v-show="deliveryCity"
            :class="s.getPointField"
            :city-code="deliveryCityCode"
            :delivery-type="deliveryItemSelected"
            @point-select="onPointSelect"
            @points-loaded="onPointsLoaded"
        />
        <!-- <search-field
            :class="s.getPointField"
            search-type="delivery-point"
            :search-menu-list="deliveryPointsList"
            @city-select="onDeliveryPointSelect"
        /> -->
        <div
            v-show="mapVisible && deliveryCity && hasDeliveryPoints"
            id="delivery-map"
            :class="s.orderDeliveryMap"
        ></div>
        <input-field
            v-model="deliveryClientName"
            title="Получатель (ФИО полностью):"
            placeholder="Иванов Иван Иванович"
            :class="[s.inputField, s.orderClientNameField]"
        />
    </div>
</template>

<style lang="scss" module="s">
.orderDelivery {
    margin: 60px 0 35px;
    @media (max-width: 550px) {
        margin: 30px 0 20px;
    }
}
.orderDeliveryTitle {
    color: #000;
    font-size: 24px;
    font-weight: 500;
    line-height: normal;
    letter-spacing: -0.24px;
    @media (max-width: 750px) {
        font-size: 20px;
    }
    @media (max-width: 550px) {
        font-size: 16px;
    }
}
.searchCityField {
    margin-top: 23px;
}
.orderDeliveryCityField {
}
.orderDeliveryList {
    margin-top: 44px;
    @media (max-width: 550px) {
        margin-top: 20px;
    }
}
.orderDeliveryListItem {
    margin-bottom: 13px;
    &:last-child {
        margin-bottom: 0;
    }
    @media (max-width: 400px) {
        margin-bottom: 8px;
    }
}
.orderDeliveryListItemType {
    font-size: 17px;
    line-height: normal;
    font-weight: 500;
    letter-spacing: -0.17px;
    color: #000;
    @media (max-width: 750px) {
        font-size: 15px;
    }
    @media (max-width: 550px) {
        font-size: 13px;
    }
    @media (max-width: 400px) {
        font-size: 12px;
    }
}
.orderDeliveryListItemTime {
    font-size: 16px;
    font-weight: 400;
    color: #7f7f7f;
    line-height: normal;
    letter-spacing: -0.16px;
    @media (max-width: 750px) {
        font-size: 14px;
    }
    @media (max-width: 550px) {
        font-size: 13px;
    }
    @media (max-width: 400px) {
        font-size: 12px;
    }
}
.orderDeliveryListItemPrice {
    font-size: 16px;
    font-weight: 400;
    color: #7f7f7f;
    line-height: normal;
    letter-spacing: -0.16px;
    @media (max-width: 750px) {
        font-size: 14px;
    }
    @media (max-width: 550px) {
        font-size: 13px;
    }
    @media (max-width: 400px) {
        font-size: 12px;
    }
}
.getPointField {
    position: relative;
    margin-top: 44px;
    z-index: 100;
    @media (max-width: 550px) {
        margin-top: 20px;
    }
}
.orderDeliveryMap {
    position: relative;
    width: 100%;
    height: 500px;
    margin-top: 40px;
    background: #ccc;
    z-index: 50;
    @media (max-width: 550px) {
        height: 400px;
    }
}
.orderClientNameField {
    margin-top: 46px;
    @media (max-width: 550px) {
        margin-top: 20px;
    }
}
</style>
