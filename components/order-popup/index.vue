<script setup lang="ts">
import { ref, type Ref, computed } from 'vue'
import { useVuelidate } from '@vuelidate/core'
import { required, email } from '@vuelidate/validators'
import orderPopupProduct from './order-popup-product/index.vue'
import orderPopupInfo from './order-popup-info/index.vue'
import orderPopupPaymentType from './order-popup-payment-type/index.vue'
import { useConfiguratorStore } from '@/store/configuratorStore'
import { ComputedRef, useNuxtApp } from '#imports'
import inputField from '@/components/UI/input-field.vue'
import checkboxButton from '@/components/UI/checkbox-button.vue'
import crossIcon from '@/components/icons/cross-icon.vue'
import primaryBtn from '@/components/UI/primary-btn.vue'
import promoCodeApi from '@/api/promoCodeApi'
import type { deliveryListItemType } from '@/types/deliveryTypes'
const configuratorStore = useConfiguratorStore()
const { $lockScroll, $unlockScroll } = useNuxtApp()
const popupVisible = computed(() => {
    return configuratorStore.orderPopupVisible
})
const telLengthValidate = (value: string) => {
    return value.replace(/[^0-9]/g, '').length === 11
}
const state = reactive({
    email: '',
    tel: ''
})
const rules = {
    email: { required, email },
    tel: { required, telLengthValidate }
}
const v$ = useVuelidate(rules, state)
const deliveryComment: Ref<string> = ref('')
const deliveryPromoCode: Ref<string> = ref('')
const rememberFormData: Ref<boolean> = ref(false)
const closestDate: Ref<string> = ref('')
const needValidate: Ref<boolean> = ref(false)
const isFormDataCorrect: ComputedRef<boolean> = computed(() => {
    return v$.value.$dirty && !v$.value.$errors.length
})
const deliveryItem: Ref<deliveryListItemType | null> = ref(null)
const finalPrice = computed(() => {
    return configuratorStore.finalPrice
})
const onDeliveryTypeChoose = (item: deliveryListItemType) => {
    deliveryItem.value = item
}
const onDeliveryTypeClear = () => {
    deliveryItem.value = null
}
const closeOrderPopup = () => {
    configuratorStore.closeOrderPopup()
}
watch(
    () => deliveryItem.value,
    (item) => {
        configuratorStore.deliveryPrice = item?.deliveryPrice || 0
    },
    {
        deep: true
    }
)
/* watch(
    () => deliveryPromoCode.value,
    (str: string) => {
        promoCodeApi(str)
    }
) */
watch(
    () => popupVisible.value,
    (boo: boolean) => {
        if (boo) {
            $lockScroll()
            configuratorStore.deliveryPrice =
                deliveryItem.value?.deliveryPrice || 0
        } else {
            $unlockScroll()
        }
    }
)
const onPay = async () => {
    needValidate.value = true
    await v$.value.$validate()
    if (isFormDataCorrect.value) {
        console.log('pay')
        // configuratorStore.pay()
    }
}
onMounted(() => {
    // cdekTarifsApi()
    // cdekCitiesApi('Москва')
})
</script>

<template>
    <transition name="fade">
        <div v-show="popupVisible" :class="s.order">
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
                        v-model="state.email"
                        title="E-mail:"
                        placeholder="example@site.com"
                        :error-message="
                            v$.email.$model.length > 0
                                ? 'Пожалуйста, введите корректный email'
                                : 'Пожалуйста, введите email'
                        "
                        :is-valid="!(v$.$dirty && v$.email.$error)"
                        :class="s.inputField"
                    />
                    <input-field
                        v-model="state.tel"
                        title="Телефон:"
                        placeholder="+7 (999) 999-99-99"
                        mask="+7 (###) ###-##-##"
                        :error-message="
                            v$.tel.$model.length > 0
                                ? 'Пожалуйста, ввежите полный номер телефона'
                                : 'Пожалуйста, введите номер телефона'
                        "
                        :is-valid="!(v$.$dirty && v$.tel.$error)"
                        :class="s.inputField"
                    />
                </div>
                <order-popup-delivery
                    v-model:need-validate="needValidate"
                    :visible="popupVisible"
                    @choose-delivery-type="onDeliveryTypeChoose"
                    @delivery-type-clear="onDeliveryTypeClear"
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
                <order-popup-payment-type />
                <p
                    v-if="!isFormDataCorrect && v$.$dirty"
                    :class="s.orderErrorMessage"
                >
                    Пожалуйста, заполните все обязательные поля
                </p>
                <order-popup-info :delivery-item="deliveryItem" />
                <div :class="s.orderFinalPrice">
                    <p :class="s.orderFinalPriceTitle">Итого:</p>
                    <p :class="s.orderFinalPriceValue">{{ finalPrice }} руб.</p>
                </div>
                <div :class="s.orderDescription">
                    <p :class="s.orderDescriptionText">
                        Примерная дата готовности:
                        <span>{{ configuratorStore.closestReadyDate }}</span>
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
    @media (max-width: 550px) {
        padding: 30px 10px;
    }
    @media (max-width: 360px) {
        padding: 20px 5px;
    }
}
.orderContent {
    position: relative;
    width: 100%;
    max-width: 720px;
    background: #fff;
    padding: 45px 38px;
    margin: auto;
    @media (max-width: 550px) {
        padding: 40px 20px;
    }
    @media (max-width: 550px) {
        padding: 30px 15px;
    }
    @media (max-width: 360px) {
        padding: 20px 13px;
    }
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
    @media (max-width: 550px) {
        right: 15px;
        top: 15px;
    }
}
.orderTitle {
    font-size: 24px;
    line-height: normal;
    font-weight: 500;
    color: #000;
    @media (max-width: 550px) {
        font-size: 20px;
    }
    @media (max-width: 360px) {
        font-size: 18px;
    }
}
.orderProductsSum {
    padding-top: 23px;
    text-align: right;
    font-size: 18px;
    font-weight: 500;
    color: #000;
    @media (max-width: 550px) {
        font-size: 16px;
        padding-top: 15px;
    }
}
.inputField {
    margin-bottom: 35px;
    &:last-child {
        margin-bottom: 0;
    }
    @media (max-width: 550px) {
        margin-bottom: 20px;
    }
}
.orderRememberDataCheckbox {
    &Text {
        margin-left: 10px;
        @media (max-width: 550px) {
            font-size: 14px;
            line-height: 1.2;
            max-width: 280px;
        }
    }
}
.orderErrorMessage {
    font-size: 20px;
    padding: 20px;
    background: rgb(255, 59, 59);
    color: #fff;
    margin-top: 45px;
    border-radius: 12px;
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
    @media (max-width: 550px) {
        font-size: 16px;
    }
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
    @media (max-width: 550px) {
        font-size: 14px;
        line-height: 1.4;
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
    @media (max-width: 550px) {
        font-size: 14px;
        line-height: normal;
    }
}
</style>
