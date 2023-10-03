<script setup lang="ts">
type navItemsType = {
    text: string
    href: string
    type: string
}[]
const props = defineProps<{ navItems: navItemsType }>()
</script>

<template>
    <nav class="nav">
        <ul class="nav__list">
            <li
                v-for="(item, idx) in props.navItems"
                :key="idx"
                class="nav__list_item"
            >
                <a v-if="item.type === 'anchor'" :href="item.href">{{
                    item.text
                }}</a>
                <nuxt-link v-else :to="item.href">{{ item.text }}</nuxt-link>
            </li>
        </ul>
    </nav>
</template>
<style lang="scss">
.nav {
    &__list {
        display: flex;
        align-items: center;
    }
    &__list_item {
        font-size: 14px;
        font-weight: 400;
        margin-right: 30px;
        &:last-child {
            margin-right: 0;
        }
    }
}
@media (max-width: 1100px) {
    .nav__list_item {
        margin-right: 20px;
    }
}
</style>
