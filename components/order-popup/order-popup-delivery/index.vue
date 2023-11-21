<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useVuelidate } from '@vuelidate/core'
import { required, email } from '@vuelidate/validators'
import deliveryAddress from './delivery-address/index.vue'
import citySearchField from './city-search-field/index.vue'
import pvzSearchField from './pvz-search-field/index.vue'
import { Ref, useRuntimeConfig } from '#imports'
import cdekCalcApi from '@/api/cdekCalcApi'
import deliveryInfoApi from '@/api/deliveryInfoApi'
import { useConfiguratorStore } from '@/store/configuratorStore'
import type deliveryListType from '@/types/deliveryTypes'
import type { deliveryEnumsType } from '@/types/deliveryTypes'
import type { deliveryCitiesListItemType } from '@/types/deliveryCities'
import type { deliveryPointsListItemType } from '@/types/deliveryPoints'
import type selectedDeliverypoint from '@/types/selectedDeliveryPoint'
import type widgetDeliveryPointInfoType from '@/types/cdekWidget'
const props = defineProps<{
    visible: boolean
    needValidate: boolean
}>()
const emit = defineEmits(['chooseDeliveryType', 'updateNeedValidate'])
const configuratorStore = useConfiguratorStore()
const config = useRuntimeConfig()
const state = reactive({
    receiver: ''
})
const rules = {
    receiver: { required } // Matches state.lastName
}

const v$ = useVuelidate(rules, state)
const defaultCity: Ref<string> = ref('Санкт-петербург')
const deliveryInfoLoaded: ComputedRef<boolean> = computed(() => {
    return !!(
        deliveryPointsLoaded.value &&
        (mapNeeded.value ? mapReady.value : true) &&
        hasPostamatPoints.value !== null &&
        hasUsualDeliveryPoints.value !== null &&
        deliveryCity.value !== ''
    )
})

const currentDeliveryPoint: Ref<deliveryPointsListItemType | null> = ref(null)
const hasPostamatPoints: Ref<boolean | null> = ref(null)
const hasUsualDeliveryPoints: Ref<boolean | null> = ref(null)
const mapInstance: Ref<any> = ref(null)
const currentCityLocation: Ref<[number, number] | null> = ref(null)
const deliveryCityCode: Ref<number | null> = ref(null)
const deliveryCity: Ref<string> = ref('')
const mailDeliveryAddress: Ref<string> = ref('')
const cityChoose: Ref<boolean | null> = ref(null)
const canCityChoose: Ref<boolean> = ref(true)
const hasDeliveryPoints: Ref<boolean | null> = ref(false)
const initialLoaded: Ref<boolean> = ref(false)
const deliveryPointsLoaded: Ref<boolean> = ref(false)
const mapReady: Ref<boolean> = ref(false)
const mapNeeded: Ref<boolean> = ref(true)
const mapRef = ref<HTMLDivElement>()
const deliveryList: Ref<deliveryListType> = ref([
    {
        deliveryType: 'СДЭК до пункта выдачи',
        deliveryTime: 'от 3 дней',
        deliveryPrice: 235,
        value: 'point-delivery',
        available: !!hasUsualDeliveryPoints.value
    },
    {
        deliveryType: 'Постамат OmniCDEK',
        deliveryTime: 'от 3 дней',
        deliveryPrice: 235,
        value: 'parcel-locker-omnicdek',
        available: !!hasPostamatPoints.value
    },
    {
        deliveryType: 'СДЭК курьером до двери',
        deliveryTime: 'от 3 дней',
        deliveryPrice: 375,
        value: 'door-delivery',
        available: !!hasDeliveryPoints.value
    },
    {
        deliveryType: 'Почта России 1 класс',
        deliveryTime: '4-6 дней',
        deliveryPrice: 250,
        priceFixed: true,
        value: 'post-office',
        available: true
    },
    {
        deliveryType: 'Доставка курьером по Санкт-Петербургу',
        deliveryPrice: 600,
        priceFixed: true,
        value: 'city-courier-delivery',
        available: true
    },
    {
        deliveryType: 'Самовывоз с производства в Санкт-Петербурге',
        value: 'self-pickup',
        available: true
    },
    {
        deliveryType: 'Я покупаю подарочный сертификат',
        value: 'gift-certificate',
        available: true
    }
])
const selectedTypeOfDelivery: Ref<deliveryEnumsType> = ref(
    deliveryList.value[0].deliveryType
)
const mapVisible: ComputedRef<boolean> = computed(() => {
    return (
        props.visible &&
        (mapNeeded.value ? mapReady.value : false) &&
        deliveryInfoLoaded.value &&
        (deliveryItemSelected?.value?.value === 'parcel-locker-omnicdek' ||
            deliveryItemSelected?.value?.value === 'point-delivery')
    )
})
const deliveryItemSelected = computed(() => {
    return (
        deliveryList.value.find(
            (item) => item.deliveryType === selectedTypeOfDelivery.value
        ) || null
    )
})
const widgetDeliveryPoint: Ref<widgetDeliveryPointInfoType | null> = ref(null)
const selectedDeliveryTypeInfo: Ref<selectedDeliverypoint> = ref({
    name: null,
    address: null,
    workTime: null,
    phone: null,
    addressComment: null,
    selected: false
})
const isPointDeliveryChoosen: ComputedRef<boolean> = computed(() => {
    return selectedDeliveryTypeInfo.value.selected
})
const initMap = () => {
    mapInstance.value = new window.CDEKWidget({
        from: deliveryCity.value || defaultCity.value,
        root: 'delivery-map',
        apiKey: 'e9a17bb6-c30c-4ba7-b016-4fb493cca7a4',
        servicePath: config.public.SERVICE_PATH,
        defaultLocation: defaultCity.value,
        tariffs: {
            office: [137]
        },
        hideDeliveryOptions: {
            office: false,
            door: true
        },
        hideFilters: {
            type: true
        },
        onChoose(
            _mode: any,
            _tarif: any,
            address: widgetDeliveryPointInfoType
        ) {
            if (address?.type === 'PVZ') {
                selectedTypeOfDelivery.value =
                    deliveryList.value[0].deliveryType
            } else if (address?.type === 'POSTAMAT') {
                selectedTypeOfDelivery.value =
                    deliveryList.value[1].deliveryType
            }
            console.log(address?.type)
            console.log(selectedTypeOfDelivery.value)
            console.log(deliveryItemSelected.value?.deliveryType)
            selectedDeliveryTypeInfo.value.name = address.name
            selectedDeliveryTypeInfo.value.address = address.address
            selectedDeliveryTypeInfo.value.workTime = address.work_time
            widgetDeliveryPoint.value = address
            deliveryCity.value = address.city
            // selectedDeliveryTypeInfo.value.selected = true
            /* if (
                currentDeliveryPoint.value?.postalCode !== address.postal_code
            ) {
            } else {
                selectedDeliveryTypeInfo.value.selected = true
            } */
            /* selectedDeliveryTypeInfo.value.name = address.name
                selectedDeliveryTypeInfo.value.address = address.address
                selectedDeliveryTypeInfo.value.workTime = address.work_time
                widgetDeliveryPoint.value = address
                deliveryCity.value = address.city
            selectedDeliveryTypeInfo.value.selected = true */
        },
        onReady() {}
    })
    mapReady.value = true
}
const changeDeliveryTypeHadler = () => {
    selectedDeliveryTypeInfo.value.selected = false
}
const numWord = (num: number, words: Array<string>) => {
    num = Math.abs(num) % 100
    num = num % 10
    if (num > 10 && num < 20) return words[2]
    if (num > 1 && num < 5) return words[1]
    if (num === 1) return words[0]
    return words[2]
}
const onCitySelect = async ([lon, lat], item: deliveryCitiesListItemType) => {
    hasDeliveryPoints.value = null
    hasPostamatPoints.value = null
    if (mapInstance.value) {
        currentCityLocation.value = [lon, lat]
        mapInstance.value.updateLocation([lon, lat])
    } else if (mapNeeded.value) {
        const statement = () =>
            (!mapInstance.value &&
                deliveryItemSelected.value?.value ===
                    deliveryList.value[0].value) ||
            deliveryItemSelected.value?.value === deliveryList.value[1].value
        if (!statement()) {
            mapNeeded.value = false
        } else {
            mapNeeded.value = true
            setTimeout(() => {
                initMap()
                currentCityLocation.value = [lon, lat]
                mapInstance.value.updateLocation([lon, lat])
            }, 1000)
        }
    }
    deliveryCity.value = item.cityName
    deliveryCityCode.value = item.cityCode
    const res = await cdekCalcApi(item.cityCode)
    console.log(res)
    if (res) {
        if (res.length) {
            const deliveryPointItem = deliveryList.value[0]
            const deliveryPostamatItem = deliveryList.value[1]
            const deliveryCurierItem = deliveryList.value[2]
            const pointRes = res.find((item) => item.tariffId === 136)
            const deliveryRes = res.find((item) => item.tariffId === 137)
            if (pointRes) {
                deliveryPointItem.deliveryPrice = pointRes.price
                deliveryPointItem.deliveryTime = `от ${
                    pointRes.minDays
                } ${numWord(pointRes.minDays, ['дня', 'дней', 'дней'])}`
                deliveryPostamatItem.deliveryPrice = pointRes.price
                deliveryPostamatItem.deliveryTime = `от ${
                    pointRes.minDays
                } ${numWord(pointRes.minDays, ['дня', 'дней', 'дней'])}`
                hasDeliveryPoints.value = true
            } else {
                hasDeliveryPoints.value = false
            }
            if (!pointRes && deliveryRes) {
                deliveryPointItem.deliveryPrice = Math.round(
                    deliveryRes.price * 0.88
                )
                deliveryPointItem.deliveryTime = `от ${
                    deliveryRes.minDays
                } ${numWord(deliveryRes.minDays, ['дня', 'дней', 'дней'])}`
                deliveryPostamatItem.deliveryPrice = Math.round(
                    deliveryRes.price * 0.88
                )
                deliveryPostamatItem.deliveryTime = `от ${
                    deliveryRes.minDays
                } ${numWord(deliveryRes.minDays, ['дня', 'дней', 'дней'])}`
            }
            if (deliveryRes) {
                deliveryCurierItem.deliveryPrice = deliveryRes.price
                deliveryCurierItem.deliveryTime = `от ${
                    deliveryRes.minDays
                } ${numWord(deliveryRes.minDays, ['дня', 'дней', 'дней'])}`
            }
        } else {
            hasDeliveryPoints.value = false
            hasUsualDeliveryPoints.value = false
            hasPostamatPoints.value = false
        }
    }
    deliveryPointsLoaded.value = true
}
const onPointSelect = (item: deliveryPointsListItemType) => {
    currentDeliveryPoint.value = item
    selectedDeliveryTypeInfo.value.name = item.name
    selectedDeliveryTypeInfo.value.address = item.address
    selectedDeliveryTypeInfo.value.selected = true
    selectedDeliveryTypeInfo.value.phone = item.phone
    selectedDeliveryTypeInfo.value.addressComment = item.addressComment
    selectedDeliveryTypeInfo.value.workTime = item.workTime
    mapInstance.value.updateLocation([item.coordX, item.coordY])
}
const onWidgetPointUpdate = (item: deliveryPointsListItemType) => {
    onPointSelect(item)
    selectedDeliveryTypeInfo.value.selected = true
}
const onSearchFieldClear = () => {
    deliveryCity.value = ''
    deliveryCityCode.value = null
}
const onPointsLoaded = ({
    hasPostamatDeliveryPoints,
    hasUsualDeliveryPoints
}) => {
    deliveryPointsLoaded.value = true
    hasDeliveryPoints.value = hasUsualDeliveryPoints
    hasPostamatPoints.value = hasPostamatDeliveryPoints
}
const onDeliveryPointsChange = (boo: boolean) => {
    hasUsualDeliveryPoints.value = boo
}
const onPostamatDeliveryPointsChange = (boo: boolean) => {
    hasPostamatPoints.value = boo
}
watch(
    () => hasUsualDeliveryPoints.value,
    (boo) => {
        console.log(boo)
        deliveryList.value[0].available = !!boo
    }
)
watch(
    () => hasPostamatPoints.value,
    (boo) => {
        deliveryList.value[1].available = !!boo
    }
)
watch(
    () => !!(hasUsualDeliveryPoints.value || hasPostamatPoints.value),
    (boo: boolean) => {
        deliveryList.value[2].available = !!boo
    }
)
watch(
    () => deliveryInfoLoaded.value,
    (boo) => {
        canCityChoose.value = true
        cityChoose.value = true
        if (boo) {
            const currentItem = deliveryList.value.find((item) => {
                return item.deliveryType === selectedTypeOfDelivery.value
            })
            if (!(currentItem && currentItem.available)) {
                const availableItem = deliveryList.value.find((item) => {
                    return item.available
                })
                if (availableItem) {
                    selectedTypeOfDelivery.value = availableItem.deliveryType
                }
            }
            if (
                deliveryItemSelected.value?.value !== 'gift-certificate' &&
                initialLoaded.value
            ) {
                selectedTypeOfDelivery.value =
                    deliveryList.value.find((item) => item.available)
                        ?.deliveryType || ''
            }
            if (!initialLoaded.value) {
                initialLoaded.value = true
            }
        }
    }
)
watch(
    () => deliveryCity.value,
    (str: string) => {
        const equal = str.toLocaleLowerCase() === 'санкт-петербург'
        deliveryList.value[4].available = equal
        deliveryList.value[5].available = equal
    }
)
watch(deliveryItemSelected, (item, prevItem) => {
    selectedDeliveryTypeInfo.value.selected = false
    emit('chooseDeliveryType', item)
    if (
        item?.value === 'parcel-locker-omnicdek' ||
        item?.value === 'point-delivery'
    ) {
        mapNeeded.value = true
        if (!mapInstance.value) {
            initMap()
        }
    }
    /* const statement = () =>
        (prevItem?.value === 'point-delivery' &&
            item?.value === 'parcel-locker-omnicdek') ||
        (prevItem?.value === 'parcel-locker-omnicdek' &&
            item?.value === 'point-delivery')
    if (statement()) {
        mapReady.value = false
        mapInstance.value = new window.CDEKWidget({
            from: deliveryCity.value,
            root: 'delivery-map',
            apiKey: 'e9a17bb6-c30c-4ba7-b016-4fb493cca7a4',
            servicePath: config.public.SERVICE_PATH,
            defaultLocation: currentCityLocation.value,
            tariffs: {
                office: [137]
            },
            hideDeliveryOptions: {
                office: false,
                door: true
            },
            hideFilters: {
                type: true
            },
            forceFilters: {
                type:
                    item?.value === 'point-delivery'
                        ? 'PVZ'
                        : item?.value === 'parcel-locker-omnicdek'
                        ? 'POSTAMAT'
                        : 'ALL'
            },
            onChoose(_mode: any, _tarif: any, _address: any) {
                console.log(_mode)
                console.log(_tarif)
                console.log(_address)
            },
            onReady() {
                mapReady.value = true
            }
        })
        console.log(mapInstance.value)
        configuratorStore.deliveryPrice = item?.deliveryPrice || null
    } */
})
watch(
    () => props.needValidate,
    async (boo: boolean) => {
        if (boo) {
            await v$.value.$validate()
            emit('updateNeedValidate', false)
        }
    }
)
watch(
    () => props.visible,
    (boo: boolean) => {
        if (boo) {
            cityChoose.value = !deliveryCity.value && defaultCity.value !== ''
            if (cityChoose.value) {
                canCityChoose.value = false
            }
            /* if (!deliveryCity.value && defaultCity.value ) {
                cityChoose.value = defaultCity.value === ''
            } */
            emit('chooseDeliveryType', deliveryItemSelected.value)
            configuratorStore.deliveryPrice =
                deliveryItemSelected.value?.deliveryPrice || null
        }
    }
)
onMounted(async () => {
    const res = await deliveryInfoApi()
    if (res) {
        deliveryList.value[3].deliveryType =
            res.deliveryInfo.data.attributes.delivery_mail_data.label
        deliveryList.value[3].deliveryTime =
            res.deliveryInfo.data.attributes.delivery_mail_data.delivery_time
        deliveryList.value[3].deliveryPrice =
            res.deliveryInfo.data.attributes.delivery_mail_data.price
    }
})
</script>

<template>
    <div :class="s.orderDelivery">
        <h4 :class="s.orderDeliveryTitle">Доставка</h4>
        <city-search-field
            :is-readonly="!canCityChoose"
            :class="s.searchCityField"
            :default-city="defaultCity"
            :new-city="deliveryCity"
            :city-choose="cityChoose"
            @city-select="onCitySelect"
            @field-clear="onSearchFieldClear"
        />
        <div
            v-if="!deliveryInfoLoaded && deliveryCity"
            :class="s.deliveryInfoLoading"
        >
            <data-loader
                :visible="!deliveryInfoLoaded"
                :class="s.dataLoaderSpinner"
                type="small"
                :border-colors="['#cccccc', '#01416D']"
            />
            <p :class="s.deliveryInfoLoadingText">
                Загрузка данных доставки...
            </p>
        </div>
        <ul v-show="deliveryInfoLoaded" :class="s.orderDeliveryList">
            <li
                v-for="(item, idx) in deliveryList"
                v-show="item.available"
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
            v-show="
                deliveryCity && !isPointDeliveryChoosen && deliveryInfoLoaded
            "
            :available="
                deliveryItemSelected?.value === 'parcel-locker-omnicdek' ||
                deliveryItemSelected?.value === 'point-delivery'
            "
            :class="s.getPointField"
            :city-code="deliveryCityCode"
            :widget-delivery-point="widgetDeliveryPoint"
            :delivery-type="deliveryItemSelected"
            @change-postamat-points="onPostamatDeliveryPointsChange"
            @widget-update-selected-point="onWidgetPointUpdate"
            @change-delivery-points="onDeliveryPointsChange"
            @point-select="onPointSelect"
            @points-loaded="onPointsLoaded"
        />
        <div
            v-show="mapVisible && deliveryCity && !isPointDeliveryChoosen"
            id="delivery-map"
            ref="mapRef"
            :class="s.orderDeliveryMap"
        ></div>
        <p
            v-if="
                selectedTypeOfDelivery ===
                'Самовывоз с производства в Санкт-Петербурге'
            "
            :class="[s.choiceText, s.selfDeliveryText]"
        >
            По готовности заказа мы согласуем с вами удобное время, когда вы
            сможете забрать заказ у нас на производстве по адресу Масляный
            переулок, 7.
        </p>
        <p
            v-if="
                selectedTypeOfDelivery ===
                'Доставка курьером по Санкт-Петербургу'
            "
            :class="[s.choiceText, s.cityCurierDelivery]"
        >
            Согласуем удобное для вас место и время доставки по готовности
            заказа и доставим Яндекс.Доставкой
        </p>
        <transition name="fade">
            <div v-if="isPointDeliveryChoosen" :class="s.selectedPoint">
                <p :class="s.selectedPointTitle">Пункт получения:</p>
                <p
                    v-if="selectedDeliveryTypeInfo.name"
                    :class="s.selectedPointName"
                >
                    {{ selectedDeliveryTypeInfo.name }}
                </p>
                <p
                    v-if="selectedDeliveryTypeInfo.address"
                    :class="s.selectedPointAddress"
                >
                    {{ `Адрес: ${selectedDeliveryTypeInfo.address}` }}
                </p>
                <p
                    v-if="selectedDeliveryTypeInfo.addressComment"
                    :class="s.selectedPointaddressComment"
                >
                    {{ selectedDeliveryTypeInfo.addressComment }}
                </p>
                <p
                    v-if="selectedDeliveryTypeInfo.workTime"
                    :class="s.selectedPointWorktime"
                >
                    {{ `Время работы: ${selectedDeliveryTypeInfo.workTime}` }}
                </p>
                <p
                    v-if="selectedDeliveryTypeInfo.phone"
                    :class="s.selectedPointphone"
                >
                    {{ `Телефон: ${selectedDeliveryTypeInfo.phone}` }}
                </p>
                <button
                    type="button"
                    :class="s.selectedPointChangeBtn"
                    @click="changeDeliveryTypeHadler"
                >
                    Изменить
                </button>
            </div>
        </transition>
        <input-field
            v-model="state.receiver"
            title="Получатель (ФИО полностью):"
            placeholder="Иванов Иван Иванович"
            error-message="ФИО обязательно к заполнению"
            :is-valid="!(v$.$dirty && v$.receiver.$error)"
            :class="[s.inputField, s.orderClientNameField]"
        />
        <delivery-address
            v-if="
                deliveryItemSelected?.value === 'door-delivery' &&
                deliveryInfoLoaded &&
                deliveryPointsLoaded
            "
            :city-name="deliveryCity"
        />
        <input-field
            v-if="deliveryItemSelected?.value === 'post-office'"
            v-model="mailDeliveryAddress"
            :class="s.mailDeliveryAddress"
            title="Адрес"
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
.deliveryInfoLoading {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 35px;
    &Text {
        margin-top: 15px;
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
.mailDeliveryAddress {
    margin-top: 35px;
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
.selfDeliveryText {
}
.choiceText {
    font-size: 18px;
    line-height: 20px;
    color: #7f7f7f;
    margin-top: 35px;
    width: 80%;
    @media (max-width: 750px) {
        font-size: 16px;
    }
    @media (max-width: 750px) {
        font-size: 14px;
        line-height: 18px;
        margin-top: 25px;
    }
}
.cityCurierDelivery {
}
.selectedPoint {
    font-size: 16px;
    line-height: normal;
    color: #333;
    margin-top: 45px;
}
.selectedPointTitle {
    font-size: 18px;
    line-height: normal;
}
.selectedPointName {
    margin-top: 15px;
}
.selectedPointAddress {
    margin-top: 5px;
}
.addressComment {
    color: #ccc;
    font-size: 14px;
}
.selectedPointWorktime {
    margin-top: 5px;
}
.selectedPointChangeBtn {
    font-size: 18px;
    line-height: normal;
    columns: #000;
    font-weight: 500;
    transition: 0.2s ease;
    text-decoration: underline;
    &:hover {
        color: #a0a0a0;
    }
}
</style>
