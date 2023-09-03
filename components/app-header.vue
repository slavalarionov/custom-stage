<script setup lang="ts">
const generalNavItems = [
    {
        text: 'Ремешки для Apple Watch',
        href: '/configurator',
        type: 'link'
    },
    {
        text: 'Чехлы для iPhone ',
        href: '/',
        type: 'link'
    },
    {
        text: 'Чехлы для AirPods',
        href: '/',
        type: 'link'
    },
]
const otherNavItems = [
    {
        text: 'О нас',
        href: '/',
        type: 'link'
    },
    {
        text: 'FAQ',
        href: '/',
        type: 'link'
    },
    {
        text: 'Контакты',
        href: '/',
        type: 'link'
    },
]
</script>

<template>
    <header class="header">
        <div class="container header__container">
            <app-logo class="header__logo" />
            <app-nav class="header__nav-general" :navItems="generalNavItems" />
            <app-nav class="header__nav-other" :navItems="otherNavItems" />
            <cart-link class="cart-link header__cart-link" />
        </div>
    </header>
</template>
<style lang="scss">
.header {
    background: $secondary-color;
    color: #fff;
    padding: 16px 0;
}
.header__container {
    display: flex;
    align-items: center;
}
.header__logo {
    margin-right: 110px;
}
.header__nav-other {
    margin-left: auto;
}
.header__cart-link {
    margin-left: 90px;
    &:hover {
        & svg path {
            fill: $base-light-color
        }
    }
}
</style>