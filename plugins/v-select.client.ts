// import vSelect from "vue-select-3";
import vSelect from 'vue-select-3/src'
import "vue-select-3/src/scss/vue-select.scss";
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.component("v-select", vSelect)
})