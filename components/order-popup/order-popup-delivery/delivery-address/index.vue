<script setup lang="ts">
import { ref, type Ref } from 'vue'
// import { VueDadata } from 'vue-dadata'
import streetSearchField from './street-search-field/index.vue'
import buildingSearchField from './building-search-field/index.vue'
import inputField from '@/components/UI/input-field.vue'
import type { addressListItemType } from 'types/address'
const props = defineProps<{
    cityName: string
}>()
const appartamentNum: Ref<string> = ref('')
const selectedStreetFiasId: Ref<string | null> = ref(null)
const onStreetSelect = (item: addressListItemType) => {
    selectedStreetFiasId.value = item.data.street_fias_id
}
</script>

<template>
    <div :class="s.address">
        <street-search-field
            :class="s.streetSearch"
            :city-name="props.cityName"
            @street-select="onStreetSelect"
        />
        <building-search-field
            :class="s.buildingSearch"
            :city-name="props.cityName"
            :street-fias-id="selectedStreetFiasId"
        />
        <input-field
            v-model="appartamentNum"
            :class="s.appartamentNum"
            title="Квартира/офис"
        />
    </div>
</template>

<style lang="scss" module="s">
.address {
    margin-top: 44px;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 22px 40px;
    @media (max-width: 550px) {
        margin-top: 22px;
    }
}
.streetSearch {
    grid-column: 1/3;
}
</style>
