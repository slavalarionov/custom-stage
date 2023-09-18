<script setup lang="ts">
type navItems = {
    text: string,
    href: string,
    type: string
}[]
const props = defineProps<{navItems: navItems}>()
</script>

<template>
    <nav class="nav">
        <ul class="nav__list">
            <li class="nav__list_item" v-for="(item, idx) in props.navItems" :key="idx">
                <a :href="item.href" v-if="item.type === 'anchor'">{{ item.text }}</a>
                <nuxt-link :to="item.href" v-else>{{ item.text }}</nuxt-link>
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