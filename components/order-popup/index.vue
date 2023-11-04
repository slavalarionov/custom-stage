<script setup lang="ts">
import { ref, type Ref, computed } from 'vue'
import orderPopupProduct from './order-popup-product/index.vue'
import { useConfiguratorStore } from '@/store/configuratorStore'
import { useNuxtApp } from '#imports'
import inputField from '@/components/UI/input-field.vue'
import radioButton from '@/components/UI/radio-button.vue'
import checkboxButton from '@/components/UI/checkbox-button.vue'
import crossIcon from '@/components/icons/cross-icon.vue'
import sharesTinkoffImage from '@/assets/img/shares.jpg'
import primaryBtn from '@/components/UI/primary-btn.vue'
type deliveryListType = {
    deliveryType: string
    deliveryTime?: string
    deliveryPrice?: number
    priceFixed?: boolean
    value: string
}[]
type paymentListType = {
    type: string
    image?: string
}[]
const configuratorStore = useConfiguratorStore()
const { $lockScroll, $unlockScroll } = useNuxtApp()
const popupVisible = computed(() => {
    return configuratorStore.orderPopupVisible
})
const email: Ref<string> = ref('')
const tel: Ref<string> = ref('')
const deliveryCity: Ref<string> = ref('')
const getPoint: Ref<string> = ref('')
const deliveryPoint: Ref<string> = ref('')
const deliveryClientName: Ref<string> = ref('')
const deliveryComment: Ref<string> = ref('')
const deliveryPromoCode: Ref<string> = ref('')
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
        deliveryType: 'Boxberry до пункта выдачи',
        deliveryTime: 'от 3 дней',
        deliveryPrice: 225,
        value: 'boxberry-point'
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
const deliveryItemSelected = computed(() => {
    return (
        deliveryList.value.find(
            (item) => item.deliveryType === selectedTypeOfDelivery.value
        ) || null
    )
})
const selectedTypeOfDelivery: Ref<string> = ref(
    deliveryList.value[0].deliveryType
)
const mapVisible: Ref<boolean> = ref(false)
const rememberFormData: Ref<boolean> = ref(false)
const paymentTypeList: Ref<paymentListType> = ref([
    {
        type: 'Банковской картой'
    }
    /* {
        type: 'Долями от Тинькофф',
        image: sharesTinkoffImage
    } */
])
const selectedTypeOfPayment: Ref<string> = ref(paymentTypeList.value[0].type)
const finalPrice = computed(() => {
    return configuratorStore.finalPrice
})
const closeOrderPopup = () => {
    configuratorStore.closeOrderPopup()
}
watch(
    () => popupVisible.value,
    (boo: boolean) => {
        if (boo) {
            $lockScroll()
            configuratorStore.deliveryPrice =
                deliveryItemSelected.value?.deliveryPrice || null
            setTimeout(() => {
                const map = new window.CDEKWidget({
                    from: 'Москва',
                    root: 'delivery-map',
                    apiKey: 'e9a17bb6-c30c-4ba7-b016-4fb493cca7a4',
                    servicePath: 'https://slavalarionov.store/service.php',
                    defaultLocation: 'Москва'
                })
            }, 500)
            mapVisible.value = true
        } else {
            $unlockScroll()
        }
    }
)
const onPay = () => {
    configuratorStore.pay()
}
watch(deliveryItemSelected, (item) => {
    configuratorStore.deliveryPrice = item?.deliveryPrice || null
    if (
        item?.value === 'point-delivery' ||
        item?.value === 'parcel-locker-omnicdek' ||
        item?.value === 'boxberry-point'
    ) {
        mapVisible.value = true
        setTimeout(() => {
            const map = new window.CDEKWidget({
                from: 'Москва',
                root: 'delivery-map',
                apiKey: 'e9a17bb6-c30c-4ba7-b016-4fb493cca7a4',
                servicePath: 'http://localhost/service.php',
                defaultLocation: 'Москва'
            })
        }, 500)
    } else {
        mapVisible.value = false
    }
})
</script>

<template>
    <transition name="fade">
        <div v-if="popupVisible" :class="s.order">
            <div :class="s.orderContent">
                <button :class="s.closeOrderPopupBtn" @click="closeOrderPopup">
                    <cross-icon :class="s.closeOrderPopupBtnIcon" />
                </button>
                <h3 :class="s.orderTitle">Ваш заказ:</h3>
                <order-popup-product />
                <p :class="s.orderProductsSum">
                    Сумма: {{ configuratorStore.amountPrice }} руб.
                </p>
                <div :class="s.orderContacts">
                    <input-field
                        v-model="email"
                        title="E-mail:"
                        placeholder="example@site.com"
                        :class="s.inputField"
                    />
                    <input-field
                        v-model="tel"
                        title="Телефон:"
                        placeholder="+7 (999) 999-99-99"
                        mask="+7 (###) ###-##-##"
                        :class="s.inputField"
                    />
                </div>
                <div :class="s.orderDelivery">
                    <h4 :class="s.orderDeliveryTitle">Доставка</h4>
                    <input-field
                        v-model="deliveryCity"
                        title="Город:"
                        placeholder="Чебоксары, Чувашская Республика"
                        :class="[s.inputField, s.orderDeliveryCityField]"
                    />
                    <ul :class="s.orderDeliveryList">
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
                    <input-field
                        v-model="getPoint"
                        title="Пункт получения:"
                        placeholder="Выберите пункт получения"
                        :class="[s.inputField, s.getPointField]"
                    />
                    <div
                        v-show="mapVisible"
                        id="delivery-map"
                        :class="s.orderDeliveryMap"
                    ></div>
                    <input-field
                        v-model="deliveryPoint"
                        title="Пункт получения:"
                        placeholder="Выберите пункт получения"
                        :class="[s.inputField, s.orderDeliveryPointField]"
                    />
                </div>
                <input-field
                    v-model="deliveryClientName"
                    title="Получатель (ФИО полностью):"
                    placeholder="Иванов Иван Иванович"
                    :class="[s.inputField, s.orderClientNameField]"
                />
                <input-field
                    v-model="deliveryComment"
                    title="Комментарий к заказу:"
                    placeholder="Например, обхват запястья"
                    :class="[s.inputField, s.orderCommentField]"
                />
                <input-field
                    v-model="deliveryPromoCode"
                    title="Промокод"
                    :class="[s.inputField, s.orderPromoCodeField]"
                />
                <checkbox-button
                    v-model="rememberFormData"
                    name="remember-data"
                    :class="s.orderRememberDataCheckbox"
                >
                    <p :class="s.orderRememberDataCheckboxText">
                        Запомнить эти контакты в браузере для повторной покупки
                    </p>
                </checkbox-button>
                <div :class="s.orderPaymentType">
                    <p :class="s.orderPaymentTypeTitle">Способ оплаты:</p>
                    <ul :class="s.orderPaymentTypeList">
                        <li
                            v-for="(item, idx) in paymentTypeList"
                            :key="idx"
                            :class="[s.orderPaymentTypeListItem]"
                        >
                            <radio-button
                                v-model="selectedTypeOfPayment"
                                name="payment-type"
                                :value="item.type"
                            >
                                <p :class="s.orderPaymentTypeListItemType">
                                    {{ item.type }}
                                </p>
                                <img
                                    v-if="item.image"
                                    :src="item.image"
                                    alt=""
                                    :class="s.orderPaymentTypeListItemImage"
                                />
                            </radio-button>
                        </li>
                    </ul>
                </div>
                <ul :class="s.orderPriceInfo">
                    <li :class="s.orderPriceInfoItem">
                        <span :class="s.orderPriceInfoItemKey">Сумма:</span>
                        <span :class="s.orderPriceInfoItemValue"
                            >{{ configuratorStore.amountPrice }} руб.</span
                        >
                    </li>
                    <li
                        v-if="deliveryItemSelected?.deliveryPrice"
                        :class="s.orderPriceInfoItem"
                    >
                        <span :class="s.orderPriceInfoItemKey"
                            >{{ selectedTypeOfDelivery }}:</span
                        >
                        <span :class="s.orderPriceInfoItemValue"
                            >{{ deliveryItemSelected.deliveryPrice }} руб.</span
                        >
                    </li>
                </ul>
                <div :class="s.orderFinalPrice">
                    <p :class="s.orderFinalPriceTitle">Итого:</p>
                    <p :class="s.orderFinalPriceValue">{{ finalPrice }} руб.</p>
                </div>
                <div :class="s.orderDescription">
                    <p :class="s.orderDescriptionText">
                        Примерная дата готовности: <span>15 сентября</span>
                    </p>
                    <p :class="s.orderDescriptionText">
                        Перед отправкой мы пришлём вам подробный видеообзор
                        вашего ремешка.
                    </p>
                </div>
                <primary-btn
                    :class="s.orderPayBtn"
                    :active="true"
                    @click="onPay"
                    >Оплатить заказ</primary-btn
                >
                <p :class="s.orderPolicy">
                    Нажимая на “Оплатить заказ”, вы соглашаетесь с
                    <a href="https://slavalarionov.com/policy"
                        >политикой конфиденциальности</a
                    >.
                </p>
            </div>
        </div>
    </transition>
</template>

<style lang="scss" module="s">
.order {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    z-index: 200;
    overflow-y: auto;
    padding: 50px 30px;
}
.orderContent {
    position: relative;
    width: 100%;
    max-width: 720px;
    background: #fff;
    padding: 45px 38px;
    margin: auto;
}
.getPointField {
    margin-top: 44px;
}
.orderDeliveryMap {
    position: relative;
    width: 100%;
    height: 500px;
}
.closeOrderPopupBtn {
    position: absolute;
    top: 25px;
    right: 37px;
    width: 24px;
    height: 24px;
    &:hover {
        .closeOrderPopupBtnIcon {
            & path {
                fill: $secondary-color;
            }
        }
    }
    &Icon {
        width: 100%;
        height: 100%;
    }
}
.orderTitle {
    font-size: 24px;
    line-height: normal;
    font-weight: 500;
    color: #000;
}
.orderProductsSum {
    padding-top: 23px;
    text-align: right;
    font-size: 18px;
    font-weight: 500;
    color: #000;
}
.inputField {
    margin-bottom: 35px;
    &:last-child {
        margin-bottom: 0;
    }
}
.orderDelivery {
    margin-top: 60px;
}
.orderDeliveryTitle {
    color: #000;
    font-size: 24px;
    font-weight: 500;
    line-height: normal;
    letter-spacing: -0.24px;
}
.orderDeliveryCityField {
    margin-top: 23px;
}
.orderDeliveryList {
    margin-top: 44px;
}
.orderDeliveryListItem {
    margin-bottom: 13px;
    &:last-child {
        margin-bottom: 0;
    }
}
.orderDeliveryListItemType {
    font-size: 17px;
    line-height: normal;
    font-weight: 500;
    letter-spacing: -0.17px;
    color: #000;
}
.orderDeliveryListItemTime {
    font-size: 16px;
    font-weight: 400;
    color: #7f7f7f;
    line-height: normal;
    letter-spacing: -0.16px;
}
.orderDeliveryListItemPrice {
    font-size: 16px;
    font-weight: 400;
    color: #7f7f7f;
    line-height: normal;
    letter-spacing: -0.16px;
}
.orderDeliveryPointField {
    margin-top: 44px;
}
.orderClientNameField {
    margin-top: 46px;
}
.orderRememberDataCheckbox {
    &Text {
        margin-left: 10px;
    }
}
.orderPaymentType {
    margin-top: 40px;
}
.orderPaymentTypeTitle {
    font-size: 17px;
    font-weight: 500;
    line-height: normal;
    letter-spacing: -0.17px;
    color: #000;
}
.orderPaymentTypeList {
    margin-top: 20px;
}
.orderPaymentTypeListItem {
    margin-bottom: 12px;
    &:last-child {
        margin-bottom: 0;
    }
}
.orderPaymentTypeListItemType {
}
.orderPaymentTypeListItemImage {
    max-width: 62px;
    margin-left: 12px;
}
.orderPriceInfo {
    margin-top: 65px;
    padding-bottom: 16px;
    border-bottom: 1px solid #ccc;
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
}
.orderPriceInfoItemKey {
}
.orderPriceInfoItemValue {
    margin-left: 20px;
}
.orderFinalPrice {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 17px;
    font-style: normal;
    font-weight: 500;
    color: #000;
    line-height: normal;
    letter-spacing: -0.17px;
    margin-top: 16px;
}
.orderDescription {
    margin-top: 25px;
}
.orderDescriptionText {
    font-size: 16px;
    font-style: normal;
    font-weight: 300;
    & span {
        color: #0071be;
        font-weight: 400;
    }
}
.orderPayBtn {
    width: 100%;
    max-width: none;
    margin-top: 32px;
}
.orderPolicy {
    margin-top: 23px;
    font-size: 16px;
    font-weight: 300;
    color: #7a7a7a;
    & a {
        color: #333333;
        text-decoration: underline;
    }
}
</style>
