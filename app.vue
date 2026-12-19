<template>
  <nuxt-layout>
    <nuxt-page />
  </nuxt-layout>
</template>

<script setup lang="ts">
import {useNutrientsStore} from "~/composables/nutrients/nutrients.store";
import {MEALS_LS, TDEE_LS} from "~/consts/keys";
import {useTdeeStore} from "~/composables/tdee/tdee.store";

const { locale, setLocaleCookie, t } = useI18n()
const nutrientsStore = useNutrientsStore()
const tdeeStore = useTdeeStore()

const rtlNeededLanguages = ['fa']
const isRtl = computed(() => rtlNeededLanguages.includes(locale.value))

useHead({
  title: computed(() => t('appName')),
  htmlAttrs: {
    lang: locale,
    dir: computed(() => isRtl.value ? 'rtl' : 'ltr'),
  },
  bodyAttrs: {
    class: computed(() => isRtl.value ? 'rtl' : 'ltr')
  }
})

// Client-only app: restore saved work before the first render so panels
// open in the right state.
nutrientsStore.loadFromLS()
tdeeStore.loadFromLS()

nutrientsStore.$subscribe((mutation, state) => {
  localStorage.setItem(MEALS_LS, JSON.stringify(state))
})
tdeeStore.$subscribe((mutation, state) => {
  localStorage.setItem(TDEE_LS, JSON.stringify(state))
})

watch(locale, (value) => {
  setLocaleCookie(value)
})
</script>
