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
    }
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
    }
]
</script>

<template>
    <header class="header">
        <div class="container header__container">
            <app-logo class="header__logo" />
            <div class="header__nav-inner">
                <app-nav
                    class="header__nav header__nav-general"
                    :nav-items="generalNavItems"
                />
                <app-nav
                    class="header__nav header__nav-other"
                    :nav-items="otherNavItems"
                />
            </div>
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
.header__nav-inner {
    display: flex;
    align-items: flex-start;
    margin: 0 auto;
    flex-grow: 1;
}
.header__nav {
    margin-right: 40px;
    &:last-child {
        margin-right: 0;
    }
}
.header__nav-other {
    margin-left: auto;
}
.header__cart-link {
    margin-left: 90px;
    &:hover {
        & svg path {
            fill: $base-light-color;
        }
    }
}
@media (max-width: 1100px) {
    .header__logo {
        margin-right: 55px;
    }
}
@media (max-width: 1000px) {
    .header__nav-inner {
        display: none;
    }
    .header__cart-link {
        margin-left: auto;
    }
}
</style>
