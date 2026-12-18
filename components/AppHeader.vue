<template>
  <header class="app-header">
    <div class="inner">
      <NuxtLink to="/" class="brand" :aria-label="$t('appName')">
        <svg class="mark" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
          <rect x="3" y="5" width="20" height="4" rx="1.5" fill="var(--energy)"/>
          <rect x="3" y="11" width="13" height="4" rx="1.5" fill="var(--protein)"/>
          <rect x="3" y="17" width="16" height="4" rx="1.5" fill="var(--fiber)"/>
          <rect x="19.25" y="3" width="1.5" height="20" rx="0.75" fill="var(--on-walnut)"/>
        </svg>
        <span class="name">{{ $t('appName') }}</span>
      </NuxtLink>
      <div class="end">
        <button v-if="route.path === '/'" type="button" class="share-btn" :aria-label="$t('sharePlan')" @click="shareOpen = true">
          <AppIcon name="share" :size="18"/>
        </button>
        <LangSwitch/>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import {usePlans} from "~/composables/plans/usePlans";

const route = useRoute()
const {shareOpen} = usePlans()
</script>

<style scoped lang="scss">
.app-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--walnut);
  color: var(--on-walnut);
  padding-top: env(safe-area-inset-top);
}

.inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  max-width: 1240px;
  height: var(--header-h);
  margin: 0 auto;
  padding: 0 20px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  font-weight: 700;
  font-size: var(--fs-lg);
  letter-spacing: -0.01em;
  min-width: 0;
}

.name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.end {
  display: flex;
  align-items: center;
  gap: 8px;
}

.share-btn {
  display: none;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--walnut-3);
  border-radius: var(--r-sm);
  background: var(--walnut-2);
  color: var(--on-walnut);

  &:hover {
    background: var(--walnut-3);
  }
}

@media (max-width: 899px) {
  .share-btn {
    display: grid;
  }
}

@media (max-width: 639px) {
  .inner {
    padding: 0 12px 0 16px;
  }

  .rtl .inner {
    padding: 0 16px 0 12px;
  }
}
</style>
