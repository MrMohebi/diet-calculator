<template>
  <aside v-if="selectedPlan.id > 0" class="plan" :aria-label="$t('loadedPlan')">
    <AppIcon name="user" :size="18" class="icon"/>
    <div class="text">
      <p class="title">{{ selectedPlan.title }}</p>
      <p class="by">{{ $t('planBy', {author: selectedPlan.author}) }}</p>
      <p v-if="selectedPlan.details" class="details">{{ selectedPlan.details }}</p>
    </div>
    <button type="button" class="icon-btn" :aria-label="$t('dismiss')" @click="closePlan">
      <AppIcon name="close" :size="16"/>
    </button>
  </aside>
  <div v-else-if="loadingPlan" class="plan loading" role="status">{{ $t('loadingPlan') }}</div>
</template>

<script setup lang="ts">
import {usePlans} from "~/composables/plans/usePlans";

const {selectedPlan, closePlan, loadingPlan} = usePlans()
</script>

<style scoped lang="scss">
.plan {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 10px 14px 16px;
  border-radius: var(--r-lg);
  background: #f6ecd6;
  border: 1px solid #e8d3a6;
}

.rtl .plan {
  padding: 14px 16px 14px 10px;
}

.loading {
  color: var(--energy-ink);
  font-weight: 600;
  font-size: var(--fs-sm);
}

.icon {
  margin-top: 2px;
  color: var(--energy-ink);
}

.text {
  flex: 1;
  min-width: 0;
}

.title {
  font-weight: 700;
}

.by {
  font-size: var(--fs-sm);
  color: var(--ink-2);
}

.details {
  margin-top: 6px;
  font-size: var(--fs-sm);
  color: var(--ink-2);
  max-width: 70ch;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
</style>
