<template>
  <div class="lang" role="group" :aria-label="$t('language')">
    <button
        v-for="opt in options"
        :key="opt.code"
        type="button"
        :lang="opt.code"
        :aria-pressed="locale === opt.code"
        :class="{on: locale === opt.code}"
        @click="locale = opt.code"
    >{{ opt.label }}</button>
  </div>
</template>

<script setup lang="ts">
const {locale} = useI18n()
const options = [
  {code: 'fa', label: 'فا'},
  {code: 'en', label: 'EN'},
]
</script>

<style scoped lang="scss">
.lang {
  display: inline-flex;
  padding: 2px;
  border-radius: var(--r-sm);
  background: var(--walnut-2);
  border: 1px solid var(--walnut-3);
}

button {
  min-width: 36px;
  height: 28px;
  padding: 0 8px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--on-walnut-muted);
  font-size: var(--fs-sm);
  font-weight: 700;
  transition: background-color 160ms var(--ease-out), color 160ms var(--ease-out);

  &[lang="fa"] {
    font-family: "IranSans", sans-serif;
  }

  &[lang="en"] {
    font-family: "SansPro", sans-serif;
  }

  &:hover {
    color: var(--on-walnut);
  }

  &.on {
    background: var(--on-walnut);
    color: var(--walnut);
  }
}
</style>
